import { useEffect, useState } from 'react';
import { STATIC_SITE_SETTINGS } from '../data/siteConfig';
import { fetchPublicSettings } from '../services/settingsService';

/**
 * Starts immediately with verified contact details from siteConfig.js
 * and seamlessly merges any live updates from the Flask backend (/api/settings/public).
 */
export function useSiteSettings() {
  const [settings, setSettings] = useState(STATIC_SITE_SETTINGS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    fetchPublicSettings()
      .then((data) => {
        if (!active || !data) return;
        setSettings((prev) => {
          const next = { ...prev };
          for (const [key, item] of Object.entries(data)) {
            if (item && item.is_verified && item.value) {
              next[key] = item;
            }
          }
          return next;
        });
      })
      .catch(() => {
        // Keep verified static defaults if backend is unavailable.
      });
    return () => {
      active = false;
    };
  }, []);

  return { settings, loading };
}
