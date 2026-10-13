import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const { email, password } = await request.json();

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@katundps.com';
    const adminPass = process.env.ADMIN_PASSWORD || 'AdminKatun2026!';
    const editorEmail = process.env.EDITOR_EMAIL || 'editor@katundps.com';
    const editorPass = process.env.EDITOR_PASSWORD || 'EditorKatun2026!';

    let role: string | null = null;
    let fullName = '';

    if (email === adminEmail && password === adminPass) {
      role = 'superadmin';
      fullName = 'Administrador Katun';
    } else if (email === editorEmail && password === editorPass) {
      role = 'editor';
      fullName = 'Editor DPS';
    }

    if (!role) {
      return new Response(JSON.stringify({ error: 'Credenciales incorrectas' }), { status: 401 });
    }

    const token = 'dps_' + Math.random().toString(36).substring(2) + Date.now();
    const session = {
      email,
      role,
      fullName,
      loginTime: new Date().toISOString(),
      token
    };

    // Set cookie
    cookies.set('dps_admin_session', JSON.stringify(session), {
      path: '/',
      httpOnly: false, // Accessible to client scripts for sidebar user info
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    });

    return new Response(JSON.stringify({ success: true, session }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error?.message || 'Error en autenticación' }), { status: 500 });
  }
};
