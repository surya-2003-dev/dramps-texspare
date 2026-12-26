import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';

export function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Dramps Texspare Mfg Co.</title>
      </Helmet>
      <section className="bg-surface-muted py-24">
        <Container className="max-w-xl text-center">
          <p className="font-mono text-sm font-semibold uppercase tracking-widest text-steel">
            404
          </p>
          <h1 className="mt-2 text-3xl font-bold text-navy">Page Not Found</h1>
          <p className="mt-3 text-base text-ink-secondary">
            The page you requested could not be found. Use the navigation menu or return to our
            homepage.
          </p>
          <div className="mt-8">
            <Button to="/" variant="primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return Home
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
