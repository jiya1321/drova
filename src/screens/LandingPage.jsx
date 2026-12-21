import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, ChevronDown, Check, Copy, Sun, Moon } from 'lucide-react';
import { DrovaLogo } from '../components/Brand';

function simFee(count) {
  if (count >= 25) return 0;
  if (count >= 15) return 10;
  if (count >= 8) return 25;
  return 40;
}

const FEE_LABELS = ['Rs 40', 'Rs 25', 'Rs 10', 'FREE'];

const PROBLEMS = [
  { title: 'Mess food is mid.', desc: 'Tinda again. Half the floor walks out hungry by 8 PM.', image: '/images/bright-thali.jpg' },
  { title: 'Ordering alone is expensive.', desc: 'A Rs 99 roll turns into Rs 165 after solo delivery & fees.', image: '/images/bright-rolls.jpg' },
  { title: 'Everyone walks to the gate randomly.', desc: 'Five riders arrive for one hostel block within 10 minutes.', image: '/images/bright-burger.jpg' },
];

const STEPS = [
  { n: 1, title: 'Mess Radar flags a bad night', desc: 'Students rate dinner live ("Tinda tonight").', image: '/images/bright-thali.jpg' },
  { n: 2, title: 'Join the Drop & pick a meal', desc: 'Order within your weekly hostel budget.', image: '/images/bright-momos.jpg' },
  { n: 3, title: 'Fee falls as friends join', desc: 'Rs 40 → Rs 25 → Rs 10 → FREE together.', image: '/images/bright-noodles.jpg' },
  { n: 4, title: 'Flash your Gate Pass & collect', desc: 'One rider brings the batch to the main gate.', image: '/images/bright-biryani.jpg' },
];

const FEATURE_CARDS = [
  { id: 'mess-radar', title: 'Mess Radar', desc: 'Live ratings flag skip-worthy mess dinners.', image: '/images/bright-thali.jpg', wide: true },
  { id: 'budget', title: 'Broke Mode', desc: 'Only meals that respect your weekly budget.', image: '/images/bright-dosa.jpg' },
  { id: 'drops', title: 'The Drop', desc: 'Timed hostel pools that slash delivery fees.', image: '/images/bright-biryani.jpg' },
  { id: 'gate-pass', title: 'Gate Pass', desc: 'One pickup code and QR for Gate 2.', image: '/images/bright-rolls.jpg' },
  { id: 'captain', title: 'Drop Captain', desc: 'Coordinate a batch and earn bonus points.', image: '/images/bright-paneer.jpg' },
  { id: 'treat', title: 'Treat a Friend', desc: 'Sponsor a roommate with a spending cap.', image: '/images/bun-maska-chai.jpg' },
  { id: 'mess-report', title: 'Mess Report', desc: 'Weekly skip analytics for the committee.', image: '/images/bright-momos.jpg' },
  { id: 'gate-pass', title: 'Safe Pickup', desc: 'Require OTP + QR match at the gate.', image: '/images/bright-pizza.jpg' },
  { id: 'home', title: 'Repeat Drop', desc: 'Auto-remind every Friday 8:30 PM.', image: '/images/bright-burger.jpg' },
  { id: 'wrapped', title: 'Weekly Wrapped', desc: 'Your campus eating & savings recap.', image: '/images/bright-noodles.jpg', wide: true },
];

const LANDING_OFFERS = [
  { code: 'ROOMMATE30', title: 'Bring a Roommate', sub: 'Rs 30 off for both when they join.' },
  { code: 'FIRSTDROP', title: 'First Drop Free Delivery', sub: 'Zero delivery fee on your debut Drop.' },
  { code: 'FILLBONUS', title: 'Fill the Drop Bonus', sub: 'Extra credits when your floor hits 25/25.' },
  { code: 'EXAMWEEK', title: 'Exam Week Combo', sub: 'Extra midnight rolls & chai Drops till 1:30 AM.' },
  { code: 'DROPSPECIAL', title: 'Restaurant Drop Special', sub: 'Flat 20% off curated hostel kitchens.' },
];

