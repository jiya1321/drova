import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DrovaLogo } from '../components/Brand';
import SafeImg from '../components/SafeImg';
import { DEMO_USER } from '../data/drovaData';

export default function LoginScreen({ onLogin, onDemoLogin, onGoSignup, onToast }) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Enter a valid 10-digit phone number.');
      return;
    }
    if (password.length < 4) {
      setError('Enter your password (min 4 characters for demo).');
      return;
    }
    setError('');
    onLogin({
      ...DEMO_USER,
      phone: `+91 ${digits.slice(0, 5)} ${digits.slice(5, 10)}`,
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <div className="auth-photo">
          <SafeImg src="/images/bright-biryani.jpg" alt="Fresh Indian hostel meals" />
          <div style={{ position: 'absolute', top: 16, left: 16, background: 'var(--card)', padding: '7px 12px', borderRadius: 10, boxShadow: 'var(--shadow-sm)' }}>
            <DrovaLogo size="sm" />
          </div>
          <span className="concept-chip" style={{ position: 'absolute', top: 18, right: 16, background: 'var(--card)' }}>
            Concept prototype
          </span>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.025em' }}>Welcome back</h1>
            <p style={{ fontSize: 13.5, color: 'var(--text-2)', marginTop: 4 }}>
              One Drop. Better Deals. Together.
            </p>
          </div>

          <div className="field">
            <label htmlFor="li-phone">Phone number</label>
            <input
              id="li-phone"
              type="tel"
              className="input"
              maxLength={10}
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value.replace(/\D/g, ''));
                setError('');
              }}
            />
          </div>

          <div className="field">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label htmlFor="li-pass">Password</label>
              <button
                type="button"
                style={{ border: 'none', background: 'transparent', color: 'var(--orange)', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                onClick={() => onToast('Demo reset link simulated — tap Demo Student below!')}
              >
                Forgot password?
              </button>
            </div>
            <input
              id="li-pass"
              type="password"
              className="input"
              placeholder="Enter password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
            />
          </div>

          {error && <span className="err">{error}</span>}

          <button type="submit" className="btn btn-primary btn-full">Login</button>

          <button type="button" className="btn btn-soft btn-full" onClick={onDemoLogin}>
            <span style={{ width: 18, height: 18, borderRadius: '50%', background: '#4285F4', color: '#fff', fontSize: 11, fontWeight: 800, display: 'grid', placeItems: 'center' }}>G</span>
            Continue with Google (Demo)
          </button>

          <button type="button" className="btn btn-outline btn-full" onClick={onDemoLogin}>
            Continue as Demo Student <ArrowRight size={16} />
          </button>

          <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-2)' }}>
            New to DROVA?{' '}
            <button type="button" style={{ border: 'none', background: 'transparent', color: 'var(--orange)', fontWeight: 700, cursor: 'pointer' }} onClick={onGoSignup}>
              Create account
            </button>
          </p>

          <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--muted)' }}>
            Simulated demo login • No real OTP or credentials required
          </p>
        </form>
      </div>
    </div>
  );
}
