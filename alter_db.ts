import postgres from 'postgres';
const sql = postgres('postgresql://katunadmin:katun_secret_123@localhost:5432/katundps');
async function run() {
  await sql`ALTER TABLE machines ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'published'`;
  await sql`ALTER TABLE machines ADD COLUMN IF NOT EXISTS gallery JSONB`;
  console.log('Altered table');
  process.exit(0);
}
run();
