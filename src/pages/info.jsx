import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, User, CreditCard, ClipboardList, ChevronDown, ChevronUp, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { useStore } from '../store';
import { Empty, Field, useForm, need, email, mobile } from '../ui';
import helphero from '../assets/helphero.jpg'; import keys from '../assets/keys.jpg'; import mapstrip from '../assets/mapstrip.jpg';

const faqs = [['Getting started', 'How do I apply for a rental home?', 'Open any listing, fill in Make a request and press Submit Request. The owner will review it and you can follow the status in My Applications.'], ['Rent and payments', 'How do I pay my monthly rent?', 'Open the Tenant Portal, go to Rent & Payments and press Pay Now.'], ['Listings and owners', 'Can I list more than one property?', 'Yes. Use Post Listing for each property and manage them all in Manage Properties.'], ['Account and profile', 'How do I raise a maintenance complaint?', 'Open the Tenant Portal, go to Complaints and press New Complaint.']];
export function Help() {
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const [open, setOpen] = useState(0);
  const list = faqs.filter(([t, q, a]) => (!topic || t === topic) && (q + a).toLowerCase().includes(query.toLowerCase()));
  const reset = () => { setText(''); setQuery(''); setTopic(''); };
  return (
    <>
      <section className="hero light" style={{ backgroundImage: `url(${helphero})` }}>
        <h1>How can we help you?</h1><p className="muted">Search our help center or browse the topics below.</p>
        <form className="row" style={{ maxWidth: 640, margin: '16px auto 0' }} onSubmit={(e) => { e.preventDefault(); setQuery(text); setTopic(''); }}>
          <input className="input" aria-label="Search help" placeholder="Search for articles, guides and FAQs" value={text} onChange={(e) => setText(e.target.value)} /><button className="btn">Search</button>
        </form>
      </section>
      <div className="wrap section" style={{ maxWidth: 1000 }}>
        <h2>Browse by topic</h2>
        <div className="grid g4" style={{ margin: '16px 0 32px' }}>{[[Home, 'Getting started', 'Learn how to search, apply and move in'], [User, 'Account and profile', 'Manage your details, security and alerts'], [CreditCard, 'Rent and payments', 'Pay rent, download receipts and track dues'], [ClipboardList, 'Listings and owners', 'Post a listing and manage tenants and complaints']].map(([I, t, p]) => (
          <button key={t} className="card" aria-pressed={topic === t} style={{ cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', background: topic === t ? 'var(--primary-light)' : '#fff' }} onClick={() => setTopic(topic === t ? '' : t)}><I color="#0F6B4F" /><br /><b>{t}</b><p className="muted small">{p}</p></button>))}</div>
        <h2>Frequently asked questions</h2>
        <div className="grid" style={{ gap: 10, marginTop: 16 }}>
          {!list.length && <Empty title="No answers found" text="Try other words, or contact our support team." action="Show all questions" onClick={reset} />}
          {list.map(([, q, a]) => { const i = faqs.findIndex((x) => x[1] === q); const on = open === i; return (
            <div key={q} className="card" style={{ padding: 16, borderColor: on ? 'var(--primary)' : undefined }}>
              <button aria-expanded={on} className="row between" style={{ width: '100%', border: 0, background: 'none', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600, fontSize: 16 }} onClick={() => setOpen(on ? -1 : i)}>{q}{on ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</button>
              {on && <p className="muted" style={{ marginTop: 8 }}>{a}</p>}
            </div>); })}
        </div>
        <div className="card row between" style={{ background: 'var(--warm)', marginTop: 24 }}><div><b>Still need help?</b><p className="muted small">Our support team replies within one business day.</p></div><Link className="btn" to="/contact">Contact Support <ArrowRight size={16} /></Link></div>
      </div>
    </>
  );
}
export function About() {
  return (
    <>
      <section className="hero light" style={{ backgroundImage: `url(${helphero})` }}><h1>About Aashiyana</h1><p>Making renting simple, transparent and fair for every family in Pakistan.</p></section>
      <div className="wrap section" style={{ maxWidth: 1100 }}>
        <div className="grid g2" style={{ alignItems: 'center' }}>
          <img src={keys} alt="A house key being handed over" style={{ borderRadius: 16 }} />
          <div><h2>Our story</h2><p className="muted">Aashiyana started with a simple idea: finding and managing a home should not mean endless phone calls and paperwork. We bring verified listings, owners and tenants together on one platform.</p><p className="muted">From searching and applying to paying rent and raising maintenance requests, every step happens in one place.</p><Link className="btn" style={{ marginTop: 14 }} to="/search">Explore Properties <ArrowRight size={16} /></Link></div>
        </div>
        <div className="grid g4" style={{ margin: '32px 0' }}>{[['12K+', 'Verified listings'], ['4,500+', 'Property owners'], ['30+', 'Cities covered'], ['98%', 'On-time rent collection']].map(([n, l]) => <div key={l} className="card" style={{ background: 'var(--warm)', textAlign: 'center' }}><b style={{ fontSize: 28, color: 'var(--primary-dark)' }}>{n}</b><p className="muted small">{l}</p></div>)}</div>
        <h2>Meet the team</h2>
        <div className="grid g4" style={{ marginTop: 16 }}>{[['Hanzla Khurram', 'Founder and CEO'], ['Abdullah Tahir', 'Head of Product'], ['Abu Huraira', 'Head of Operations'], ['Hassan Raza', 'Lead Engineer']].map(([n, r]) => <div key={n} className="card row"><span className="avatar">{n.split(' ').map((x) => x[0]).join('')}</span><div><b>{n}</b><p className="muted small">{r}</p></div></div>)}</div>
      </div>
    </>
  );
}
export function Contact() {
  const { toast } = useStore();
  const start = { name: '', mail: '', phone: '', subject: '', msg: '' };
  const f = useForm(start, { name: need('Enter your full name.'), mail: email, phone: mobile, subject: need('Choose a subject.'), msg: need('Write your message.') });
  return (
    <div className="wrap section" style={{ maxWidth: 1100 }}>
      <h1>Contact us</h1><p className="muted">We usually reply within one business day.</p>
      <div className="grid" style={{ gridTemplateColumns: '1fr 320px', marginTop: 20, alignItems: 'start' }}>
        <form className="card grid g2" noValidate onSubmit={f.submit(() => { f.setValues(start); toast('Message sent. We usually reply within one business day.'); })}>
          <h3 style={{ gridColumn: '1/-1' }}>Send us a message</h3>
          <Field label="Full name" placeholder="Ahmed Khan" {...f.bind('name')} />
          <Field label="Email address" placeholder="you@example.com" {...f.bind('mail')} />
          <Field label="Phone number" placeholder="03001234567" {...f.bind('phone')} />
          <Field label="Subject" options={['Select a subject', 'Account', 'Payments', 'Listing', 'Other']} {...f.bind('subject')} />
          <div style={{ gridColumn: '1/-1' }}><Field label="Message" as="textarea" placeholder="How can we help you?" {...f.bind('msg')} /></div>
          <div style={{ gridColumn: '1/-1', textAlign: 'right' }}><button className="btn">Send Message <ArrowRight size={16} /></button></div>
        </form>
        <aside className="grid">
          {[[Phone, 'Call us', '+92 300 0000000'], [Mail, 'Email us', 'support@aashiyana.pk'], [MapPin, 'Visit us', 'Lahore, Pakistan']].map(([I, t, v]) => <div key={t} className="card"><I color="#0F6B4F" /><br /><b>{t}</b><p className="muted small">{v}</p></div>)}
          <img src={mapstrip} alt="Map of our area" style={{ borderRadius: 16, width: '100%', height: 100, objectFit: 'cover' }} />
        </aside>
      </div>
      <div className="card row between" style={{ background: 'var(--warm)', marginTop: 24 }}><div><b>Looking for quick answers?</b><p className="muted small">Browse the help center for guides and FAQs.</p></div><Link className="btn outline" to="/help">Visit Help Center</Link></div>
    </div>
  );
}
