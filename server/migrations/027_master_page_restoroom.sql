INSERT INTO technologies (name, category, sort_order) VALUES
  ('Express', 'Backend', 7),
  ('React', 'Frontend', 3),
  ('Node.js', 'Backend', 4),
  ('PostgreSQL', 'Database', 1),
  ('Vite', 'Build tool', 13),
  ('Axios', 'HTTP client', 38),
  ('JWT', 'Authentication', 18),
  ('Multer', 'File uploads', 39),
  ('NProgress', 'Feedback', 40),
  ('SweetAlert2', 'Feedback', 34),
  ('Lucide', 'Icons', 36),
  ('JavaScript', 'Language', 5),
  ('SQL', 'Language', 15),
  ('HTML', 'Language', 16),
  ('CSS', 'Language', 17)
ON CONFLICT (name) DO NOTHING;

UPDATE projects
SET image_url = '/projects/northstar/home.png',
    live_url = 'https://northstar-zzxp.onrender.com',
    source_url = 'https://github.com/bhatttanay7/Northstar',
    screenshots = '[
      {"title":"Northstar home","src":"/projects/northstar/home.png","alt":"Northstar Studio editorial home page"},
      {"title":"Northstar services","src":"/projects/northstar/services.png","alt":"Northstar Studio service and process page"},
      {"title":"Northstar selected work","src":"/projects/northstar/work.png","alt":"Northstar Studio selected work project gallery"}
    ]'::jsonb,
    updated_at = NOW()
WHERE slug = 'northstar';

INSERT INTO projects (
  title, slug, summary, description, image_url, live_url, source_url, featured, sort_order,
  ecosystem, project_type, deployment_platform, status, target_audience, uses, key_features,
  languages, how_it_works, architecture_summary, challenges_and_solutions,
  future_improvements, metrics, blog_content, screenshots
)
VALUES (
  'Master Page',
  'master-page',
  'A restaurant control room for managing user accounts, navigation menus, workspace color themes, and page content from one dashboard.',
  $master_description$Master Page is a responsive administration dashboard branded as Restro Control Room. It brings user records, navigation links, color themes, and page headings and descriptions into one restaurant workspace. Administrators can search, refresh, create, edit, and remove master records, control where active links appear, and customize the workspace palette. The interface pairs a deep-green sidebar and warm gold accents with a light content canvas, DM Sans body copy, Newsreader headings, responsive navigation, modal transitions, and visible request progress.$master_description$,
  '/projects/master-page-restro/home.png',
  'https://master-page-pcr0.onrender.com',
  'https://github.com/bhatttanay7/Master_Page',
  TRUE,
  14,
  'PERN',
  'Restaurant Administration & Content Dashboard',
  'Render Web Service + Neon PostgreSQL',
  'Live & Deployed',
  'Restaurant administrators maintaining workspace users, navigation, visual themes, and the content displayed across dashboard pages.',
  ARRAY[
    'Search the user directory and create, update, activate or deactivate, and remove user records.',
    'Create and arrange sidebar, topbar, or footer navigation entries with selectable icons, page destinations, display order, and status.',
    'Create and edit named color themes, choose their primary, accent, surface, and text colors, and apply a theme across the workspace.',
    'Manage each supported page title, section label, description, and active state from the content master.'
  ],
  ARRAY[
    'Four focused administration areas: users, navigation menus, color themes, and page content.',
    'Live search, refresh controls, record summaries, status badges, and editable data tables.',
    'Seven seeded navigation links across three placement types and the four dashboard pages.',
    'Color-theme management with coordinated primary, accent, background, and text colors.',
    'Confirmation dialogs for destructive actions and success/error feedback for create, edit, and delete operations.',
    'Forest-green sidebar, cream-white responsive workspace, serif headings, gold accents, animated progress and refresh indicators, and modal entrance transitions.'
  ],
  ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  $master_flow$The React dashboard loads menu, theme, and page-content records from the Express REST API and switches between the four master workspaces. Axios connects the Vite-built client to API endpoints for user, navigation, theme, and content CRUD. Express uses PostgreSQL through the pg connection pool and initializes its schema and starter records from the repository migrations. Administrator sign-in is provided by an environment-configured endpoint that issues a JWT. Applying a theme updates shared CSS variables for the primary color, accent, surface, and text.$master_flow$,
  'Frontend: React 19, Vite 8, Axios, Lucide icons, NProgress, SweetAlert2, and responsive custom CSS. Backend: Node.js, Express 5, JWT, and Multer. Database: PostgreSQL with additive migrations and seeded navigation, theme, and page-content masters. Hosting: a combined Render Node web service serving the built frontend and REST API, configured for Neon PostgreSQL.',
  $master_challenges$Navigation, theme, and page-content records are shared configuration rather than isolated lists. A change should be reflected in the active workspace as well as its CRUD table, so mutations reload the master data and the layout derives active links, page copy, and theme colors from the current records. Responsive behavior also keeps the fixed desktop sidebar usable on narrow screens by replacing it with a compact horizontal navigation bar.$master_challenges$,
  ARRAY[]::TEXT[],
  '[
    {"label":"Admin workspaces","value":"4"},
    {"label":"Navigation placements","value":"3"},
    {"label":"Theme color fields","value":"4"},
    {"label":"Seeded menu links","value":"7"}
  ]'::jsonb,
  $master_blog$## Restro Control Room

