import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { fetchCurrentAdmin } from '../../services/authService';

export function ProtectedRoute({ children }) {
  const location = useLocation();
  const [state, setState] = useState({ loading: true, admin: null });

  useEffect(() => {
    let active = true;
    fetchCurrentAdmin()
      .then((data) => {
        if (!active) return;
        setState({
          loading: false,
          admin: data?.authenticated ? data.admin : null,
        });
      })
      .catch(() => {
        if (!active) return;
        setState({ loading: false, admin: null });
      });
    return () => {
      active = false;
    };
  }, [location.pathname]);

  if (state.loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-muted text-navy">
        <Loader2 className="h-6 w-6 animate-spin" aria-label="Checking authentication" />
      </div>
    );
  }

  if (!state.admin) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return typeof children === 'function' ? children(state.admin) : children;
}
