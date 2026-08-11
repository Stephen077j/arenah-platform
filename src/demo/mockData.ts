import type { User } from '@/api/auth';
import type { DashboardData } from '@/types/super-admin';

export const DEMO_STORAGE_KEY = 'arenah_demo_state_v1';

export const demoUser: User = {
  id: 'usr-demo-001', email: 'demo@arenah.app', fullname: 'Amina Rakoto', phone: '+261 34 12 345 67', avatar_url: null, role: 'client',
  profile: { bio: 'Cliente Arenah depuis 2024', address: 'Lot II M 45', city: 'Antananarivo', country: 'Madagascar' },
};

export const demoAccounts: User[] = [
  demoUser,
  { ...demoUser, id: 'usr-demo-002', email: 'client@arenah.app', fullname: 'Tiana Andriam', phone: '+261 32 45 678 90' },
  { ...demoUser, id: 'usr-demo-003', email: 'vip@arenah.app', fullname: 'Lova Raveloson', phone: '+261 33 11 222 33', profile: { ...demoUser.profile, bio: 'Membre Arenah VIP' } },
];

export const demoStores = [
  { id: 'store-001', name: 'Arenah Sports', module: 'boutique', category: 'Sport & lifestyle', city: 'Antananarivo', rating: 4.8, productIds: ['prod-001', 'prod-002', 'prod-006', 'prod-007'] },
  { id: 'store-002', name: 'La Table Arenah', module: 'restaurant', category: 'Cuisine malgache & fusion', city: 'Antananarivo', rating: 4.9, productIds: ['prod-003', 'prod-004', 'prod-008', 'prod-009', 'prod-010'] },
];

