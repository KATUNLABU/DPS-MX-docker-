import postgres from 'postgres';
import { MACHINES, normalizeMachineCategory, type Machine } from '../data/machines';

const databaseUrl = import.meta.env.DATABASE_URL || process.env.DATABASE_URL || '';
export const sql = databaseUrl ? postgres(databaseUrl, {
  connect_timeout: 4,
  idle_timeout: 10,
  max: 10,
  ssl: false
}) : null;

let categoryMigrated = false;

export async function ensureMachineCategoryMigration(): Promise<void> {
  if (!sql || categoryMigrated) return;
  try {
    await sql`ALTER TABLE machines DROP CONSTRAINT IF EXISTS machines_category_check`;
    await sql`UPDATE machines SET category = 'finalizadoras' WHERE category IN ('cortadoras', 'especiales')`;
    await sql`ALTER TABLE machines ADD CONSTRAINT machines_category_check CHECK (category IN ('impresoras', 'finalizadoras'))`;
    categoryMigrated = true;
  } catch (err) {
    console.warn('Migración de categorías machines pendiente:', err);
  }
}

function mapMachineRow(r: any): Machine {
  return {
    ...r,
    category: normalizeMachineCategory(r.category),
    features: Array.isArray(r.features) ? r.features : (typeof r.features === 'string' ? JSON.parse(r.features) : []),
    specs: Array.isArray(r.specs) ? r.specs : (typeof r.specs === 'string' ? JSON.parse(r.specs) : []),
    industries: Array.isArray(r.industries) ? r.industries : (typeof r.industries === 'string' ? JSON.parse(r.industries) : []),
    gallery: Array.isArray(r.gallery) ? r.gallery : (typeof r.gallery === 'string' ? JSON.parse(r.gallery) : []),
    status: r.status || 'published'
  } as Machine;
}

export async function getMachines(): Promise<Machine[]> {
  if (!sql) return MACHINES;
  try {
    await ensureMachineCategoryMigration();
    const rows = await sql`
      SELECT 
        id, name, subtitle, category, technology, speed, resolution, 
        max_width as "maxWidth", description, badge, image, pdf_url as "pdfUrl", 
        web_url as "webUrl", video_url as "videoUrl", features, specs, industries, status, gallery
      FROM machines 
      ORDER BY created_at ASC
    `;
    if (rows.length === 0) return MACHINES;
    return rows.map(mapMachineRow);
  } catch (error) {
    console.error('Error in getMachines (using fallback):', error);
    return MACHINES;
  }
}

export async function getMachineById(id: string): Promise<Machine | null> {
  if (!sql) return MACHINES.find(m => m.id === id) || null;
  try {
    await ensureMachineCategoryMigration();
    const rows = await sql`
      SELECT 
        id, name, subtitle, category, technology, speed, resolution, 
        max_width as "maxWidth", description, badge, image, pdf_url as "pdfUrl", 
        web_url as "webUrl", video_url as "videoUrl", features, specs, industries, status, gallery
      FROM machines WHERE id = ${id}
    `;
    if (rows.length === 0) return MACHINES.find(m => m.id === id) || null;
    return mapMachineRow(rows[0]);
  } catch (error) {
    console.error('Error in getMachineById (using fallback):', error);
    return MACHINES.find(m => m.id === id) || null;
  }
}
