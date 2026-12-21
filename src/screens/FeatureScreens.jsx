import React, { useMemo, useState } from 'react';
import {
  MapPin,
  Copy,
  Share2,
  CheckCircle2,
  Heart,
  Shield,
  Send,
  Sparkles,
  UserPlus,
  Utensils,
} from 'lucide-react';
import SubHeader from '../components/SubHeader';
import AddButton from '../components/AddButton';
import {
  DEMO_USER,
  MESS_MENU_DATA,
  MESS_WEEKLY_REPORT,
  ALL_DISHES,
  DIET_FILTERS,
  CAPTAIN_ROSTER,
  FRIENDS,
  DEMO_ACTIVE_PASS,
} from '../data/drovaData';

function QrSvg({ code }) {
  const size = 21;
  const grid = useMemo(() => {
    let seed = 0;
    for (let i = 0; i < code.length; i += 1) seed = (seed * 31 + code.charCodeAt(i)) % 999983;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const g = Array.from({ length: size }, () => Array(size).fill(false));
    const finder = (r0, c0) => {
      for (let r = 0; r < 7; r += 1) {
        for (let c = 0; c < 7; c += 1) {
          g[r0 + r][c0 + c] = r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
        }
      }
    };
    finder(0, 0);
    finder(0, size - 7);
    finder(size - 7, 0);
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if ((r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8)) continue;
        g[r][c] = r === 6 || c === 6 ? (r + c) % 2 === 0 : rand() > 0.48;
      }
    }
    return g;
  }, [code]);

  return (
    <svg width="164" height="164" viewBox={`0 0 ${size} ${size}`} aria-label={`QR for ${code}`}>
      <rect width={size} height={size} fill="#fff" />
      {grid.map((row, r) =>
        row.map((on, c) =>
          on ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" rx="0.15" fill="#1C1C1C" /> : null
        )
      )}
    </svg>
  );
}

export function MessRadarPage({ messRatings, onRateMess, onBack, onGoBroke, budget = 150 }) {
  return (
    <div className="page-fade">
      <SubHeader title="Mess Radar" subtitle="Block C tonight • Rate any dish for +10 pts" onBack={onBack} />
      <div className="sub-grid-2">
        <div className="card">
          {MESS_MENU_DATA.map((d) => {
            const pick = messRatings[d.id];
            return (
              <div key={d.id} className="mess-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--bg-page)', display: 'grid', placeItems: 'center' }}>
                    <Utensils size={16} color="#535665" />
                  </span>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700 }}>{d.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      {d.rating} ★ • {d.votes + (pick ? 1 : 0)} votes
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 7 }}>
                  <button type="button" className={`rate-chip ${pick === 'skip' ? 'selected' : ''}`} onClick={() => onRateMess(d.id, 'skip')}>
                    💀 Skip
                  </button>
                  <button type="button" className={`rate-chip ${pick === 'ok' ? 'selected' : ''}`} onClick={() => onRateMess(d.id, 'ok')}>
                    👍 Good
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="card" style={{ borderLeft: '5px solid var(--red)' }}>
          <div style={{ fontSize: 28 }} className="skull-wobble">💀</div>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>Mess looks bad tonight</h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 6, lineHeight: 1.5 }}>
            74% of Block C rated Tinda sabzi below 2.5★. Join the Dinner Drop before 8:15 PM to save on delivery.
          </p>
          <button type="button" className="btn-orange btn-full" style={{ marginTop: 16 }} onClick={onGoBroke}>
            Under Rs {budget}, no regrets
          </button>
        </aside>
      </div>
    </div>
  );
}

