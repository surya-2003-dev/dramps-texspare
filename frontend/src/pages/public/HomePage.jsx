import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useOutletContext } from 'react-router-dom';
import { HeroSection } from '../../components/home/HeroSection';
import { CompanyIntro } from '../../components/home/CompanyIntro';
import { CategoryGrid } from '../../components/home/CategoryGrid';
import { WhyChooseUs } from '../../components/home/WhyChooseUs';
import { EnquiryCTA } from '../../components/home/EnquiryCTA';
import { STATIC_PRODUCT_LIST } from '../../data/siteConfig';
import { fetchCategories } from '../../services/categoryService';
import { VERIFIED_COMPANY } from '../../utils/constants';

export function HomePage() {
  const { settings } = useOutletContext() || {};
  const [categories, setCategories] = useState(STATIC_PRODUCT_LIST);
  const categoriesLoading = false;

  useEffect(() => {
    let active = true;
    fetchCategories()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setCategories(data);
        }
      })
      .catch(() => {
        // Keep static verified list if backend is offline.
      });
    return () => {
      active = false;
    };
  }, []);

  // Verified-only JSON-LD structured data (NFR-06).
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: VERIFIED_COMPANY.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '771 Choodikotta',
      addressLocality: 'Mahe',
      postalCode: '673310',
      addressRegion: 'Kerala',
      addressCountry: 'IN',
    },
    ...(settings?.phone?.is_verified && settings.phone.value
      ? { telephone: settings.phone.value }
      : {}),
    ...(settings?.email?.is_verified && settings.email.value
      ? { email: settings.email.value }
      : {}),
  };

  return (
    <>
      <Helmet>
        <title>Dramps Texspare Mfg Co. | Textile Machinery Spares & Industrial Supplies</title>
        <meta
          name="description"
          content="Dramps Texspare Mfg Co., 771 Choodikotta, Mahe – 673310, Kerala, India. Textile machinery spare parts, industrial packaging supplies, and Polygrip adhesives."
        />
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      </Helmet>

      <HeroSection />
      <CompanyIntro />
      <CategoryGrid categories={categories} loading={categoriesLoading} />
      <WhyChooseUs />
      <EnquiryCTA settings={settings} />
    </>
  );
}
