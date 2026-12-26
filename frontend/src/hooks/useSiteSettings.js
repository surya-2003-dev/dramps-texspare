import { useEffect, useState } from 'react';
import { fetchPublicSettings } from '../services/settingsService';
import { VERIFIED_COMPANY } from '../utils/constants';

const DEFAULT_SETTINGS = {
  company_name: { value: VERIFIED_COMPANY.name, is_verified: true },
  business_type: { value: VERIFIED_COMPANY.businessType, is_verified: true },
  address: { value: VERIFIED_COMPANY.address, is_verified: true },
  phone: { value: null, is_verified: false },
  whatsapp_number: { value: null, is_verified: false },
  email: { value: null, is_verified: false },
  map_embed_url: { value: null, is_verified: false },
  whatsapp_default_message: {
    value: 'Hello Dramps Texspare Mfg Co., I would like to enquire about your products.',
    is_verified: true,
  },
};

export function useSiteSettings() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchPublicSettings()
      .then((data) => {
        if (active && data && Object.keys(data).length > 0) {
          setSettings((prev) => ({ ...prev, ...data }));
        }
      })
      .catch(() => {
        // Keep strictly verified defaults if API is unavailable.
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { settings, loading };
}
