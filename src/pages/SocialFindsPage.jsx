import { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DealCard from '../components/DealCard';
import { getDeals, getSocialPosts } from '../services/api';
import { getAttribution, attributedHref, trackProduct } from '../services/attribution.mjs';
import { amazonGoHref } from '../services/amazonLinks.mjs';
import published from '../data/socialFinds.json';
import './SocialFindsPage.css';

function matches(post, deals, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const deal = deals.find((item) => item.asin === post.asin);
  const text = `${post.title} ${post.tip} ${deal?.title || ''}`.toLowerCase();
  return words.every((word) => text.includes(word));
}

export default function SocialFindsPage() {
  const [deals, setDeals] = useState([]);
  const [status, setStatus] = useState('loading');
  const [posts, setPosts] = useState(published);
  const [query, setQuery] = useState('');
  useEffect(() => {
    getAttribution();
    document.title = 'Shop our Instagram & Facebook finds | DealZone';
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = 'https://www.freedealzone.biz/finds';
    let alive = true;
    // Load the feed first, then only the products it shows (not the whole catalog).
    getSocialPosts().catch(() => []).then((feed) => {
      const shown = feed.length ? feed : published;
      return getDeals({ active: true, asins: shown.map((p) => p.asin).join(',') }).then((items) => [items, feed]);
    }).then(([items, feed]) => {
      if (alive) { setDeals(items); if (feed.length) setPosts(feed); setStatus('ready'); }
    }).catch(() => { if (alive) setStatus('error'); });
    return () => { alive = false; };
  }, []);
  const latest = posts.find((post) => deals.some((deal) => deal.asin === post.asin && deal.active !== false));
  return <>
    <Header />
    <main className="social-finds">
      <section className="finds-intro">
        <p className="finds-eyebrow">SEEN ON @HOMEDEALZONE</p>
        <h1>Find the piece you saved.</h1>
        <p>Shop the home decor finds from our Instagram and Facebook posts, with a styling idea for each one.</p>
        <p className="finds-notice">Amazon.com picks for US shoppers. Prices, availability and delivery depend on your address. As an Amazon Associate I earn from qualifying purchases.</p>
        {latest && <div className="finds-latest">
          <h2>{latest.title}</h2>
          <a href={amazonGoHref(latest.asin, 'social_finds')} target="_blank" rel="noopener noreferrer nofollow sponsored"
             onClick={() => trackProduct('affiliate_click', deals.find(item => item.asin === latest.asin && item.active !== false))}>
            Check price on Amazon
          </a>
        </div>}
      </section>
      <section className="finds-posts" aria-label="Products from our posts">
        {status === 'loading' && <p role="status">Loading our latest finds…</p>}
        {status === 'error' && <p role="alert">We could not load the products. Please refresh or <a href="/#deals">browse all finds</a>.</p>}
        {status === 'ready' && <label className="finds-search">
          <span>Looking for something you saw?</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search: lights, wreath, shelf…" aria-label="Search our finds" />
        </label>}
        {status === 'ready' && query.trim() && !posts.some((post) => matches(post, deals, query)) && <p role="status">No finds match “{query}”. <a href={attributedHref('/#deals')}>Browse all finds</a>.</p>}
        {status === 'ready' && posts.filter((post) => matches(post, deals, query)).map((post) => {
          const deal = deals.find((item) => item.asin === post.asin && item.active !== false);
          return <article className="finds-post" key={post.asin}>
            <div className="finds-post-copy"><h2>{post.title}</h2><p>{post.tip}</p>
              <a href={post.instagram || post.facebook} target="_blank" rel="noopener noreferrer">See the {post.instagram ? 'Instagram' : 'Facebook'} post ↗</a>
            </div>
            {deal ? <DealCard deal={deal} amazonButton amazonMedium="social_finds" /> : <p>This find is currently unavailable. <a href={attributedHref('/#deals')}>Browse other finds</a>.</p>}
          </article>;
        })}
      </section>
      <div className="finds-more">
        <a href={attributedHref('/#deals')}>Explore all home finds →</a>
        <a href="https://www.pinterest.com/homedealzone/" target="_blank" rel="noopener noreferrer">Follow us on Pinterest ↗</a>
      </div>
    </main>
    <Footer />
  </>;
}
