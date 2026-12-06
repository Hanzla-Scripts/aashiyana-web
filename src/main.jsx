import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-600.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
import '@fontsource/plus-jakarta-sans/latin-800.css';
import './styles.css';
import { StoreProvider, useStore } from './store';
import { PublicLayout, PortalLayout } from './layout';
import { Empty } from './ui';
import AuthModal from './pages/auth';
import { Home, Search, Details } from './pages/public';
import { Applications, Saved, Notifications, Account, Private } from './pages/account';
import { Help, About, Contact } from './pages/info';
import { OwnerDashboard, PostListing, ManageProperties, ManageTenants, AddTenant, OwnerPayments, OwnerComplaints } from './pages/owner';
import { TenantDashboard, MyProperty, TenantPayments, TenantComplaints } from './pages/tenant';

/* app-wide states: offline banner, session expired, toasts */
function Shell() {
  const { toasts, dismiss, update, setAuth, toast } = useStore();
  const { pathname, search } = useLocation();
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const f = () => setOnline(navigator.onLine);
    window.addEventListener('online', f); window.addEventListener('offline', f);
    return () => { window.removeEventListener('online', f); window.removeEventListener('offline', f); };
  }, []);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  const state = new URLSearchParams(search).get('state');
  useEffect(() => {
    if (state === 'expired') { update(() => ({ user: null })); setAuth('login'); toast('You were logged out for your safety. Please log in again.'); }
  }, [state]); // eslint-disable-line
  return (
    <>
      {(!online || state === 'offline') && <div className="offline" role="alert">No internet. Check your connection and try again. <button className="btn sm outline" onClick={() => window.location.reload()}>Try again</button></div>}
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/property/:id" element={<Details />} />
          <Route path="/applications" element={<Private><Applications /></Private>} />
          <Route path="/saved" element={<Private><Saved /></Private>} />
          <Route path="/notifications" element={<Private><Notifications /></Private>} />
          <Route path="/account" element={<Private><Account /></Private>} />
          <Route path="/help" element={<Help />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div className="wrap section"><Empty title="Page not found" text="Check the address, or go back to the home page." to="/" action="Go to Home" /></div>} />
        </Route>
        <Route element={<PortalLayout kind="owner" />}>
          <Route path="/owner" element={<OwnerDashboard />} />
          <Route path="/owner/post" element={<PostListing />} />
          <Route path="/owner/post/:id" element={<PostListing key="edit" />} />
          <Route path="/owner/properties" element={<ManageProperties />} />
          <Route path="/owner/tenants" element={<ManageTenants />} />
          <Route path="/owner/tenants/add" element={<AddTenant />} />
          <Route path="/owner/tenants/edit/:id" element={<AddTenant key="edit" />} />
          <Route path="/owner/payments" element={<OwnerPayments />} />
          <Route path="/owner/complaints" element={<OwnerComplaints />} />
        </Route>
        <Route element={<PortalLayout kind="tenant" />}>
          <Route path="/tenant" element={<TenantDashboard />} />
          <Route path="/tenant/property" element={<MyProperty />} />
          <Route path="/tenant/payments" element={<TenantPayments />} />
          <Route path="/tenant/complaints" element={<TenantComplaints />} />
        </Route>
      </Routes>
      <AuthModal />
      <div className="toasts" aria-live="polite">
        {toasts.map((t) => <div className="toast" key={t.id}>{t.text}{t.undo && <button onClick={() => { t.undo(); dismiss(t.id); }}>Undo</button>}</div>)}
      </div>
    </>
  );
}
createRoot(document.getElementById('root')).render(<StrictMode><HashRouter><StoreProvider><Shell /></StoreProvider></HashRouter></StrictMode>);
