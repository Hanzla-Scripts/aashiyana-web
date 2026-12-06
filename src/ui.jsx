import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, Inbox, MapPin, BedDouble, Bath, Ruler } from 'lucide-react';
import { useStore } from './store';
import { rs } from './data';
export function Field({ label, error, as = 'input', options, ...p }) {
  const id = p.name || label;
  const Tag = as;
  return (
    <div className={'field' + (error ? ' bad' : '')}>
      {label && <label htmlFor={id}>{label}</label>}
      {options ? (
        <select id={id} aria-label={label || p.name} {...p}>{options.map((o) => <option key={o} value={/^(Select|Any|All)/.test(o) ? '' : o}>{o}</option>)}</select>
      ) : <Tag id={id} aria-invalid={!!error} aria-label={label || p.placeholder} {...p} />}
      {error && <span className="error" role="alert">{error}</span>}
    </div>
  );
}
/* small form helper: values, errors, validation on submit */
export function useForm(initial, rules) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const bind = (name) => ({
    name, value: values[name], error: errors[name],
    onChange: (e) => { setValues((v) => ({ ...v, [name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })); setErrors((x) => ({ ...x, [name]: '' })); },
  });
  const submit = (done) => (e) => {
    e.preventDefault();
    const found = {};
    Object.entries(rules).forEach(([k, rule]) => { const m = rule(values[k], values); if (m) found[k] = m; });
    setErrors(found);
    if (!Object.keys(found).length) done(values);
  };
  return { values, errors, bind, submit, setValues };
}
export const need = (msg) => (v) => (String(v ?? '').trim() ? '' : msg);
export const email = (v) => (/^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter a valid email, e.g. name@example.com.');
export const mobile = (v) => (/^03\d{9}$/.test(String(v).replace(/[\s-]/g, '')) ? '' : 'Enter an 11-digit mobile number, e.g. 03001234567.');
export const password = (v) => (v.length >= 8 ? '' : 'Password must be at least 8 characters.');
export const money = (v) => (Number(String(v).replace(/,/g, '')) > 0 ? '' : 'Enter an amount above 0, e.g. 85000.');
export function Modal({ title, onClose, children, width }) {
  useEffect(() => {
    const f = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [onClose]);
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} style={{ width }}>
        <button className="icon close" onClick={onClose} aria-label="Close"><X size={18} /></button>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}
export function Confirm({ title, text, yes, danger, onYes, onClose }) {
  return (
    <Modal title={title} onClose={onClose} width={420}>
      <p className="muted">{text}</p>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button className="btn outline" onClick={onClose}>Cancel</button>
        <button className={'btn' + (danger ? ' danger' : '')} onClick={() => { onYes(); onClose(); }}>{yes}</button>
      </div>
    </Modal>
  );
}
export function Empty({ title, text, to, action, onClick, home }) {
  return (
    <div className="empty card">
      <Inbox size={36} color="#0F6B4F" />
      <h3>{title}</h3>
      <p className="muted">{text}</p>
      {to && <Link className="btn" to={to}>{action}</Link>}
      {onClick && <button className="btn" onClick={onClick}>{action}</button>}
      {home && <Link className="btn outline" to="/">Go to Home</Link>}
    </div>
  );
}
const tones = { Paid: 'ok', Approved: 'ok', Resolved: 'ok', Occupied: 'ok', Pending: 'warn', 'Under review': 'warn', 'In progress': 'warn', Vacant: 'warn', Overdue: 'bad', Open: 'bad', Declined: 'bad' };
export const Badge = ({ s }) => <span className={'badge ' + (tones[s] || '')}>{s}</span>;
export const Tabs = ({ items, value, onChange }) => (
  <div className="tabs" role="tablist">{items.map((t) => <button key={t} role="tab" aria-selected={t === value} className={'tab' + (t === value ? ' on' : '')} onClick={() => onChange(t)}>{t}</button>)}</div>
);
export function HeartButton({ id }) {
  const { saved, user, toggleSave } = useStore();
  const on = !!user && saved.includes(id);
  return <button className={'icon heart' + (on ? ' on' : '')} aria-pressed={on} aria-label={on ? 'Remove from saved' : 'Save property'} onClick={() => toggleSave(id)}><Heart size={18} fill={on ? 'currentColor' : 'none'} /></button>;
}
export function PropertyCard({ h }) {
  return (
    <article className="card flush pcard rel">
      <Link to={'/property/' + h.id}><img src={h.img} alt={h.title} /></Link>
      <HeartButton id={h.id} />
      <div className="body">
        <div><span className="price">{rs(h.price)}</span> <span className="muted small">/ month</span></div>
        <strong>{h.title}</strong>
        <p className="muted small row"><MapPin size={14} />{h.area}, {h.city}</p>
        <p className="small row" style={{ gap: 6 }}><BedDouble size={14} aria-label="Bedrooms" />{h.beds} <Bath size={14} aria-label="Bathrooms" />{h.baths} <Ruler size={14} aria-label="Area" />{h.size}</p>
        <div className="row between" style={{ marginTop: 10 }}><span className="small" style={{ color: 'var(--primary)' }}>Available now</span><Link className="btn soft sm" to={'/property/' + h.id}>View Details</Link></div>
      </div>
    </article>
  );
}
