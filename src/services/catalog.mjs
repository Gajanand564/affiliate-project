export const picks = {
  B0BZXNSW5K: 'Minimalist bedside table lamp',
  B0D4Z8Z7XR: 'Woven storage basket set',
  B096L3CZLP: 'Natural wood wall mirror',
  B0DH2FMNFB: 'Mid-century side table',
  B0D2PBD39B: 'White floating shelves, set of 3',
  B0FNCSGJVK: 'Bouclé accent chair & ottoman',
  B0DQD8FWHM: 'Kids’ reading bean bag',
};

export const categories = {
  all: 'All finds', lighting: 'Lighting', storage: 'Storage', mirrors: 'Mirrors',
  'wall-decor': 'Wall decor', kitchen: 'Kitchen', bathroom: 'Bathroom', decor: 'Home decor',
};

export function inCategory(item, key) {
  if (key === 'all' || key === item.category) return true;
  if (key === 'lighting') return /\b(lighting|lamps?|sconces?|chandeliers?|lights?|lanterns?)\b/i.test(item.title);
  if (key === 'storage') return /\b(storage|organizers?|shelves|shelf|baskets?|bins?|racks?)\b/i.test(item.title);
  return key === 'mirrors' && /\bmirrors?\b/i.test(item.title);
}

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/\bshelves\b/g, 'shelf').replace(/[^a-z0-9]+/g, ' ').trim();
}

export function matchesText(text, query) {
  const words = normalize(text).split(' ');
  return normalize(query).split(' ').every(term => words.some(word =>
    word.startsWith(term) || (term.length > 3 && term.endsWith('s') && word === term.slice(0, -1))));
}

export function selectDeals(items, category, query, sort) {
  const order = Object.keys(picks);
  const rank = item => order.includes(item.asin) ? order.indexOf(item.asin) : order.length;
  const unique = new Map();
  for (const item of items) {
    if (item.active !== false && item.asin && !unique.has(item.asin)) unique.set(item.asin, item);
  }
  const results = [...unique.values()].filter(item => inCategory(item, category)
    && (!query.trim() || matchesText([item.title, picks[item.asin], item.category, item.asin].join(' '), query)));
  if (sort === 'title') return results.sort((a,b) => (picks[a.asin] || a.title).localeCompare(picks[b.asin] || b.title));
  if (sort === 'new') return results.sort((a,b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  return results.sort((a,b) => rank(a) - rank(b));
}