export function BrokeModePage({ budget, onBudgetChange, dietFilter, onDietFilterChange, cart, onAddToCart, onDecrementCart, onBack }) {
  const meals = ALL_DISHES.filter((d) => d.price <= budget && (dietFilter === 'All' || d.diet === dietFilter));
  return (
    <div className="page-fade">
      <SubHeader title="Broke Mode" subtitle={`Meals fitting Rs ${budget}`} onBack={onBack} />
      <div className="sub-grid-2">
        <div className="card">
          <div className="chips-row" style={{ marginBottom: 14 }}>
            {DIET_FILTERS.map((diet) => (
              <button key={diet} type="button" className={`filter-chip ${dietFilter === diet ? 'active' : ''}`} onClick={() => onDietFilterChange(diet)}>
                {diet}
              </button>
            ))}
          </div>
          {meals.length === 0 ? (
            <div style={{ padding: 28, textAlign: 'center', color: 'var(--text-muted)' }}>
              No {dietFilter} meals under Rs {budget}. Try raising the budget slider!
            </div>
          ) : (
            meals.map((item) => (
              <div key={item.id} className="menu-item-row">
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className={`veg-mark ${item.isVeg ? '' : 'nonveg'}`} />
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)' }}>{item.diet}</span>
                  </div>
                  <div style={{ fontSize: 15.5, fontWeight: 700, marginTop: 4 }}>{item.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.restaurantName}</div>
                  <div style={{ fontSize: 15, fontWeight: 800, marginTop: 3 }}>₹{item.price}</div>
                  <span className="saved-alone-pill">Your wallet approves</span>
                </div>
                <div style={{ width: 112, flexShrink: 0 }}>
                  <img src={item.image} alt={item.name} className="menu-item-thumb" />
                  <div className="menu-add-overlap">
                    <AddButton qty={cart[item.id] || 0} itemName={item.name} onAdd={() => onAddToCart(item.id)} onDecrement={() => onDecrementCart(item.id)} />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <aside className="card" style={{ position: 'sticky', top: 90 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Budget Cap</div>
          <div style={{ fontSize: 34, fontWeight: 800, color: 'var(--orange)', marginTop: 4 }}>Rs {budget}</div>
          <input
            type="range"
            min={80}
            max={200}
            step={10}
            value={budget}
            onChange={(e) => onBudgetChange(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#FC8019', margin: '14px 0' }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 7 }}>
            {[99, 120, 150, 180].map((v) => (
              <button key={v} type="button" className={`filter-chip ${budget === v ? 'active' : ''}`} style={{ textAlign: 'center', padding: '7px 4px' }} onClick={() => onBudgetChange(v)}>
                ₹{v}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--green)', fontWeight: 700, marginTop: 14 }}>
            Showing {meals.length} affordable picks
          </div>
        </aside>
      </div>
    </div>
  );
}

export function GatePassPage({ activeOrder, safePickup = true, onToggleSafePickup, onCopy, onBack }) {
  const pass = activeOrder || DEMO_ACTIVE_PASS;
  const code = pass.code || pass.pickupCode || 'IBN-742';
  return (
    <div className="page-fade">
      <SubHeader title="Gate Pass" subtitle={`Collect at ${pass.gate || 'IBN Hostel Main Gate'}`} onBack={onBack} />
      <div className="sub-grid-2">
        <div className="card" style={{ textAlign: 'center', padding: 28 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--orange-bright)', color: '#fff', fontSize: 13.5, fontWeight: 700, padding: '7px 16px', borderRadius: 999 }}>
            <MapPin size={14} /> {pass.gate || 'IBN Hostel Main Gate'}
          </span>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 18 }}>
            Pickup Code
          </div>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: '0.06em', marginTop: 2 }}>{code}</div>
          <div className="qr-frame">
            <QrSvg code={`DROVA-${code}`} />
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-2)' }}>
            Show this QR to the rider • Est. arrival <strong>{pass.eta || '8:45 PM'}</strong>
          </p>
        </div>

        <aside className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h3 style={{ fontSize: 16, fontWeight: 800 }}>Order Summary</h3>
          {(pass.items || []).map((i, idx) => (
            <div key={idx} className="bill-line">
              <span>{i.qty}× {i.name}</span>
              <strong>Rs {i.price * i.qty}</strong>
            </div>
          ))}
          <div className="bill-line total">
            <span>Total Paid ({pass.upiApp || 'UPI'})</span>
            <span>Rs {pass.totalPaid || pass.total}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', borderRadius: 12, background: 'var(--card-2)', border: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700 }}>Safe Pickup</div>
              <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>Require OTP + QR match at gate</div>
            </div>
            <button type="button" role="switch" aria-checked={safePickup} className={`switch-btn ${safePickup ? 'on' : ''}`} onClick={onToggleSafePickup}>
              <span className="switch-knob" />
            </button>
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--green)', fontWeight: 700 }}>
            Saved Rs {pass.saved || 15} with hostel Group Drop
          </div>
          <button type="button" className="btn-orange btn-full" onClick={() => onCopy(code)}>
            <Copy size={15} /> Copy Pickup Code
          </button>
          <button type="button" className="btn-dark btn-full" onClick={() => onCopy(`DROVA Gate Pass ${code}`)}>
            <Share2 size={15} /> Share Pass
          </button>
        </aside>
      </div>
    </div>
  );
}

export function DropCaptainPage({ onBack, onToast }) {
  const [checks, setChecks] = useState({ gate: false, notify: true, handover: false });
  const toggle = (k) => {
    setChecks((prev) => ({ ...prev, [k]: !prev[k] }));
    onToast('Captain checklist updated');
  };

  return (
    <div className="page-fade">
      <SubHeader title="Drop Captain" subtitle="Block C, Floor 2 • Batch #14" onBack={onBack} />
      <div className="sub-grid-2">
        <div className="card">
          <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>Floor 2 Batch Roster ({CAPTAIN_ROSTER.length})</h3>
          {CAPTAIN_ROSTER.map((r) => (
            <div key={r.id} className="mess-row">
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{r.name} • {r.room}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.item}</div>
              </div>
              <span style={{ fontSize: 11.5, fontWeight: 800, padding: '4px 9px', borderRadius: 6, background: r.status === 'Ready' ? 'var(--green-tint)' : 'var(--orange-tint)', color: r.status === 'Ready' ? 'var(--green)' : 'var(--orange-hover)' }}>
                {r.status}
              </span>
            </div>
          ))}
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ background: 'var(--orange-tint)', borderColor: 'var(--orange-border)', display: 'flex', gap: 12, alignItems: 'center' }}>
            <Shield size={26} color="#FC8019" />
            <div>
              <div style={{ fontSize: 15, fontWeight: 800 }}>Rohan — Captain</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>+50 pts per coordinated batch</div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 6 }}>Checklist</h3>
            {[
              { id: 'notify', label: 'Ping Floor 2 before 8:15 PM' },
              { id: 'gate', label: 'Verify 6 bags at Gate 2' },
              { id: 'handover', label: 'Confirm roommate handovers' },
            ].map((c) => (
              <button key={c.id} type="button" className="list-row" onClick={() => toggle(c.id)}>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: checks[c.id] ? 'var(--green)' : 'var(--text)' }}>{c.label}</span>
                <CheckCircle2 size={18} color={checks[c.id] ? '#1B8E3E' : '#D8CDC0'} />
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

export function TreatFriendPage({ onSendTreat, onBack }) {
  const [friend, setFriend] = useState(FRIENDS[0]);
  const [cap, setCap] = useState(150);
  const [sent, setSent] = useState(false);

  return (
    <div className="page-fade">
      <SubHeader title="Treat a Friend" subtitle="Sponsor a meal with a spending cap" onBack={onBack} />
      {sent ? (
        <div className="card" style={{ maxWidth: 480, margin: '0 auto', textAlign: 'center', padding: 32 }}>
          <CheckCircle2 size={50} color="#1B8E3E" style={{ margin: '0 auto' }} />
          <h2 style={{ fontSize: 22, fontWeight: 800, marginTop: 10 }}>Treat Sent!</h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
            {friend.name} ({friend.room}) received a ₹{cap} capped Drop voucher.
          </p>
          <button type="button" className="btn-orange" style={{ marginTop: 18 }} onClick={() => setSent(false)}>
            Send Another Treat
          </button>
        </div>
      ) : (
        <div className="sub-grid-2">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h3 style={{ fontSize: 16, fontWeight: 800 }}>Pick Hostel Friend</h3>
            {FRIENDS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFriend(f)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: 12,
                  borderRadius: 12,
                  border: `1px solid ${friend.id === f.id ? '#FC8019' : 'var(--border)'}`,
                  background: friend.id === f.id ? 'var(--orange-tint)' : 'var(--card-2)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span className="avatar-btn" style={{ width: 40, height: 40, background: f.color, border: 'none' }}>{f.initials}</span>
                <div>
                  <div style={{ fontSize: 14.5, fontWeight: 800 }}>{f.name} • {f.room}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{f.status}</div>
                </div>
              </button>
            ))}
          </div>

          <aside className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h3 style={{ fontSize: 16, fontWeight: 800 }}>Set Spending Cap</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {[100, 150, 200].map((v) => (
                <button key={v} type="button" className={`filter-chip ${cap === v ? 'active' : ''}`} style={{ textAlign: 'center' }} onClick={() => setCap(v)}>
                  ₹{v}
                </button>
              ))}
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              {friend.name} picks their own meal — you only pay up to <strong>Rs {cap}</strong>.
            </p>
            <button type="button" className="btn-orange btn-full" onClick={() => { setSent(true); onSendTreat(friend.name, cap); }}>
              <Heart size={16} /> Send Rs {cap} Treat
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}

export function MessReportPage({ onBack, onToast }) {
  return (
    <div className="page-fade">
      <SubHeader title="Mess Report" subtitle="Weekly Block C student skip rate" onBack={onBack} />
      <div className="sub-grid-2">
        <div className="card">
          <h3 style={{ fontSize: 17, fontWeight: 800 }}>Skip Rate by Day (%)</h3>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
            Peak skip night: <strong>Saturday (81% — Tinda Sabzi)</strong>
          </p>
          <div className="report-bars">
            {MESS_WEEKLY_REPORT.map((r) => (
              <div key={r.day} className="report-bar-col">
                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)' }}>{r.skipPct}%</span>
                <div className={`report-bar-fill ${r.skipPct >= 70 ? 'high' : r.skipPct <= 30 ? 'low' : ''}`} style={{ height: `${r.skipPct}%` }} />
                <span style={{ fontSize: 12, fontWeight: 700 }}>{r.day}</span>
              </div>
            ))}
          </div>
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card" style={{ borderLeft: '4px solid var(--red)' }}>
            <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--red)', textTransform: 'uppercase' }}>Worst Rated</div>
            <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>Tinda Sabzi</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>1.9 ★ avg • 92 votes</div>
          </div>
          <div className="card" style={{ borderLeft: '4px solid var(--green)' }}>
            <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--green)', textTransform: 'uppercase' }}>Best Rated</div>
            <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>Special Thali</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>4.2 ★ avg • 88 votes</div>
          </div>
          <button type="button" className="btn-orange btn-full" onClick={() => onToast('Report sent to Block C Mess Committee!')}>
            <Send size={15} /> Send to Mess Committee
          </button>
        </aside>
      </div>
    </div>
  );
}

