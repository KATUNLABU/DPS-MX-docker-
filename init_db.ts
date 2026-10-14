import postgres from 'postgres';
import { MACHINES } from './src/data/machines';
import { INITIAL_BLOG_POSTS } from './src/lib/blog';

const databaseUrl = process.env.DATABASE_URL || 'postgresql://katunadmin:katun_secret_123@localhost:5432/katundps';
const sql = postgres(databaseUrl);

async function initDb() {
  try {
    console.log('🔄 Inicializando base de datos en:', databaseUrl.split('@')[1] || databaseUrl);

    // 1. Tabla machines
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
    console.log('✅ Tabla "machines" lista.');

    const machineCount = await sql`SELECT COUNT(*) FROM machines`;
    if (machineCount[0].count === '0') {
      console.log('📥 Insertando máquinas iniciales...');
      for (const m of MACHINES) {
        await sql`
          INSERT INTO machines (
            id, name, subtitle, category, technology, speed, resolution,
            max_width, description, badge, image, pdf_url, web_url, video_url,
            features, specs, industries, status, gallery
          ) VALUES (
            ${m.id}, ${m.name}, ${m.subtitle || null}, ${m.category}, ${m.technology || null}, ${m.speed || null}, ${m.resolution || null},
            ${m.maxWidth || null}, ${m.description || null}, ${m.badge || null}, ${m.image || null}, ${m.pdfUrl || null}, ${m.webUrl || null}, ${m.videoUrl || null},
            ${JSON.stringify(m.features || [])}, ${JSON.stringify(m.specs || [])}, ${JSON.stringify(m.industries || [])},
            ${m.status || 'published'}, ${JSON.stringify(m.gallery || [])}
          )
          ON CONFLICT (id) DO NOTHING
        `;
      }
      console.log('✅ Máquinas insertadas con éxito.');
    } else {
      console.log(`ℹ️ La tabla "machines" ya contiene ${machineCount[0].count} registros.`);
    }

    // 2. Tabla blog_profiles
    await sql`
      CREATE TABLE IF NOT EXISTS blog_profiles (
        id VARCHAR(100) PRIMARY KEY DEFAULT ('usr_' || substr(md5(random()::text), 1, 10)),
        email VARCHAR(255) UNIQUE NOT NULL,
        full_name VARCHAR(255) NOT NULL,
        avatar_url TEXT DEFAULT '',
        role VARCHAR(50) NOT NULL DEFAULT 'author',
        permissions JSONB NOT NULL DEFAULT '{"can_publish": false, "can_delete": false, "can_manage_users": false, "can_edit_all": false}'::jsonb,
        is_active BOOLEAN NOT NULL DEFAULT true,
        password_hash TEXT DEFAULT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `;
    await sql`ALTER TABLE blog_profiles ADD COLUMN IF NOT EXISTS password_hash TEXT;`;
    console.log('✅ Tabla "blog_profiles" lista.');

    const profileCount = await sql`SELECT COUNT(*) FROM blog_profiles`;
    if (profileCount[0].count === '0') {
      console.log('📥 Insertando usuarios administradores iniciales...');
      // Hashes precalculados para AdminKatun2026! y EditorKatun2026!
      await sql`
        INSERT INTO blog_profiles (email, full_name, role, permissions, avatar_url)
        VALUES 
        ('admin@katundps.com', 'Administrador Principal Katun', 'superadmin', '{"can_publish": true, "can_delete": true, "can_manage_users": true, "can_edit_all": true}'::jsonb, 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'),
        ('editor@katundps.com', 'Editor DPS', 'editor', '{"can_publish": true, "can_delete": false, "can_manage_users": false, "can_edit_all": true}'::jsonb, 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'),
        ('aleydis.reyes@katun.com', 'Aleydis Reyes', 'editor', '{"can_publish": true, "can_delete": false, "can_manage_users": false, "can_edit_all": true}'::jsonb, 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=200&q=80')
        ON CONFLICT (email) DO NOTHING;
      `;
      console.log('✅ Usuarios administradores insertados.');
    }

    // 3. Tabla blog_posts
    await sql`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id VARCHAR(100) PRIMARY KEY DEFAULT ('post_' || substr(md5(random()::text), 1, 10)),
        slug VARCHAR(255) UNIQUE NOT NULL,
        title VARCHAR(255) NOT NULL,
        summary TEXT NOT NULL DEFAULT '',
        content_html TEXT DEFAULT '',
        canvas_blocks JSONB NOT NULL DEFAULT '[]'::jsonb,
        featured_image TEXT NOT NULL DEFAULT '',
        category VARCHAR(100) NOT NULL DEFAULT 'Tecnología',
        tags JSONB NOT NULL DEFAULT '[]'::jsonb,
        author_name VARCHAR(150) NOT NULL DEFAULT 'Aleydis Reyes',
        author_avatar TEXT DEFAULT 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=200&q=80',
        status VARCHAR(50) NOT NULL DEFAULT 'published',
        reading_time INTEGER NOT NULL DEFAULT 5,
        views_count BIGINT NOT NULL DEFAULT 0,
        seo_title TEXT DEFAULT '',
        seo_description TEXT DEFAULT '',
        published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `;
    console.log('✅ Tabla "blog_posts" lista.');

    const postCount = await sql`SELECT COUNT(*) FROM blog_posts`;
    if (postCount[0].count === '0') {
      console.log('📥 Insertando publicaciones iniciales del blog...');
      for (const p of INITIAL_BLOG_POSTS) {
        await sql`
          INSERT INTO blog_posts (
            slug, title, summary, content_html, canvas_blocks, featured_image,
            category, tags, author_name, author_avatar, status, reading_time,
            seo_title, seo_description, published_at
          ) VALUES (
            ${p.slug}, ${p.title}, ${p.summary || ''}, ${p.content_html || ''},
            ${JSON.stringify(p.canvas_blocks || [])}, ${p.featured_image || ''},
            ${p.category || 'Tecnología'}, ${JSON.stringify(p.tags || [])},
            ${p.author_name || 'Aleydis Reyes'}, ${p.author_avatar || ''},
            ${p.status || 'published'}, ${p.reading_time || 5},
            ${p.seo_title || ''}, ${p.seo_description || ''},
            ${p.published_at || new Date().toISOString()}
          )
          ON CONFLICT (slug) DO NOTHING;
        `;
      }
      console.log('✅ Publicaciones iniciales insertadas.');
    } else {
      console.log(`ℹ️ La tabla "blog_posts" ya contiene ${postCount[0].count} registros.`);
    }

    // 4. Tabla blog_activity_logs
    await sql`
      CREATE TABLE IF NOT EXISTS blog_activity_logs (
        id VARCHAR(100) PRIMARY KEY DEFAULT ('log_' || substr(md5(random()::text), 1, 10)),
        user_id VARCHAR(100),
        user_email VARCHAR(255),
        action VARCHAR(100) NOT NULL,
        target_id VARCHAR(255),
        details JSONB DEFAULT '{}'::jsonb,
        ip_address VARCHAR(100) DEFAULT '',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `;
    console.log('✅ Tabla "blog_activity_logs" lista.');

    console.log('\n🎉 ¡Base de datos inicializada al 100% con éxito!');
  } catch (e) {
    console.error('❌ Error en initDb:', e);
  } finally {
    await sql.end();
  }
}

initDb();
