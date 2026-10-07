import postgres from 'postgres';
import { MACHINES } from './src/data/machines';

const sql = postgres('postgresql://katunadmin:katun_secret_123@localhost:5432/katundps');

async function initDb() {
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
        features JSONB,
        specs JSONB,
        industries JSONB,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `;
    console.log('Table "machines" ensured.');

    const count = await sql`SELECT COUNT(*) FROM machines`;
    if (count[0].count === '0') {
      console.log('Table is empty. Inserting machines from JSON data...');
      for (const m of MACHINES) {
        await sql`
          INSERT INTO machines (
            id, name, subtitle, category, technology, speed, resolution,
            max_width, description, badge, image, pdf_url, web_url, video_url,
            features, specs, industries
          ) VALUES (
            ${m.id}, ${m.name}, ${m.subtitle || null}, ${m.category}, ${m.technology || null}, ${m.speed || null}, ${m.resolution || null},
            ${m.maxWidth || null}, ${m.description || null}, ${m.badge || null}, ${m.image || null}, ${m.pdfUrl || null}, ${m.webUrl || null}, ${m.videoUrl || null},
            ${JSON.stringify(m.features || [])}, ${JSON.stringify(m.specs || [])}, ${JSON.stringify(m.industries || [])}
          )
        `;
      }
      console.log('Inserted all local machines into DB.');
    } else {
      console.log(`Table has ${count[0].count} records already.`);
    }

  } catch (e) {
    console.error('Error:', e);
  } finally {
    await sql.end();
  }
}

initDb();
