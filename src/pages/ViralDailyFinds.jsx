const products = [
  {
    asin: 'B01M9I779L',
    name: 'Dash Mini Waffle Maker',
    detail: 'Aqua mini waffle iron with a 4-inch cooking surface',
    image: 'https://m.media-amazon.com/images/I/41N15sGgPcL._AC_.jpg',
  },
  {
    asin: 'B00BAGTNAQ',
    name: 'ChomChom Pet Hair Remover',
    detail: 'Original reusable roller for couches and bedding',
    image: 'https://m.media-amazon.com/images/I/41D%2Bq6JzToL._AC_.jpg',
  },
  {
    asin: 'B09D8T11YS',
    name: 'Handheld Milk Frother',
    detail: 'Zulay Alpha Black with stand',
    image: 'https://m.media-amazon.com/images/I/81KAgUrXuiL._AC_SX500_.jpg',
  },
  {
    asin: 'B081T7N948',
    name: 'Car Cleaning Gel',
    detail: 'PULIDIKI cleaning gel in blue',
    image: 'https://i.pinimg.com/736x/b4/b1/e8/b4b1e8db1575026b261a6b7d63e3225a.jpg',
  },
  {
    asin: 'B0DNZQRJ3L',
    name: '12-in-1 Veggie Chopper',
    detail: 'Fullstar vegetable chopper and mandoline',
    image: 'https://i.pinimg.com/736x/e1/67/37/e167372aff23a8f95bfc1af931d148ad.jpg',
  },
  {
    asin: 'B0B9HPYZJH',
    name: 'Lip Sleeping Mask Gift Set',
    detail: 'LANEIGE Midnight Minis',
    image: 'https://i.pinimg.com/736x/ea/57/35/ea57355ccb89028c0ccf39092aa33cce.jpg',
  },
];

export default function ViralDailyFinds() {
  return (
    <section className="viral-finds" aria-labelledby="viral-finds-title">
      <h2 id="viral-finds-title">Viral Daily Finds</h2>
      <ul className="viral-finds-list">
        {products.map(({ asin, name, detail, image }) => (
          <li className="viral-find" key={asin}>
            <img src={image} alt={name} width="112" height="112" loading="lazy" />
            <div>
              <h3>{name}</h3>
              <p>{detail}</p>
              <span className="viral-find-price">Current price on Amazon</span>
              <a
                href={`https://www.amazon.com/dp/${asin}?th=1&tag=budgethome0f3-20`}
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
