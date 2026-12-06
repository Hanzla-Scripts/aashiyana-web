import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CreditCard, Home, Users, MessageSquareWarning, Eye, Pencil, Trash2, Plus, Clock, ArrowRight } from 'lucide-react';
import { homes, rs } from '../data';
import { useStore } from '../store';
import { Badge, Confirm, Empty, Field, Modal, Tabs, useForm, need, email, mobile, money } from '../ui';
import { nice } from './public';

export const Page = ({ title, sub, action, children }) => (
  <div className="grid">
    <div className="row between"><div><h1 style={{ fontSize: 30 }}>{title}</h1><p className="muted small">{sub}</p></div>{action}</div>
    {children}
  </div>
);
export const Stat = ({ label, value, note, icon: I }) => (
  <div className="card" style={{ padding: 18 }}><div className="row between"><span className="muted small">{label}</span><I size={20} color="#0F6B4F" /></div><b style={{ fontSize: 28 }}>{value}</b><p className="small" style={{ color: 'var(--primary)' }}>{note}</p></div>
);
export function download(name, lines) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain' }));
  a.download = name; a.click(); URL.revokeObjectURL(a.href);
}
const num = (v) => Number(String(v).replace(/,/g, ''));
const Who = ({ t }) => <div className="row"><span className="avatar">{t.name.split(' ').map((x) => x[0]).slice(0, 2).join('')}</span><div><b>{t.name}</b><br /><span className="muted small">{t.email}</span></div></div>;
const Details = ({ title, rows, onClose }) => (
  <Modal title={title} onClose={onClose}>{rows.map(([k, v]) => <div key={k} className="row between"><span className="muted">{k}</span><b style={{ textAlign: 'right' }}>{v}</b></div>)}</Modal>
);
const payRows = (t) => [['Tenant', t.name], ['Property', t.property], ['Rent', rs(t.rent)], ['Due date', '05 Dec 2026'], ['Status', t.status]];

