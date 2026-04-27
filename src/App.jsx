import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, EventsProvider, ThemeProvider, ToastProvider } from './context/AppContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Eager load critical pages
import Home from './pages/Home';
import Login from './pages/Login';

// Lazy load heavy pages
const Events = lazy(() => import('./pages/Events'));
const EventDetails = lazy(() => import('./pages/EventDetails'));
const Dashboard = lazy(() => import('./pages/Dashboard'));

function PageLoader() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 'calc(100vh - 68px)',
      flexDirection: 'column',
      gap: 16,
    }}>
      <div className="spinner" />
      <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>Loading…</span>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <EventsProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="login" element={<Login />} />

                  <Route path="events" element={
                    <Suspense fallback={<PageLoader />}>
                      <Events />
                    </Suspense>
                  } />

                  <Route path="events/:id" element={
                    <Suspense fallback={<PageLoader />}>
                      <EventDetails />
                    </Suspense>
                  } />

                  <Route path="dashboard" element={
                    <ProtectedRoute>
                      <Suspense fallback={<PageLoader />}>
                        <Dashboard />
                      </Suspense>
                    </ProtectedRoute>
                  } />

                  <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </EventsProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
