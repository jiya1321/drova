import React, { useState } from 'react';
import { ArrowLeft, LogOut, RotateCcw, RefreshCcw } from 'lucide-react';
import { HOSTELS } from '../data/drovaData';

export default function ProfileScreen({
  user,
  onUpdateUser,
  theme,
  onToggleTheme,
  budget,
  onBudgetChange,
  ordersCount,
  onNavigate,
  onReplayIntro,
  onResetDemo,
  onLogout,
  onBack,
  onToast,
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [hostel, setHostel] = useState(user.hostel);
  const [notifs, setNotifs] = useState(true);
  const [dietPref, setDietPref] = useState('Vegetarian');
  const [privacyHide, setPrivacyHide] = useState(false);

  const saveEdit = (e) => {
    e.preventDefault();
    onUpdateUser({ name: name.trim() || user.name, hostel });
    setEditing(false);
    onToast('Profile updated!');
  };

  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Profile &amp; Settings</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>{user.university} • {user.hostel}</p>
          </div>
        </div>
      </div>

      <div className="split-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div className="avatar-sm" style={{ width: 64, height: 64, fontSize: 24 }}>
              {(user.name || 'R')[0].toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 20, fontWeight: 800 }}>{user.name}</div>
              <div style={{ fontSize: 13, color: 'var(--text-2)' }}>{user.university} • {user.hostel}, Floor {user.floor}</div>
              <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{user.phone} • Wallet ₹{user.wallet}</div>
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditing((v) => !v)}>
              {editing ? 'Cancel' : 'Edit profile'}
            </button>
          </div>

          {editing && (
            <form className="card" onSubmit={saveEdit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="field">
                <label>Name</label>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="field">
                <label>Hostel / Block</label>
                <select className="select" value={hostel} onChange={(e) => setHostel(e.target.value)}>
                  {HOSTELS.map((h) => <option key={h} value={h}>{h}</option>)}
                </select>
              </div>
              <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>Save changes</button>
            </form>
          )}

          <div className="card">
            <h2 style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>Shortcuts</h2>
            <div className="grid-3">
              <button type="button" className="btn btn-soft btn-full" onClick={() => onNavigate('orders')}>My Orders ({ordersCount})</button>
              <button type="button" className="btn btn-soft btn-full" onClick={() => onNavigate('rewards')}>Rewards</button>
              <button type="button" className="btn btn-soft btn-full" onClick={() => onNavigate('refer')}>Refer &amp; Earn</button>
            </div>
          </div>

          <div className="card">
            <h2 style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>Saved addresses</h2>
            <div className="row-line">
              <div><div style={{ fontWeight: 700, fontSize: 14 }}>{user.hostel} (Default)</div><div style={{ fontSize: 12, color: 'var(--muted)' }}>{user.university} • Floor {user.floor}, Room {user.room}</div></div>
              <span className="pill pill-green">Default</span>
            </div>
          </div>
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <h2 style={{ fontSize: 16, fontWeight: 800, marginBottom: 6 }}>Settings</h2>
            <div className="row-line">
              <div><div style={{ fontWeight: 700, fontSize: 13.5 }}>Dark mode</div><div style={{ fontSize: 11.5, color: 'var(--muted)' }}>Switch warm cream / dark</div></div>
              <button type="button" role="switch" aria-checked={theme === 'dark'} className={`switch ${theme === 'dark' ? 'on' : ''}`} onClick={onToggleTheme}><span className="switch-knob" /></button>
            </div>
            <div className="row-line">
              <div><div style={{ fontWeight: 700, fontSize: 13.5 }}>Notifications</div><div style={{ fontSize: 11.5, color: 'var(--muted)' }}>Drop &amp; Mess Radar alerts</div></div>
              <button type="button" role="switch" aria-checked={notifs} className={`switch ${notifs ? 'on' : ''}`} onClick={() => setNotifs((v) => !v)}><span className="switch-knob" /></button>
            </div>
            <div className="row-line">
              <div><div style={{ fontWeight: 700, fontSize: 13.5 }}>Privacy mode</div><div style={{ fontSize: 11.5, color: 'var(--muted)' }}>Hide room on leaderboard</div></div>
              <button type="button" role="switch" aria-checked={privacyHide} className={`switch ${privacyHide ? 'on' : ''}`} onClick={() => setPrivacyHide((v) => !v)}><span className="switch-knob" /></button>
            </div>
            <div className="field" style={{ marginTop: 10 }}>
              <label>Dietary preference</label>
              <select className="select" value={dietPref} onChange={(e) => setDietPref(e.target.value)}>
                {['Vegetarian', 'Jain', 'Egg', 'Non-vegetarian'].map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="field" style={{ marginTop: 10 }}>
              <label>Daily budget preference (₹{budget})</label>
              <input type="range" min={80} max={250} step={10} value={budget} onChange={(e) => onBudgetChange(Number(e.target.value))} style={{ accentColor: '#fc8019' }} />
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button type="button" className="btn btn-soft btn-full" onClick={onReplayIntro}><RotateCcw size={15} /> Replay Splash Intro</button>
            <button type="button" className="btn btn-outline btn-full" onClick={onResetDemo}><RefreshCcw size={15} /> Reset Demo Data</button>
            <button type="button" className="btn btn-full" style={{ background: 'var(--red-tint)', color: 'var(--red)' }} onClick={onLogout}><LogOut size={15} /> Logout</button>
          </div>
        </aside>
      </div>
    </div>
  );
}
