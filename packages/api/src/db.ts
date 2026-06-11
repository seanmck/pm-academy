import pg from "pg";

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function initDb(): Promise<void> {
  // Create tables for fresh deployments
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      provider VARCHAR(50) NOT NULL DEFAULT 'microsoft',
      provider_id VARCHAR(255) NOT NULL,
      email VARCHAR(255),
      display_name VARCHAR(255),
      created_at TIMESTAMPTZ DEFAULT NOW(),
      UNIQUE (provider, provider_id)
    );

    CREATE TABLE IF NOT EXISTS profiles (
      user_id UUID PRIMARY KEY REFERENCES users(id),
      domain TEXT NOT NULL DEFAULT '',
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS progress (
      user_id UUID REFERENCES users(id),
      lesson_id VARCHAR(100) NOT NULL,
      completed BOOLEAN DEFAULT FALSE,
      quiz_score INTEGER,
      quiz_total INTEGER,
      updated_at TIMESTAMPTZ DEFAULT NOW(),
      PRIMARY KEY (user_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS personalized_content (
      user_id UUID REFERENCES users(id),
      lesson_id VARCHAR(100) NOT NULL,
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

    CREATE TABLE IF NOT EXISTS case_study_drill_state (
      user_id UUID REFERENCES users(id),
      scenario_id VARCHAR(100) NOT NULL,
      current_scene_id VARCHAR(100) NOT NULL,
      artifacts JSONB NOT NULL DEFAULT '{}',
      completed BOOLEAN NOT NULL DEFAULT FALSE,
      debrief TEXT,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (user_id, scenario_id)
    );

    CREATE TABLE IF NOT EXISTS case_study_personalized_narration (
      user_id UUID REFERENCES users(id),
      scenario_id VARCHAR(100) NOT NULL,
      domain_hash VARCHAR(64) NOT NULL,
      narrations JSONB NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      PRIMARY KEY (user_id, scenario_id)
    );
  `);

  // Widen existing case_study columns to accommodate longer scenario/tier ids
  // coming from per-course tier schemes. Idempotent.
  await pool.query(`
    ALTER TABLE case_study_progress ALTER COLUMN scenario_id TYPE VARCHAR(100);
    ALTER TABLE case_study_progress ALTER COLUMN tier_id TYPE VARCHAR(50);
  `);

  // Migrate existing deployments: rename entra_oid -> provider_id, add provider column
  await pool.query(`
    DO $$
    BEGIN
      -- Rename entra_oid to provider_id if old column exists
      IF EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'users' AND column_name = 'entra_oid'
      ) THEN
        ALTER TABLE users RENAME COLUMN entra_oid TO provider_id;
      END IF;

      -- Add provider column if missing
      IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'users' AND column_name = 'provider'
      ) THEN
        ALTER TABLE users ADD COLUMN provider VARCHAR(50) NOT NULL DEFAULT 'microsoft';
      END IF;

      -- Drop old unique constraint on entra_oid/provider_id alone and add composite
      IF EXISTS (
        SELECT 1 FROM information_schema.table_constraints
        WHERE table_name = 'users' AND constraint_name = 'users_entra_oid_key'
      ) THEN
        ALTER TABLE users DROP CONSTRAINT users_entra_oid_key;
        ALTER TABLE users ADD CONSTRAINT users_provider_provider_id_key UNIQUE (provider, provider_id);
      END IF;
    END
    $$;
  `);

  // Migration: widen lesson_id columns and prefix existing data with course id.
  // Both ALTER and UPDATE statements are idempotent — safe to run on every boot.
  await pool.query(`
    ALTER TABLE progress ALTER COLUMN lesson_id TYPE VARCHAR(100);
    ALTER TABLE personalized_content ALTER COLUMN lesson_id TYPE VARCHAR(100);
  `);

  await pool.query(`
    UPDATE progress
       SET lesson_id = 'pm-foundations:' || lesson_id
     WHERE lesson_id NOT LIKE '%:%';
  `);

  await pool.query(`
    UPDATE personalized_content
       SET lesson_id = 'pm-foundations:' || lesson_id
     WHERE lesson_id NOT LIKE '%:%';
  `);
}
