import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { Modal, Field, Tabs, useForm, need, email, mobile, password } from '../ui';
export default function AuthModal() {
  const { auth, setAuth, update, toast } = useStore();
  if (!auth) return null;
  const close = () => setAuth(null);
  const done = (name, mail) => { update(() => ({ user: { name, email: mail } })); close(); toast('Welcome, ' + name.split(' ')[0] + '.'); };
  return auth === 'login' ? <Login close={close} done={done} setAuth={setAuth} toast={toast} /> : <Signup close={close} done={done} setAuth={setAuth} toast={toast} />;
}
const Social = ({ toast }) => (
  <div className="grid g2">{['Google', 'Facebook'].map((n) => <button type="button" key={n} className="btn outline" onClick={() => toast(n + ' sign-in needs a back end. Please use email in this demo.')}>{n}</button>)}</div>
);
function Login({ close, done, setAuth, toast }) {
  const [failed, setFailed] = useState('');
  const f = useForm({ id: '', pass: '', remember: true }, {
    id: (v) => (/^\S+@\S+\.\S+$/.test(v) || /^03\d{9}$/.test(v) ? '' : 'Enter a valid email or mobile number, e.g. 03001234567.'),
    pass: password,
  });
  const send = f.submit((v) => {
    if (v.id === 'demo@aashiyana.pk' && v.pass !== 'demo1234') return setFailed('Wrong email or password. Please try again.');
    done('Ahmed Khan', v.id);
  });
  return (
    <Modal title="Log in to Aashiyana" onClose={close}>
      <p className="muted">Enter your details to access your account.</p>
      {failed && <p className="error" role="alert">{failed}</p>}
      <form className="grid" onSubmit={send} noValidate>
        <Field label="Email or mobile number" placeholder="you@example.com" {...f.bind('id')} />
        <Field label="Password" type="password" placeholder="Enter your password" {...f.bind('pass')} />
        <div className="row between">
          <label className="check"><input type="checkbox" checked={f.values.remember} {...{ onChange: f.bind('remember').onChange }} />Remember me</label>
          <button type="button" className="btn soft sm" onClick={() => toast('Password reset needs a back end. It is not part of this demo.')}>Forgot password?</button>
        </div>
        <button className="btn block">Log In</button>
      </form>
      <Social toast={toast} />
      <p className="small">New to Aashiyana? <button className="btn soft sm" onClick={() => setAuth('signup')}>Sign Up</button></p>
      <p className="muted small">Demo account: demo@aashiyana.pk / demo1234</p>
    </Modal>
  );
}
function Signup({ close, done, setAuth, toast }) {
  const nav = useNavigate();
  const [role, setRole] = useState("I'm a Tenant");
  const f = useForm({ name: '', mail: '', phone: '', pass: '', terms: false }, {
    name: need('Enter your full name.'), mail: email, phone: mobile, pass: password,
    terms: (v) => (v ? '' : 'Please accept the terms to continue.'),
  });
  return (
    <Modal title="Create your account" onClose={close} width={520}>
      <Tabs items={["I'm a Tenant", "I'm an Owner"]} value={role} onChange={setRole} />
      <form className="grid" onSubmit={f.submit((v) => { done(v.name, v.mail); nav('/'); })} noValidate>
        <Field label="Full name" placeholder="Ahmed Khan" {...f.bind('name')} />
        <Field label="Email address" placeholder="you@example.com" {...f.bind('mail')} />
        <Field label="Mobile number" placeholder="03001234567" {...f.bind('phone')} />
        <Field label="Password" type="password" placeholder="Create a password" {...f.bind('pass')} />
        <label className="check"><input type="checkbox" checked={f.values.terms} onChange={f.bind('terms').onChange} />I agree to the Terms of Service and Privacy Policy</label>
        {f.errors.terms && <span className="error">{f.errors.terms}</span>}
        <button className="btn block">Create Account</button>
      </form>
      <Social toast={toast} />
      <p className="small">Already have an account? <button className="btn soft sm" onClick={() => setAuth('login')}>Log In</button></p>
    </Modal>
  );
}
