import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Home,
  Search,
  Flame,
  Award,
  User,
  ShoppingCart,
  Bell,
  MapPin,
  ChevronDown,
  Play,
  Sun,
  Moon,
  CheckCircle2,
  X,
} from 'lucide-react';
import { DrovaLogo } from './components/Brand';
import {
  DEMO_USER,
  HOSTELS,
  ALL_DISHES,
  RESTAURANTS,
  INITIAL_DROPS,
  INITIAL_MESS_MEALS,
  INITIAL_ORDERS,
  COUPONS,
  calcDropFee,
} from './data/drovaData';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import RestaurantScreen from './screens/RestaurantScreen';
import BrokeModeScreen from './screens/BrokeModeScreen';
import MessRadarScreen from './screens/MessRadarScreen';
import DropsScreen from './screens/DropsScreen';
import LiveDropScreen from './screens/LiveDropScreen';
import CaptainScreen from './screens/CaptainScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import GatePassScreen from './screens/GatePassScreen';
import ProfileScreen from './screens/ProfileScreen';
import {
  OrdersScreen,
  RewardsScreen,
  ReferScreen,
  LeaderboardScreen,
  MessReportScreen,
  WrappedScreen,
} from './screens/CommunityScreens';

const STORE_KEY = 'drova_app_state_v1';
const INTRO_KEY = 'drova_splash_v7';

const DESKTOP_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'search', label: 'Explore' },
  { id: 'drops', label: 'Drops' },
  { id: 'mess-radar', label: 'Radar' },
  { id: 'rewards', label: 'Rewards' },
  { id: 'profile', label: 'Profile' },
];

const MOBILE_LINKS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'drops', label: 'Drops', icon: Flame },
  { id: 'rewards', label: 'Rewards', icon: Award },
  { id: 'profile', label: 'Profile', icon: User },
];

const DEMO_SEQUENCE = [
  { screen: 'home', label: '1/10 Home — Hostel-first food discovery', ms: 3400 },
  { screen: 'mess-radar', label: '2/10 Mess Radar — Poorly rated Tinda dinner', ms: 3600 },
  { screen: 'mess-report', label: '3/10 Mess Report — Weekly hostel analytics', ms: 3400 },
  { screen: 'broke', label: '4/10 Broke Mode — Meals under ₹150', ms: 3400 },
  { screen: 'broke-add', label: '5/10 Adding Paneer Roll (₹89) to personal cart', ms: 2600 },
  { screen: 'live-drop', label: '6/10 Live Drop — Chitkara Night Drop filling up!', ms: 4200 },
  { screen: 'live-milestone', label: '7/10 Milestone hit! 25 joined → ₹10 delivery', ms: 3600 },
  { screen: 'cart', label: '8/10 Individual Cart — Separate bill confirmed', ms: 3000 },
  { screen: 'checkout', label: '9/10 Simulated Checkout — Placing demo order', ms: 3400 },
  { screen: 'gate-pass', label: '10/10 Gate Pass — DRV-4821 ready for pickup!', ms: 4000 },
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return null;
}

