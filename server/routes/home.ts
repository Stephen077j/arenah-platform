import { Router, Request, Response } from 'express';
import { query } from '../db/database.js';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/env.js';

const router = Router();

// Public — pas d'auth requis
router.get('/feed', async (_req: Request, res: Response) => {
  const [products_raw, promos_raw, testimonials_raw, top_services_raw] = await Promise.all([

    // Top produits par nombre de commandes + note moyenne
    query<{
      id: string; name: string; price: number; category: string;
      image_url: string | null; module: string;
      order_count: number; avg_rating: number | null; review_count: number;
    }>(`
      SELECT p.id, p.name, p.price, p.category, p.image_url, p.module,
             COALESCE((SELECT COUNT(*) FROM order_items oi WHERE oi.product_id = p.id), 0) AS order_count,
             (SELECT ROUND(AVG(r.rating)::numeric, 1) FROM reviews r WHERE r.booking_id = p.id::text AND r.approved = true) AS avg_rating,
             COALESCE((SELECT COUNT(*) FROM reviews r WHERE r.booking_id = p.id::text AND r.approved = true), 0) AS review_count
      FROM products p
      WHERE p.active = true
      ORDER BY order_count DESC, p.created_at DESC
      LIMIT 8
    `),

    // Promos actives (tous modules)
    query<{ code: string; type: string; value: number; module: string | null; valid_until: string | null }>(`
      SELECT code, type, value, module, valid_until
      FROM promo_codes
      WHERE active = true
        AND (valid_from IS NULL OR valid_from <= NOW())
        AND (valid_until IS NULL OR valid_until >= NOW())
        AND (max_uses IS NULL OR uses_count < max_uses)
      ORDER BY value DESC LIMIT 6
    `),

    // Avis récents approuvés ≥ 4 étoiles
    query<{ module: string; rating: number; comment: string | null; fullname: string; created_at: string }>(`
      SELECT r.module, r.rating, r.comment, u.fullname, r.created_at
      FROM reviews r JOIN users u ON u.id = r.user_id
      WHERE r.approved = true AND r.rating >= 4 AND r.comment IS NOT NULL
      ORDER BY r.created_at DESC LIMIT 6
    `),

    // Top modules par nombre de paiements réussis
    query<{ module: string; bookings: number }>(`
      SELECT booking_type AS module, COUNT(*) AS bookings
      FROM payments WHERE status = 'success'
      GROUP BY booking_type ORDER BY bookings DESC LIMIT 6
    `),
  ]);

  const promos = promos_raw.map(p => ({
    ...p,
    label: p.type === 'percent' ? `-${p.value}%` : `-${Number(p.value).toLocaleString('fr-FR')} Ar`,
    badge: p.type === 'percent' ? `${p.value}% Off` : `-${Number(p.value).toLocaleString('fr-FR')} Ar`,
    hint: p.module
      ? `Valable pour : ${p.module}`
      : p.valid_until
        ? `Expire le ${new Date(p.valid_until).toLocaleDateString('fr-FR')}`
        : 'Tous les services',
  }));

  res.json({
    top_products:  products_raw,
    promos,
    testimonials:  testimonials_raw,
    top_services:  top_services_raw,
  });
});

// ── Recommandations personnalisées ────────────────────────────────────────────
// Pas d'auth obligatoire — JWT optionnel pour personnaliser
router.get('/recommendations', async (req: Request, res: Response) => {
  let userId: string | null = null;

  try {
    const header = req.headers.authorization;
    if (header?.startsWith('Bearer ')) {
      const payload = jwt.verify(header.slice(7), JWT_SECRET) as { id: string };
      userId = payload.id;
    }
  } catch { /* token absent ou invalide = visiteur anonyme */ }

  // Matrice de cross-sell : si tu utilises A → tu pourrais aimer B
  const CROSS_SELL: Record<string, string[]> = {
    hotel:      ['restaurant', 'salon', 'show', 'gym'],
    restaurant: ['show', 'boutique', 'hotel', 'field'],
    gym:        ['boutique', 'pool', 'salon', 'field'],
    salon:      ['hotel', 'restaurant', 'show', 'pool'],
    pool:       ['gym', 'field', 'boutique', 'salon'],
    show:       ['restaurant', 'hotel', 'boutique'],
    cybercafe:  ['boutique', 'show', 'field'],
    field:      ['gym', 'boutique', 'pool', 'restaurant'],
    boutique:   ['restaurant', 'gym', 'salon', 'hotel'],
    order:      ['show', 'hotel', 'gym', 'salon'],
  };

  let userModules: string[] = [];
  let personalized = false;

  if (userId) {
    const rows = await query<{ module: string }>(`
      SELECT DISTINCT module FROM (
        SELECT module FROM orders WHERE user_id = $1
        UNION SELECT 'hotel'     FROM hotel_bookings     WHERE user_id = $1
        UNION SELECT 'gym'       FROM gym_subscriptions  WHERE user_id = $1
        UNION SELECT 'gym'       FROM gym_coach_bookings WHERE user_id = $1
        UNION SELECT 'salon'     FROM salon_bookings     WHERE user_id = $1
        UNION SELECT 'pool'      FROM pool_passes        WHERE user_id = $1
        UNION SELECT 'field'     FROM field_bookings     WHERE user_id = $1
        UNION SELECT 'show'      FROM show_bookings      WHERE user_id = $1
        UNION SELECT 'event'     FROM event_bookings     WHERE user_id = $1
        UNION SELECT 'cybercafe' FROM cybercafe_bookings WHERE user_id = $1
      ) t
    `, [userId]).catch(() => []);
    userModules = rows.map(r => r.module);
    personalized = userModules.length > 0;
  }

  // Modules suggérés selon l'historique
  let recommended: string[] = [];
  if (personalized) {
    const suggestions = userModules.flatMap(m => CROSS_SELL[m] ?? []);
    recommended = [...new Set(suggestions)].filter(m => !userModules.includes(m));
  }

  // Compléter avec les plus populaires si insuffisant
  if (recommended.length < 4) {
    const popular = await query<{ module: string }>(`
      SELECT booking_type AS module, COUNT(*) AS cnt
      FROM payments WHERE status = 'success'
      GROUP BY booking_type ORDER BY cnt DESC LIMIT 8
    `).catch(() => []);
    const pop = popular.map(p => p.module).filter(m =>
      !recommended.includes(m) && !userModules.includes(m)
    );
    recommended = [...recommended, ...pop];
  }

  // Fallback absolu
  const defaults = ['hotel', 'restaurant', 'gym', 'salon', 'show', 'pool', 'boutique', 'field'];
  for (const d of defaults) {
    if (recommended.length >= 4) break;
    if (!recommended.includes(d)) recommended.push(d);
  }

  res.json({
    modules: recommended.slice(0, 4),
    personalized,
    reason: personalized
      ? `Basé sur vos ${userModules.length} service${userModules.length > 1 ? 's' : ''} utilisé${userModules.length > 1 ? 's' : ''}`
      : 'Les plus populaires en ce moment',
  });
});

export default router;
