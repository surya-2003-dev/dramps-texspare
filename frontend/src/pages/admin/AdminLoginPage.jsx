import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Loader2, Lock } from 'lucide-react';
import { BrandLogo } from '../../components/layout/BrandLogo';
import { Button } from '../../components/common/Button';
import { FormField } from '../../components/common/FormField';
import { loginAdmin } from '../../services/authService';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/admin';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!username.trim() || !password) {
      setError('Please enter your username and password.');
      return;
    }

    setSubmitting(true);
    try {
      await loginAdmin(username.trim(), password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err?.message || 'Invalid credentials. Access denied.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Helmet>
        <title>Admin Login | Dramps Texspare Mfg Co.</title>
      </Helmet>

      <div className="flex min-h-screen flex-col items-center justify-center bg-navy px-4 py-12">
        <div className="mb-8">
          <BrandLogo inverted />
        </div>

        <div className="w-full max-w-md rounded-lg border border-white/10 bg-white p-6 shadow-xl sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-navy/5 text-navy">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-lg font-bold text-navy">Administrator Sign In</h1>
              <p className="text-xs text-ink-muted">Protected management interface</p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <FormField id="admin-username" label="Username" required>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-navy focus:border-steel focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </FormField>

            <FormField id="admin-password" label="Password" required>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-navy focus:border-steel focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </FormField>

            <Button type="submit" variant="primary" disabled={submitting} className="w-full">
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Signing in…
                </>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>

          <div className="mt-6 border-t border-slate-100 pt-4 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-steel hover:text-navy"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Return to public website
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
