import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Plus, ChevronDown, ChevronUp, LayoutGrid, PlusSquare, Building2, Users, CreditCard, MessageSquareWarning, Home, FileText, Settings, LogOut, ExternalLink } from 'lucide-react';
import logo from './assets/logo.png';
import { useStore } from './store';
import { Confirm } from './ui';
export function useGo() {
  const nav = useNavigate();
  const { guard } = useStore();
  return (to) => guard(() => nav(to));
}
const initials = (n) => n.split(' ').map((x) => x[0]).slice(0, 2).join('').toUpperCase();
function Account() {
  const { user, setAuth } = useStore();
  return user ? <Link to="/account" className="avatar" aria-label="Account settings">{initials(user.name)}</Link> : <button className="btn outline" onClick={() => setAuth('login')}>Log In</button>;
}
export function PublicLayout() {
  const [more, setMore] = useState(false);
  const { pathname } = useLocation();
  const go = useGo();
  useEffect(() => setMore(false), [pathname]);
  const G = ({ to, children }) => <button className={'link' + (pathname === to ? ' active' : '')} onClick={() => go(to)}>{children}</button>;
  const M = ({ to, children, locked }) => <a href={'#' + to} onClick={(e) => { e.preventDefault(); setMore(false); locked ? go(to) : (window.location.hash = to); }}>{children}</a>;
  return (
    <>
      <header className="nav">
        <Link to="/" className="logo"><img src={logo} alt="Aashiyana home" /></Link>
        <G to="/applications">Applications</G><G to="/owner">Owner Portal</G><G to="/tenant">Tenant Portal</G>
        <button className={'link row' + (more ? ' active' : '')} aria-expanded={more} onClick={() => setMore(!more)}>More {more ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</button>
        <span className="spacer" />
        <button className="btn" onClick={() => go('/owner/post')}><Plus size={18} />Add Property</button>
        <Account />
        {more && (
          <nav className="mega">
            <div><h3>Support</h3><M to="/help">Help &amp; Support</M><M to="/about">About Us</M><M to="/contact">Contact Us</M></div>
            <div><h3>Renters</h3><M to="/search">Browse Rentals</M><M to="/saved" locked>Saved Properties</M><M to="/notifications" locked>Notifications</M></div>
            <div><h3>Owners</h3><M to="/owner/post" locked>Post a Listing</M><M to="/owner/properties" locked>Manage Properties</M><M to="/owner/payments" locked>Rent &amp; Payments</M></div>
          </nav>
        )}
      </header>
      <main><Outlet /></main>
      <Footer />
    </>
  );
}
function Footer() {
  const go = useGo();
  const L = ({ to, children }) => <Link to={to}>{children}</Link>;
  const P = ({ to, children }) => <a href={'#' + to} onClick={(e) => { e.preventDefault(); go(to); }}>{children}</a>;
  return (
    <footer className="footer">
      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr' }}>
        <div><img src={logo} alt="Aashiyana" style={{ height: 52 }} /><p className="muted small">Find, rent and belong. Aashiyana connects tenants and owners across Pakistan with verified homes and simple rent management.</p></div>
        <div><strong>Company</strong><L to="/about">About Us</L><L to="/contact">Contact Us</L><L to="/help">Help &amp; Support</L></div>
        <div><strong>Renters</strong><L to="/search">Browse Rentals</L><P to="/applications">My Applications</P><P to="/saved">Saved Properties</P><P to="/tenant">Tenant Portal</P></div>
        <div><strong>Owners</strong><P to="/owner/post">Post a Listing</P><P to="/owner">Owner Portal</P><P to="/owner/properties">Manage Properties</P><P to="/owner/payments">Rent &amp; Payments</P></div>
        <div><strong>Get in touch</strong><p className="small">support@aashiyana.pk<br />+92 300 0000000<br />Lahore, Pakistan</p></div>
      </div>
      <p className="muted small" style={{ textAlign: 'center', marginTop: 24 }}>© 2026 Aashiyana. All rights reserved.</p>
    </footer>
  );
}
const owner = [['/owner', 'Dashboard', LayoutGrid], ['/owner/post', 'Post Listing', PlusSquare], ['/owner/properties', 'Manage Properties', Building2], ['/owner/tenants', 'Manage Tenants', Users], ['/owner/payments', 'Rent & Payments', CreditCard], ['/owner/complaints', 'Complaints', MessageSquareWarning]];
const tenant = [['/tenant', 'Dashboard', LayoutGrid], ['/tenant/property', 'My Property', Home], ['/tenant/payments', 'Rent & Payments', CreditCard], ['/tenant/complaints', 'Complaints', MessageSquareWarning], ['/applications', 'My Applications', FileText]];
export function useLogout() {
  const { update, toast } = useStore();
  const nav = useNavigate();
  return () => { nav('/'); setTimeout(() => { update(() => ({ user: null })); toast('You have been logged out.'); }, 0); };
}
export function PortalLayout({ kind }) {
  const { user, setAuth } = useStore();
  const [ask, setAsk] = useState(false);
  const logout = useLogout();
  if (!user) return <div className="empty" style={{ marginTop: 120 }}><h2>Please log in</h2><p className="muted">This page needs an account.</p><button className="btn" onClick={() => setAuth('login')}>Log In</button><Link to="/">Go to Home</Link></div>;
  return (
    <div className="portal">
      <header className="nav">
        <Link to="/" className="logo"><img src={logo} alt="Aashiyana home" /></Link><span className="spacer" />
        <Link to="/" className="row"><ExternalLink size={16} />Go to Home</Link>
        {kind === 'owner' ? <Link className="btn" to="/owner/post"><Plus size={18} />Add Property</Link> : <Link className="btn" to="/tenant/property">My Property</Link>}
        <Account />
      </header>
      <div className="portal-body">
        <aside className="side">
          {(kind === 'owner' ? owner : tenant).map(([to, label, I]) => <NavLink key={to} to={to} end><I size={18} />{label}</NavLink>)}
          <span className="spacer" />
          <NavLink to="/account"><Settings size={18} />Account Settings</NavLink>
          <button onClick={() => setAsk(true)}><LogOut size={18} />Log Out</button>
        </aside>
        <main><Outlet /></main>
      </div>
      {ask && <Confirm title="Log out?" text="You will need to log in again to open your portal." yes="Log Out" onYes={logout} onClose={() => setAsk(false)} />}
    </div>
  );
}
