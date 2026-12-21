ALTER TABLE website_requests DROP CONSTRAINT IF EXISTS website_requests_project_type_check;
ALTER TABLE website_requests ADD CONSTRAINT website_requests_project_type_check
  CHECK (project_type IN (
    'single_page_website',
    'single_page_web_application',
    'multipage_website',
    'multipage_web_application'
  ));
ALTER TABLE website_requests DROP CONSTRAINT IF EXISTS website_requests_budget_inr_check;
ALTER TABLE website_requests ADD CONSTRAINT website_requests_budget_inr_check
  CHECK (budget_inr IS NULL OR budget_inr >= 1);
ALTER TABLE website_requests ADD COLUMN IF NOT EXISTS approximate_charge_inr INTEGER;
