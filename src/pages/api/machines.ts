import type { APIRoute } from 'astro';
import { sql, getMachines, ensureMachineCategoryMigration } from '../../lib/db';
import { MACHINES, normalizeMachineCategory } from '../../data/machines';
import { normalizeVideoInput } from '../../lib/youtube';

async function ensureTableAndSeed() {
  if (!sql) return;
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS machines (
        id VARCHAR(255) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        subtitle TEXT,
        category VARCHAR(50) NOT NULL,
        technology TEXT,
        speed TEXT,
        resolution TEXT,
        max_width TEXT,
        description TEXT,
        badge VARCHAR(100),
        image TEXT,
        pdf_url TEXT,
        web_url TEXT,
        video_url TEXT,
        features JSONB DEFAULT '[]'::jsonb,
        specs JSONB DEFAULT '[]'::jsonb,
        industries JSONB DEFAULT '[]'::jsonb,
        status VARCHAR(50) DEFAULT 'published',
        gallery JSONB DEFAULT '[]'::jsonb,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `;

    await ensureMachineCategoryMigration();

    const count = await sql`SELECT COUNT(*) FROM machines`;
    if (count[0].count === '0') {
      for (const m of MACHINES) {
        await sql`
          INSERT INTO machines (
            id, name, subtitle, category, technology, speed, resolution,
            max_width, description, badge, image, pdf_url, web_url, video_url,
            features, specs, industries, status, gallery
          ) VALUES (
            ${m.id}, ${m.name}, ${m.subtitle || null}, ${normalizeMachineCategory(m.category)}, ${m.technology || null}, ${m.speed || null}, ${m.resolution || null},
            ${m.maxWidth || null}, ${m.description || null}, ${m.badge || null}, ${m.image || null}, ${m.pdfUrl || null}, ${m.webUrl || null}, ${m.videoUrl || null},
            ${JSON.stringify(m.features || [])}, ${JSON.stringify(m.specs || [])}, ${JSON.stringify(m.industries || [])},
            ${m.status || 'published'}, ${JSON.stringify(m.gallery || [])}
          )
          ON CONFLICT (id) DO NOTHING
        `;
      }
    }
  } catch (err) {
    console.warn('Auto-migración preventiva de machines falló o BD iniciando:', err);
  }
}

export const GET: APIRoute = async () => {
  try {
    await ensureTableAndSeed();
    const machines = await getMachines();
    return new Response(JSON.stringify(machines), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      }
    });
  } catch (error: any) {
    console.error('Error in GET /api/machines, retornando fallback local:', error);
    return new Response(JSON.stringify(MACHINES), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      }
    });
  }
};

export const POST: APIRoute = async ({ request }) => {
  if (!sql) {
    return new Response(JSON.stringify({ error: 'La base de datos PostgreSQL no está disponible en este momento' }), { status: 500 });
  }

  try {
    await ensureTableAndSeed();
    const body = await request.json();
    const id = body.id || 'machine-' + Date.now();
    const normalizedCategory = normalizeMachineCategory(body.category);
    const normalizedVideoUrl = normalizeVideoInput(body.videoUrl) || null;
    body.category = normalizedCategory;
    body.videoUrl = normalizedVideoUrl;

    // Comprobar existencia
    const existing = await sql`SELECT id FROM machines WHERE id = ${id}`;

    if (existing.length > 0) {
      // Actualizar
      await sql`
        UPDATE machines SET 
          name = ${body.name},
          subtitle = ${body.subtitle || ''},
          category = ${normalizedCategory},
          technology = ${body.technology || null},
          speed = ${body.speed || null},
          resolution = ${body.resolution || null},
          max_width = ${body.maxWidth || null},
          description = ${body.description || null},
          badge = ${body.badge || null},
          image = ${body.image || null},
          pdf_url = ${body.pdfUrl || null},
          web_url = ${body.webUrl || null},
          video_url = ${normalizedVideoUrl},
          features = ${JSON.stringify(body.features || [])},
          specs = ${JSON.stringify(body.specs || [])},
          industries = ${JSON.stringify(body.industries || [])},
          gallery = ${JSON.stringify(body.gallery || [])},
          status = ${body.status || 'published'}
        WHERE id = ${id}
      `;
    } else {
      // Insertar nuevo registro
      await sql`
        INSERT INTO machines (
          id, name, subtitle, category, technology, speed, resolution,
          max_width, description, badge, image, pdf_url, web_url, video_url,
          features, specs, industries, gallery, status
        ) VALUES (
          ${id}, ${body.name}, ${body.subtitle || ''}, ${normalizedCategory}, ${body.technology || null}, ${body.speed || null}, ${body.resolution || null},
          ${body.maxWidth || null}, ${body.description || null}, ${body.badge || null}, ${body.image || null}, ${body.pdfUrl || null}, ${body.webUrl || null}, ${normalizedVideoUrl},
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
  } catch (error: any) {
    console.error('Error en POST /api/machines:', error);
    return new Response(JSON.stringify({ error: error?.message || 'Error al guardar máquina en la base de datos' }), { status: 500 });
  }
};

export const DELETE: APIRoute = async ({ request }) => {
  if (!sql) {
    return new Response(JSON.stringify({ error: 'La base de datos PostgreSQL no está disponible en este momento' }), { status: 500 });
  }

  try {
    await ensureTableAndSeed();
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    
    if (!id) {
      return new Response(JSON.stringify({ error: 'El ID de la máquina es obligatorio' }), { status: 400 });
    }

    await sql`DELETE FROM machines WHERE id = ${id}`;
    
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error en DELETE /api/machines:', error);
    return new Response(JSON.stringify({ error: error?.message || 'Error al eliminar máquina' }), { status: 500 });
  }
};