export function WeeklyWrappedPage({ monthlySavings, streak, onCopy, onBack }) {
  return (
    <div className="page-fade">
      <SubHeader title="Weekly Wrapped" subtitle="Your Block C eating recap" onBack={onBack} />
      <div className="sub-grid-2">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card" style={{ background: 'var(--card-2)', color: '#fff', border: '1px solid var(--orange)', padding: 26 }}>
            <div style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', opacity: 0.9 }}>This Month</div>
            <div style={{ fontSize: 38, fontWeight: 800, marginTop: 4 }}>Rs {monthlySavings} saved</div>
            <div style={{ fontSize: 14, opacity: 0.95 }}>You beat 78% of Block C students in delivery savings!</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="card">
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>Active Streak</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--orange)', marginTop: 4 }}>{streak} Drops</div>
            </div>
            <div className="card">
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>Tinda Nights Skipped</div>
              <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>3×</div>
            </div>
          </div>
        </div>

        <aside className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Sparkles size={28} color="#FC8019" />
            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>Top Craving</div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>Paneer Tikka Roll 🌯</div>
            </div>
          </div>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
            Ordered 3 times from Tandoor Express during evening Drops.
          </p>
          <button type="button" className="btn-orange btn-full" onClick={() => onCopy(`My DROVA Weekly Wrapped: Saved Rs ${monthlySavings} in Block C!`)}>
            <Share2 size={15} /> Share My Wrapped
          </button>
        </aside>
      </div>
    </div>
  );
}

