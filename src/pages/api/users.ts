import type { APIRoute } from 'astro';
import { sql } from '../../lib/db';
import { getBlogProfiles, type BlogProfile } from '../../lib/blog';

export const GET: APIRoute = async () => {
  const profiles = await getBlogProfiles();
  return new Response(JSON.stringify(profiles), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};

export const POST: APIRoute = async ({ request }) => {
  if (!sql) {
    return new Response(JSON.stringify({ error: 'Database connection not configured' }), { status: 500 });
  }

  try {
    const user: Partial<BlogProfile> = await request.json();
    if (!user.email || !user.full_name) {
      return new Response(JSON.stringify({ error: 'Email y nombre son obligatorios' }), { status: 400 });
    }

    const role = user.role || 'author';
    const permissions = JSON.stringify(user.permissions || {
      can_publish: role === 'superadmin' || role === 'admin',
      can_delete: role === 'superadmin',
      can_manage_users: role === 'superadmin',
      can_edit_all: role === 'superadmin' || role === 'editor'
    });

    await sql`
      INSERT INTO blog_profiles (
        email, full_name, avatar_url, role, permissions, is_active, created_at, updated_at
      ) VALUES (
        ${user.email}, ${user.full_name}, ${user.avatar_url || ''}, ${role},
        ${permissions}, ${user.is_active !== false}, NOW(), NOW()
      )
      ON CONFLICT (email) DO UPDATE SET
        full_name = EXCLUDED.full_name,
        role = EXCLUDED.role,
        permissions = EXCLUDED.permissions,
        updated_at = NOW();
    `;

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error creating user profile:', error);
    return new Response(JSON.stringify({ error: error?.message || 'Database error' }), { status: 500 });
  }
};

export const PATCH: APIRoute = async ({ request }) => {
  if (!sql) {
    return new Response(JSON.stringify({ error: 'Database connection not configured' }), { status: 500 });
  }

  try {
    const body = await request.json();
    if (!body.id && !body.email) {
      return new Response(JSON.stringify({ error: 'ID or email required' }), { status: 400 });
    }

    if (body.role) {
      if (body.id) {
        await sql`UPDATE blog_profiles SET role = ${body.role}, updated_at = NOW() WHERE id::text = ${body.id}`;
      } else {
        await sql`UPDATE blog_profiles SET role = ${body.role}, updated_at = NOW() WHERE email = ${body.email}`;
      }
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error updating user role:', error);
    return new Response(JSON.stringify({ error: error?.message || 'Database error' }), { status: 500 });
  }
};
