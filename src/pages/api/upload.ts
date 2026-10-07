import type { APIRoute } from 'astro';
import fs from 'fs/promises';
import path from 'path';

export const POST: APIRoute = async ({ request }) => {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const folder = (formData.get('folder') as string) || 'uploads';

    if (!file) {
      return new Response(JSON.stringify({ error: 'No file uploaded' }), { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    
    // Create unique filename to avoid overwrites
    const ext = path.extname(file.name);
    const basename = path.basename(file.name, ext).replace(/[^a-zA-Z0-9-]/g, '-');
    const filename = `${basename}-${Date.now()}${ext}`;

    // Define public path (where it's accessible via URL) and system path (where we write it)
    const publicPath = `/${folder}/${filename}`;
    const systemDir = path.join(process.cwd(), 'dist', 'client', folder);
    const systemPath = path.join(systemDir, filename);

    // Ensure directory exists
    await fs.mkdir(systemDir, { recursive: true });

    // Write file
    await fs.writeFile(systemPath, buffer);

    return new Response(JSON.stringify({ success: true, url: publicPath }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Upload error:', error);
    return new Response(JSON.stringify({ error: 'Upload failed' }), { status: 500 });
  }
};
