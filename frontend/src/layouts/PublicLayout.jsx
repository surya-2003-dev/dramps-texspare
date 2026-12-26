import { Outlet } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { WhatsAppButton } from '../components/layout/WhatsAppButton';
import { useSiteSettings } from '../hooks/useSiteSettings';

export function PublicLayout() {
  const { settings } = useSiteSettings();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        <Outlet context={{ settings }} />
      </main>
      <Footer settings={settings} />
      <WhatsAppButton
        variant="floating"
        whatsappSetting={settings?.whatsapp_number}
        message={settings?.whatsapp_default_message?.value}
      />
    </div>
  );
}
