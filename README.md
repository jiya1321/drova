# DROVA — One Drop. Better Deals. Together.

> **Concept Prototype:** Interactive food-ordering and hostel group-drop web application prototype built with simulated demo data. No real payments, OTP, backend servers, or live GPS tracking are used.

DROVA is a group food-ordering concept designed for hostel students. Students join a timed group order called a **Drop** to lower delivery fees while keeping **separate carts and individual payments** — one coordinated delivery brings everyone's orders to the hostel gate together.

---

## Key Features & Screens

| Flow / Area | Screen | What It Does |
| --- | --- | --- |
| **Intro** | **3D Splash Screen** (`SplashScreen.jsx`) | Three.js cartoon food (burger, pizza slice, fries, momos) floating and dropping into a delivery bag, logo reveal with confetti, optional Web Audio pop sound (muted by default), Skip button, and 2D/CSS fallback if WebGL is unavailable. Plays once per session; replayable from **Profile → Replay Splash Intro**. |
| **Auth** | **Login & Signup** (`LoginScreen.jsx`, `SignupScreen.jsx`) | Simulated phone/password login, forgot password notice, Google login demo option, signup validation, and one-tap **Continue as Demo Student**. |
| **Discovery** | **Home** (`HomeScreen.jsx`) | Orange hero banner, 8 food categories, **Active Drop preview** (`Chitkara Night Drop`), **Mess Radar preview**, **DROVA Specials**, **Meals under ₹99** (`Veg Burger ₹79`, `Paneer Roll ₹89`, `Fried Rice ₹89`, `Momos ₹69`, `Chole Bhature ₹99`), and **Popular near campus**. |
| **Search & Menu** | **Search & Restaurant** (`SearchScreen.jsx`, `RestaurantScreen.jsx`) | Live search across dishes and restaurants, category pills, menu search, dietary filters (`Vegetarian`, `Jain`, `Egg`, `Non-vegetarian`), and `+ Add` / quantity controls. |
| **Budget** | **Broke Mode** (`BrokeModeScreen.jsx`) | Daily budget presets (`₹80`, `₹100`, `₹150`, `₹200`) + custom input, diet filters, and live filtered meal grid. |
| **Mess Utility** | **Mess Radar & Mess Report** (`MessRadarScreen.jsx`, `MessReportScreen.jsx` via `CommunityScreens.jsx`) | Rate Breakfast (*Poha*), Lunch (*Rajma Chawal*), and Dinner (*Tinda, Roti, Dal*) with `Eat Today` / `Your Choice` / `Skip Alert`, live average rating updates, weekly mess quality chart, and demo report download. |
| **Group Pooling** | **The Drop & Live Drop Dashboard** (`DropsScreen.jsx`, `LiveDropScreen.jsx`) | Browse available Drops, view proposed pilot fee tiers, circular progress indicator, countdown timer, live participants, invite button, and `+1` / `+3` / `Reset` demo simulator with milestone confetti. |
| **Coordination** | **Drop Captain** (`CaptainScreen.jsx`) | Volunteer per hostel floor, view orders to collect, captain reward details (`FREE fee`, `+50 pts`), and safety/handover checklist. |
| **Ordering** | **Cart, Checkout & Order Confirmation** (`CartScreen.jsx`, `CheckoutScreen.jsx`) | Individual cart with bill breakdown (item total, 5% taxes, live Drop fee, coupon discount), simulated payment selection, proposed coupons, clear fee disclosure + **Back out** option, and simulated order placement. |
| **Pickup** | **Gate Pass** (`GatePassScreen.jsx`) | Pickup verification code (`DRV-4821`), generated QR-style visual, 5-step status timeline (`Drop joined → Collected`), Copy code, **Mark as collected**, **Safe Pickup** toggle, and alternate collector field. |
| **Engagement** | **My Orders, Rewards & Wallet, Refer & Earn, Squad Leaderboard, Weekly Drop Wrapped** (`CommunityScreens.jsx`) | Order history with reorder & pass view, wallet balance (`₹120`), DROVA points, streaks, badges, proposed coupons, referral code (`JIYA30`), weekly/monthly leaderboard podium, and shareable weekly recap card. |
| **Account** | **Profile & Settings** (`ProfileScreen.jsx`) | Edit name & hostel, saved addresses, **Dark / Light mode toggle**, notifications, privacy mode, dietary/budget preferences, Replay Splash Intro, Reset Demo Data, and Logout. |

---

## Judge Demo Mode (`PLAY DEMO`)

Click **`PLAY DEMO`** (top navbar on desktop, floating button on mobile) to auto-run a ~35-second guided walkthrough across:

1. Home
2. Mess Radar (dinner rating highlight)
3. Mess Report (weekly analytics)
4. Broke Mode (meals under ₹150)
5. Adds **Paneer Roll (`₹89`)** to cart
6. Live Drop Dashboard (`Chitkara Night Drop`)
7. Milestone jump (`18 → 25` joined, fee drops `₹25 → ₹10` with confetti)
8. Cart (individual bill)
9. Checkout (simulated order)
10. Gate Pass (`DRV-4821`)

