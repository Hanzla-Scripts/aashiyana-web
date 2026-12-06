import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, FileText, MessageSquare, Bell, Home, ShieldCheck } from 'lucide-react';
import { homes, rs } from '../data';
import { useStore } from '../store';
import { Badge, Confirm, Empty, Field, Modal, PropertyCard, Tabs, useForm, need, mobile } from '../ui';
import { useLogout } from '../layout';

function NeedLogin() {
  const { setAuth } = useStore();
  return <div className="wrap section"><Empty title="Please log in" text="Log in to see this page." action="Log In" onClick={() => setAuth('login')} /></div>;
}
export const Private = ({ children }) => (useStore().user ? children : <NeedLogin />);

export function Applications() {
  const { applications, update, toast } = useStore();
  const [tab, setTab] = useState('Latest');
  const [view, setView] = useState(null);
  const [ask, setAsk] = useState(false);
  const rows = tab === 'Latest' ? applications.slice(0, 4) : applications;
  const setStatus = (id, status) => update((d) => ({ applications: d.applications.map((a) => (a.id === id ? { ...a, status } : a)) }));
  const withdraw = () => { const { id } = view; setStatus(id, 'Withdrawn'); setView(null); toast('Request withdrawn.', () => setStatus(id, 'Under review')); };
  return (
    <div className="wrap section" style={{ maxWidth: 1100 }}>
      <h1>My applications</h1><p className="muted">Track the rental requests you have sent.</p>
      <Tabs items={['Latest', 'All']} value={tab} onChange={setTab} />
      {!rows.length ? <Empty title="No applications yet" text="Send a request from any property page and track it here." to="/search" action="Browse rentals" /> : (
        <div className="card"><table><thead><tr><th>Property</th><th>Applied on</th><th>Status</th><th>Action</th></tr></thead><tbody>
          {rows.map((a) => { const h = homes.find((x) => x.id === a.home); return (
            <tr key={a.id}><td><div className="row"><img src={h.img} alt="" style={{ width: 52, height: 44, objectFit: 'cover', borderRadius: 8 }} /><div><b>{h.title}</b><br /><span className="muted small">{h.area}, {h.city}</span></div></div></td>
              <td>{a.date}<br /><span className="muted small">Sent to {h.owner}</span></td><td><Badge s={a.status} /></td>
              <td><button className="btn outline sm" onClick={() => setView(a)}>View Details</button></td></tr>); })}
        </tbody></table></div>
      )}
      {view && !ask && (() => { const h = homes.find((x) => x.id === view.home); return (
        <Modal title="Application details" onClose={() => setView(null)}>
          <p><b>{h.title}</b><br />{h.area}, {h.city}<br />{rs(h.price)} / month</p><p>Sent on {view.date} to {h.owner}</p><div><Badge s={view.status} /></div>
          <div className="row"><Link className="btn" to={'/property/' + h.id}>View Property</Link>{view.status === 'Under review' && <button className="btn danger" onClick={() => setAsk(true)}>Withdraw Request</button>}</div>
        </Modal>); })()}
      {ask && <Confirm title="Withdraw request?" text="The owner will no longer see this request." yes="Withdraw" danger onYes={withdraw} onClose={() => setAsk(false)} />}
    </div>
  );
}
export function Saved() {
  const { saved } = useStore();
  const [sort, setSort] = useState('Recently saved');
  let list = [...saved].reverse().map((id) => homes.find((h) => h.id === id));
  if (sort === 'Price: low to high') list.sort((a, b) => a.price - b.price);
  return (
    <div className="wrap section">
      <div className="row between"><div><h1>Saved properties</h1><p className="muted">{list.length} {list.length === 1 ? 'home' : 'homes'} saved to your list</p></div>
        <select className="input" style={{ width: 220 }} aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}><option>Recently saved</option><option>Price: low to high</option></select></div>
      <div style={{ marginTop: 20 }}>{list.length ? <div className="grid g4">{list.map((h) => <PropertyCard key={h.id} h={h} />)}</div>
        : <Empty title="No saved properties yet" text="Tap the heart on any home to keep it here." to="/search" action="Browse rentals" />}</div>
    </div>
  );
}
const notes = [[1, CreditCard, 'Rent payment received', 'Hira Malik paid PKR 85,000 for November.', '2h ago', '/owner/payments'], [2, FileText, 'New application', 'Usman Qureshi applied for your Gulberg III flat.', '5h ago', '/applications'], [3, MessageSquare, 'Complaint updated', 'Your leakage complaint is now in progress.', 'Yesterday', '/tenant/complaints'], [4, Bell, 'Lease reminder', 'Your lease for DHA Phase 6 ends in 45 days.', '2 days ago', '/tenant/property'], [5, Home, 'Listing approved', 'Your listing in Model Town is now live.', '3 days ago', '/owner/properties'], [6, ShieldCheck, 'Account verified', 'Your identity has been verified successfully.', '1 week ago', '/account']];
export function Notifications() {
  const { unread, update } = useStore();
  return (
    <div className="wrap section" style={{ maxWidth: 900 }}>
      <div className="row between"><div><h1>Notifications</h1><p className="muted">Rent, applications and updates in one place</p></div><button className="btn soft" disabled={!unread.length} onClick={() => update(() => ({ unread: [] }))}>Mark all as read</button></div>
      <div className="card" style={{ marginTop: 20, padding: 8 }}>
        {notes.map(([id, I, t, text, when, to]) => (
          <Link key={id} to={to} className="row" style={{ padding: 14, borderBottom: '1px solid var(--border)' }} onClick={() => update((d) => ({ unread: d.unread.filter((x) => x !== id) }))}>
            <span className="icon" style={{ background: 'var(--primary-light)' }}><I size={18} color="#0F6B4F" /></span>
            <div style={{ flex: 1 }}><b>{t}</b><p className="muted small">{text}</p></div>
            <span className="muted small">{when}</span>{unread.includes(id) && <><span className="dot" /><span className="badge warn">New</span></>}
          </Link>
        ))}
      </div>
    </div>
  );
}
export function Account() {
  const { user, update, toast, unread } = useStore();
  const logout = useLogout();
  const [ask, setAsk] = useState(false);
  const [photo, setPhoto] = useState(user.photo || '');
  const start = { name: user.name, phone: user.phone || '', city: user.city || 'Lahore', landline: user.landline || '', whatsapp: user.whatsapp || '', address: user.address || '' };
  const f = useForm(start, { name: need('Enter your name.'), phone: (v) => (v ? mobile(v) : ''), whatsapp: (v) => (v ? mobile(v) : ''), landline: (v) => (!v || /^0\d{8,10}$/.test(v) ? '' : 'Enter a landline number with city code, e.g. 04235000000.') });
  const pick = (e) => { const file = e.target.files[0]; if (!file) return; const r = new FileReader(); r.onload = () => setPhoto(r.result); r.readAsDataURL(file); };
  return (
    <div className="wrap section grid" style={{ gridTemplateColumns: '220px 1fr', maxWidth: 1000, alignItems: 'start' }}>
      <aside className="card" style={{ padding: 10 }}>
        <span className="btn soft block">Profile</span>
        <Link className="btn outline block" style={{ marginTop: 8 }} to="/notifications">Notifications{unread.length ? ` (${unread.length})` : ''}</Link>
        <button className="btn outline block" style={{ marginTop: 8 }} onClick={() => setAsk(true)}>Log Out</button>
      </aside>
      <div className="grid">
        <div className="card row between">
          <div className="row">{photo ? <img src={photo} alt="Profile" className="avatar" /> : <span className="avatar">{user.name.split(' ').map((x) => x[0]).slice(0, 2).join('')}</span>}<div><b>{user.name}</b><p className="muted small">{user.email}</p></div></div>
          <label className="btn outline sm">Change photo<input type="file" accept="image/*" hidden onChange={pick} /></label>
        </div>
        <form className="card grid g2" noValidate onSubmit={f.submit((v) => { update((d) => ({ user: { ...d.user, ...v, photo } })); toast('Changes saved.'); })}>
          <h3 style={{ gridColumn: '1/-1' }}>Personal information</h3>
          <Field label="Name" {...f.bind('name')} />
          <Field label="Email" value={user.email} disabled readOnly />
          <Field label="Mobile" placeholder="03001234567" {...f.bind('phone')} />
          <Field label="Landline" placeholder="04235000000" {...f.bind('landline')} />
          <Field label="WhatsApp" placeholder="03001234567" {...f.bind('whatsapp')} />
          <Field label="City" options={['Lahore', 'Islamabad', 'Karachi', 'Rawalpindi']} {...f.bind('city')} />
          <div style={{ gridColumn: '1/-1' }}><Field label="Address" as="textarea" placeholder="House 12, Street 4, DHA Phase 6, Lahore" {...f.bind('address')} /></div>
          <div className="row" style={{ gridColumn: '1/-1', justifyContent: 'flex-end' }}><button type="button" className="btn outline" onClick={() => { f.setValues(start); setPhoto(user.photo || ''); }}>Cancel</button><button className="btn">Save Changes</button></div>
        </form>
      </div>
      {ask && <Confirm title="Log out?" text="You will need to log in again to see your account." yes="Log Out" onYes={logout} onClose={() => setAsk(false)} />}
    </div>
  );
}
