import type { APIRoute } from 'astro';
import { sql } from '../../../lib/db';
import { verifyPassword, hashPassword, ensureUserTableMigration, findFallbackUser } from '../../../lib/auth';

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return new Response(JSON.stringify({ error: 'Correo y contraseña son obligatorios' }), { status: 400 });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPassword = String(password).trim();

    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@katundps.com').toLowerCase();
    const adminPass = process.env.ADMIN_PASSWORD || 'AdminKatun2026!';
    const editorEmail = (process.env.EDITOR_EMAIL || 'editor@katundps.com').toLowerCase();
    const editorPass = process.env.EDITOR_PASSWORD || 'EditorKatun2026!';

    let role: string | null = null;
    let fullName = '';
    let userId = '';
    let permissions: any = null;
    let matchedUser = false;

    // 1. Intentar validar contra la base de datos PostgreSQL
    if (sql) {
      try {
        await ensureUserTableMigration(sql);

        const users = await sql`
          SELECT id, email, full_name, role, permissions, password_hash, is_active
          FROM blog_profiles
          WHERE LOWER(email) = ${cleanEmail}
          LIMIT 1
        `;

        if (users && users.length > 0) {
          const user = users[0];

          if (user.is_active === false) {
            return new Response(JSON.stringify({
              error: 'Esta cuenta ha sido desactivada. Consulta al superadministrador.'
            }), { status: 403 });
          }

          let isValidPassword = false;

          if (user.password_hash) {
            isValidPassword = verifyPassword(cleanPassword, user.password_hash);
          } else {
            // Usuario en DB sin hash previo (cuentas semilla iniciales)
            if (cleanEmail === adminEmail && cleanPassword === adminPass) {
              isValidPassword = true;
            } else if (cleanEmail === editorEmail && cleanPassword === editorPass) {
              isValidPassword = true;
            } else if (cleanPassword === 'AdminKatun2026!' || cleanPassword === 'EditorKatun2026!') {
              isValidPassword = true;
            }

            // Actualizar automáticamente con hash scrypt en la BD
            if (isValidPassword) {
              try {
                const newHash = hashPassword(cleanPassword);
                await sql`UPDATE blog_profiles SET password_hash = ${newHash}, updated_at = NOW() WHERE id::text = ${user.id}::text`;
              } catch (upgradeErr) {
                console.warn('No se pudo guardar nuevo hash:', upgradeErr);
              }
            }
          }

          if (isValidPassword) {
            matchedUser = true;
            role = user.role;
            fullName = user.full_name;
            userId = String(user.id);
            permissions = typeof user.permissions === 'string' ? JSON.parse(user.permissions) : user.permissions;
          } else {
            return new Response(JSON.stringify({ error: 'Contraseña incorrecta' }), { status: 401 });
          }
        }
      } catch (dbErr) {
        console.warn('PostgreSQL no disponible o falló, verificando usuarios fallback:', dbErr);
      }
    }

    // 2. Si no se autenticó vía base de datos, validar contra usuarios registrados en memoria fallback
    if (!matchedUser) {
      const fallbackUser = findFallbackUser(cleanEmail);
      if (fallbackUser) {
        if (fallbackUser.is_active === false) {
          return new Response(JSON.stringify({
            error: 'Esta cuenta ha sido desactivada. Consulta al superadministrador.'
          }), { status: 403 });
        }

        if (verifyPassword(cleanPassword, fallbackUser.password_hash)) {
          matchedUser = true;
          role = fallbackUser.role;
          fullName = fallbackUser.full_name;
          userId = fallbackUser.id;
          permissions = fallbackUser.permissions;
        } else {
          return new Response(JSON.stringify({ error: 'Contraseña incorrecta' }), { status: 401 });
        }
      }
    }

    // 3. Revisar credenciales fijas de respaldo (fallback de emergencia)
    if (!matchedUser) {
      if (cleanEmail === adminEmail && cleanPassword === adminPass) {
        matchedUser = true;
        role = 'superadmin';
        fullName = 'Administrador Katun';
        userId = 'usr_superadmin';
        permissions = { can_publish: true, can_delete: true, can_manage_users: true, can_edit_all: true };
      } else if (cleanEmail === editorEmail && cleanPassword === editorPass) {
        matchedUser = true;
        role = 'editor';
        fullName = 'Editor DPS';
        userId = 'usr_editor';
        permissions = { can_publish: true, can_delete: false, can_manage_users: false, can_edit_all: true };
      }
    }

    if (!matchedUser || !role) {
      return new Response(JSON.stringify({ error: 'Credenciales incorrectas o usuario no encontrado' }), { status: 401 });
    }

    const token = 'dps_' + Math.random().toString(36).substring(2) + Date.now();
    const session = {
      id: userId,
      email: cleanEmail,
      role,
      fullName,
      permissions,
      loginTime: new Date().toISOString(),
      token
    };

    // Guardar cookie de sesión
    cookies.set('dps_admin_session', JSON.stringify(session), {
      path: '/',
      httpOnly: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 7 días
    });

    return new Response(JSON.stringify({ success: true, session }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error?.message || 'Error en la autenticación' }), { status: 500 });
  }
};
