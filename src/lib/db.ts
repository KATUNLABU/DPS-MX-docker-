import postgres from 'postgres';
import { MACHINES, type Machine } from '../data/machines';

const databaseUrl = import.meta.env.DATABASE_URL || process.env.DATABASE_URL || '';
export const sql = databaseUrl ? postgres(databaseUrl, {
  connect_timeout: 4,
  idle_timeout: 10,
  max: 10,
  ssl: false
}) : null;

export async function getMachines(): Promise<Machine[]> {
  if (!sql) return MACHINES;
  try {
    const rows = await sql`
      SELECT 
        id, name, subtitle, category, technology, speed, resolution, 
        max_width as "maxWidth", description, badge, image, pdf_url as "pdfUrl", 
        web_url as "webUrl", video_url as "videoUrl", features, specs, industries, status, gallery
      FROM machines 
      ORDER BY created_at ASC
    `;
    if (rows.length === 0) return MACHINES;
    return rows.map((r: any) => ({
      ...r,
      features: Array.isArray(r.features) ? r.features : (typeof r.features === 'string' ? JSON.parse(r.features) : []),
      specs: Array.isArray(r.specs) ? r.specs : (typeof r.specs === 'string' ? JSON.parse(r.specs) : []),
      industries: Array.isArray(r.industries) ? r.industries : (typeof r.industries === 'string' ? JSON.parse(r.industries) : []),
      gallery: Array.isArray(r.gallery) ? r.gallery : (typeof r.gallery === 'string' ? JSON.parse(r.gallery) : []),
      status: r.status || 'published'
    })) as Machine[];
  } catch (error) {
    console.error('Error in getMachines (using fallback):', error);
    return MACHINES;
  }
}

export async function getMachineById(id: string): Promise<Machine | null> {
  if (!sql) return MACHINES.find(m => m.id === id) || null;
  try {
    const rows = await sql`
      SELECT 
        id, name, subtitle, category, technology, speed, resolution, 
        max_width as "maxWidth", description, badge, image, pdf_url as "pdfUrl", 
        web_url as "webUrl", video_url as "videoUrl", features, specs, industries, status, gallery
      FROM machines WHERE id = ${id}
    `;
    if (rows.length === 0) return MACHINES.find(m => m.id === id) || null;
    const r = rows[0] as any;
    return {
      ...r,
      features: Array.isArray(r.features) ? r.features : (typeof r.features === 'string' ? JSON.parse(r.features) : []),
      specs: Array.isArray(r.specs) ? r.specs : (typeof r.specs === 'string' ? JSON.parse(r.specs) : []),
      industries: Array.isArray(r.industries) ? r.industries : (typeof r.industries === 'string' ? JSON.parse(r.industries) : []),
      gallery: Array.isArray(r.gallery) ? r.gallery : (typeof r.gallery === 'string' ? JSON.parse(r.gallery) : []),
      status: r.status || 'published'
    } as Machine;
  } catch (error) {
    console.error('Error in getMachineById (using fallback):', error);
    return MACHINES.find(m => m.id === id) || null;
  }
}

