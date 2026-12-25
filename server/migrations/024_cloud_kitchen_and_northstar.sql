INSERT INTO technologies (name, category, sort_order) VALUES
  ('Fastify', 'Backend', 2),
  ('SweetAlert2', 'Feedback', 34),
  ('PWA', 'Platform', 14),
  ('Unsplash', 'Media', 35),
  ('Lucide', 'Icons', 36),
  ('Express', 'Backend', 7),
  ('JWT', 'Authentication', 18),
  ('bcryptjs', 'Security', 26),
  ('React', 'Frontend', 3),
  ('PostgreSQL', 'Database', 1),
  ('Vite', 'Build tool', 13),
  ('JavaScript', 'Language', 5),
  ('HTML', 'Language', 16),
  ('CSS', 'Language', 17),
  ('Render', 'Deployment', 20)
ON CONFLICT (name) DO UPDATE SET
  category = EXCLUDED.category,
  sort_order = EXCLUDED.sort_order;

INSERT INTO projects (
  title, slug, summary, description, image_url, live_url, source_url, featured, sort_order,
  ecosystem, project_type, deployment_platform, status, created_date, target_audience,
  uses, key_features, languages, how_it_works, architecture_summary, development_story,
  challenges_and_solutions, future_improvements, metrics, blog_content, screenshots
) VALUES
(
  'Saffron & Stone',
  'cloud-kitchen',
  'A warm, full-stack cloud kitchen PWA for browsing seasonal dishes, building a bag, placing orders, and managing kitchen operations.',
  'Saffron & Stone is a production-ready React, Fastify, and PostgreSQL cloud-kitchen application with a polished cream-and-forest editorial identity. Customers can browse a paginated seasonal menu, filter and search dishes, build a cart, complete checkout, print bills, and track their order history. Employees and administrators can manage the kitchen order board, menu, team roles, page access, site settings, and income views. The experience includes PWA installation, remembered light/dark themes, timed hero transitions, reduced-motion support, typed confirmations, and toast feedback.',
  '/projects/cloud-kitchen/home.svg',
  'https://cloud-kitchen-qgmz.onrender.com',
  'https://github.com/bhatttanay7/Cloud_Kitchen',
  TRUE,
  9,
  'PFRN',
  'Full-Stack Cloud Kitchen PWA',
  'Render (Web Service + PostgreSQL)',
  'Live & Deployed',
  'December 2026',
  'Hungry customers, kitchen employees, administrators, and small food-service teams that need one connected ordering and operations experience.',
  ARRAY[
    'Browse a searchable, category-filtered menu and add dishes to a persistent in-browser bag.',
    'Sign in or register, place delivery orders, view confirmation receipts, print bills, and review order history.',
    'Move kitchen orders through the operational workflow and review customer, menu, and team details.',
    'Configure branding, colours, page availability, navigation, and menu content from the administrator experience.'
  ],
  ARRAY[
    'Four-slide editorial hero carousel with 6.5-second transitions and reduced-motion support.',
    'Category filters, search, pagination, cart quantities, checkout, order confirmation, and printable bills.',
    'Customer, employee, and administrator role flows with protected operations and page-access controls.',
    'Kitchen order board, menu management, team management, income reporting, and configurable site settings.',
    'Light/dark themes, saved preferences, PWA installation support, offline app-shell caching, SweetAlert confirmations, and toast notifications.',
    'Fastify API and PostgreSQL initialization with automatic first-administrator setup and sample menu data.'
  ],
  ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  'The React and React Router client renders marketing, menu, cart, checkout, account, order, kitchen, and administrator views. Fastify exposes the REST API and PostgreSQL stores accounts, menu data, orders, receipts, site settings, and role information. bcryptjs protects passwords and JWT authentication preserves signed-in sessions. Vite builds the PWA frontend, while Fastify serves the built application and API from one production Render service.',
  'Frontend: React 19, React Router 7, Vite 7, Lucide icons, SweetAlert2, and PWA service worker. Backend: Fastify 5, bcryptjs, JWT, and CORS. Database: PostgreSQL with startup initialization and safe default/sample setup. Hosting: One Render web service with a Neon or Render PostgreSQL database.',
  'Saffron & Stone was built as a complete cloud-kitchen product rather than a static restaurant page. The frontend starts with a warm editorial identity and a usable menu, then expands into cart and checkout workflows. The backend was designed around role-based customer, employee, and administrator experiences, with PostgreSQL initialization, first-administrator setup, and server-side account operations available during startup.',
  'Keeping the public storefront and private kitchen tools visually consistent while separating permissions was the main challenge. The application uses role-aware page access and API authorization, with a configurable administrator page editor for hiding or arranging sections. The menu and cart also had to remain responsive across desktop and mobile widths, so reusable filters, pagination, and compact order views were kept in the React component layer.',
  ARRAY[
    'Add live order tracking and preparation-time estimates.',
    'Add customer saved addresses and repeat-order shortcuts.',
    'Connect live payment, receipts, and cloud object-storage for menu images.'
  ],
  '[
    {"label":"Role types","value":"3"},
    {"label":"Menu pages","value":"6"},
    {"label":"Hero slides","value":"4"},
    {"label":"Order states","value":"5"}
  ]'::jsonb,
  E'## A warm storefront for a practical kitchen\n\nSaffron & Stone combines the visual softness of an independent restaurant with the workflow of a usable ordering system. Editorial typography, cream surfaces, muted green, and terracotta accents make the menu feel considered while keeping search, category choices, prices, and cart actions obvious.\n\n## From browse to bill\n\nCustomers can explore the seasonal menu, search or filter dishes, add quantities to a bag, sign in or register, enter checkout information, place an order, open a confirmation bill, and print it. Order history remains available through the account flow.\n\n## One place for the kitchen team\n\nAdministrators and employees receive separate operational surfaces. Menu data, kitchen members, order status, income reporting, page availability, branding, and site settings are grouped into a dashboard that keeps operational actions close to the order board.\n\n## Production PWA delivery\n\nVite builds the React PWA, while Fastify serves the browser application and REST API together. PostgreSQL persists menu, account, order, and settings data, and startup initialization creates missing tables and baseline content without overwriting an existing administrator.',
  '[
    {"title":"Cloud kitchen home","src":"/projects/cloud-kitchen/home.svg","alt":"Saffron and Stone cloud kitchen editorial home page"},
    {"title":"Seasonal menu","src":"/projects/cloud-kitchen/menu.svg","alt":"Saffron and Stone searchable menu layout"},
    {"title":"Kitchen administration","src":"/projects/cloud-kitchen/admin.svg","alt":"Saffron and Stone kitchen administrator dashboard"}
  ]'::jsonb
),
(
  'Northstar Studio',
  'northstar',
  'An editorial creative-studio website with brand, strategy, service, work, contact, theme, layout, account, and saved-palette experiences.',
  'Northstar Studio is a responsive independent creative-studio website built with React, Vite, Express, and PostgreSQL. The marketing experience uses editorial typography, dark and light surfaces, abstract geometric artwork, animated service and project sections, and a clear route structure for the studio, services, work, and contact stories. Visitors can switch themes, appearance, and layout preferences, sign in, save and activate named palettes, and submit the contact form through a prepared email message. The Express API supports account authentication, saved palette CRUD, and activation while PostgreSQL stores the palette and account state.',
  '/projects/northstar/home.png',
  'https://northstar-zzxp.onrender.com',
  'https://github.com/bhatttanay7/Northstar',
  TRUE,
  10,
  'MERN',
  'Creative Studio Website',
  'Render (Web Service + PostgreSQL)',
  'Live & Deployed',
  'December 2026',
  'Creative businesses, independent studios, brand teams, and clients looking for strategy, identity, campaigns, or digital experiences.',
  ARRAY[
    'Explore studio positioning, services, projects, process, testimonials, and contact details.',
    'Switch between dark/light appearance and configurable layout or palette preferences.',
    'Create an account, sign in, save palettes, update palette values, activate a saved theme, and delete palettes.',
    'Prepare a studio enquiry with name, email, and project details for the visitor’s email application.'
  ],
  ARRAY[
    'Editorial dark-mode home page with serif emphasis, restrained motion, abstract artwork, and numbered sections.',
    'Dedicated Studio, Services, Work, and Contact pages with consistent navigation and call-to-action patterns.',
    'Brand strategy, visual identity, digital experiences, and campaign-service cards with project process details.',
    'Selected-project gallery for Good Things Market, Openhouse, and Field Notes.',
    'Account authentication, saved-palette CRUD, palette activation, PWA support, and remembered appearance preferences.',
    'Contact form that creates a prefilled email addressed to the studio without requiring a backend mail provider.'
  ],
  ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  'React and React Router render the marketing pages and account state. A shared SiteLayout owns the masthead, footer, appearance controls, layout settings, and navigation placement. The Express API handles registration, login, palette CRUD, and palette activation through PostgreSQL. JWT authentication protects account and palette operations, bcryptjs hashes passwords, and Vite builds the frontend for the single combined Render deployment.',
  'Frontend: React 18, React Router 7, Vite 6, Tailwind CSS, and Lucide icons. Backend: Express 4, bcryptjs, JWT, CORS, and PostgreSQL. Database: PostgreSQL schema initialized from the repository migration. Hosting: A single Render web service serving the Express API and built React frontend.',
  'Northstar was developed around an editorial creative-studio identity instead of a conventional agency template. The work combines typographic hierarchy, dark and pale surfaces, geometric art, service rows, project cards, process sections, and direct contact patterns. The account layer and saved-palette manager were added without disturbing the marketing experience, and the Express startup process initializes PostgreSQL tables for fresh deployments.',
  'The primary challenge was keeping the visual system flexible while preserving it across marketing routes and account preferences. Northstar separates reusable layout and theme context from page content, stores appearance choices locally where appropriate, and loads server-backed palettes behind authenticated actions. Navigation placements also remain configurable in local browser storage without disrupting the default studio experience.',
  ARRAY[
    'Expand selected projects into individual long-form case-study routes.',
    'Add CMS-backed project and studio content management.',
    'Replace the email handoff with an optional server-side enquiry API.'
  ],
  '[
    {"label":"Marketing routes","value":"5"},
    {"label":"Core services","value":"4"},
    {"label":"Selected projects","value":"3"},
    {"label":"Palette actions","value":"4"}
  ]'::jsonb,
  E'## Independent thinking, unmistakably presented\n\nNorthstar Studio uses a quiet but distinctive editorial system: dark ink surfaces, warm ivory, numbered eyebrows, serif emphasis, geometric artwork, and plenty of intentional whitespace. The result feels more like a considered creative journal than a stock agency template.\n\n## Strategy made tangible\n\nStudio, Services, Work, and Contact routes give the business a clear story. The services section covers brand strategy, visual identity, digital experiences, and campaigns, while the work gallery presents Good Things Market, Openhouse, and Field Notes as Northstar originals.\n\n## Preferences and reusable palettes\n\nThe interface includes light/dark appearance controls and layout preferences. Signed-in members can save named palettes, update stored values, activate a palette, and delete it. Express and PostgreSQL keep the account-backed palette state separate from browser-only appearance settings.\n\n## Direct, low-friction contact\n\nRather than introducing a mail dependency, Northstar prepares a detailed studio enquiry and opens the visitor’s email application with name, email, and message already filled in. It keeps the public experience fast while still giving the studio a clear, human enquiry channel.',
  '[
    {"title":"Northstar home","src":"/projects/northstar/home.png","alt":"Northstar Studio editorial home page"},
    {"title":"Northstar services","src":"/projects/northstar/services.png","alt":"Northstar Studio service and process page"},
    {"title":"Northstar selected work","src":"/projects/northstar/work.png","alt":"Northstar Studio selected work project gallery"}
  ]'::jsonb
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  description = EXCLUDED.description,
  image_url = EXCLUDED.image_url,
  live_url = EXCLUDED.live_url,
  source_url = EXCLUDED.source_url,
  featured = EXCLUDED.featured,
  sort_order = EXCLUDED.sort_order,
  ecosystem = EXCLUDED.ecosystem,
  project_type = EXCLUDED.project_type,
  deployment_platform = EXCLUDED.deployment_platform,
  status = EXCLUDED.status,
  created_date = EXCLUDED.created_date,
  target_audience = EXCLUDED.target_audience,
  uses = EXCLUDED.uses,
  key_features = EXCLUDED.key_features,
  languages = EXCLUDED.languages,
  how_it_works = EXCLUDED.how_it_works,
  architecture_summary = EXCLUDED.architecture_summary,
  development_story = EXCLUDED.development_story,
  challenges_and_solutions = EXCLUDED.challenges_and_solutions,
  future_improvements = EXCLUDED.future_improvements,
  metrics = EXCLUDED.metrics,
  blog_content = EXCLUDED.blog_content,
  screenshots = EXCLUDED.screenshots,
  updated_at = NOW();

INSERT INTO project_technologies (project_id, technology_id)
SELECT p.id, t.id
FROM projects p
JOIN technologies t ON t.name = ANY(CASE p.slug
  WHEN 'cloud-kitchen' THEN ARRAY['React', 'Fastify', 'PostgreSQL', 'Vite', 'PWA', 'JWT', 'bcryptjs', 'SweetAlert2', 'JavaScript', 'SQL', 'HTML', 'CSS', 'Render']
  WHEN 'northstar' THEN ARRAY['React', 'Express', 'PostgreSQL', 'Vite', 'PWA', 'JWT', 'bcryptjs', 'Lucide', 'JavaScript', 'SQL', 'HTML', 'CSS', 'Render']
  ELSE ARRAY[]::TEXT[]
END)
WHERE p.slug IN ('cloud-kitchen', 'northstar')
ON CONFLICT DO NOTHING;