export function InviteFriendsPage({ onCopy, onBack }) {
  return (
    <div className="page-fade">
      <SubHeader title="Invite Friends" subtitle="Get ₹30 credits per roommate" onBack={onBack} />
      <div className="sub-grid-2">
        <div className="card">
          <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 10 }}>Invited Friends ({FRIENDS.length})</h3>
          {FRIENDS.map((f) => (
            <div key={f.id} className="mess-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="avatar-btn" style={{ width: 36, height: 36, fontSize: 12, background: f.color, border: 'none' }}>{f.initials}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{f.name} • {f.room}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{f.status}</div>
                </div>
              </div>
              <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--green)' }}>Joined ✓</span>
            </div>
          ))}
        </div>

        <aside className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <UserPlus size={26} color="#FC8019" />
          <div style={{ fontSize: 16, fontWeight: 800 }}>Share Block C Code</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', border: '1.5px dashed var(--orange)', borderRadius: 10, background: 'var(--orange-tint)' }}>
            <strong style={{ color: 'var(--orange-hover)', fontSize: 14 }}>{DEMO_USER.referralCode}</strong>
            <button type="button" className="btn-orange" style={{ height: 32, padding: '0 12px', fontSize: 12 }} onClick={() => onCopy(DEMO_USER.referralCode)}>
              <Copy size={12} /> Copy
            </button>
          </div>
          <button type="button" className="btn-outline btn-full" onClick={() => onCopy(`Join Block C on DROVA with code ${DEMO_USER.referralCode} for ₹30 off!`)}>
            <Share2 size={14} /> Share on WhatsApp
          </button>
        </aside>
      </div>
    </div>
  );
}