export const demoProducts = [
  { id: 'prod-001', name: 'Maillot Arenah domicile', description: 'Maillot respirant aux couleurs du club.', price: 85000, category: 'Sport', module: 'boutique', store_id: 'store-001', image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80', stock: 18, avg_rating: 4.8, review_count: 24, order_count: 46 },
  { id: 'prod-002', name: 'Gourde inox Arenah', description: 'Gourde isotherme 500 ml.', price: 45000, category: 'Accessoires', module: 'boutique', store_id: 'store-001', image_url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80', stock: 31, avg_rating: 4.6, review_count: 17, order_count: 35 },
  { id: 'prod-006', name: 'Sac banane urbain', description: 'Compact, pratique et résistant.', price: 55000, category: 'Accessoires', module: 'boutique', store_id: 'store-001', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80', stock: 12, avg_rating: 4.7, review_count: 15, order_count: 28 },
  { id: 'prod-007', name: 'Casquette Arenah noire', description: 'Casquette coton ajustable.', price: 35000, category: 'Sport', module: 'boutique', store_id: 'store-001', image_url: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80', stock: 24, avg_rating: 4.5, review_count: 12, order_count: 21 },
  { id: 'prod-003', name: 'Poulet braisé signature', description: 'Poulet braisé, riz parfumé et achards maison.', price: 28000, category: 'Plats', module: 'restaurant', store_id: 'store-002', image_url: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800&q=80', stock: 24, avg_rating: 4.9, review_count: 63, order_count: 112 },
  { id: 'prod-004', name: 'Bowl fraîcheur avocat', description: 'Avocat, quinoa, légumes croquants et sauce citron.', price: 22000, category: 'Plats', module: 'restaurant', store_id: 'store-002', image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80', stock: 18, avg_rating: 4.7, review_count: 41, order_count: 78 },
  { id: 'prod-008', name: 'Ravitoto au porc confit', description: 'Recette traditionnelle mijotée lentement.', price: 26000, category: 'Plats', module: 'restaurant', store_id: 'store-002', image_url: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80', stock: 15, avg_rating: 4.8, review_count: 37, order_count: 66 },
  { id: 'prod-009', name: 'Tartelette mangue vanille', description: 'Dessert frais aux mangues de saison.', price: 14000, category: 'Desserts', module: 'restaurant', store_id: 'store-002', image_url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80', stock: 10, avg_rating: 4.6, review_count: 19, order_count: 34 },
  { id: 'prod-010', name: 'Jus gingembre citron', description: 'Boisson maison fraîche et légèrement épicée.', price: 9000, category: 'Boissons', module: 'restaurant', store_id: 'store-002', image_url: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80', stock: 30, avg_rating: 4.7, review_count: 22, order_count: 48 },
];

export const demoPromos = [
  { code: 'BIENVENUE10', type: 'percentage', value: 10, module: null, valid_until: '2026-12-31', label: 'Bienvenue chez Arenah', badge: '-10%', hint: 'Sur votre première commande' },
  { code: 'SPORT5000', type: 'fixed', value: 5000, module: 'gym', valid_until: '2026-09-30', label: 'Passion sport', badge: '-5 000 Ar', hint: 'Sur un abonnement mensuel' },
  { code: 'RESTO15', type: 'percentage', value: 15, module: 'restaurant', valid_until: '2026-08-31', label: 'Dîner en duo', badge: '-15%', hint: 'Valable ce mois-ci' },
];

export const demoOrders = [
  { id: 'ord-1042', order_number: 'AR-2026-1042', status: 'preparing', total: 113000, module: 'restaurant', created_at: '2026-08-10T18:42:00Z', items: [{ product_id: 'prod-003', name: 'Poulet braisé signature', quantity: 2, price: 28000 }, { product_id: 'prod-002', name: 'Gourde inox Arenah', quantity: 1, price: 45000 }] },
  { id: 'ord-1038', order_number: 'AR-2026-1038', status: 'delivered', total: 85000, module: 'boutique', created_at: '2026-08-07T09:15:00Z', items: [{ product_id: 'prod-001', name: 'Maillot Arenah domicile', quantity: 1, price: 85000 }] },
  { id: 'ord-1021', order_number: 'AR-2026-1021', status: 'completed', total: 44000, module: 'restaurant', created_at: '2026-07-29T12:20:00Z', items: [{ product_id: 'prod-004', name: 'Bowl fraîcheur avocat', quantity: 2, price: 22000 }] },
];

export const demoBookings = [
  { id: 'book-001', booking_type: 'gym', title: 'Abonnement Performance', status: 'confirmed', amount: 120000, date: '2026-08-15', created_at: '2026-08-01T08:00:00Z' },
  { id: 'book-002', booking_type: 'show', title: 'Jazz au clair de lune', status: 'confirmed', amount: 70000, date: '2026-08-22', created_at: '2026-08-05T14:30:00Z' },
  { id: 'book-003', booking_type: 'salon', title: 'Massage relaxant 60 min', status: 'completed', amount: 65000, date: '2026-07-18', created_at: '2026-07-10T11:00:00Z' },
];

export const demoShows = [{ id: 'show-001', title: 'Jazz au clair de lune', artist: 'Mamy & The Blue Notes', date: '2026-08-11', time: '20:00', venue: 'Grande salle Arenah', category: 'Concert', base_price: 35000 }];

export const demoDashboard: DashboardData = {
  stats: { revenue: 186450000, clients: 1284, moduleAdmins: 14, orders: 842, reservations: 316, activeModules: 11, criticalAlerts: 2, activeClients24h: 87 },
  revenue: [{ date: '2026-08-05', revenue: 23800000 }, { date: '2026-08-06', revenue: 27400000 }, { date: '2026-08-07', revenue: 31200000 }, { date: '2026-08-08', revenue: 28900000 }, { date: '2026-08-09', revenue: 35100000 }, { date: '2026-08-10', revenue: 40050000 }],
  modulePerformance: [{ module: 'Restaurant', value: 31, share: 31 }, { module: 'Boutique', value: 24, share: 24 }, { module: 'Hôtel', value: 18, share: 18 }, { module: 'Sport', value: 15, share: 15 }, { module: 'Autres', value: 12, share: 12 }],
  userGrowth: [{ date: '2026-08-05', users: 1210 }, { date: '2026-08-06', users: 1228 }, { date: '2026-08-07', users: 1241 }, { date: '2026-08-08', users: 1256 }, { date: '2026-08-09', users: 1270 }, { date: '2026-08-10', users: 1284 }],
  alerts: [{ id: 'alert-1', type: 'warning', title: 'Stock faible', message: '4 produits passent sous le seuil minimum.', createdAt: '2026-08-11T08:20:00Z' }, { id: 'alert-2', type: 'info', title: 'Nouveau module', message: 'Le planning piscine a été mis à jour.', createdAt: '2026-08-10T16:45:00Z' }],
  activity: [{ id: 'act-1', action: 'Commande validée', entity: 'AR-2026-1042', actorEmail: 'demo@arenah.app', createdAt: '2026-08-10T18:42:00Z' }, { id: 'act-2', action: 'Nouvelle réservation', entity: 'Jazz au clair de lune', actorEmail: 'client@arenah.app', createdAt: '2026-08-10T17:10:00Z' }, { id: 'act-3', action: 'Produit ajouté', entity: 'Gourde inox Arenah', actorEmail: 'admin@arenah.app', createdAt: '2026-08-10T11:00:00Z' }],
};

export const demoHomeFeed = { top_products: demoProducts, promos: demoPromos, testimonials: [{ module: 'restaurant', rating: 5, comment: 'Une expérience fluide et délicieuse.', fullname: 'Lova R.', created_at: '2026-08-08' }, { module: 'hotel', rating: 5, comment: 'La réservation était instantanée.', fullname: 'Tiana M.', created_at: '2026-08-04' }], top_services: [{ module: 'restaurant', bookings: 184 }, { module: 'hotel', bookings: 92 }, { module: 'gym', bookings: 76 }, { module: 'show', bookings: 54 }] };

export function readDemoState() {
  if (typeof window === 'undefined') return { orders: demoOrders, bookings: demoBookings, user: demoUser };
  try { return JSON.parse(localStorage.getItem(DEMO_STORAGE_KEY) || 'null') || { orders: demoOrders, bookings: demoBookings, user: demoUser }; } catch { return { orders: demoOrders, bookings: demoBookings, user: demoUser }; }
}

export function writeDemoState(state: unknown) { if (typeof window !== 'undefined') localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state)); }
