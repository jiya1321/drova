export const DEMO_USER = {
  name: 'Rohan',
  university: 'Chitkara University',
  hostel: 'Hostel, Block C',
  floor: 2,
  room: 'C-204',
  phone: '+91 98765 43210',
  email: 'rohan@chitkara.edu.in',
  wallet: 120,
  weeklyBudget: 150,
  streak: 2,
  friendsCount: 3,
  badgesCount: 1,
  referralCode: 'JIYA30',
};

export const HOSTELS = [
  'Hostel, Block C',
  'Hostel, Block A',
  'IBN Hostel',
  'Franklin Hostel',
  'Marco Polo Hostel',
  'Rajpura Scholars PG',
];

export const UNIVERSITIES = [
  'Chitkara University',
  'Thapar Institute',
  'Chandigarh University',
];

export const FALLBACK_IMG = '/images/bright-thali.jpg';

export const CATEGORIES = [
  { id: 'Biryani', label: 'Biryani', image: '/images/bright-biryani.jpg' },
  { id: 'Burgers', label: 'Burgers', image: '/images/bright-burger.jpg' },
  { id: 'Pizza', label: 'Pizza', image: '/images/bright-pizza.jpg' },
  { id: 'North Indian', label: 'North Indian', image: '/images/bright-paneer.jpg' },
  { id: 'South Indian', label: 'South Indian', image: '/images/bright-dosa.jpg' },
  { id: 'Momos', label: 'Momos', image: '/images/bright-momos.jpg' },
  { id: 'Chinese', label: 'Chinese', image: '/images/bright-noodles.jpg' },
  { id: 'Beverages', label: 'Beverages', image: '/images/bun-maska-chai.jpg' },
];

export const DROVA_SPECIALS = [
  { id: 'night-drop', title: 'The Night Drop', sub: '18 joined • ₹25 fee', image: '/images/bright-biryani.jpg', target: 'drops' },
  { id: 'budget-meals', title: 'Budget Meals', sub: 'Picks under ₹99', image: '/images/bright-dosa.jpg', target: 'broke' },
  { id: 'squad-combos', title: 'Squad Combos', sub: 'Shareable hostel boxes', image: '/images/bright-pizza.jpg', target: 'search' },
  { id: 'midnight-cravings', title: 'Midnight Cravings', sub: 'Chai, rolls & momos', image: '/images/bun-maska-chai.jpg', target: 'drops' },
];

