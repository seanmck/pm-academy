import pg from "pg";

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function initDb(): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      entra_oid VARCHAR(255) UNIQUE NOT NULL,
      email VARCHAR(255),
      display_name VARCHAR(255),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS profiles (
      user_id UUID PRIMARY KEY REFERENCES users(id),
      domain TEXT NOT NULL DEFAULT '',
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS progress (
      user_id UUID REFERENCES users(id),
      lesson_id VARCHAR(10) NOT NULL,
      completed BOOLEAN DEFAULT FALSE,
      quiz_score INTEGER,
      quiz_total INTEGER,
      updated_at TIMESTAMPTZ DEFAULT NOW(),
      PRIMARY KEY (user_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS personalized_content (
      user_id UUID REFERENCES users(id),
      lesson_id VARCHAR(10) NOT NULL,
      content TEXT NOT NULL,
      exercise TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      PRIMARY KEY (user_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS case_study_progress (
      user_id UUID REFERENCES users(id),
      scenario_id VARCHAR(50) NOT NULL,
      tier_id VARCHAR(20) NOT NULL,
      completed BOOLEAN DEFAULT FALSE,
      competencies_demonstrated TEXT[] DEFAULT '{}',
      completed_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      PRIMARY KEY (user_id, scenario_id)
    );
  `);
}