Master Page is the repository for Restro Control Room, a restaurant administration dashboard rather than a creative-studio website. Its warm, light workspace is framed by a dark forest-green sidebar, teal controls, and small gold accents. DM Sans keeps labels and records readable, while Newsreader gives page headings a more editorial feel.

## Four configurable masters

The Users workspace maintains usernames, email addresses, and active status. Navigation menus control labels, icons, destinations, display order, status, and placement in the sidebar, topbar, or footer. Theme master stores named palettes with primary, accent, surface, and text colors. Content master updates each supported page's title, section label, description, and active state.

## Editing with feedback

Each workspace pairs record summaries with searchable tables, refresh actions, and focused create/edit forms. Destructive changes ask for confirmation, and save operations show success or error feedback. NProgress provides request activity, refresh icons animate while loading, and modal panels transition into view. At smaller widths, the desktop sidebar becomes compact horizontal navigation.

## A full-stack administration app

The React and Vite client communicates through Axios with an Express REST API. PostgreSQL stores the user, navigation, theme, and page-content master tables; migrations create the schema and seed starter configuration. Render serves the built site and API together, with Neon configured as the hosted PostgreSQL option.$master_blog$,
  '[
    {"title":"Restro Control Room user directory","src":"/projects/master-page-restro/home.png","alt":"Master Page Restro Control Room dashboard with forest-green navigation and a user directory"},
    {"title":"Navigation menu master","src":"/projects/master-page-restro/menus.png","alt":"Restro Control Room navigation master for sidebar, topbar, and footer links"},
    {"title":"Color theme master","src":"/projects/master-page-restro/themes.png","alt":"Restro Control Room theme manager showing editable palettes and color swatches"},
    {"title":"Page content master","src":"/projects/master-page-restro/content.png","alt":"Restro Control Room page content manager for page titles and descriptions"}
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
  target_audience = EXCLUDED.target_audience,
  uses = EXCLUDED.uses,
  key_features = EXCLUDED.key_features,
  languages = EXCLUDED.languages,
  how_it_works = EXCLUDED.how_it_works,
  architecture_summary = EXCLUDED.architecture_summary,
  challenges_and_solutions = EXCLUDED.challenges_and_solutions,
  future_improvements = EXCLUDED.future_improvements,
  metrics = EXCLUDED.metrics,
  blog_content = EXCLUDED.blog_content,
  screenshots = EXCLUDED.screenshots,
  updated_at = NOW();

INSERT INTO project_technologies (project_id, technology_id)
SELECT p.id, t.id
FROM projects p
JOIN technologies t ON t.name = ANY(ARRAY[
  'React', 'Express', 'Node.js', 'PostgreSQL', 'Vite',
  'Axios', 'JWT', 'Multer', 'NProgress', 'SweetAlert2', 'Lucide',
  'JavaScript', 'SQL', 'HTML', 'CSS'
])
WHERE p.slug = 'master-page'
ON CONFLICT DO NOTHING;