export default function App() {
  const saved = useRef(loadState()).current;

  const [theme, setTheme] = useState(saved?.theme || 'light');
  const [authState, setAuthState] = useState(saved?.authState || 'login'); // 'login' | 'signup' | 'app'
  const [user, setUser] = useState(saved?.user || DEMO_USER);

  const [showSplash, setShowSplash] = useState(() => {
    try { return sessionStorage.getItem(INTRO_KEY) !== '1'; }
    catch { return true; }
  });
  const [splashKey, setSplashKey] = useState(0);

  const [screen, setScreen] = useState('home');
  const [searchSeed, setSearchSeed] = useState('');
  const [openRestId, setOpenRestId] = useState(null);

  const [budget, setBudget] = useState(saved?.budget || 150);
  const [cart, setCart] = useState(saved?.cart || {});
  const [appliedCoupon, setAppliedCoupon] = useState(saved?.appliedCoupon || null);

  const [drops, setDrops] = useState(saved?.drops || INITIAL_DROPS);
  const [selectedDropId, setSelectedDropId] = useState('chitkara-night-drop');
  const [joinedDropIds, setJoinedDropIds] = useState(saved?.joinedDropIds || []);
  const [secondsLeft, setSecondsLeft] = useState(1450);

  const [messMeals, setMessMeals] = useState(saved?.messMeals || INITIAL_MESS_MEALS);
  const [orders, setOrders] = useState(saved?.orders || INITIAL_ORDERS);
  const [latestOrder, setLatestOrder] = useState(null);

  const [wallet, setWallet] = useState(saved?.wallet ?? 120);
  const [points, setPoints] = useState(saved?.points ?? 180);
  const [streak, setStreak] = useState(saved?.streak ?? 2);
  const [savings, setSavings] = useState(saved?.savings ?? 240);

  const [showLocModal, setShowLocModal] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [toast, setToast] = useState(null);
  const toastRef = useRef(null);
  const confettiRef = useRef(null);

  const [demoStep, setDemoStep] = useState(-1);
  const demoTimerRef = useRef(null);

  // Sync theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
  }, [theme]);

  // Persist demo state
  useEffect(() => {
    try {
      localStorage.setItem(
        STORE_KEY,
        JSON.stringify({ theme, authState, user, budget, cart, appliedCoupon, drops, joinedDropIds, messMeals, orders, wallet, points, streak, savings })
      );
    } catch { /* ignore */ }
  }, [theme, authState, user, budget, cart, appliedCoupon, drops, joinedDropIds, messMeals, orders, wallet, points, streak, savings]);

  // Countdown timer
  useEffect(() => {
    const id = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    if (toastRef.current) clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const fireConfetti = useCallback(() => {
    const canvas = confettiRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    const colors = ['#FC8019', '#16803C', '#FFD43B', '#FFFFFF'];
    const parts = Array.from({ length: 34 }, () => {
      const a = Math.random() * Math.PI * 2;
      const sp = 3 + Math.random() * 5.5;
      return { x: w * 0.5, y: h * 0.35, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3, s: 6, c: colors[Math.floor(Math.random() * colors.length)], life: 1 };
    });
    const step = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      parts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2;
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
  }, []);

  const navigate = useCallback((target) => {
    setOpenRestId(null);
    setScreen(target);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const activeDrop = drops.find((d) => d.id === selectedDropId) || drops[0];

  const handleAddDropParticipants = useCallback((dropId, delta) => {
    setDrops((prev) =>
      prev.map((d) => {
        if (d.id !== dropId) return d;
        const beforeFee = calcDropFee(d.participants);
        const nextCount = Math.min(30, d.participants + delta);
        const afterFee = calcDropFee(nextCount);
        if (afterFee < beforeFee) {
          fireConfetti();
          showToast(`Milestone reached! Delivery fee dropped to ₹${afterFee}`);
        }
        return { ...d, participants: nextCount, status: nextCount >= 25 ? 'Unlocked ₹10' : 'Filling fast' };
      })
    );
  }, [fireConfetti, showToast]);

  // Judge PLAY DEMO runner (~34s)
  useEffect(() => {
    if (demoStep < 0) return undefined;
    const step = DEMO_SEQUENCE[demoStep];
    if (!step) {
      setDemoStep(-1);
      showToast('Demo tour finished! Explore freely.');
      return undefined;
    }

    if (step.screen === 'broke-add') {
      setCart((c) => ({ ...c, 'paneer-roll': Math.max(1, c['paneer-roll'] || 0) }));
      showToast('Added Paneer Roll (₹89) to cart');
    } else if (step.screen === 'live-drop') {
      setSelectedDropId('chitkara-night-drop');
      navigate('live-drop');
    } else if (step.screen === 'live-milestone') {
      setJoinedDropIds((j) => (j.includes('chitkara-night-drop') ? j : [...j, 'chitkara-night-drop']));
      handleAddDropParticipants('chitkara-night-drop', 7);
    } else if (step.screen === 'gate-pass') {
      setLatestOrder({
        id: 'DRV-4821',
        code: 'DRV-4821',
        date: 'Just now',
        restaurant: 'Campus Food Hub',
        items: [{ id: 'paneer-roll', name: 'Paneer Roll', qty: 1, price: 89 }],
        total: 103,
        status: 'Order ready',
        gate: `${user.hostel} Main Gate`,
      });
      navigate('gate-pass');
    } else {
      navigate(step.screen);
    }

    demoTimerRef.current = setTimeout(() => setDemoStep((i) => i + 1), step.ms);
    return () => clearTimeout(demoTimerRef.current);
  }, [demoStep, navigate, handleAddDropParticipants, showToast, user.hostel]);

  const startDemoTour = () => {
    setAuthState('app');
    setDemoStep(0);
  };

  const stopDemoTour = () => {
    if (demoTimerRef.current) clearTimeout(demoTimerRef.current);
    setDemoStep(-1);
  };

  const handleSplashDone = useCallback(() => {
    try { sessionStorage.setItem(INTRO_KEY, '1'); } catch { /* ignore */ }
    setShowSplash(false);
  }, []);

  const handleResetDemo = () => {
    try { localStorage.removeItem(STORE_KEY); sessionStorage.removeItem(INTRO_KEY); } catch { /* ignore */ }
    setTheme('light');
    setUser(DEMO_USER);
    setBudget(150);
    setCart({});
    setAppliedCoupon(null);
    setDrops(INITIAL_DROPS);
    setJoinedDropIds([]);
    setMessMeals(INITIAL_MESS_MEALS);
    setOrders(INITIAL_ORDERS);
    setLatestOrder(null);
    setWallet(120);
    setPoints(180);
    setStreak(2);
    setSavings(240);
    setDemoStep(-1);
    setScreen('home');
    setAuthState('login');
    setSplashKey((k) => k + 1);
    setShowSplash(true);
    showToast('Demo data reset!');
  };

  const handleAddToCart = (id) => {
    setCart((p) => ({ ...p, [id]: (p[id] || 0) + 1 }));
    if (!cart[id]) {
      const d = ALL_DISHES.find((x) => x.id === id);
      if (d) showToast(`Added ${d.name}`);
    }
  };

  const handleDecCart = (id) => {
    setCart((p) => {
      const n = { ...p };
      if (!n[id] || n[id] <= 1) delete n[id];
      else n[id] -= 1;
      return n;
    });
  };

  const handleRemoveCart = (id) => {
    setCart((p) => {
      const n = { ...p };
      delete n[id];
      return n;
    });
  };

  const handleCopy = (txt) => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).catch(() => {});
    showToast(`Copied: ${txt}`);
  };

  const handleSubmitMessVote = (mealId, voteRating) => {
    setMessMeals((prev) =>
      prev.map((m) => {
        if (m.id !== mealId) return m;
        const newVotes = m.votes + 1;
        const newRating = (m.rating * m.votes + voteRating) / newVotes;
        return { ...m, votes: newVotes, rating: Math.max(1, Math.min(5, newRating)) };
      })
    );
    setPoints((p) => p + 10);
    showToast('Vote saved! +10 DROVA points');
  };

  const handlePlaceOrder = (order) => {
    setOrders((p) => [order, ...p]);
    setLatestOrder(order);
    setCart({});
    setAppliedCoupon(null);
    setStreak((s) => s + 1);
    setPoints((p) => p + 20);
    setSavings((sv) => sv + 15);
    navigate('order-confirm');
    showToast('Demo order placed!');
  };

  const handleMarkCollected = (orderId) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: 'Collected' } : o)));
    showToast('Marked as collected!');
  };

  const handleReorder = (order) => {
    const next = { ...cart };
    (order.items || []).forEach((it) => { next[it.id] = (next[it.id] || 0) + (it.qty || 1); });
    setCart(next);
    navigate('cart');
    showToast('Added items to your cart');
  };

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const itemTotal = Object.entries(cart).reduce((s, [id, q]) => {
    const d = ALL_DISHES.find((x) => x.id === id);
    return d ? s + d.price * q : s;
  }, 0);
  const couponObj = COUPONS.find((c) => c.code === appliedCoupon);
  const couponDiscount = couponObj && itemTotal >= couponObj.minOrder ? couponObj.discount : 0;
  const openRestaurant = openRestId ? RESTAURANTS.find((r) => r.id === openRestId) : null;

  // ===== Auth Views =====
  if (authState === 'login') {
    return (
      <>
        <LoginScreen
          onLogin={(u) => { setUser(u); setAuthState('app'); navigate('home'); showToast(`Welcome, ${u.name}!`); }}
          onDemoLogin={() => { setUser(DEMO_USER); setAuthState('app'); navigate('home'); showToast('Logged in as Demo Student (Rohan)'); }}
          onGoSignup={() => setAuthState('signup')}
          onToast={showToast}
        />
        {showSplash && <SplashScreen key={splashKey} onComplete={handleSplashDone} />}
        {toast && <div className="toast" role="status">{toast}</div>}
      </>
    );
  }

  if (authState === 'signup') {
    return (
      <>
        <SignupScreen
          onSignup={(u) => { setUser({ ...DEMO_USER, ...u }); setAuthState('app'); navigate('home'); showToast(`Account created for ${u.name}!`); }}
          onGoLogin={() => setAuthState('login')}
        />
        {toast && <div className="toast" role="status">{toast}</div>}
      </>
    );
  }

  return (
    <div className="app-shell">
      <canvas ref={confettiRef} className="confetti-layer" />

      {/* Desktop Top Navbar */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="nav-left">
            <button type="button" className="nav-logo-btn" onClick={() => navigate('home')}>
              <DrovaLogo size="md" />
            </button>
            <button type="button" className="loc-pill" onClick={() => setShowLocModal(true)}>
              <span className="loc-top">
                <MapPin size={12} color="#FC8019" style={{ flexShrink: 0 }} />
                <span className="loc-text">{user.hostel}</span>
                <ChevronDown size={13} style={{ flexShrink: 0 }} />
              </span>
              <span className="loc-sub">{user.university}</span>
            </button>
          </div>

          <nav className="nav-links" aria-label="Main navigation">
            {DESKTOP_LINKS.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`nav-link ${!openRestaurant && screen === l.id ? 'active' : ''}`}
                onClick={() => navigate(l.id)}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="nav-right">
            <button type="button" className="demo-btn-nav" onClick={startDemoTour}>
              <Play size={13} fill="currentColor" /> PLAY DEMO
            </button>
            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label="Toggle Light/Dark theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button type="button" className="nav-icon-btn" onClick={() => navigate('cart')} aria-label="Cart">
              <ShoppingCart size={16} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </button>
            <button type="button" className="nav-icon-btn" onClick={() => setShowNotifs(true)} aria-label="Notifications">
              <Bell size={16} />
              <span className="notif-dot" />
            </button>
            <button type="button" className="avatar-sm" onClick={() => navigate('profile')} aria-label="Profile">
              {(user.name || 'R')[0].toUpperCase()}
            </button>
          </div>
        </div>
      </header>

      {/* Demo Tour Bar */}
      {demoStep >= 0 && (
        <div className="demo-bar" role="status">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, fontWeight: 700, gap: 10 }}>
            <span>{DEMO_SEQUENCE[demoStep]?.label}</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button type="button" onClick={() => setDemoStep(0)}>Restart</button>
              <button type="button" onClick={stopDemoTour}>Stop</button>
            </div>
          </div>
          <div className="prog-bg" style={{ height: 4, background: 'rgba(255,255,255,0.2)' }}>
            <div className="prog-fill" style={{ width: `${((demoStep + 1) / DEMO_SEQUENCE.length) * 100}%` }} />
          </div>
        </div>
      )}

      {/* Main Screens */}
      <main className="main-area">
        {openRestaurant ? (
          <RestaurantScreen
            restaurant={openRestaurant}
            cart={cart}
            onAddToCart={handleAddToCart}
            onDecrementCart={handleDecCart}
            onBack={() => setOpenRestId(null)}
          />
        ) : screen === 'home' ? (
          <HomeScreen
            cart={cart}
            onAddToCart={handleAddToCart}
            onDecrementCart={handleDecCart}
            activeDrop={drops[0]}
            messMeals={messMeals}
            onOpenSearch={(q) => { setSearchSeed(q); navigate('search'); }}
            onOpenRestaurant={(id) => { setOpenRestId(id); window.scrollTo({ top: 0, behavior: 'instant' }); }}
            onNavigate={navigate}
          />
        ) : screen === 'search' ? (
          <SearchScreen
            initialQuery={searchSeed}
            cart={cart}
            onAddToCart={handleAddToCart}
            onDecrementCart={handleDecCart}
            onOpenRestaurant={(id) => { setOpenRestId(id); window.scrollTo({ top: 0, behavior: 'instant' }); }}
          />
        ) : screen === 'broke' ? (
          <BrokeModeScreen
            budget={budget}
            onBudgetChange={setBudget}
            cart={cart}
            onAddToCart={handleAddToCart}
            onDecrementCart={handleDecCart}
            onOpenRestaurant={(id) => { setOpenRestId(id); window.scrollTo({ top: 0, behavior: 'instant' }); }}
            onBack={() => navigate('home')}
          />
        ) : screen === 'mess-radar' ? (
          <MessRadarScreen
            messMeals={messMeals}
            onSubmitVote={handleSubmitMessVote}
            onBack={() => navigate('home')}
            onNavigate={navigate}
          />
        ) : screen === 'mess-report' ? (
          <MessReportScreen messMeals={messMeals} onToast={showToast} onBack={() => navigate('mess-radar')} />
        ) : screen === 'drops' ? (
          <DropsScreen
            drops={drops}
            onOpenLiveDrop={(id) => { setSelectedDropId(id); navigate('live-drop'); }}
            onJoinDrop={(id) => {
              if (!joinedDropIds.includes(id)) {
                setJoinedDropIds((p) => [...p, id]);
                handleAddDropParticipants(id, 1);
                showToast('Joined Drop!');
              }
            }}
            onNavigate={navigate}
          />
        ) : screen === 'live-drop' ? (
          <LiveDropScreen
            drop={activeDrop}
            secondsLeft={secondsLeft}
            isJoined={joinedDropIds.includes(activeDrop.id)}
            onJoin={() => {
              if (!joinedDropIds.includes(activeDrop.id)) {
                setJoinedDropIds((p) => [...p, activeDrop.id]);
                handleAddDropParticipants(activeDrop.id, 1);
                showToast('Joined this Drop!');
              }
            }}
            onSimAdd={(n) => handleAddDropParticipants(activeDrop.id, n)}
            onReset={() => setDrops(INITIAL_DROPS)}
            onInvite={() => handleCopy(`Join ${activeDrop.name} on DROVA: ${user.referralCode}`)}
            onBack={() => navigate('drops')}
            onNavigate={navigate}
          />
        ) : screen === 'captain' ? (
          <CaptainScreen onBack={() => navigate('drops')} onToast={showToast} />
        ) : screen === 'cart' ? (
          <CartScreen
            cart={cart}
            onAdd={handleAddToCart}
            onDec={handleDecCart}
            onRemove={handleRemoveCart}
            activeDrop={activeDrop}
            appliedCoupon={appliedCoupon}
            couponDiscount={couponDiscount}
            onBack={() => navigate('home')}
            onCheckout={() => navigate('checkout')}
            onBrowse={() => navigate('search')}
          />
        ) : screen === 'checkout' ? (
          <CheckoutScreen
            user={user}
            cart={cart}
            activeDrop={activeDrop}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={(c) => { setAppliedCoupon(c); showToast(`Applied ${c}`); }}
            onRemoveCoupon={() => setAppliedCoupon(null)}
            onPlaceOrder={handlePlaceOrder}
            onBack={() => navigate('cart')}
          />
        ) : screen === 'order-confirm' ? (
          <div className="container fade-in" style={{ maxWidth: 520 }}>
            <div className="card" style={{ textAlign: 'center', padding: 34 }}>
              <CheckCircle2 size={56} color="#16803c" style={{ margin: '0 auto' }} />
              <h1 style={{ fontSize: 26, fontWeight: 800, marginTop: 12 }}>Demo order confirmed!</h1>
              <p style={{ fontSize: 14, color: 'var(--text-2)', marginTop: 6 }}>
                Your order is queued inside <strong>{activeDrop.name}</strong>.
              </p>
              <div className="coupon-card" style={{ marginTop: 18, padding: 16 }}>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Pickup Code</div>
                <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: '0.06em' }}>{latestOrder?.code || 'DRV-4821'}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 20 }}>
                <button type="button" className="btn btn-primary btn-full" onClick={() => navigate('gate-pass')}>Open Gate Pass</button>
                <button type="button" className="btn btn-soft btn-full" onClick={() => navigate('home')}>Back to Home</button>
              </div>
            </div>
          </div>
        ) : screen === 'gate-pass' ? (
          <GatePassScreen
            order={latestOrder}
            user={user}
            onCopy={handleCopy}
            onCollect={handleMarkCollected}
            onBack={() => navigate('orders')}
          />
        ) : screen === 'orders' ? (
          <OrdersScreen
            orders={orders}
            onOpenPass={(o) => { setLatestOrder(o); navigate('gate-pass'); }}
            onReorder={handleReorder}
            onBack={() => navigate('home')}
          />
        ) : screen === 'rewards' ? (
          <RewardsScreen
            wallet={wallet}
            points={points}
            streak={streak}
            savings={savings}
            onCopy={handleCopy}
            onApplyCoupon={(c) => { setAppliedCoupon(c); navigate('cart'); showToast(`Coupon ${c} ready in cart`); }}
            onNavigate={navigate}
            onBack={() => navigate('home')}
          />
        ) : screen === 'refer' ? (
          <ReferScreen onCopy={handleCopy} onToast={showToast} onBack={() => navigate('rewards')} />
        ) : screen === 'leaderboard' ? (
          <LeaderboardScreen myPoints={points} onBack={() => navigate('rewards')} />
        ) : screen === 'wrapped' ? (
          <WrappedScreen savings={savings} onToast={showToast} onBack={() => navigate('rewards')} />
        ) : (
          <ProfileScreen
            user={user}
            onUpdateUser={(u) => setUser((p) => ({ ...p, ...u }))}
            theme={theme}
            onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            budget={budget}
            onBudgetChange={setBudget}
            ordersCount={orders.length}
            onNavigate={navigate}
            onReplayIntro={() => { setSplashKey((k) => k + 1); setShowSplash(true); }}
            onResetDemo={handleResetDemo}
            onLogout={() => { setAuthState('login'); showToast('Logged out'); }}
            onBack={() => navigate('home')}
            onToast={showToast}
          />
        )}
      </main>

      {/* Mobile PLAY DEMO FAB */}
      {demoStep < 0 && (
        <button type="button" className="play-fab" onClick={startDemoTour}>
          <Play size={13} fill="currentColor" /> PLAY DEMO
        </button>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className="bottom-nav" aria-label="Mobile navigation">
        {MOBILE_LINKS.map((l) => {
          const Icon = l.icon;
          const active = !openRestaurant && screen === l.id;
          return (
            <button key={l.id} type="button" className={`bnav-btn ${active ? 'active' : ''}`} onClick={() => navigate(l.id)}>
              <Icon size={20} strokeWidth={active ? 2.4 : 1.9} />
              <span>{l.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Location Modal */}
      {showLocModal && (
        <div className="modal-bg" onClick={() => setShowLocModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800 }}>Change hostel location</h2>
              <button type="button" className="back-btn" onClick={() => setShowLocModal(false)}><X size={16} /></button>
            </div>
            {HOSTELS.map((h) => (
              <button
                key={h}
                type="button"
                className="row-line"
                style={{ width: '100%', border: 'none', borderBottom: '1px solid var(--border)', background: 'transparent', color: user.hostel === h ? 'var(--orange)' : 'var(--text)', fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
                onClick={() => { setUser((u) => ({ ...u, hostel: h })); setShowLocModal(false); showToast(`Switched to ${h}`); }}
              >
                <span>{h}</span>
                <span>{user.hostel === h ? '✓' : ''}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Notifications Modal */}
      {showNotifs && (
        <div className="modal-bg" onClick={() => setShowNotifs(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800 }}>Notifications</h2>
              <button type="button" className="back-btn" onClick={() => setShowNotifs(false)}><X size={16} /></button>
            </div>
            <div className="row-line" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
              <strong style={{ fontSize: 14 }}>Chitkara Night Drop</strong>
              <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>{drops[0].participants} students joined — fee is ₹{calcDropFee(drops[0].participants)}</span>
            </div>
            <div className="row-line" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
              <strong style={{ fontSize: 14 }}>Mess Radar Alert</strong>
              <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>Dinner (Tinda, Roti, Dal) rated 1.8/5 tonight.</span>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
      {showSplash && <SplashScreen key={splashKey} onComplete={handleSplashDone} />}
    </div>
  );
}
