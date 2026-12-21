import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { DrovaLogo } from '../components/Brand';
import { UNIVERSITIES, HOSTELS } from '../data/drovaData';

export default function SignupScreen({ onSignup, onGoLogin }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [university, setUniversity] = useState(UNIVERSITIES[0]);
  const [hostel, setHostel] = useState(HOSTELS[0]);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return setError('Full name is required.');
    if (phone.replace(/\D/g, '').length < 10) return setError('Enter a valid 10-digit phone number.');
    if (!email.includes('@')) return setError('Enter a valid email address.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    setError('');
    onSignup({
      name: name.trim(),
      phone: `+91 ${phone.slice(0, 5)} ${phone.slice(5, 10)}`,
      email: email.trim(),
      university,
      hostel,
    });
    return undefined;
  };

  return (
    <div className="auth-page">
      <div className="card" style={{ width: '100%', maxWidth: 480, padding: 26 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <button type="button" className="back-btn" onClick={onGoLogin} aria-label="Back to Login">
            <ArrowLeft size={17} />
          </button>
          <DrovaLogo size="sm" />
          <div style={{ width: 38 }} />
        </div>

        <h1 style={{ fontSize: 24, fontWeight: 800 }}>Create account</h1>
        <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2, marginBottom: 16 }}>
          Join your hostel Drop and save on every delivery.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          <div className="field">
            <label htmlFor="su-n">Full name</label>
            <input id="su-n" className="input" placeholder="Rohan Mehta" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid-2" style={{ gap: 10 }}>
            <div className="field">
              <label htmlFor="su-p">Phone number</label>
              <input id="su-p" className="input" maxLength={10} placeholder="10 digits" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} />
            </div>
            <div className="field">
              <label htmlFor="su-pw">Password</label>
              <input id="su-pw" type="password" className="input" placeholder="Min 6 chars" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="su-e">Email</label>
            <input id="su-e" type="email" className="input" placeholder="you@chitkara.edu.in" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="grid-2" style={{ gap: 10 }}>
            <div className="field">
              <label htmlFor="su-u">College / University</label>
              <select id="su-u" className="select" value={university} onChange={(e) => setUniversity(e.target.value)}>
                {UNIVERSITIES.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="su-h">Hostel / Location</label>
              <select id="su-h" className="select" value={hostel} onChange={(e) => setHostel(e.target.value)}>
                {HOSTELS.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>
          </div>

          {error && <span className="err">{error}</span>}

          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 6 }}>
            Create Account
          </button>

          <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-2)', marginTop: 4 }}>
            Already have an account?{' '}
            <button type="button" style={{ border: 'none', background: 'transparent', color: 'var(--orange)', fontWeight: 700, cursor: 'pointer' }} onClick={onGoLogin}>
              Login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
