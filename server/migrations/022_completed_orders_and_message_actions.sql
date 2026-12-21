-- Allow completed status and track completion / chat clear timestamps on website orders
ALTER TABLE website_requests DROP CONSTRAINT IF EXISTS website_requests_status_check;
ALTER TABLE website_requests ADD CONSTRAINT website_requests_status_check
  CHECK (status IN ('new', 'reviewing', 'quoted', 'approved', 'rejected', 'completed', 'accepted', 'declined'));

ALTER TABLE website_requests ADD COLUMN IF NOT EXISTS completed_at TIMESTAMPTZ;
ALTER TABLE website_requests ADD COLUMN IF NOT EXISTS chat_cleared_at TIMESTAMPTZ;

-- Ensure contact_messages supports read/replied workflow cleanly
ALTER TABLE contact_messages ADD COLUMN IF NOT EXISTS read_at TIMESTAMPTZ;

