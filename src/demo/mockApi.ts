import { demoAccounts, demoDashboard, demoHomeFeed, demoProducts, demoPromos, demoShows, demoUser, readDemoState, writeDemoState } from './mockData';

export const DEMO_MODE = true;

function responseFor(path: string, body?: any): any {
  const state = readDemoState();
  if (path === '/api/auth/login') {
    const account = demoAccounts.find(item => item.email.toLowerCase() === String(body?.email || '').toLowerCase()) || demoUser;
    return { token: 'demo-token', user: account };
  }
  if (path === '/api/auth/register') return { token: 'demo-token', user: { ...demoUser, email: body?.email || demoUser.email, fullname: body?.fullname || demoUser.fullname } };
  if (path === '/api/auth/me') return state.user || demoUser;
  if (path === '/api/admin/sa-dashboard') return demoDashboard;
  if (path === '/api/home/feed') return demoHomeFeed;
  if (path === '/api/home/recommendations') return { modules: ['restaurant', 'gym', 'show'], personalized: true, reason: 'Selon vos dernières réservations' };
  if (path.startsWith('/api/bookings/show/events')) return demoShows;
  if (path.includes('/products') && path.includes('today-orders')) return { '12:00': 4, '19:00': 8 };
  if (path.includes('/reviews/module/')) return { average: 4.8, count: 42, reviews: [] };
  if (path.includes('/bookings/hotel/stats')) return { total: 92, occupied: 18, available: 6 };
  if (path.includes('/payments/my')) return [{ id: 'pay-001', booking_type: 'gym', amount: 120000, status: 'paid', created_at: '2026-08-01' }, { id: 'pay-002', booking_type: 'show', amount: 70000, status: 'paid', created_at: '2026-08-05' }];
  if (path.includes('/orders')) return state.orders;
  if (path.includes('/bookings')) return state.bookings;
  if (path.includes('/promos')) return demoPromos;
  if (path.includes('/products')) {
    const module = new URL(path, 'http://demo.local').searchParams.get('module');
    const products = module ? demoProducts.filter(product => product.module === module) : demoProducts;
    return products as any;
  }
  if (path.includes('/analytics')) return demoDashboard;
  if (path.includes('/notifications')) return [{ id: 'notif-001', title: 'Commande en préparation', message: 'Votre commande AR-2026-1042 est en cours de préparation.', read: false, created_at: '2026-08-10T18:45:00Z' }];
  if (path.includes('/settings') || path.includes('/config')) return { success: true, data: [], settings: {} };
  return { success: true, data: [], message: 'Action enregistrée en mode démonstration' };
}

export async function mockRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  await Promise.resolve();
  const body = options.body ? JSON.parse(String(options.body)) : undefined;
  const state = readDemoState();
  if (options.method === 'POST' && path.includes('/orders')) {
    const order = { id: `ord-demo-${state.orders.length + 1}`, order_number: `AR-DEMO-${state.orders.length + 1}`, status: 'pending', total: body?.total || 0, module: body?.module || 'restaurant', created_at: new Date().toISOString(), items: body?.items || [] };
    const next = { ...state, orders: [order, ...state.orders] };
    writeDemoState(next);
    return order as T;
  }
  if (options.method === 'PATCH' && path.includes('/auth/me')) {
    const user = { ...state.user, ...(body || {}) };
    writeDemoState({ ...state, user });
    return { success: true, user } as T;
  }
  return responseFor(path, body) as T;
}
