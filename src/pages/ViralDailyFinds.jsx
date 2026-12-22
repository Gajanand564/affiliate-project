import { trackProduct } from '../services/attribution.mjs';
import { products } from '../services/viralProducts.mjs';

export default function ViralDailyFinds({ items = products }) {
  if (!items.length) return null;
  return (
    <section className="viral-finds" aria-labelledby="viral-finds-title">
      <h2 id="viral-finds-title">Viral Daily Finds</h2>
      <ul className="viral-finds-list">
        {items.map(({ asin, name, detail, image }) => (
          <li className="viral-find" key={asin}>
            <img src={image} alt={name} width="112" height="112" loading="lazy" />
            <div>
              <h3>{name}</h3>
              <p>{detail}</p>
              <span className="viral-find-price">Current price on Amazon</span>
              <a
                href={`https://www.amazon.com/dp/${asin}?th=1&tag=budgethome0f3-20`}
                onClick={e => trackProduct('affiliate_click', { asin, title: name, category: 'viral', affiliateUrl: e.currentTarget.href })}
                aria-label={`Buy ${name} on Amazon (affiliate link)`}
                rel="nofollow sponsored noopener noreferrer"
                target="_blank"
              >
                Buy on Amazon
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
