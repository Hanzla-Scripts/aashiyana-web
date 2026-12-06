import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Clock, Home, MessageSquareWarning, Plus, ArrowRight } from 'lucide-react';
import { homes, rs } from '../data';
import { useStore } from '../store';
import { Badge, Confirm, Empty, Field, Modal, Tabs, useForm, need } from '../ui';
import { Page, Stat, download, ComplaintView, useComplaintStatus } from './owner';
import { nice } from './public';

const rented = [{ home: 1, lease: '01 Jan 2026 to 31 Dec 2026', status: 'Active lease' }, { home: 4, lease: '01 Jan 2024 to 31 Dec 2025', status: 'Past lease' }];
const ME = 'Hira Malik';
function PayBanner() {
  const { paid, update, toast } = useStore();
  const [ask, setAsk] = useState(false);
  const pay = () => { update((d) => ({ paid: true, payments: [{ id: Date.now(), month: 'December 2026', date: nice(new Date()), amount: 85000 }, ...d.payments], tenants: d.tenants.map((t) => (t.name === ME ? { ...t, status: 'Paid' } : t)) })); toast('Payment successful.'); };
  return (
    <div className="card row between" style={{ background: 'var(--primary-light)' }}>
      <div><p className="small">{paid ? 'December rent is paid. Next payment due 05 Jan 2027' : 'Next rent payment due 05 Dec 2026'}</p><b style={{ fontSize: 28 }}>PKR 85,000</b><p className="muted small">Modern 3 Bed Apartment, DHA Phase 6, Lahore</p></div>
      <button className="btn" disabled={paid} onClick={() => setAsk(true)}>{paid ? 'Paid' : <>Pay Now <ArrowRight size={16} /></>}</button>
      {ask && <Confirm title="Confirm payment" text="Pay PKR 85,000 for Modern 3 Bed Apartment? (Demo only: no real money is moved.)" yes="Pay Now" onYes={pay} onClose={() => setAsk(false)} />}
    </div>
  );
}
function History({ rows }) {
  return (
    <div className="card"><h3>Payment history</h3>
      {!rows.length ? <Empty title="No payments yet" text="Your receipts will appear here." /> : (
        <table><thead><tr><th>Date</th><th>Description</th><th>Amount</th><th>Status</th><th>Receipt</th></tr></thead><tbody>
          {rows.map((p) => <tr key={p.id}><td>{p.date}</td><td>Rent for {p.month}</td><td>{rs(p.amount)}</td><td><Badge s="Paid" /></td><td><button className="btn soft sm" onClick={() => download(`receipt-${p.month.replace(' ', '-')}.txt`, ['Aashiyana demo receipt', `Month: ${p.month}`, `Paid on: ${p.date}`, `Amount: ${rs(p.amount)}`])}>Receipt</button></td></tr>)}
        </tbody></table>)}
    </div>
  );
}
export function TenantDashboard() {
  const { user, payments, complaints, paid } = useStore();
  const open = complaints.filter((c) => c.tenant === ME && c.status !== 'Resolved').length;
  return (
    <Page title={`Welcome back, ${user.name.split(' ')[0]}`} sub="Your rent, property and requests at a glance.">
      <div className="grid g4"><Stat label="Monthly rent" value="PKR 85,000" note="Due on the 5th" icon={CreditCard} /><Stat label="Next due" value={paid ? '05 Jan' : '05 Dec'} note={paid ? 'December is paid' : 'Not paid yet'} icon={Clock} /><Stat label="Security deposit" value="PKR 170,000" note="Held by owner" icon={Home} /><Stat label="Open complaints" value={open} note="Not resolved yet" icon={MessageSquareWarning} /></div>
      <div className="row between"><h3>My property</h3><Link className="btn outline sm" to="/tenant/property">View all</Link></div>
      <div className="grid g2">{rented.map((r) => { const h = homes.find((x) => x.id === r.home); return <div key={r.home} className="card row"><img src={h.img} alt="" style={{ width: 120, height: 90, objectFit: 'cover', borderRadius: 10 }} /><div><b>{h.title}</b><p className="muted small">{h.area}, {h.city}</p><Link className="btn outline sm" to={'/property/' + h.id}>View Details</Link></div></div>; })}</div>
      <PayBanner />
      <History rows={payments.slice(0, 3)} />
    </Page>
  );
}
export function MyProperty() {
  return (
    <Page title="My property" sub="Details of the homes you are renting or have rented.">
      {rented.map((r) => { const h = homes.find((x) => x.id === r.home); return (
        <div key={r.home} className="card row" style={{ alignItems: 'flex-start' }}><img src={h.img} alt="" style={{ width: 220, height: 140, objectFit: 'cover', borderRadius: 12 }} />
          <div style={{ flex: 1 }}><h3>{h.title}</h3><p className="muted small">{h.area}, {h.city}</p><p>Lease: {r.lease}</p><p className="muted small">Landlord: {h.owner}</p></div>
          <div style={{ textAlign: 'right' }}><span className={'badge ' + (r.status === 'Active lease' ? 'ok' : '')}>{r.status}</span><br /><br /><Link className="btn outline sm" to={'/property/' + h.id}>View Details</Link></div></div>); })}
    </Page>
  );
}
export function TenantPayments() {
  const { payments } = useStore();
  const [tab, setTab] = useState('Overview');
  return (
    <Page title="Rent and payments" sub="Pay your rent and download receipts.">
      <Tabs items={['Overview', 'History']} value={tab} onChange={setTab} />
      {tab === 'Overview' && <PayBanner />}
      <History rows={tab === 'Overview' ? payments.slice(0, 3) : payments} />
    </Page>
  );
}
function NewComplaint({ onClose }) {
  const { update, toast } = useStore();
  const f = useForm({ issue: '', details: '' }, { issue: need('Enter a short subject.'), details: need('Describe the problem.') });
  const send = (v) => {
    update((d) => ({ complaints: [{ id: 'C-' + (1043 + d.complaints.filter((c) => Number(c.id.slice(2)) > 1042).length), tenant: ME, date: nice(new Date()), status: 'Open', ...v }, ...d.complaints] }));
    toast('Complaint sent to your owner.'); onClose();
  };
  return (
    <Modal title="New complaint" onClose={onClose}>
      <form className="grid" onSubmit={f.submit(send)} noValidate>
        <Field label="Subject" placeholder="Water leakage in kitchen" {...f.bind('issue')} />
        <Field label="Details" as="textarea" placeholder="What is wrong and since when?" {...f.bind('details')} />
        <div className="row" style={{ justifyContent: 'flex-end' }}><button type="button" className="btn outline" onClick={onClose}>Cancel</button><button className="btn">Send Complaint</button></div>
      </form>
    </Modal>
  );
}
export function TenantComplaints() {
  const { complaints, toast } = useStore();
  const setStatus = useComplaintStatus();
  const [tab, setTab] = useState('All'); const [add, setAdd] = useState(false); const [view, setView] = useState(null);
  const rows = complaints.filter((c) => c.tenant === ME && (tab === 'All' || c.status === tab));
  return (
    <Page title="Complaints" sub="Raise and track maintenance requests." action={<button className="btn" onClick={() => setAdd(true)}><Plus size={18} />New Complaint</button>}>
      <Tabs items={['All', 'Open', 'In progress', 'Resolved']} value={tab} onChange={setTab} />
      <div className="card">
        {!rows.length ? <Empty title="No complaints here" text="If something needs fixing, tell your owner." action="New Complaint" onClick={() => setAdd(true)} /> : (
          <table><thead><tr><th>ID</th><th>Subject</th><th>Property</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>
            {rows.map((c) => <tr key={c.id}><td>#{c.id}</td><td><b>{c.issue}</b><br /><span className="muted small">Reported to Ahmed Raza</span></td><td>DHA Phase 6</td><td>{c.date}</td><td><Badge s={c.status} /></td><td><button className="btn soft sm" onClick={() => setView(c)}>View</button></td></tr>)}
          </tbody></table>)}
      </div>
      {add && <NewComplaint onClose={() => setAdd(false)} />}
      {view && <ComplaintView c={view} onClose={() => setView(null)}>
        {view.status === 'Resolved' && <button className="btn outline" onClick={() => { setStatus(view.id, 'Open'); setView(null); toast('Complaint reopened.'); }}>Reopen complaint</button>}
      </ComplaintView>}
    </Page>
  );
}
