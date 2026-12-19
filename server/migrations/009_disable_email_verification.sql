DROP TABLE IF EXISTS pending_registrations;
ALTER TABLE users DROP COLUMN IF EXISTS email_verified_at;
