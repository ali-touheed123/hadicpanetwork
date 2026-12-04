export type AppRoute =
  | '/'
  | '/services/digital-marketing'
  | '/services/email-marketing'
  | '/services/social-media-marketing'
  | '/about'
  | '/pricing'
  | '/work'
  | '/contact'
  | '/privacy-policy'
  | '/terms'
  | '/admin'
  | '/404';

const VALID_ROUTES = new Set<AppRoute>([
  '/',
  '/services/digital-marketing',
  '/services/email-marketing',
  '/services/social-media-marketing',
  '/about',
  '/pricing',
  '/work',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/admin',
  '/404',
]);

export function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.has(cleaned as AppRoute)) {
    return cleaned as AppRoute;
  }
  return '/404';
}

export function serviceIdToRoute(serviceId: string): AppRoute {
  if (serviceId === 'digital-marketing') return '/services/digital-marketing';
  if (serviceId === 'email-marketing') return '/services/email-marketing';
  if (serviceId === 'social-media' || serviceId === 'social-media-marketing') {
    return '/services/social-media-marketing';
  }
  return '/services/digital-marketing';
}

export function serviceTitleToRoute(title: string): AppRoute {
  const lower = title.toLowerCase();
  if (lower.includes('email')) return '/services/email-marketing';
  if (lower.includes('social')) return '/services/social-media-marketing';
  if (lower.includes('digital')) return '/services/digital-marketing';
  return '/contact';
}

export function routeToActiveNav(route: AppRoute): string {
  if (route === '/') return 'home';
  if (route.startsWith('/services/')) return 'services';
  if (route === '/pricing') return 'pricing';
  if (route === '/work') return 'work';
  if (route === '/about') return 'about';
  if (route === '/contact') return 'contact';
  if (route === '/admin') return 'admin';
  if (route === '/404') return '';
  return 'home';
}
