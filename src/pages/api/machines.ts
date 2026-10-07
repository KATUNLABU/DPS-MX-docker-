import type { APIRoute } from 'astro';
import postgres from 'postgres';

// We must read DATABASE_URL safely
const databaseUrl = import.meta.env.DATABASE_URL || process.env.DATABASE_URL || '';
const sql = databaseUrl ? postgres(databaseUrl, {
  connect_timeout: 4,
  idle_timeout: 10,
  max: 10,
  ssl: false
}) : null;

export const GET: APIRoute = async () => {
  if (!sql) {
    return new Response(JSON.stringify({ error: 'Database connection not configured' }), { status: 500 });
  }

  try {
    const rows = await sql`
      SELECT 
        id, name, subtitle, category, technology, speed, resolution, 
        max_width as "maxWidth", description, badge, image, pdf_url as "pdfUrl", 
        web_url as "webUrl", video_url as "videoUrl", features, specs, industries, status, gallery
      FROM machines 
      ORDER BY created_at ASC
    `;
    
    const formatted = rows.map(r => ({
      ...r,
      features: Array.isArray(r.features) ? r.features : (typeof r.features === 'string' ? JSON.parse(r.features) : []),
      specs: Array.isArray(r.specs) ? r.specs : (typeof r.specs === 'string' ? JSON.parse(r.specs) : []),
      industries: Array.isArray(r.industries) ? r.industries : (typeof r.industries === 'string' ? JSON.parse(r.industries) : []),
      gallery: Array.isArray(r.gallery) ? r.gallery : (typeof r.gallery === 'string' ? JSON.parse(r.gallery) : []),
      status: r.status || 'published'
    }));

    return new Response(JSON.stringify(formatted), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to read machines data' }), { status: 500 });
  }
};

export const POST: APIRoute = async ({ request }) => {
  if (!sql) {
    return new Response(JSON.stringify({ error: 'Database connection not configured' }), { status: 500 });
  }

  try {
    const body = await request.json();
    const id = body.id || 'machine-' + Date.now();

    // Check if exists
    const existing = await sql`SELECT id FROM machines WHERE id = ${id}`;

    if (existing.length > 0) {
      // Update
      await sql`
        UPDATE machines SET 
          name = ${body.name},
          subtitle = ${body.subtitle || null},
          category = ${body.category},
          technology = ${body.technology || null},
          speed = ${body.speed || null},
          resolution = ${body.resolution || null},
          max_width = ${body.maxWidth || null},
          description = ${body.description || null},
          badge = ${body.badge || null},
          image = ${body.image || null},
          pdf_url = ${body.pdfUrl || null},
          web_url = ${body.webUrl || null},
          video_url = ${body.videoUrl || null},
          features = ${JSON.stringify(body.features || [])},
          specs = ${JSON.stringify(body.specs || [])},
          industries = ${JSON.stringify(body.industries || [])},
          gallery = ${JSON.stringify(body.gallery || [])},
          status = ${body.status || 'published'}
        WHERE id = ${id}
      `;
    } else {
      // Insert
      await sql`
        INSERT INTO machines (
          id, name, subtitle, category, technology, speed, resolution,
          max_width, description, badge, image, pdf_url, web_url, video_url,
          features, specs, industries, gallery, status
        ) VALUES (
          ${id}, ${body.name}, ${body.subtitle || null}, ${body.category}, ${body.technology || null}, ${body.speed || null}, ${body.resolution || null},
          ${body.maxWidth || null}, ${body.description || null}, ${body.badge || null}, ${body.image || null}, ${body.pdfUrl || null}, ${body.webUrl || null}, ${body.videoUrl || null},
          ${JSON.stringify(body.features || [])}, ${JSON.stringify(body.specs || [])}, ${JSON.stringify(body.industries || [])},
          ${JSON.stringify(body.gallery || [])}, ${body.status || 'published'}
        )
      `;
      body.id = id;
    }

    return new Response(JSON.stringify({ success: true, machine: body }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Failed to update machine' }), { status: 500 });
  }
};

export const DELETE: APIRoute = async ({ request }) => {
  if (!sql) {
    return new Response(JSON.stringify({ error: 'Database connection not configured' }), { status: 500 });
  }

  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    
    if (!id) {
      return new Response(JSON.stringify({ error: 'Machine ID is required' }), { status: 400 });
    }

    await sql`DELETE FROM machines WHERE id = ${id}`;
    
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to delete machine' }), { status: 500 });
  }
};
