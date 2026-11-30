import { getAttribution } from './attribution.mjs';
import { journeyParams } from './visitorTracking.mjs';

export function amazonGoHref(asin, fallbackMedium = 'trend_page') {
  const campaign = getAttribution();
  const params = new URLSearchParams({
    src: 'site',
    utm_medium: fallbackMedium,
    utm_content: asin,
    ...campaign,
    ...journeyParams(),
  });
  return `/go/${asin}?${params.toString()}`;
}
