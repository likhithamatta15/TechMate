import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';

export default function AuthPage({ mode }) {
  const { signIn } = useAuth();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const isNew = mode === 'register';

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError('');
    try { await signIn(mode, Object.fromEntries(new FormData(e.target))); }
    catch (err) { setError(err.message); setBusy(false); }
  }

  return (
    <div className="auth">
      <section className="hero">
        <h1>Teach one skill. Learn another.</h1>
        <p>Find a classmate and swap what you know, for free.</p>
        <div className="swap" aria-hidden="true">
          <div className="ticket">I can teach<b>React</b></div>
          <span>⇄</span>
          <div className="ticket learn">I want to learn<b>Guitar</b></div>
        </div>
      </section>
      <form onSubmit={submit}>
        <h2>{isNew ? 'Join TechMate' : 'Welcome back'}</h2>
        {isNew && <><label>Name<input name="name" required /></label><label>College<input name="college" required /></label></>}
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" minLength={isNew ? 8 : 1} required /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button disabled={busy}>{busy ? 'Please wait…' : isNew ? 'Create account' : 'Log in'}</button>
        <p><Link to={isNew ? '/login' : '/register'}>{isNew ? 'I already have an account' : 'Create an account'}</Link></p>
      </form>
    </div>
  );
}