Use **Restart** or **Stop** in the top demo bar at any time.

---

## Proposed Pilot Assumptions & Preloaded Demo Data

> **Disclaimer:** All pricing, delivery fee thresholds, coupons, wallet credits, and ratings are **proposed prototype assumptions and dummy data** — not actual Swiggy pricing or live offers.

### Pilot Delivery Fee Structure

| Participants Joined | Proposed Delivery Fee |
| --- | ---: |
| 1–9 students | ₹40 |
| 10–24 students | ₹25 |
| 25+ students | ₹10 |

### Preloaded Demo Student

- **Name:** Rohan
- **University:** Chitkara University
- **Location:** Hostel, Block C (Floor 2, Room C-204)
- **Wallet:** ₹120
- **Daily/Weekly Budget:** ₹150
- **Streak:** 2 Drops
- **Friends:** 3 (Ananya, Kabir, Mehak)
- **Badges Unlocked:** 1 (*Mess Rebel*)
- **Referral Code:** `JIYA30`
- **Previous Orders:** 2
- **Sample Coupons:** `WELCOME40`, `DROVA30`, `SQUAD25`, `NIGHT10`, `HOSTEL50`

---

## Tech Stack

- **Framework:** React 19 + Vite 6
- **3D Animation:** Three.js (`three`)
- **Icons:** Lucide React (`lucide-react`)
- **Styling:** Custom CSS with CSS variables (`src/styles/theme.css`) supporting Light (warm cream `#FAF6F0` + white + `#FC8019` orange) and Dark (`#121212` + `#1C1C1C` + `#FC8019`) themes
- **Persistence:** Browser `localStorage` (`drova_app_state_v1`) and `sessionStorage` (`drova_splash_v7`)

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (tested on Node v26)
- **npm** 9+

### Run Locally

```bash
npm install
npm run dev
```

Open **`http://localhost:5173/`** in your browser.

> **Windows PowerShell note:** If script execution policy blocks `npm`, use `npm.cmd` instead:
>
> ```powershell
> npm.cmd install
> npm.cmd run dev
> ```

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```text
swiggy app/
├── index.html                  # App entry HTML, fonts, and favicon
├── package.json                # Scripts and dependencies
├── vite.config.js              # Vite configuration
├── public/
│   └── images/                 # Local food photography and app-logo.png
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # App state, routing, navbar, bottom nav, PLAY DEMO runner
    ├── styles/
    │   └── theme.css           # Light/Dark design tokens, responsive layouts, splash styles
    ├── data/
    │   └── drovaData.js        # Restaurants, dishes, Drops, mess menu, coupons, leaderboard
    ├── components/
    │   ├── AddButton.jsx       # + Add / quantity stepper control
    │   ├── Brand.jsx           # Logo mark + DROVA wordmark
    │   ├── FoodCard.jsx        # Reusable meal card
    │   ├── RestaurantCard.jsx  # Reusable restaurant card
    │   ├── SafeImg.jsx         # Image wrapper with local fallback
    │   └── SplashScreen.jsx    # Three.js 3D intro + 2D fallback + confetti
    └── screens/
        ├── LoginScreen.jsx
        ├── SignupScreen.jsx
        ├── HomeScreen.jsx
        ├── SearchScreen.jsx
        ├── RestaurantScreen.jsx
        ├── BrokeModeScreen.jsx
        ├── MessRadarScreen.jsx
        ├── DropsScreen.jsx
        ├── LiveDropScreen.jsx
        ├── CaptainScreen.jsx
        ├── CartScreen.jsx
        ├── CheckoutScreen.jsx
        ├── GatePassScreen.jsx
        ├── CommunityScreens.jsx # Orders, Rewards, Refer, Leaderboard, Mess Report, Wrapped
        └── ProfileScreen.jsx
```

*(Note: `src/screens/` also contains a few earlier iteration screen files — `DropDetailScreen.jsx`, `FeatureScreens.jsx`, `HostelSelectScreen.jsx`, `LandingPage.jsx`, `RewardsScreen.jsx`, `WelcomeScreen.jsx`, and `src/components/SubHeader.jsx` — which are currently unused by `App.jsx` and can be safely archived or removed whenever desired.)*

---

## State & Resetting Demo Data

- Cart items, theme preference, selected hostel, mess votes, active Drop participant counts, orders, wallet, points, and streak persist in browser **`localStorage`** (`drova_app_state_v1`).
- The splash screen runs **once per browser tab session** (`sessionStorage` key `drova_splash_v7`).
- To start completely fresh, go to **Profile → Reset Demo Data** (or clear site storage in browser DevTools).

---

## Branding & Asset Notes

- Food photos live locally in `public/images/` for fast, offline-safe loading, and `SafeImg.jsx` provides a fallback image if any image fails to load.
- `public/images/app-logo.png` is currently set to the logo image provided during prototyping. If presenting or publishing DROVA as an independent brand outside an internal Swiggy-feature concept, replace `public/images/app-logo.png` with an original brand mark.