export function OwnerDashboard() {
  const { user, properties, tenants, complaints } = useStore();
  const [range, setRange] = useState('Monthly');
  const [view, setView] = useState(null);
  const bars = range === 'Monthly' ? [['Jan', 50], ['Feb', 68], ['Mar', 58], ['Apr', 85], ['May', 46], ['Jun', 65], ['Jul', 80], ['Aug', 42], ['Sep', 68], ['Oct', 98], ['Nov', 40], ['Dec', 60]] : [['2023', 55], ['2024', 70], ['2025', 82], ['2026', 96]];
  const open = complaints.filter((c) => c.status !== 'Resolved').length;
  return (
    <Page title={`Welcome back, ${user.name.split(' ')[0]}`} sub="Here is what is happening across your properties today."
      action={<button className="btn outline sm" onClick={() => download('aashiyana-summary.txt', ['Aashiyana owner summary', ...tenants.map((t) => `${t.name}, ${t.property}, ${rs(t.rent)}, ${t.status}`)])}>Download report</button>}>
      <div className="grid g4">
        <Stat label="Rent collected" value="PKR 640,000" note="+8% vs last month" icon={CreditCard} />
        <Stat label="Total properties" value={properties.length} note="In your account" icon={Home} />
        <Stat label="Active tenants" value={tenants.length} note="With a lease" icon={Users} />
        <Stat label="Open complaints" value={open} note="Not resolved yet" icon={MessageSquareWarning} />
      </div>
      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr' }}>
        <div className="card"><div className="row between"><h3>Rent collected</h3><Tabs items={['Monthly', 'Yearly']} value={range} onChange={setRange} /></div>
          <div className="bars">{bars.map(([m, v]) => <div key={m}><i style={{ height: v * 1.5, background: m === 'Oct' || m === '2026' ? 'var(--accent)' : undefined }} />{m}</div>)}</div></div>
        <div className="card"><h3>Recent activity</h3>{[['Hira Malik paid November rent', '2 hours ago'], ['New application for Gulberg III flat', '5 hours ago'], ['Complaint #C-1042 is in progress', 'Yesterday'], ['Lease renewed for DHA Phase 6 unit', '2 days ago']].map(([a, b]) => <p key={a} className="small" style={{ padding: '8px 0' }}><b>{a}</b><br /><span className="muted">{b}</span></p>)}</div>
      </div>
      <div className="card"><div className="row between"><h3>Recent payments</h3><Link className="btn outline sm" to="/owner/payments">View all</Link></div>
        <table><thead><tr><th>Tenant</th><th>Property</th><th>Due date</th><th>Status</th><th>Action</th></tr></thead><tbody>
          {tenants.slice(0, 3).map((t) => <tr key={t.id}><td><Who t={t} /></td><td>{t.property}</td><td>05 Dec 2026</td><td><Badge s={t.status} /></td><td><button className="btn soft sm" onClick={() => setView(t)}>View</button></td></tr>)}
        </tbody></table></div>
      {view && <Details title="Payment details" rows={payRows(view)} onClose={() => setView(null)} />}
    </Page>
  );
}
const steps = ['Basic info', 'Property details', 'Photos', 'Review'];
export function PostListing() {
  const { id } = useParams();
  const { properties, update, toast } = useStore();
  const nav = useNavigate();
  const old = properties.find((p) => p.id === Number(id));
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState([]);
  const start = { title: old?.title || '', type: old?.type || '', city: old?.area.split(', ').pop() || 'Lahore', area: old?.area.split(', ')[0] || '', rent: old ? String(old.rent) : '', deposit: old ? String(old.rent * 2) : '', beds: old ? '3' : '', baths: old ? '2' : '', desc: '', size: '', furnished: 'No' };
  const rules = [
    { title: need('Enter a property title.'), type: need('Choose a property type.'), area: need('Enter the area or locality.'), rent: money, deposit: money, beds: need('Choose bedrooms.'), baths: need('Choose bathrooms.') },
    { size: need('Enter the size, e.g. 10 Marla.') }, {}, {},
  ];
  const f = useForm(start, rules[step]);
  const next = (v) => {
    if (step < 3) return setStep(step + 1);
    const item = { title: v.title, type: v.type, area: `${v.area}, ${v.city}`, rent: num(v.rent) };
    update((d) => ({ properties: old ? d.properties.map((p) => (p.id === old.id ? { ...p, ...item } : p)) : [...d.properties, { id: Date.now(), status: 'Vacant', home: v.type === 'House' ? 2 : 1, ...item }] }));
    toast(old ? 'Changes saved.' : 'Listing published.'); nav('/owner/properties');
  };
  const wide = { gridColumn: '1/-1' };
  return (
    <Page title={old ? 'Edit listing' : 'Post a new listing'} sub="Fill in the details to publish your property.">
      <ol className="row" style={{ listStyle: 'none' }}>{steps.map((s, i) => <li key={s} aria-current={i === step ? 'step' : undefined} className={'badge ' + (i <= step ? 'ok' : '')}>{i + 1}. {s}</li>)}</ol>
      <form className="card grid g2" onSubmit={f.submit(next)} noValidate>
        <h3 style={wide}>{['Basic information', 'Property details', 'Photos', 'Review and publish'][step]}</h3>
        {step === 0 && <>
          <Field label="Property title" placeholder="Modern 3 Bed Apartment" {...f.bind('title')} />
          <Field label="Property type" options={['Select type', 'Apartment', 'House', 'Flat']} {...f.bind('type')} />
          <Field label="City" options={['Lahore', 'Islamabad', 'Karachi', 'Rawalpindi']} {...f.bind('city')} />
          <Field label="Area or locality" placeholder="DHA Phase 6" {...f.bind('area')} />
          <Field label="Monthly rent (PKR)" inputMode="numeric" placeholder="85,000" {...f.bind('rent')} />
          <Field label="Security deposit (PKR)" inputMode="numeric" placeholder="170,000" {...f.bind('deposit')} />
          <Field label="Bedrooms" options={['Select bedrooms', '1', '2', '3', '4', '5']} {...f.bind('beds')} />
          <Field label="Bathrooms" options={['Select bathrooms', '1', '2', '3', '4']} {...f.bind('baths')} />
          <div style={wide}><Field label="Description" as="textarea" placeholder="Describe the property, its features and nearby places" {...f.bind('desc')} /></div>
        </>}
        {step === 1 && <><Field label="Size" placeholder="10 Marla" {...f.bind('size')} /><Field label="Furnished" options={['No', 'Semi', 'Yes']} {...f.bind('furnished')} /></>}
        {step === 2 && <div style={wide}><label className="btn outline">Choose photos<input type="file" accept="image/*" multiple hidden onChange={(e) => setFiles([...e.target.files].map((x) => x.name))} /></label><p className="muted small" style={{ marginTop: 8 }}>{files.length ? files.join(', ') : 'No photos chosen. This demo keeps only the file names.'}</p></div>}
        {step === 3 && <div style={wide}>{[['Title', f.values.title], ['Type', f.values.type], ['Location', `${f.values.area}, ${f.values.city}`], ['Monthly rent', rs(num(f.values.rent))], ['Deposit', rs(num(f.values.deposit))], ['Size', f.values.size], ['Photos', files.length]].map(([k, v]) => <p key={k}><span className="muted">{k}: </span><b>{v}</b></p>)}</div>}
        <div className="row" style={{ ...wide, justifyContent: 'flex-end' }}>
          <button type="button" className="btn outline" onClick={() => (step ? setStep(step - 1) : nav(-1))}>{step ? 'Back' : 'Cancel'}</button>
          <button className="btn">{step < 3 ? 'Next' : old ? 'Save Changes' : 'Publish Listing'} <ArrowRight size={16} /></button>
        </div>
      </form>
    </Page>
  );
}
const Actions = ({ name, view, edit, del }) => (
  <div className="row" style={{ gap: 6 }}>
    <button className="icon" aria-label={'View ' + name} title="View" onClick={view}><Eye size={16} /></button>
    <button className="icon" aria-label={'Edit ' + name} title="Edit" onClick={edit}><Pencil size={16} /></button>
    <button className="icon del" aria-label={'Delete ' + name} title="Delete" onClick={del}><Trash2 size={16} /></button>
  </div>
);
const Filters = ({ q, setQ, placeholder, selects }) => (
  <div className="row">
    <input className="input" aria-label="Search" placeholder={placeholder} value={q} onChange={(e) => setQ(e.target.value)} />
    {selects.map(([value, set, opts]) => <select key={opts[0]} className="input" style={{ width: 200 }} aria-label={opts[0]} value={value} onChange={(e) => set(e.target.value)}>{opts.map((o, i) => <option key={o} value={i ? o : ''}>{o}</option>)}</select>)}
  </div>
);
function useDelete(key) {
  const { update, toast } = useStore();
  return (item) => {
    let before;
    update((d) => { before = d[key]; return { [key]: d[key].filter((x) => x.id !== item.id) }; });
    toast('Record deleted.', () => update(() => ({ [key]: before })));
  };
}
export function ManageProperties() {
  const { properties } = useStore();
  const nav = useNavigate();
  const remove = useDelete('properties');
  const [q, setQ] = useState(''); const [status, setStatus] = useState('');
  const [view, setView] = useState(null); const [del, setDel] = useState(null);
  const rows = properties.filter((p) => (p.title + p.area).toLowerCase().includes(q.toLowerCase()) && (!status || p.status === status));
  return (
    <Page title="Manage properties" sub="View, edit and track every listing." action={<Link className="btn" to="/owner/post"><Plus size={18} />Add Property</Link>}>
      <div className="card grid">
        <Filters q={q} setQ={setQ} placeholder="Search by property name or area" selects={[[status, setStatus, ['All status', 'Occupied', 'Vacant']]]} />
        {!rows.length ? <Empty title="No properties found" text={properties.length ? 'Try another search or status.' : 'Post your first listing to see it here.'} to="/owner/post" action="Add Property" /> : (
          <table><thead><tr><th>Property</th><th>Type</th><th>Monthly rent</th><th>Status</th><th>Actions</th></tr></thead><tbody>
            {rows.map((p) => <tr key={p.id}><td><div className="row"><img src={homes.find((h) => h.id === p.home).img} alt="" style={{ width: 52, height: 44, objectFit: 'cover', borderRadius: 8 }} /><div><b>{p.title}</b><br /><span className="muted small">{p.area}</span></div></div></td><td>{p.type}</td><td>{rs(p.rent)}</td><td><Badge s={p.status} /></td>
              <td><Actions name={p.title} view={() => setView(p)} edit={() => nav('/owner/post/' + p.id)} del={() => setDel(p)} /></td></tr>)}
          </tbody></table>)}
      </div>
      {view && <Details title={view.title} rows={[['Area', view.area], ['Type', view.type], ['Monthly rent', rs(view.rent)], ['Status', view.status]]} onClose={() => setView(null)} />}
      {del && <Confirm title="Delete property?" text="Delete this record? This cannot be undone." yes="Delete" danger onYes={() => remove(del)} onClose={() => setDel(null)} />}
    </Page>
  );
}
export function ManageTenants() {
  const { tenants } = useStore();
  const nav = useNavigate();
  const remove = useDelete('tenants');
  const [q, setQ] = useState(''); const [prop, setProp] = useState(''); const [status, setStatus] = useState('');
  const [view, setView] = useState(null); const [del, setDel] = useState(null);
  const rows = tenants.filter((t) => (t.name + t.email).toLowerCase().includes(q.toLowerCase()) && (!prop || t.property === prop) && (!status || t.status === status));
  return (
    <Page title="Manage tenants" sub="Keep track of tenants, leases and rent status." action={<Link className="btn" to="/owner/tenants/add"><Plus size={18} />Add Tenant</Link>}>
      <div className="card grid">
        <Filters q={q} setQ={setQ} placeholder="Search by tenant name or email" selects={[[prop, setProp, ['All properties', ...new Set(tenants.map((t) => t.property))]], [status, setStatus, ['All status', 'Paid', 'Pending', 'Overdue']]]} />
        {!rows.length ? <Empty title="No tenants found" text={tenants.length ? 'Try another search or filter.' : 'Add your first tenant to see them here.'} to="/owner/tenants/add" action="Add Tenant" /> : (
          <table><thead><tr><th>Tenant</th><th>Property</th><th>Monthly rent</th><th>Status</th><th>Actions</th></tr></thead><tbody>
            {rows.map((t) => <tr key={t.id}><td><Who t={t} /></td><td>{t.property}</td><td>{rs(t.rent)}</td><td><Badge s={t.status} /></td>
              <td><Actions name={t.name} view={() => setView(t)} edit={() => nav('/owner/tenants/edit/' + t.id)} del={() => setDel(t)} /></td></tr>)}
          </tbody></table>)}
      </div>
      {view && <Details title={view.name} rows={[['Email', view.email], ['Mobile', view.mobile], ...payRows(view).slice(1)]} onClose={() => setView(null)} />}
      {del && <Confirm title="Delete tenant?" text="Delete this record? This cannot be undone." yes="Delete" danger onYes={() => remove(del)} onClose={() => setDel(null)} />}
    </Page>
  );
}
export function AddTenant() {
  const { id } = useParams();
  const { tenants, properties, update, toast } = useStore();
  const nav = useNavigate();
  const old = tenants.find((t) => t.id === Number(id));
  const f = useForm({ name: old?.name || '', email: old?.email || '', mobile: old?.mobile || '', property: old?.property || '', start: old?.start || '', end: old?.end || '', rent: old ? String(old.rent) : '', deposit: old?.deposit || (old ? String(old.rent * 2) : '') }, {
    name: need('Enter the tenant’s full name.'), email, mobile, property: need('Choose a property.'),
    start: need('Choose the lease start date.'),
    end: (v, all) => (!v ? 'Choose the lease end date.' : v <= all.start ? 'Lease end must be after the start date.' : ''),
    rent: money, deposit: money,
  });
  const save = (v) => {
    const item = { ...v, rent: num(v.rent) };
    update((d) => ({ tenants: old ? d.tenants.map((t) => (t.id === old.id ? { ...t, ...item } : t)) : [...d.tenants, { id: Date.now(), status: 'Pending', ...item }] }));
    toast(old ? 'Changes saved.' : 'Tenant saved.'); nav('/owner/tenants');
  };
  return (
    <Page title={old ? 'Edit tenant' : 'Add tenant'} sub="Add the tenant and lease details.">
      <form className="card grid g2" onSubmit={f.submit(save)} noValidate>
        <h3 style={{ gridColumn: '1/-1' }}>Tenant details</h3>
        <Field label="Full name" placeholder="Hira Malik" {...f.bind('name')} />
        <Field label="Email address" placeholder="hira.malik@example.com" {...f.bind('email')} />
        <Field label="Mobile number" placeholder="03001234567" {...f.bind('mobile')} />
        <Field label="Property" options={['Select a property', ...new Set([...properties.map((p) => p.title), ...(old ? [old.property] : [])])]} {...f.bind('property')} />
        <Field label="Lease start date" type="date" {...f.bind('start')} />
        <Field label="Lease end date" type="date" {...f.bind('end')} />
        <Field label="Monthly rent (PKR)" inputMode="numeric" placeholder="85,000" {...f.bind('rent')} />
        <Field label="Security deposit (PKR)" inputMode="numeric" placeholder="170,000" {...f.bind('deposit')} />
        <div className="row" style={{ gridColumn: '1/-1', justifyContent: 'flex-end' }}><Link className="btn outline" to="/owner/tenants">Cancel</Link><button className="btn">Save Tenant</button></div>
      </form>
    </Page>
  );
}
export function OwnerPayments() {
  const { tenants } = useStore();
  const [tab, setTab] = useState('All'); const [view, setView] = useState(null);
  const rows = tenants.filter((t) => tab === 'All' || (tab === 'Received' ? t.status === 'Paid' : t.status !== 'Paid'));
  const sum = (s) => rs(tenants.filter((t) => t.status === s).reduce((a, t) => a + t.rent, 0));
  return (
    <Page title="Rent and payments" sub="Follow every payment from your tenants.">
      <Tabs items={['All', 'Received', 'Pending']} value={tab} onChange={setTab} />
      <div className="grid g3"><Stat label="Collected (this month)" value={sum('Paid')} note="Marked as paid" icon={CreditCard} /><Stat label="Pending" value={sum('Pending')} note="Not due yet" icon={Clock} /><Stat label="Overdue" value={sum('Overdue')} note="Past the due date" icon={MessageSquareWarning} /></div>
      <div className="card"><div className="row between"><h3>Payment history</h3><button className="btn outline sm" onClick={() => download('payments.csv', ['Tenant,Property,Amount,Status', ...rows.map((t) => [t.name, t.property, t.rent, t.status].join(','))])}>Export</button></div>
        {!rows.length ? <Empty title="No payments here" text="Payments will show once you add tenants." /> : (
          <table><thead><tr><th>Tenant</th><th>Property</th><th>Due date</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>
            {rows.map((t) => <tr key={t.id}><td><Who t={t} /></td><td>{t.property}</td><td>05 Dec 2026</td><td>{rs(t.rent)}</td><td><Badge s={t.status} /></td><td><button className="btn soft sm" onClick={() => setView(t)}>View</button></td></tr>)}
          </tbody></table>)}
      </div>
      {view && <Details title="Payment details" rows={payRows(view)} onClose={() => setView(null)} />}
    </Page>
  );
}
export function ComplaintView({ c, onClose, children }) {
  return (
    <Modal title={`Complaint #${c.id}`} onClose={onClose}>
      <b>{c.issue}</b><p className="muted">{c.details}</p><p className="small">Reported by {c.tenant} on {c.date}</p><div><Badge s={c.status} /></div>{children}
    </Modal>
  );
}
export const useComplaintStatus = () => {
  const { update } = useStore();
  return (id, status) => update((d) => ({ complaints: d.complaints.map((c) => (c.id === id ? { ...c, status } : c)) }));
};
export function OwnerComplaints() {
  const { complaints, toast } = useStore();
  const setStatus = useComplaintStatus();
  const [tab, setTab] = useState('All'); const [q, setQ] = useState('');
  const [view, setView] = useState(null); const [done, setDone] = useState(null);
  const rows = complaints.filter((c) => (tab === 'All' || c.status === tab) && (c.issue + c.tenant + c.id).toLowerCase().includes(q.toLowerCase()));
  const resolve = () => { const { id, status } = done; setStatus(id, 'Resolved'); toast('Complaint marked as resolved.', () => setStatus(id, status)); };
  return (
    <Page title="Complaints" sub="Review and resolve requests from your tenants.">
      <Tabs items={['All', 'Open', 'In progress', 'Resolved']} value={tab} onChange={setTab} />
      <div className="card grid">
        <input className="input" aria-label="Search complaints" placeholder="Search by issue, tenant or ID" value={q} onChange={(e) => setQ(e.target.value)} />
        {!rows.length ? <Empty title="No complaints here" text="Nothing matches this tab or search." /> : (
          <table><thead><tr><th>ID</th><th>Issue</th><th>Tenant</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>
            {rows.map((c) => <tr key={c.id}><td>#{c.id}</td><td><b>{c.issue}</b></td><td>{c.tenant}</td><td>{c.date}</td><td><Badge s={c.status} /></td>
              <td><div className="row"><button className="btn soft sm" onClick={() => setView(c)}>View</button>{c.status !== 'Resolved' && <button className="btn sm" onClick={() => setDone(c)}>Resolve</button>}</div></td></tr>)}
          </tbody></table>)}
      </div>
      {view && <ComplaintView c={view} onClose={() => setView(null)} />}
      {done && <Confirm title="Resolve complaint?" text="Mark this complaint as resolved?" yes="Resolve" onYes={resolve} onClose={() => setDone(null)} />}
    </Page>
  );
}
export { nice };
