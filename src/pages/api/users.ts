import type { APIRoute } from 'astro';
import { sql } from '../../lib/db';
import { getBlogProfiles, type UserRole } from '../../lib/blog';
import {
  hashPassword,
  ensureUserTableMigration,
  addFallbackUser,
  updateFallbackUser,
  deleteFallbackUser
} from '../../lib/auth';

export const GET: APIRoute = async () => {
  const profiles = await getBlogProfiles();
  return new Response(JSON.stringify(profiles), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const email = body.email ? String(body.email).trim().toLowerCase() : '';
    const fullName = body.full_name ? String(body.full_name).trim() : '';
    const password = body.password ? String(body.password).trim() : '';
    const role: UserRole = body.role || 'editor';

    if (!email || !fullName) {
      return new Response(JSON.stringify({ error: 'El correo y el nombre completo son obligatorios' }), { status: 400 });
    }

    if (!email.includes('@') || !email.includes('.')) {
      return new Response(JSON.stringify({ error: 'Introduce un correo electrónico válido' }), { status: 400 });
    }

    if (!password || password.length < 6) {
      return new Response(JSON.stringify({ error: 'La contraseña debe contener al menos 6 caracteres' }), { status: 400 });
    }

    const passwordHash = hashPassword(password);

    const permissionsObj = body.permissions || {
      can_publish: role === 'superadmin' || role === 'admin' || role === 'editor',
      can_delete: role === 'superadmin',
      can_manage_users: role === 'superadmin',
      can_edit_all: role === 'superadmin' || role === 'admin' || role === 'editor'
    };
    const permissions = JSON.stringify(permissionsObj);
    const isActive = body.is_active !== false;
    const avatarUrl = body.avatar_url || '';

    let userRecord: any = null;
    let savedInDb = false;

    if (sql) {
      try {
        await ensureUserTableMigration(sql);
        const inserted = await sql`
          INSERT INTO blog_profiles (
            email, full_name, avatar_url, role, permissions, password_hash, is_active, created_at, updated_at
          ) VALUES (
            ${email}, ${fullName}, ${avatarUrl}, ${role},
            ${permissions}, ${passwordHash}, ${isActive}, NOW(), NOW()
          )
          ON CONFLICT (email) DO UPDATE SET
            full_name = EXCLUDED.full_name,
            role = EXCLUDED.role,
            permissions = EXCLUDED.permissions,
            password_hash = EXCLUDED.password_hash,
            is_active = EXCLUDED.is_active,
            updated_at = NOW()
          RETURNING id, email, full_name, role, permissions, is_active, created_at;
        `;
        if (inserted && inserted.length > 0) {
          userRecord = inserted[0];
          savedInDb = true;
        }
      } catch (dbErr) {
        console.warn('PostgreSQL no disponible o falló, usando respaldo en memoria:', dbErr);
      }
    }

    // Si la BD no está disponible (ej: entorno local sin Docker), persistir en memoria fallback
    if (!savedInDb) {
      const fallbackUser = {
        id: 'usr_' + Date.now(),
        email,
        full_name: fullName,
        role,
        permissions: permissionsObj,
        password_hash: passwordHash,
        is_active: isActive,
        created_at: new Date().toISOString()
      };
      addFallbackUser(fallbackUser);
      userRecord = fallbackUser;
    }

    return new Response(JSON.stringify({
      success: true,
      user: {
        id: userRecord?.id || 'usr_' + Date.now(),
        email,
        full_name: fullName,
        role,
        permissions: permissionsObj,
        is_active: isActive
      }
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error registrando usuario:', error);
    return new Response(JSON.stringify({ error: error?.message || 'Error en el servidor' }), { status: 500 });
  }
};

export const PATCH: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const id = body.id ? String(body.id) : null;
    const email = body.email ? String(body.email).trim().toLowerCase() : null;

    if (!id && !email) {
      return new Response(JSON.stringify({ error: 'Se requiere ID o correo del usuario' }), { status: 400 });
    }

    let passwordHash: string | null = null;
    if (body.password) {
      const newPassword = String(body.password).trim();
      if (newPassword.length < 6) {
        return new Response(JSON.stringify({ error: 'La nueva contraseña debe tener mínimo 6 caracteres' }), { status: 400 });
      }
      passwordHash = hashPassword(newPassword);
    }

    let savedInDb = false;

    if (sql) {
      try {
        await ensureUserTableMigration(sql);

        if (passwordHash) {
          if (id) {
            await sql`UPDATE blog_profiles SET password_hash = ${passwordHash}, updated_at = NOW() WHERE id::text = ${id}`;
          } else {
            await sql`UPDATE blog_profiles SET password_hash = ${passwordHash}, updated_at = NOW() WHERE LOWER(email) = ${email}`;
          }
        }

        if (body.role) {
          const role: UserRole = body.role;
          const permissions = JSON.stringify({
            can_publish: role === 'superadmin' || role === 'admin' || role === 'editor',
            can_delete: role === 'superadmin',
            can_manage_users: role === 'superadmin',
            can_edit_all: role === 'superadmin' || role === 'admin' || role === 'editor'
          });

          if (id) {
            await sql`UPDATE blog_profiles SET role = ${role}, permissions = ${permissions}, updated_at = NOW() WHERE id::text = ${id}`;
          } else {
            await sql`UPDATE blog_profiles SET role = ${role}, permissions = ${permissions}, updated_at = NOW() WHERE LOWER(email) = ${email}`;
          }
        }

        if (body.full_name) {
          const name = String(body.full_name).trim();
          if (id) {
            await sql`UPDATE blog_profiles SET full_name = ${name}, updated_at = NOW() WHERE id::text = ${id}`;
          } else {
            await sql`UPDATE blog_profiles SET full_name = ${name}, updated_at = NOW() WHERE LOWER(email) = ${email}`;
          }
        }

        if (typeof body.is_active === 'boolean') {
          if (id) {
            await sql`UPDATE blog_profiles SET is_active = ${body.is_active}, updated_at = NOW() WHERE id::text = ${id}`;
          } else {
            await sql`UPDATE blog_profiles SET is_active = ${body.is_active}, updated_at = NOW() WHERE LOWER(email) = ${email}`;
          }
        }

        savedInDb = true;
      } catch (dbErr) {
        console.warn('PostgreSQL no disponible para actualizar usuario, usando fallback:', dbErr);
      }
    }

    // Actualizar también en memoria fallback
    const fallbackUpdates: any = {};
    if (passwordHash) fallbackUpdates.password_hash = passwordHash;
    if (body.role) fallbackUpdates.role = body.role;
    if (body.full_name) fallbackUpdates.full_name = body.full_name;
    if (typeof body.is_active === 'boolean') fallbackUpdates.is_active = body.is_active;

    updateFallbackUser(id || email || '', fallbackUpdates);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error actualizando usuario:', error);
    return new Response(JSON.stringify({ error: error?.message || 'Error en el servidor' }), { status: 500 });
  }
};

export const DELETE: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const id = body.id ? String(body.id) : null;
    const email = body.email ? String(body.email).trim().toLowerCase() : null;

    if (!id && !email) {
      return new Response(JSON.stringify({ error: 'Se requiere ID o correo para eliminar' }), { status: 400 });
    }

    const protectedEmails = ['admin@katundps.com'];
    if (email && protectedEmails.includes(email)) {
      return new Response(JSON.stringify({ error: 'No es posible eliminar la cuenta de administración principal' }), { status: 403 });
    }

    if (sql) {
      try {
        if (id) {
          await sql`DELETE FROM blog_profiles WHERE id::text = ${id} AND LOWER(email) NOT IN ('admin@katundps.com')`;
        } else {
          await sql`DELETE FROM blog_profiles WHERE LOWER(email) = ${email} AND LOWER(email) NOT IN ('admin@katundps.com')`;
        }
      } catch (dbErr) {
        console.warn('PostgreSQL no disponible para borrar, usando fallback:', dbErr);
      }
    }

    deleteFallbackUser(id || email || '');

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error eliminando usuario:', error);
    return new Response(JSON.stringify({ error: error?.message || 'Error en el servidor' }), { status: 500 });
  }
};