const FAQS = [
  { q: 'Do I have to split bills with my roommates?', a: 'Never. Everyone adds items to their own cart and pays their own UPI bill. Only the delivery trip is shared.' },
  { q: 'What if the Drop target is not reached?', a: 'You always see the normal solo delivery fee BEFORE paying, and you can back out anytime before dispatch.' },
  { q: 'Where do we pick up the food?', a: 'All orders in a Drop arrive together at one pickup point — like IBN Hostel Main Gate. Show your Gate Pass QR to collect.' },
  { q: 'Is this a live app or a demo?', a: 'This is a concept prototype with dummy data. Click "Continue as Demo Student" to explore every feature instantly.' },
];

export default function LandingPage({
  theme = 'dark',
  onToggleTheme,
  onEnterDemo,
  onWatchDemo,
  onTryFeature,
  onCopyCode,
}) {
  const [heroJoined, setHeroJoined] = useState(0);
  const [heroFee, setHeroFee] = useState(40);
  const [simFriends, setSimFriends] = useState(12);
  const [openFaq, setOpenFaq] = useState(0);
  const [statsReady, setStatsReady] = useState(false);

  const statsRef = useRef(null);
  const confettiRef = useRef(null);
  const prevSimFeeRef = useRef(simFee(12));

  // Hero count-up on load (0 -> 20/25, Fee Rs 40 -> Rs 25)
  useEffect(() => {
    let cur = 0;
    const id = setInterval(() => {
      cur += 1;
      setHeroJoined(cur);
      if (cur >= 10) setHeroFee(25);
      if (cur >= 20) clearInterval(id);
    }, 55);
    return () => clearInterval(id);
  }, []);

  // Trigger stats strip count-up on scroll
  useEffect(() => {
    const el = statsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStatsReady(true);
      return undefined;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsReady(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Confetti ONLY when interactive slider hits FREE (25)
  const currentSimFee = simFee(simFriends);
  const simFeeIdx = currentSimFee === 40 ? 0 : currentSimFee === 25 ? 1 : currentSimFee === 10 ? 2 : 3;
  const simTarget = 25;
  const simPct = Math.min(100, Math.round((simFriends / simTarget) * 100));

  useEffect(() => {
    if (currentSimFee === 0 && prevSimFeeRef.current > 0) {
      const canvas = confettiRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = window.innerWidth;
          const h = window.innerHeight;
          canvas.width = w;
          canvas.height = h;
          const colors = ['#FC8019', '#22C55E', '#FFFFFF', '#E8730C'];
          const parts = Array.from({ length: 34 }, () => {
            const a = Math.random() * Math.PI * 2;
            const sp = 3 + Math.random() * 6;
            return { x: w * 0.5, y: h * 0.5, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3, s: 6, c: colors[Math.floor(Math.random() * colors.length)], life: 1 };
          });
          const step = () => {
            ctx.clearRect(0, 0, w, h);
            let alive = false;
            parts.forEach((p) => {
              p.x += p.vx;
              p.y += p.vy;
              p.vy += 0.22;
              p.life -= 0.022;
              if (p.life > 0) {
                alive = true;
                ctx.globalAlpha = p.life;
                ctx.fillStyle = p.c;
                ctx.fillRect(p.x, p.y, p.s, p.s * 0.6);
              }
            });
            if (alive) requestAnimationFrame(step);
            else ctx.clearRect(0, 0, w, h);
          };
          step();
        }
      }
    }
    prevSimFeeRef.current = currentSimFee;
  }, [currentSimFee]);

  return (
    <div className="lp-page">
      <canvas ref={confettiRef} className="confetti-layer" />

      {/* STICKY NAVBAR */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="nav-left">
            <a href="#top" className="brand-btn" style={{ textDecoration: 'none' }}>
              <DrovaLogo size="md" />
            </a>
            <span className="concept-chip hide-sm">Concept prototype</span>
          </div>

          <nav className="lp-nav-links" aria-label="Landing Navigation">
            <a className="lp-nav-link" href="#how-it-works">How it works</a>
            <a className="lp-nav-link" href="#features">Features</a>
            <a className="lp-nav-link" href="#offers">Offers</a>
            <a className="lp-nav-link" href="#restaurants">For Restaurants</a>
            <a className="lp-nav-link" href="#faq">FAQ</a>
          </nav>

          <div className="nav-right">
            <button
              type="button"
              className="nav-icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button type="button" className="btn-dark hide-sm" style={{ height: 38, fontSize: 13 }} onClick={onEnterDemo}>
              Login (demo)
            </button>
            <button type="button" className="btn-orange" style={{ height: 38, fontSize: 13 }} onClick={onEnterDemo}>
              Continue as Demo Student
            </button>
          </div>
        </div>
      </header>

      {/* 1. HERO */}
      <section id="top" className="lp-section">
        <div className="container">
          <div className="lp-hero-grid">
            <div>
              <span className="lp-eyebrow">HOSTEL GROUP ORDERING</span>
              <h1 className="lp-h1">Mess said no.<br />We said yes.</h1>
              <p style={{ fontSize: 16.5, color: 'var(--text-2)', marginTop: 14, lineHeight: 1.55, maxWidth: 490 }}>
                One Drop. Better Deals. Together. Order with your hostel, pay separately, split the delivery.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
                <button type="button" className="btn-orange" style={{ height: 48, fontSize: 15, padding: '0 22px' }} onClick={onEnterDemo}>
                  Continue as Demo Student <ArrowRight size={17} />
                </button>
                <button type="button" className="btn-dark" style={{ height: 48, fontSize: 14.5, padding: '0 20px' }} onClick={onWatchDemo}>
                  <Play size={14} fill="currentColor" /> Watch 30-sec demo
                </button>
              </div>

              <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 16, fontWeight: 600 }}>
                Separate carts. Separate payments. One delivery run.
              </p>
            </div>

            <div className="lp-hero-media">
              <img src="/images/bright-biryani.jpg" alt="Fresh biryani bowl" />
              <div className="lp-float-stat tl">
                <span style={{ fontSize: 10.5, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Live Drop</span>
                <span style={{ fontSize: 19, fontWeight: 800, color: '#fff' }}>{heroJoined}/25 joined</span>
              </div>
              <div className="lp-float-stat br">
                <span style={{ fontSize: 10.5, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Delivery Fee</span>
                <span style={{ fontSize: 19, fontWeight: 800, color: 'var(--orange-bright)' }}>Fee Rs {heroFee}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIVE STATS STRIP */}
      <section className="lp-section" ref={statsRef}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span className="lp-eyebrow" style={{ margin: 0 }}>At a glance</span>
            <span className="concept-chip">Sample numbers</span>
          </div>
          <div className="lp-stats-grid">
            <div className="lp-stat-card">
              <div className="lp-stat-num">Rs 40 → FREE</div>
              <div className="lp-stat-lbl">delivery as your hostel joins</div>
            </div>
            <div className="lp-stat-card">
              <div className="lp-stat-num">{statsReady ? '25' : '0'} students</div>
              <div className="lp-stat-lbl">per timed Drop window</div>
            </div>
            <div className="lp-stat-card">
              <div className="lp-stat-num">1 rider</div>
              <div className="lp-stat-lbl">many separate hostel orders</div>
            </div>
            <div className="lp-stat-card">
              <div className="lp-stat-num" style={{ color: 'var(--green)' }}>Rs {statsReady ? '240' : '0'}</div>
              <div className="lp-stat-lbl">saved per month (sample)</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE PROBLEM */}
      <section className="lp-section">
        <div className="container">
          <span className="lp-eyebrow">The Problem</span>
          <h2 className="lp-h2" style={{ marginBottom: 20 }}>Hostel dinner shouldn&apos;t cost double.</h2>
          <div className="lp-3-grid">
            {PROBLEMS.map((p) => (
              <article key={p.title} className="lp-photo-card">
                <img src={p.image} alt={p.title} />
                <div className="lp-photo-body">
                  <h3 style={{ fontSize: 17, fontWeight: 800 }}>{p.title}</h3>
                  <p style={{ fontSize: 13.5, color: 'var(--text-2)', lineHeight: 1.45 }}>{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="lp-section">
        <div className="container">
          <span className="lp-eyebrow">How it works</span>
          <h2 className="lp-h2" style={{ marginBottom: 20 }}>Four steps to cheaper dinner.</h2>
          <div className="lp-4-grid">
            {STEPS.map((s) => (
              <article key={s.n} className="lp-photo-card">
                <img src={s.image} alt={s.title} />
                <div className="lp-photo-body">
                  <span className="lp-step-num">{s.n}</span>
                  <h3 style={{ fontSize: 15.5, fontWeight: 800 }}>{s.title}</h3>
                  <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.45 }}>{s.desc}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="card-sm" style={{ marginTop: 16, borderColor: 'var(--border-strong)', fontSize: 13, color: 'var(--text-2)' }}>
            <strong style={{ color: 'var(--text)' }}>Target not reached?</strong> You see the normal fee BEFORE paying and can back out.
          </div>
        </div>
      </section>

      {/* 5. TRY THE FEE (Interactive Slider Demo) */}
      <section className="lp-section">
        <div className="container">
          <div className="card" style={{ padding: 26 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14 }}>
              <div>
                <span className="lp-eyebrow">Try the fee</span>
                <h2 className="lp-h2">How many friends join?</h2>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                  Delivery Fee
                </div>
                <div className="fee-roll" style={{ height: 42 }}>
                  <div className="fee-roll-track" style={{ transform: `translateY(-${simFeeIdx * 42}px)` }}>
                    {FEE_LABELS.map((lbl) => (
                      <span
                        key={lbl}
                        style={{
                          height: 42,
                          lineHeight: '42px',
                          fontSize: 34,
                          fontWeight: 800,
                          color: lbl === 'FREE' ? 'var(--green)' : 'var(--orange-bright)',
                        }}
                      >
                        {lbl}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 700, marginBottom: 8 }}>
                <span>{Math.min(simFriends, simTarget)}/{simTarget} joined</span>
                <span style={{ color: simFriends >= simTarget ? 'var(--green)' : 'var(--text-2)' }}>
                  {simFriends >= simTarget ? 'Target hit — FREE delivery unlocked!' : `${simTarget - simFriends} more for FREE`}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={25}
                value={simFriends}
                onChange={(e) => setSimFriends(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#FC8019', cursor: 'pointer', marginBottom: 14 }}
                aria-label="How many friends join"
              />
              <div className="prog-track" style={{ height: 12 }}>
                <div className={`prog-fill ${currentSimFee === 0 ? 'green' : ''}`} style={{ width: `${simPct}%` }} />
              </div>
              <div className="tiers-row">
                {[
                  { label: 'Rs 40', req: '1+ in', active: currentSimFee === 40 },
                  { label: 'Rs 25', req: '8+ in', active: currentSimFee === 25 },
                  { label: 'Rs 10', req: '15+ in', active: currentSimFee === 10 },
                  { label: 'FREE', req: '25/25', active: currentSimFee === 0 },
                ].map((m) => (
                  <div key={m.label} className={`tier-box ${m.active ? 'active' : ''}`}>
                    <div className="tier-fee">{m.label}</div>
                    <div className="tier-req">{m.req}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURES (Bento Grid with Real Photos) */}
      <section id="features" className="lp-section">
        <div className="container">
          <span className="lp-eyebrow">Features</span>
          <h2 className="lp-h2" style={{ marginBottom: 20 }}>Built for hostel reality.</h2>
          <div className="lp-bento">
            {FEATURE_CARDS.map((f) => (
              <article key={f.title} className={`lp-feat-card ${f.wide ? 'wide' : ''}`}>
                <img src={f.image} alt={f.title} />
                <div className="lp-photo-body">
                  <h3 style={{ fontSize: 15.5, fontWeight: 800 }}>{f.title}</h3>
                  <p style={{ fontSize: 12.5, color: 'var(--text-2)' }}>{f.desc}</p>
                  <button type="button" className="lp-try-link" onClick={() => onTryFeature(f.id)}>
                    Try it <ArrowRight size={13} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OFFERS (All Tagged PROPOSED) */}
      <section id="offers" className="lp-section">
        <div className="container">
          <span className="lp-eyebrow">Offers</span>
          <h2 className="lp-h2" style={{ marginBottom: 20 }}>Student deals &amp; launch ideas.</h2>
          <div className="offer-grid">
            {LANDING_OFFERS.map((o) => (
              <div key={o.code} className="offer-card">
                <span className="proposed-tag">PROPOSED</span>
                <div style={{ fontSize: 15, fontWeight: 800 }}>{o.title}</div>
                <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{o.sub}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 10 }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--orange-bright)' }}>{o.code}</span>
                  <button type="button" className="btn-dark" style={{ height: 30, padding: '0 10px', fontSize: 11.5 }} onClick={() => onCopyCode(o.code)}>
                    <Copy size={11} /> Copy
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FOR RESTAURANTS */}
      <section id="restaurants" className="lp-section">
        <div className="container">
          <div className="card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, alignItems: 'center' }}>
            <div>
              <span className="lp-eyebrow">For Restaurants</span>
              <h2 className="lp-h2">One batch. Twenty orders. Zero chaos.</h2>
              <p style={{ fontSize: 14.5, color: 'var(--text-2)', marginTop: 10, lineHeight: 1.55 }}>
                Predictable hostel Drop windows let kitchens prep together, hand over to one rider, and cut dispatch delays.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 14, fontSize: 13.5, color: 'var(--text-2)' }}>
                <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Check size={15} color="#22C55E" /> Higher average batch ticket value</span>
                <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Check size={15} color="#22C55E" /> Single rider pickup per hostel block</span>
                <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Check size={15} color="#22C55E" /> Dedicated hostel Drop Special slots</span>
              </div>
            </div>
            <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)', height: 220 }}>
              <img src="/images/bright-paneer.jpg" alt="Partner restaurant paneer dish" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq" className="lp-section">
        <div className="container" style={{ maxWidth: 820 }}>
          <span className="lp-eyebrow">FAQ</span>
          <h2 className="lp-h2" style={{ marginBottom: 18 }}>Quick answers.</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {FAQS.map((f, idx) => (
              <div key={f.q} className="lp-faq-item">
                <button type="button" className="lp-faq-btn" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}>
                  <span>{f.q}</span>
                  <ChevronDown size={17} style={{ transform: openFaq === idx ? 'rotate(180deg)' : 'none', transition: 'transform 0.16s ease' }} />
                </button>
                {openFaq === idx && <div className="lp-faq-ans">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <footer style={{ padding: '48px 0 56px', textAlign: 'center' }}>
        <div className="container">
          <h2 className="lp-h2">Ready to skip tonight&apos;s mess?</h2>
          <p style={{ fontSize: 14.5, color: 'var(--muted)', marginTop: 8 }}>
            Instant demo login as Rohan • No phone number, no OTP.
          </p>
          <div style={{ marginTop: 20 }}>
            <button type="button" className="btn-orange" style={{ height: 48, padding: '0 26px', fontSize: 15 }} onClick={onEnterDemo}>
              Continue as Demo Student <ArrowRight size={17} />
            </button>
          </div>
          <p style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 22 }}>
            DROVA • Concept prototype • Demo mode, dummy data only
          </p>
        </div>
      </footer>
    </div>
  );
}
