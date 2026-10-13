import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async ({ url, cookies, redirect }, next) => {
  // Proteger rutas /admin (excepto /admin/login)
  if (url.pathname.startsWith('/admin') && !url.pathname.startsWith('/admin/login')) {
    const sessionCookie = cookies.get('dps_admin_session');
    if (!sessionCookie || !sessionCookie.value) {
      return redirect('/admin/login');
    }
    try {
      const session = JSON.parse(sessionCookie.value);
      if (!session || !session.token) {
        return redirect('/admin/login');
      }
    } catch {
      return redirect('/admin/login');
    }
  }

  return next();
});
