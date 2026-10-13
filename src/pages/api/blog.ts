import type { APIRoute } from 'astro';
import { sql } from '../../lib/db';
import { INITIAL_BLOG_POSTS, formatPostRow } from '../../lib/blog';

export const GET: APIRoute = async ({ url }) => {
  const slug = url.searchParams.get('slug');

  if (!sql) {
    if (slug) {
      const found = INITIAL_BLOG_POSTS.find(p => p.slug === slug);
      if (!found) return new Response(JSON.stringify({ error: 'Post not found' }), { status: 404 });
      return new Response(JSON.stringify(found), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response(JSON.stringify(INITIAL_BLOG_POSTS), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  try {
    if (slug) {
      const rows = await sql`SELECT * FROM blog_posts WHERE slug = ${slug} LIMIT 1`;
      if (rows.length === 0) {
        const found = INITIAL_BLOG_POSTS.find(p => p.slug === slug);
        if (found) return new Response(JSON.stringify(found), { status: 200, headers: { 'Content-Type': 'application/json' } });
        return new Response(JSON.stringify({ error: 'Post not found' }), { status: 404 });
      }
      return new Response(JSON.stringify(formatPostRow(rows[0])), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const rows = await sql`SELECT * FROM blog_posts ORDER BY created_at DESC`;
    if (rows && rows.length > 0) {
      const posts = rows.map(formatPostRow);
      return new Response(JSON.stringify(posts), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify(INITIAL_BLOG_POSTS), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.warn('Error fetching blog posts from DB, using fallback:', error?.message);
    if (slug) {
      const found = INITIAL_BLOG_POSTS.find(p => p.slug === slug);
      if (found) return new Response(JSON.stringify(found), { status: 200, headers: { 'Content-Type': 'application/json' } });
      return new Response(JSON.stringify({ error: 'Post not found' }), { status: 404 });
    }
    return new Response(JSON.stringify(INITIAL_BLOG_POSTS), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};

export const POST: APIRoute = async ({ request }) => {
  if (!sql) {
    return new Response(JSON.stringify({ error: 'Database connection not configured' }), { status: 500 });
  }

  try {
    const post = await request.json();
    if (!post.slug || !post.title) {
      return new Response(JSON.stringify({ error: 'Título y slug son obligatorios' }), { status: 400 });
    }

    const canvasBlocks = JSON.stringify(post.canvas_blocks || []);
    const tags = Array.isArray(post.tags) ? post.tags : [];
    const status = post.status || 'published';
    const readingTime = Number(post.reading_time) || 5;

    await sql`
      INSERT INTO blog_posts (
        slug, title, summary, content_html, canvas_blocks, featured_image,
        category, tags, author_name, author_avatar, status, reading_time,
        seo_title, seo_description, published_at, updated_at
      ) VALUES (
        ${post.slug},
        ${post.title},
        ${post.summary || ''},
        ${post.content_html || ''},
        ${canvasBlocks},
        ${post.featured_image || ''},
        ${post.category || 'Tecnología'},
        ${tags},
        ${post.author_name || 'Aleydis Reyes'},
        ${post.author_avatar || 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=200&q=80'},
        ${status},
        ${readingTime},
        ${post.seo_title || ''},
        ${post.seo_description || ''},
        ${post.published_at || new Date().toISOString()},
        NOW()
      )
      ON CONFLICT (slug) DO UPDATE SET
        title = EXCLUDED.title,
        summary = EXCLUDED.summary,
        content_html = EXCLUDED.content_html,
        canvas_blocks = EXCLUDED.canvas_blocks,
        featured_image = EXCLUDED.featured_image,
        category = EXCLUDED.category,
        tags = EXCLUDED.tags,
        author_name = EXCLUDED.author_name,
        author_avatar = EXCLUDED.author_avatar,
        status = EXCLUDED.status,
        reading_time = EXCLUDED.reading_time,
        seo_title = EXCLUDED.seo_title,
        seo_description = EXCLUDED.seo_description,
        updated_at = NOW();
    `;

    return new Response(JSON.stringify({ success: true, post }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error saving blog post:', error);
    return new Response(JSON.stringify({ error: error?.message || 'Failed to save blog post' }), { status: 500 });
  }
};

export const PATCH: APIRoute = async ({ request, url }) => {
  if (!sql) {
    return new Response(JSON.stringify({ error: 'Database connection not configured' }), { status: 500 });
  }

  try {
    const slug = url.searchParams.get('slug');
    if (!slug) {
      return new Response(JSON.stringify({ error: 'Slug parameter is required' }), { status: 400 });
    }

    const body = await request.json();
    if (body.status) {
      await sql`UPDATE blog_posts SET status = ${body.status}, updated_at = NOW() WHERE slug = ${slug}`;
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error updating post status:', error);
    return new Response(JSON.stringify({ error: error?.message || 'Failed to update post' }), { status: 500 });
  }
};

export const DELETE: APIRoute = async ({ url }) => {
  if (!sql) {
    return new Response(JSON.stringify({ error: 'Database connection not configured' }), { status: 500 });
  }

  try {
    const slug = url.searchParams.get('slug');
    if (!slug) {
      return new Response(JSON.stringify({ error: 'Slug parameter is required' }), { status: 400 });
    }

    await sql`DELETE FROM blog_posts WHERE slug = ${slug}`;
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error deleting blog post:', error);
    return new Response(JSON.stringify({ error: error?.message || 'Failed to delete post' }), { status: 500 });
  }
};
