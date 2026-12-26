import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Construction } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';

/**
 * Clean placeholder route stub for Milestones 3–6 so primary navigation
 * never breaks while keeping Milestone 1–2 scope disciplined.
 */
export function MilestoneStubPage({ title, milestone, description }) {
  return (
    <>
      <Helmet>
        <title>{title} | Dramps Texspare Mfg Co.</title>
        <meta name="description" content={description} />
      </Helmet>
      <section className="bg-surface-muted py-20">
        <Container className="max-w-3xl text-center">
          <div className="rounded-lg border border-slate-200 bg-white px-6 py-12 shadow-card sm:px-10">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy/5 text-steel">
              <Construction className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="mt-4">
              <Badge variant="gold">{milestone}</Badge>
            </div>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {title}
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-secondary sm:text-base">
              {description}
            </p>
            <div className="mt-8">
              <Button to="/" variant="primary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Homepage
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
