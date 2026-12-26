import { STATIC_SITE_SETTINGS } from '../data/siteConfig';

export function useSiteSettings() {
  return { settings: STATIC_SITE_SETTINGS, loading: false };
}
