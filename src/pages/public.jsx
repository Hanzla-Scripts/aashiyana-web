import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Home as HomeIcon, User, CreditCard, ArrowRight, Check, MapPin, BedDouble, Bath, Ruler, Building2 } from 'lucide-react';
import { homes, rs } from '../data';
import { useStore } from '../store';
import { Field, useForm, need, mobile, Empty, PropertyCard, HeartButton } from '../ui';
import { useGo } from '../layout';
import hero from '../assets/hero.jpg';
import lahore from '../assets/lahore.jpg'; import islamabad from '../assets/islamabad.jpg';
import karachi from '../assets/karachi.jpg'; import rawalpindi from '../assets/rawalpindi.jpg';
import mapstrip from '../assets/mapstrip.jpg'; import room from '../assets/room.jpg'; import kitchen from '../assets/kitchen.jpg';

const budgets = { 'Any budget': 0, 'Up to 60,000': 60000, 'Up to 100,000': 100000, 'Up to 150,000': 150000 };
function SearchBar({ initial }) {
  const nav = useNavigate();
  const [q, setQ] = useState({ city: 'Lahore', location: '', type: 'Homes', beds: 'Any', price: 'Any budget', ...initial });
  const set = (k) => ({ name: k, value: q[k], onChange: (e) => setQ({ ...q, [k]: e.target.value }) });
  return (
    <form className="searchbar" onSubmit={(e) => { e.preventDefault(); nav('/search?' + new URLSearchParams(q)); }}>
      <Field label="City" options={['Lahore', 'Islamabad', 'Karachi', 'Rawalpindi']} {...set('city')} />
      <Field label="Location" placeholder="Area, society or landmark" {...set('location')} />
      <Field label="Property Type" options={['Homes', 'House', 'Apartment']} {...set('type')} />
      <Field label="Beds" options={['Any', '2', '3', '4', '5']} {...set('beds')} />
      <Field label="Price (PKR)" options={Object.keys(budgets)} {...set('price')} />
      <button className="btn" style={{ alignSelf: 'end' }}>Search</button>
    </form>
  );
}
export function Home() {
  const go = useGo();
  const nav = useNavigate();
  return (
    <>
      <section className="hero" style={{ backgroundImage: `url(${hero})`, minHeight: 520 }}>
        <h1 style={{ fontSize: 64, lineHeight: '76px', fontWeight: 800 }}>Find your <span style={{ color: 'var(--accent)' }}>Aashiyana</span></h1>
        <p style={{ fontSize: 18, textShadow: '0 1px 6px #13201B99' }}>Browse verified homes for rent across Pakistan — one place for owners and tenants.</p>
        <SearchBar />
        <div className="row between" style={{ background: 'var(--primary-dark)', borderRadius: 14, padding: '14px 20px', maxWidth: 1100, margin: '12px auto 0', textAlign: 'left' }}>
          <div className="row"><span className="icon" style={{ background: 'var(--accent)', border: 0 }}><Building2 size={18} /></span><div><strong>Aashiyana Portals</strong><p className="small">Owners collect rent &amp; manage tenants. Tenants apply, pay and track requests.</p></div></div>
          <div className="row"><button className="btn accent" onClick={() => go('/owner')}>Owner Portal <ArrowRight size={16} /></button><button className="btn" onClick={() => go('/tenant')}>Tenant Portal <ArrowRight size={16} /></button></div>
        </div>
      </section>
      <section className="wrap section">
        <h2>Homes for rent near you</h2><p className="muted">Verified listings from trusted owners across Pakistan</p>
        <div className="grid g4" style={{ marginTop: 20 }}>
          {homes.slice(0, 6).map((h) => <PropertyCard key={h.id} h={h} />)}
          <div className="grid" style={{ gridColumn: 'span 2' }}>
            <div className="card row between" style={{ background: 'var(--primary-dark)', color: '#fff' }}><div><h3>Own a property?</h3><p className="small">List it in minutes and manage tenants, rent and complaints from one dashboard.</p></div><button className="btn accent" onClick={() => go('/owner/post')}>Post a Listing <ArrowRight size={16} /></button></div>
            <div className="card row between" style={{ background: 'var(--primary-light)' }}><div><h3>Looking for a home?</h3><p className="small">Apply online, pay rent and track every request in your Tenant Portal.</p></div><Link className="btn" to="/search">Explore Rentals <ArrowRight size={16} /></Link></div>
          </div>
        </div>
      </section>
      <section style={{ background: 'var(--warm)', borderRadius: 20, margin: '0 16px', padding: '40px 0', textAlign: 'center' }}>
        <h2>How Aashiyana works</h2><p className="muted">From search to keys in hand in three simple steps</p>
        <div className="wrap grid g3" style={{ marginTop: 20, textAlign: 'left' }}>
          {[[HomeIcon, 'Search and shortlist', 'Filter by city, budget and bedrooms, then save the homes you like.'], [User, 'Apply online', 'Send a request, share your details and track the application status.'], [CreditCard, 'Move in and pay rent', 'Sign, pay securely and raise maintenance requests from your portal.']].map(([I, t, p]) => <div className="card" key={t}><I color="#0F6B4F" /><h3>{t}</h3><p className="muted small">{p}</p></div>)}
        </div>
      </section>
      <section className="wrap section">
        <h2>Browse by city</h2><p className="muted">Find rentals in the places people love to live</p>
        <div className="grid g4" style={{ marginTop: 20 }}>
          {[['Lahore', lahore, '4,200+'], ['Islamabad', islamabad, '2,800+'], ['Karachi', karachi, '3,500+'], ['Rawalpindi', rawalpindi, '1,200+']].map(([c, img, n]) => (
            <button key={c} onClick={() => nav('/search?city=' + c)} style={{ border: 0, borderRadius: 16, overflow: 'hidden', cursor: 'pointer', position: 'relative', padding: 0, height: 160 }}>
              <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <span style={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent 30%, #13201BCC)', color: '#fff', textAlign: 'left', padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', fontFamily: 'inherit' }}><b style={{ fontSize: 22 }}>{c}</b>{n} homes</span>
            </button>
          ))}
        </div>
      </section>
      <section className="wrap section">
        <h2>Loved by tenants and owners</h2><p className="muted">Real stories from people using Aashiyana every day</p>
        <div className="grid g3" style={{ marginTop: 20 }}>
          {[['I applied for a flat on Sunday and got my approval in two days. Paying rent from the portal is so easy.', 'Hira Malik', 'Tenant, Lahore'], ['I finally see rent, tenants and complaints in one place. No more notebooks and phone calls.', 'Usman Qureshi', 'Property owner, Islamabad'], ['Raising a maintenance request took a minute and I could track it until it was fixed.', 'Ayesha Siddiqui', 'Tenant, Karachi']].map(([q, n, r]) => <div className="card" key={n}><p>{q}</p><p style={{ marginTop: 12 }}><strong>{n}</strong><br /><span className="muted small">{r}</span></p></div>)}
        </div>
      </section>
      <section className="wrap card row between" style={{ background: 'var(--primary-dark)', color: '#fff' }}>
        <div><h2>Ready to find your Aashiyana?</h2><p className="small">Join thousands of tenants and owners managing homes the easy way.</p></div>
        <div className="row"><Link className="btn accent" to="/search">Browse Rentals <ArrowRight size={16} /></Link><button className="btn" onClick={() => go('/owner/post')}>Post a Listing</button></div>
      </section>
    </>
  );
}
const blank = { types: [], features: [] };
export function Search() {
  const [params, setParams] = useSearchParams();
  const [picked, setPicked] = useState(blank);
  const [applied, setApplied] = useState(blank);
  const [sort, setSort] = useState('Newest first');
  const [loading, setLoading] = useState(true);
  const [map, setMap] = useState(false);
  const key = params.toString();
  useEffect(() => { setLoading(true); const t = setTimeout(() => setLoading(false), params.get('state') === 'loading' ? 60000 : 500); return () => clearTimeout(t); }, [key]); // eslint-disable-line
  const city = params.get('city') || 'Lahore';
  const loc = (params.get('location') || '').toLowerCase();
  const type = params.get('type'); const beds = Number(params.get('beds')) || 0; const max = budgets[params.get('price')] || 0;
  let list = homes.filter((h) => h.city === city
    && (!loc || (h.title + h.area).toLowerCase().includes(loc))
    && (!type || type === 'Homes' || h.type === type)
    && h.beds >= beds && (!max || h.price <= max)
    && (!applied.types.length || applied.types.includes(h.type))
    && applied.features.every((f) => h.features.includes(f)));
  if (sort === 'Price: low to high') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'Price: high to low') list = [...list].sort((a, b) => b.price - a.price);
  const toggle = (k, v) => setPicked((p) => ({ ...p, [k]: p[k].includes(v) ? p[k].filter((x) => x !== v) : [...p[k], v] }));
  const clear = () => { setPicked(blank); setApplied(blank); setParams({ city }); };
  const Box = ({ k, v }) => <label className="check"><input type="checkbox" checked={picked[k].includes(v)} onChange={() => toggle(k, v)} />{v}</label>;
  return (
    <>
      <section className="hero light" style={{ backgroundImage: `url(${hero})`, backgroundPosition: 'bottom', padding: '4px 24px 28px' }}><SearchBar key={key} initial={Object.fromEntries([...params].filter(([k]) => k !== 'state'))} /></section>
      <div className="wrap section grid" style={{ gridTemplateColumns: '260px 1fr', alignItems: 'start' }}>
        <aside className="grid">
          <button className="card flush" style={{ cursor: 'pointer', height: 150, background: `url(${mapstrip}) center/cover` }} onClick={() => setMap(!map)}><span className="btn outline sm">{map ? 'Show List' : 'Show on Map'}</span></button>
          <div className="card">
            <div className="row between"><h3>Filter by</h3><button className="btn soft sm" onClick={clear}>Clear all</button></div>
            <p className="muted small">Property type</p>{['House', 'Apartment', 'Upper portion', 'Lower portion'].map((v) => <Box key={v} k="types" v={v} />)}
            <p className="muted small" style={{ marginTop: 10 }}>Features</p>{['Furnished', 'Parking', 'Pet friendly', 'Backup power'].map((v) => <Box key={v} k="features" v={v} />)}
            <button className="btn block" style={{ marginTop: 12 }} onClick={() => setApplied(picked)}>Apply Filters</button>
          </div>
        </aside>
        <section className="grid">
          <div className="row between">
            <div><h2>Homes for rent in {city}</h2><p className="muted small" aria-live="polite">{loading ? 'Searching…' : `${list.length} ${list.length === 1 ? 'property' : 'properties'} found`}</p></div>
            <select className="input" style={{ width: 200 }} aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>{['Newest first', 'Price: low to high', 'Price: high to low'].map((o) => <option key={o}>{o}</option>)}</select>
          </div>
          {params.get('state') === 'error' ? <Empty home title="Something went wrong" text="Something went wrong on our side. Please try again in a few minutes." action="Try again" onClick={() => setParams({ city })} />
            : loading ? [1, 2, 3].map((i) => <div key={i} className="skeleton" />)
              : map ? <div className="map" style={{ background: `url(${mapstrip}) center/cover` }}>{list.map((h, i) => <Link key={h.id} to={'/property/' + h.id}><span style={{ left: 40 + (i % 3) * 230, top: 50 + Math.floor(i / 3) * 90 + i * 15 }}>{rs(h.price)} · {h.area}</span></Link>)}</div>
                : !list.length ? <Empty title="No homes match your search" text="Try another city or remove some filters." action="Clear filters" onClick={clear} />
                  : list.map((h) => (
                    <article key={h.id} className="card flush rel" style={{ display: 'grid', gridTemplateColumns: '260px 1fr' }}>
                      <Link to={'/property/' + h.id}><img src={h.img} alt={h.title} style={{ width: 260, height: '100%', minHeight: 180, objectFit: 'cover' }} /></Link>
                      <HeartButton id={h.id} />
                      <div style={{ padding: 18 }}>
                        <h3>{h.title}</h3><p className="muted small row"><MapPin size={14} />{h.area}, {h.city}</p>
                        <p className="small row"><BedDouble size={14} />{h.beds} Beds <Bath size={14} />{h.baths} Baths <Ruler size={14} />{h.size}</p>
                        <p className="muted small">{h.features.join(' · ')}</p>
                        <div className="row between"><span><span className="price">{rs(h.price)}</span> <span className="muted small">/ month</span></span><Link className="btn sm" to={'/property/' + h.id}>Details</Link></div>
                      </div>
                    </article>
                  ))}
        </section>
      </div>
    </>
  );
}
const today = () => new Date().toLocaleDateString('en-CA');
export const nice = (d) => new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
export function Details() {
  const { id } = useParams();
  const h = homes.find((x) => x.id === Number(id));
  const { user, guard, update, toast, applications } = useStore();
  const nav = useNavigate();
  const [photo, setPhoto] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); setPhoto(null); }, [id]);
  const f = useForm({ name: user?.name || '', phone: '', date: '', msg: '', agree: false }, {
    name: need('Enter your full name.'), phone: mobile,
    date: (v) => (!v ? 'Choose a move-in date.' : v < today() ? 'Move-in date must be today or later.' : ''),
    agree: (v) => (v ? '' : 'Please agree to be contacted before sending.'),
  });
  if (!h) return <div className="wrap section"><Empty title="Property not found" text="This listing may have been removed." to="/search" action="Browse rentals" /></div>;
  const send = () => guard(() => {
    update(() => ({ applications: [{ id: Date.now(), home: h.id, date: nice(new Date()), status: 'Under review' }, ...applications] }));
    nav('/applications'); toast('Request sent. The owner usually replies within 24 hours.');
  });
  const photos = [h.img, room, kitchen];
  return (
    <div className="wrap section">
      <p className="muted small"><Link to="/">Home</Link> / <Link to={'/search?city=' + h.city}>{h.city}</Link> / {h.area}</p>
      <div className="grid" style={{ gridTemplateColumns: '1fr 340px', alignItems: 'start' }}>
        <div className="grid">
          <div className="row between"><div><h1>{h.title}</h1><p className="muted row"><MapPin size={16} />{h.area}, {h.city}</p></div><div style={{ textAlign: 'right' }}><span className="price" style={{ fontSize: 28 }}>{rs(h.price)}</span> <span className="muted">/ month</span><br /><span className="badge ok">Available now</span></div></div>
          <img src={photo || h.img} alt={h.title} style={{ width: '100%', height: 420, objectFit: 'cover', borderRadius: 16 }} />
          <div className="grid g3">{photos.map((p, i) => <button key={i} onClick={() => setPhoto(p)} aria-label={'Show photo ' + (i + 1)} style={{ border: (photo || h.img) === p ? '3px solid var(--primary)' : '3px solid transparent', borderRadius: 14, padding: 0, cursor: 'pointer', overflow: 'hidden' }}><img src={p} alt="" style={{ width: '100%', height: 110, objectFit: 'cover' }} /></button>)}</div>
          <h2>Overview</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(6,1fr)', gap: 10 }}>{[['Type', h.type], ['Bedrooms', h.beds], ['Bathrooms', h.baths], ['Area', h.size], ['Furnished', h.features.includes('Furnished') ? 'Yes' : 'Semi'], ['Parking', h.features.includes('Parking') ? '2 cars' : 'Street']].map(([k, v]) => <div key={k} style={{ background: 'var(--warm)', borderRadius: 12, padding: 12 }}><span className="muted small">{k}</span><br /><b>{v}</b></div>)}</div>
          <h2>Description</h2><p className="muted">A bright, well-maintained home in {h.area}, {h.city}. The open-plan living area connects to a modern kitchen, bedrooms have attached bathrooms, and schools, markets and parks are within a short drive.</p>
          <h2>Features and amenities</h2>
          <div className="grid g4" style={{ gap: 8 }}>{['Central air conditioning', 'Backup power', 'Gas and electricity', 'Secure parking', 'Lift', '24/7 security', 'Servant quarter', 'Near school and park', 'Fiber internet', 'CCTV cameras', 'Balcony', 'Kitchen appliances'].map((x) => <span key={x} className="row small"><Check size={16} color="#0F6B4F" />{x}</span>)}</div>
        </div>
        <aside className="grid" style={{ position: 'sticky', top: 96 }}>
          <form className="card grid" style={{ gap: 12 }} onSubmit={f.submit(send)} noValidate>
            <span className="price">{rs(h.price)} <span className="muted small">/ month</span></span>
            <h3>Make a request</h3><p className="muted small">Send a request to the owner. They usually reply within 24 hours.</p>
            <Field label="Full name" placeholder="Ahmed Khan" {...f.bind('name')} />
            <Field label="Mobile number" placeholder="03001234567" {...f.bind('phone')} />
            <Field label="Preferred move-in date" type="date" min={today()} {...f.bind('date')} />
            <Field label="Message" as="textarea" placeholder="Tell the owner a little about yourself" {...f.bind('msg')} />
            <label className="check small"><input type="checkbox" checked={f.values.agree} onChange={f.bind('agree').onChange} />I agree to be contacted about this property</label>
            {f.errors.agree && <span className="error" role="alert">{f.errors.agree}</span>}
            <button className="btn block">Submit Request</button>
          </form>
          <div className="card row" style={{ background: 'var(--primary-light)' }}><span className="avatar">{h.owner.split(' ').map((x) => x[0]).join('')}</span><div><b>Listed by {h.owner}</b><p className="muted small">Verified owner</p></div></div>
        </aside>
      </div>
    </div>
  );
}