export const RESTAURANTS = [
  {
    id: 'campus-food-hub',
    name: 'Campus Food Hub',
    cuisine: 'North Indian, Fast Food, Rolls',
    rating: 4.6,
    deliveryTime: '20-25 mins',
    startingPrice: '₹69',
    area: 'Near Block C Gate',
    image: '/images/bright-thali.jpg',
    menu: [
      { id: 'veg-burger', name: 'Veg Burger', price: 79, rating: 4.5, diet: 'Vegetarian', isVeg: true, category: 'Burgers', image: '/images/bright-burger.jpg', under99: true, desc: 'Crispy aloo tikki patty, fresh lettuce, cheese & tangy mayo.' },
      { id: 'paneer-roll', name: 'Paneer Roll', price: 89, rating: 4.7, diet: 'Vegetarian', isVeg: true, category: 'North Indian', image: '/images/bright-rolls.jpg', under99: true, desc: 'Grilled paneer tikka wrapped in flaky paratha with mint chutney.' },
      { id: 'chole-bhature', name: 'Chole Bhature', price: 99, rating: 4.6, diet: 'Vegetarian', isVeg: true, category: 'North Indian', image: '/images/bright-thali.jpg', under99: true, desc: 'Spiced Punjabi chole served with 2 fluffy golden bhature.' },
      { id: 'jain-paneer', name: 'Jain Butter Paneer Bowl', price: 145, rating: 4.6, diet: 'Jain', isVeg: true, category: 'North Indian', image: '/images/bright-paneer.jpg', desc: 'No onion, no garlic creamy tomato paneer over jeera rice.' },
    ],
  },
  {
    id: 'wok-street',
    name: 'Wok Street Hostel Co.',
    cuisine: 'Momos, Chinese, Fried Rice',
    rating: 4.5,
    deliveryTime: '18-24 mins',
    startingPrice: '₹69',
    area: 'Gate 2 Lane',
    image: '/images/bright-noodles.jpg',
    menu: [
      { id: 'momos', name: 'Momos', price: 69, rating: 4.6, diet: 'Vegetarian', isVeg: true, category: 'Momos', image: '/images/bright-momos.jpg', under99: true, desc: '8 soft steamed veg momos with spicy red chutney & mayo.' },
      { id: 'fried-rice', name: 'Fried Rice', price: 89, rating: 4.4, diet: 'Jain', isVeg: true, category: 'Chinese', image: '/images/bright-noodles.jpg', under99: true, desc: 'Wok-tossed veg fried rice with crisp peppers (Jain option).' },
      { id: 'egg-noodles', name: 'Egg Hakka Noodles', price: 129, rating: 4.5, diet: 'Egg', isVeg: false, category: 'Chinese', image: '/images/hakka-noodles.jpg', desc: 'Smoky noodles tossed with spiced scrambled egg & veggies.' },
      { id: 'chilli-paneer', name: 'Chilli Paneer Bowl', price: 159, rating: 4.6, diet: 'Vegetarian', isVeg: true, category: 'Chinese', image: '/images/chilli-paneer.jpg', desc: 'Glossy Indo-Chinese chilli paneer cubes over fried rice.' },
    ],
  },
  {
    id: 'nizam-biryani',
    name: 'Nizam Biryani House',
    cuisine: 'Biryani, Kebabs, Rolls',
    rating: 4.8,
    deliveryTime: '22-28 mins',
    startingPrice: '₹129',
    area: 'Opposite Main Gate',
    image: '/images/bright-biryani.jpg',
    menu: [
      { id: 'chicken-biryani', name: 'Hyderabadi Chicken Biryani', price: 179, rating: 4.8, diet: 'Non-vegetarian', isVeg: false, category: 'Biryani', image: '/images/bright-biryani.jpg', desc: 'Slow-cooked saffron basmati, tender chicken & raita.' },
      { id: 'egg-biryani', name: 'Masala Egg Biryani', price: 129, rating: 4.5, diet: 'Egg', isVeg: false, category: 'Biryani', image: '/images/bright-biryani.jpg', desc: 'Fragrant dum biryani topped with two spiced masala eggs.' },
      { id: 'paneer-rice', name: 'Paneer Tikka Rice Bowl', price: 149, rating: 4.7, diet: 'Vegetarian', isVeg: true, category: 'North Indian', image: '/images/paneer-rice-bowl.jpg', desc: 'Charred paneer tikka over fragrant jeera rice.' },
    ],
  },
  {
    id: 'dosa-brew',
    name: 'Dosa & Chai Junction',
    cuisine: 'South Indian, Pizza, Beverages',
    rating: 4.7,
    deliveryTime: '15-22 mins',
    startingPrice: '₹79',
    area: 'Hostel Block C Road',
    image: '/images/bright-dosa.jpg',
    menu: [
      { id: 'masala-dosa', name: 'Butter Masala Dosa', price: 89, rating: 4.7, diet: 'Vegetarian', isVeg: true, category: 'South Indian', image: '/images/bright-dosa.jpg', under99: true, desc: 'Crisp golden dosa with spiced potato, chutney & sambar.' },
      { id: 'chai-bun', name: 'Masala Chai & Bun Maska', price: 79, rating: 4.8, diet: 'Vegetarian', isVeg: true, category: 'Beverages', image: '/images/bun-maska-chai.jpg', under99: true, desc: 'Steaming masala cutting chai paired with buttered bun.' },
      { id: 'margherita', name: 'Classic Margherita Pizza', price: 149, rating: 4.5, diet: 'Jain', isVeg: true, category: 'Pizza', image: '/images/bright-pizza.jpg', desc: '7" fresh dough crust with melted mozzarella & basil.' },
      { id: 'chicken-sandwich', name: 'Crispy Chicken Burger Combo', price: 169, rating: 4.6, diet: 'Non-vegetarian', isVeg: false, category: 'Burgers', image: '/images/burger-fries.jpg', desc: 'Crispy chicken patty burger with salted fries & dip.' },
    ],
  },
];

