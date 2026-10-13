import type { APIRoute } from 'astro';
import fs from 'fs/promises';
import path from 'path';

export const POST: APIRoute = async ({ request }) => {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const folder = (formData.get('folder') as string) || 'uploads';

    if (!file) {
      return new Response(JSON.stringify({ error: 'No se subió ningún archivo' }), { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    
    // Crear nombre único y sanitizado
    const ext = path.extname(file.name);
    const basename = path.basename(file.name, ext).replace(/[^a-zA-Z0-9-]/g, '-');
    const filename = `${basename}-${Date.now()}${ext}`;

    const uploadSubDir = folder === 'uploads' ? '' : folder;

    // Rutas de almacenamiento para desarrollo y producción
    const publicDir = path.join(process.cwd(), 'public', 'uploads', uploadSubDir);
    const distDir = path.join(process.cwd(), 'dist', 'client', 'uploads', uploadSubDir);

    // Guardar en dist/client/uploads (servido en producción Docker)
    await fs.mkdir(distDir, { recursive: true });
    await fs.writeFile(path.join(distDir, filename), buffer);

    // También guardar en public/uploads si estamos en desarrollo local
    try {
      await fs.mkdir(publicDir, { recursive: true });
      await fs.writeFile(path.join(publicDir, filename), buffer);
    } catch {}

    const publicPath = uploadSubDir ? `/uploads/${uploadSubDir}/${filename}` : `/uploads/${filename}`;

    return new Response(JSON.stringify({ success: true, url: publicPath }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Upload error:', error);
    return new Response(JSON.stringify({ error: error?.message || 'Error al procesar subida' }), { status: 500 });
  }
};
