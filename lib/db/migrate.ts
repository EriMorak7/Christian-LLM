import fs from 'fs';
import path from 'path';
import { getDbPool, query } from './index';

async function migrate() {
  console.log('--- GraceAI Database Migration Starting ---');
  const pool = getDbPool();

  try {
    const schemaPath = path.join(__dirname, 'schema.sql');
    const sql = fs.readFileSync(schemaPath, 'utf-8');

    console.log('Applying schema.sql to PostgreSQL...');
    await query(sql);

    // Verify key tables
    const tableCheck = await query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name;
    `);

    const tableNames = tableCheck.rows.map(r => r.table_name);
    console.log(`Successfully migrated ${tableNames.length} tables:`, tableNames.join(', '));
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

if (require.main === module) {
  migrate();
}