export const ALL_DISHES = RESTAURANTS.flatMap((r) =>
  r.menu.map((item) => ({
    ...item,
    restaurantId: r.id,
    restaurantName: r.name,
    deliveryTime: r.deliveryTime,
  }))
);

export const INITIAL_DROPS = [
  {
    id: 'chitkara-night-drop',
    name: 'Chitkara Night Drop',
    restaurant: 'Campus Food Hub',
    closesAt: '8:15 PM',
    eta: '9:00 PM',
    participants: 18,
    target: 25,
    status: 'Filling fast',
    image: '/images/bright-biryani.jpg',
  },
  {
    id: 'midnight-chai-drop',
    name: 'Midnight Cravings Drop',
    restaurant: 'Dosa & Chai Junction',
    closesAt: '11:30 PM',
    eta: '12:10 AM',
    participants: 11,
    target: 25,
    status: 'Open',
    image: '/images/bun-maska-chai.jpg',
  },
  {
    id: 'wok-squad-drop',
    name: 'Wok Squad Combo Drop',
    restaurant: 'Wok Street Hostel Co.',
    closesAt: '9:00 PM',
    eta: '9:40 PM',
    participants: 7,
    target: 25,
    status: 'Early bird',
    image: '/images/bright-momos.jpg',
  },
];

// Proposed pilot delivery fee structure: 1-9: ₹40 | 10-24: ₹25 | 25+: ₹10
export function calcDropFee(participants) {
  if (participants >= 25) return 10;
  if (participants >= 10) return 25;
  return 40;
}

export function getNextFeeInfo(participants) {
  if (participants >= 25) return { needed: 0, nextFee: 10 };
  if (participants >= 10) return { needed: 25 - participants, nextFee: 10 };
  return { needed: 10 - participants, nextFee: 25 };
}

export const INITIAL_PARTICIPANTS = [
  { id: 'p1', name: 'Ananya', room: 'C-208', initials: 'AN', color: '#FC8019', meal: 'Paneer Roll' },
  { id: 'p2', name: 'Kabir', room: 'C-315', initials: 'KB', color: '#16803C', meal: 'Veg Burger' },
  { id: 'p3', name: 'Mehak', room: 'C-109', initials: 'MK', color: '#7C3AED', meal: 'Momos' },
  { id: 'p4', name: 'Dev', room: 'C-214', initials: 'DV', color: '#2563EB', meal: 'Fried Rice' },
  { id: 'p5', name: 'Simran', room: 'C-402', initials: 'SM', color: '#DB2777', meal: 'Chole Bhature' },
];

export const INITIAL_MESS_MEALS = [
  { id: 'breakfast', slot: 'Breakfast', name: 'Poha', rating: 3.8, votes: 64, image: '/images/bright-dosa.jpg' },
  { id: 'lunch', slot: 'Lunch', name: 'Rajma Chawal', rating: 4.2, votes: 92, image: '/images/bright-thali.jpg' },
  { id: 'dinner', slot: 'Dinner', name: 'Tinda, Roti, Dal', rating: 1.8, votes: 118, image: '/images/bright-paneer.jpg' },
];

