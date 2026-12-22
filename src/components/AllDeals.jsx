import { useEffect, useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import { IMG_BASE, getDeals } from '../services/api';
import { sizedImage } from '../services/images.mjs';
import { attributedHref, trackProduct } from '../services/attribution.mjs';
import { amazonGoHref } from '../services/amazonLinks.mjs';
import { picks, categories, inCategory, selectDeals } from '../services/catalog.mjs';
import './Shop.css';

function photo(item, width) {
  return /^https?:/.test(item.image) ? sizedImage(item.image, width) : IMG_BASE + item.image;
}

function Product({ item, index }) {
  const title = picks[item.asin] || item.title;
  return <article>
    <a href={attributedHref('/deal/' + item.asin)} className="shop-detail">
      <div>{item.image && <img loading={index < 4 ? 'eager' : 'lazy'} src={photo(item, 500)} alt="" />}</div>
      <h3>{title}</h3>
    </a>
    <a className="shop-buy" href={amazonGoHref(item.asin, 'catalog')} target="_blank"
      aria-label={'View ' + title + ' on Amazon'} rel="noopener noreferrer nofollow sponsored"
      onClick={() => trackProduct('affiliate_click', item)}>View on Amazon <ArrowUpRight size={15}/></a>
  </article>;
}

export default function AllDeals({ lockCategory }) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [attempt, retry] = useState(0);
  const [query, search] = useState('');
  const [category, choose] = useState(lockCategory || 'all');
  const [sort, sortBy] = useState('picks');
  const [limit, show] = useState(16);
  useEffect(() => {
    let alive = true;
    getDeals({ active: true }).then(data => {
      if (!Array.isArray(data)) throw new Error('Invalid catalog');
      if (!alive) return;
      setItems(data);
      setStatus('ready');
      try { sessionStorage.setItem('dealzone:deals', JSON.stringify(data)); } catch { /* Private browser */ }
    }).catch(() => { if (alive) setStatus('error'); });
    return () => { alive = false; };
  }, [attempt]);

  const results = selectDeals(items, category, query, sort);
  const hero = items.find(item => item.active !== false && item.image && item.asin &&
    (lockCategory ? item.category === lockCategory : item.asin === 'B0FNCSGJVK'));
  return <div className="shop">
    <div className="shop-hero">
      <div>
        <strong>DEALZONE &nbsp; / &nbsp; HOME FINDS</strong>
        <h1>{lockCategory ? 'Kitchen essentials' : 'Small spaces, big style.'}</h1>
        <p>{lockCategory ? 'Explore tools for everyday cooking.' : 'Shop lighting, storage and decor for every corner of your home.'}</p>
        <a href={attributedHref('/finds')}>Shop our social posts ↗</a>
      </div>
      {hero && <a className="shop-feature" href={attributedHref('/deal/' + hero.asin)}>
        <img src={photo(hero, 900)} alt={hero.title} fetchPriority="high"/>
        <span>{lockCategory ? 'Explore this pick' : 'Shop the chair'} ↗</span>
      </a>}
    </div>
    <div id="deals">
      <div className="shop-tools">
        <label><Search size={20}/><input type="search" aria-label="Search products" value={query}
          placeholder={lockCategory ? 'Search kitchen finds' : 'Search home finds'}
          onChange={e => { search(e.target.value); show(16); }}/></label>
        <select aria-label="Sort products" value={sort} onChange={e => { sortBy(e.target.value); show(16); }}>
          <option value="picks">Our picks</option><option value="new">Newest</option><option value="title">A to Z</option>
        </select>
      </div>
      {!lockCategory && <div className="shop-filters">
        {Object.entries(categories).filter(([key]) => items.some(item => inCategory(item,key))).map(([key,label]) =>
          <button key={key} aria-pressed={key === category} onClick={() => { choose(key); show(16); }}>{label}</button>)}
      </div>}
      <div className="shop-info"><h2 role="status">{status === 'loading' ? 'Loading finds…' : status === 'error' ? 'Catalog unavailable' : results.length + ' finds'}</h2>
        <p>As an Amazon Associate I earn from qualifying purchases.</p>
      </div>
      {status === 'error' && <button onClick={() => { setStatus('loading'); retry(attempt + 1); }}>Try again</button>}
      {status === 'ready' && !results.length && <p>No matches. <button onClick={() => { search(''); choose(lockCategory || 'all'); }}>Reset filters</button></p>}
      <div className="shop-grid">{results.slice(0,limit).map((item,index) => <Product key={item.asin} item={item} index={index}/>)}</div>
      {limit < results.length && <button className="shop-more" onClick={() => show(limit + 16)}>Show more finds</button>}
    </div>
  </div>;
}