export const WEEKLY_MESS_CHART = [
  { day: 'Mon', meal: 'Rajma', rating: 4.2 },
  { day: 'Tue', meal: 'Lauki', rating: 2.1 },
  { day: 'Wed', meal: 'Paneer', rating: 4.4 },
  { day: 'Thu', meal: 'Mix Veg', rating: 2.8 },
  { day: 'Fri', meal: 'Chole', rating: 4.0 },
  { day: 'Sat', meal: 'Tinda', rating: 1.8 },
  { day: 'Sun', meal: 'Special', rating: 4.5 },
];

export const COUPONS = [
  { code: 'WELCOME40', title: 'First Drop offer', desc: '₹40 OFF on orders above ₹129 (Proposed demo offer)', minOrder: 129, discount: 40 },
  { code: 'DROVA30', title: 'Referral reward', desc: '₹30 OFF on orders above ₹99 (Proposed demo offer)', minOrder: 99, discount: 30 },
  { code: 'SQUAD25', title: 'Squad milestone reward', desc: '₹25 OFF on orders above ₹99 (Proposed demo offer)', minOrder: 99, discount: 25 },
  { code: 'NIGHT10', title: 'Midnight Drop offer', desc: '₹10 OFF on any order (Proposed demo offer)', minOrder: 69, discount: 10 },
  { code: 'HOSTEL50', title: 'Hostel campaign reward', desc: '₹50 OFF on orders above ₹199 (Proposed demo offer)', minOrder: 199, discount: 50 },
];

export const INITIAL_ORDERS = [
  {
    id: 'DRV-4790',
    date: 'Yesterday, 8:20 PM',
    restaurant: 'Campus Food Hub',
    items: [{ id: 'paneer-roll', name: 'Paneer Roll', qty: 1, price: 89 }],
    total: 114,
    status: 'Collected',
    code: 'DRV-4790',
    gate: 'Block C Main Gate',
  },
  {
    id: 'DRV-4712',
    date: '16 Dec, 8:05 PM',
    restaurant: 'Wok Street Hostel Co.',
    items: [{ id: 'momos', name: 'Momos', qty: 1, price: 69 }],
    total: 94,
    status: 'Collected',
    code: 'DRV-4712',
    gate: 'Block C Main Gate',
  },
];

export const INITIAL_LEADERBOARD = [
  { id: 'l1', name: 'Ananya', room: 'C-208', drops: 9, saved: 340, points: 410 },
  { id: 'l2', name: 'Kabir', room: 'C-315', drops: 7, saved: 280, points: 330 },
  { id: 'l3', name: 'Mehak', room: 'C-109', drops: 6, saved: 250, points: 295 },
  { id: 'l4', name: 'Rohan', room: 'C-204', drops: 4, saved: 240, points: 180, isMe: true },
  { id: 'l5', name: 'Dev', room: 'C-214', drops: 3, saved: 140, points: 150 },
];

export const BADGES = [
  { id: 'mess-rebel', name: 'Mess Rebel', desc: 'Rated a skip-worthy dinner', unlocked: true },
  { id: 'drop-starter', name: 'Drop Starter', desc: 'Complete a 5-Drop streak', unlocked: false },
  { id: 'captain', name: 'Drop Captain', desc: 'Coordinate 3 floor pickups', unlocked: false },
  { id: 'squad-boss', name: 'Squad Boss', desc: 'Invite 3 roommates', unlocked: false },
];

export const REWARD_HISTORY = [
  { id: 'r1', title: 'Mess Radar dinner vote', date: 'Today', amount: '+10 pts', positive: true },
  { id: 'r2', title: 'Night Drop fee split saving', date: 'Yesterday', amount: '+₹25', positive: true },
  { id: 'r3', title: 'Referral bonus (Kabir joined)', date: '18 Dec', amount: '+₹30', positive: true },
  { id: 'r4', title: 'Used on Order DRV-4712', date: '16 Dec', amount: '-₹15', positive: false },
];

export const STATUS_TIMELINE = [
  'Drop joined',
  'Restaurant preparing',
  'Order ready',
  'Reached hostel gate',
  'Collected',
];
