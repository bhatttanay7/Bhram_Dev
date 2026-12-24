INSERT INTO technologies (name, category, sort_order) VALUES
  ('React', 'Frontend', 3),
  ('Fastify', 'Backend', 2),
  ('Express', 'Backend', 7),
  ('Sequelize', 'ORM', 31),
  ('Socket.IO', 'Realtime', 32),
  ('dnd-kit', 'Interactions', 33),
  ('JWT', 'Authentication', 18),
  ('bcryptjs', 'Security', 26),
  ('PostgreSQL', 'Database', 1),
  ('Vite', 'Build tool', 13),
  ('PWA', 'Platform', 14),
  ('Render', 'Deployment', 20),
  ('JavaScript', 'Language', 5),
  ('HTML', 'Language', 16),
  ('CSS', 'Language', 17),
  ('Tailwind CSS', 'Frontend', 6)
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
  'Bhram Paradox',
  'bhram-paradox',
  'A dark horror archive for discovering supernatural movies, true stories, podcast episodes, books, and urban legends.',
  'Bhram Paradox is a responsive horror archive that preserves a dramatic black-and-red Creepster visual identity while organizing an extensive media collection into focused browser experiences. Visitors can explore horror movies and universes, listen to or read horror stories and podcasts, browse a curated book shelf, and submit community suggestions. Accounts can save favorites, manage profile details and passwords, and keep personal saved items private while public favorite totals remain visible to the community.',
  '/projects/bhram-paradox/home.png',
  'https://bhram-paradox.onrender.com',
  'https://github.com/bhatttanay7/Bhram_Paradox',
  TRUE,
  7,
  'PFRN',
  'Full-Stack Horror Archive',
  'Render (Web Service + PostgreSQL)',
  'Live & Deployed',
  'December 2026',
  'Horror fans, supernatural-story readers, podcast listeners, and collectors looking for a themed place to browse and save dark entertainment.',
  ARRAY[
    'Browse horror movies, franchise universes, true stories, podcasts, books, and urban legends from one archive.',
    'Search and open detailed media pages with long-form descriptions, artwork, and related collection navigation.',
    'Create an account, sign in with an email or username, save favorites, and manage profile details and passwords.',
    'Submit community suggestions for new horror media while public favorites aggregate totals across all users.'
  ],
  ARRAY[
    'Black-and-red Creepster theme with responsive list-based collection layouts and horror artwork.',
    'Dedicated routes for movies, true stories, universes, stories, podcasts, books, urban legends, and account pages.',
    'Email-or-username authentication with bcrypt password hashing and progressive upgrade support for legacy scrypt hashes.',
    'Private saved-item lists combined with public community favorite totals stored in PostgreSQL.',
    'Fastify REST API and PostgreSQL database with idempotent schema initialization and community suggestion storage.',
    'Installable PWA shell for repeat visits and artwork caching.'
  ],
  ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  'React and React Router render the archive pages and account flows. Fastify exposes the REST API for authentication, favorites, profile updates, and submitted suggestions, while PostgreSQL stores accounts, saved items, favorite totals, and community data. Vite builds the React client, and the production Fastify server serves both the built application and /api routes from a single Render web service. A PWA manifest and service worker provide installability and repeat-visit caching.',
  'Frontend: React 19, React Router 7, Tailwind CSS, Vite, and PWA service worker. Backend: Fastify, JWT cookies, bcryptjs with legacy scrypt verification. Database: PostgreSQL with idempotent schema migrations. Hosting: One Render web service serving the API and static frontend.',
  'Bhram Paradox was rebuilt as a React and Fastify application around an original horror-archive visual direction. Static movie, story, podcast, episode, book, and legend data modules feed the collection pages, while PostgreSQL adds persistent account and community behavior. The app combines the themed list layouts with modern routing, form validation, saved favorites, and a production setup that serves the full application from one Node service.',
  'The original archive had to feel faithful to its black-and-red horror theme without becoming difficult to maintain. Content was separated into reusable data modules and React collection pages, and account features were isolated behind protected API actions. Existing scrypt password hashes are verified compatibly and upgraded to bcrypt after a successful sign-in, preserving prior accounts during migration.',
  ARRAY[
    'Add richer search and cross-category recommendations across movies, stories, podcasts, books, and legends.',
    'Add audio players for podcast and horror-story media instead of list-only navigation.',
    'Expand saved collections with custom folders and sharing controls.'
  ],
  '[
    {"label":"Archive areas","value":"7"},
    {"label":"Auth methods","value":"2"},
    {"label":"PWA support","value":"1"},
    {"label":"Captured screens","value":"4"}
  ]'::jsonb,
  E'## Rebuilding a horror archive with a consistent identity\n\nBhram Paradox turns a dark media catalog into a focused, responsive web experience. Its black-and-red Creepster styling makes movie posters, story excerpts, podcast lists, book covers, and urban legends feel connected while keeping each category easy to browse.\n\n## A PFRN-style full-stack build\n\nThe React frontend uses React Router to move between collection and account pages. Fastify provides the API and PostgreSQL stores members, favorites, and suggestion submissions. A public/community favorite count can be calculated without exposing an individual user’s private saved list.\n\n## Account and discovery features\n\nUsers can register or sign in with an email or username, update their profile and password, and save favorites. Community suggestions are submitted through the account-aware API and stored in PostgreSQL for later review.\n\n## Production-ready delivery\n\nVite compiles the browser application, while Fastify serves both the frontend and REST API in production. The PWA manifest and caching shell support repeat visits, and Render hosts the complete service alongside the PostgreSQL database.',
  '[
    {"title":"Horror archive home","src":"/projects/bhram-paradox/home.png","alt":"Bhram Paradox horror archive home page with movie cards"},
    {"title":"Horror movies","src":"/projects/bhram-paradox/movies.png","alt":"Bhram Paradox horror movies catalog"},
    {"title":"Horror stories","src":"/projects/bhram-paradox/stories.png","alt":"Bhram Paradox horror stories collection"},
    {"title":"Horror books","src":"/projects/bhram-paradox/books.png","alt":"Bhram Paradox horror book shelf"}
  ]'::jsonb
),
(
  'Project Management System',
  'project-management-system',
  'A collaborative project workspace with organizations, teams, Kanban tasks, role-based rights, attachments, and realtime notifications.',
  'Orbit is a complete project-management application for organizing work across organizations, projects, teams, and tasks. Users can create or discover organizations, join or be invited to teams, assign priorities and due dates, move tasks across To Do, In Progress, and Done boards, and upload task attachments. Organization owners and administrators control members, projects, teams, permissions, and join requests. Granular task-right scopes, master-administrator tools, configurable workspace themes, notification toasts, and Socket.IO updates make it suitable for coordinated team workflows.',
  '/projects/project-management/login.png',
  'https://project-management-system-s8vz.onrender.com',
  'https://github.com/bhatttanay7/Project_Management_System',
  TRUE,
  8,
  'MERN',
  'Full-Stack Collaborative Workspace',
  'Render (Web Service + PostgreSQL)',
  'Live & Deployed',
  'December 2026',
  'Teams, project leads, organization owners, and members who need a shared workspace for planning projects and tracking assigned tasks.',
  ARRAY[
    'Create organizations and projects, invite or approve members, and organize work into teams.',
    'Create and assign tasks with priorities, due dates, project and team context, and file attachments.',
    'Move assigned tasks across Kanban columns with mouse, touch, or keyboard controls.',
    'Configure master permissions and organization/project-specific task create, edit, and delete rights.',
    'Receive realtime task notifications and customize the workspace through Master Cabin controls.'
  ],
  ARRAY[
    'Organization-scoped RBAC for owners, admins, and members with Auto, Approval, and Locked join modes.',
    'Drag-and-drop Kanban board for To Do, In Progress, and Done task status, including touch and keyboard support.',
    'Project and team workflows with organization members, team leaders, invitations, and join-request responses.',
    'Granular task rights at organization or project scope, plus separately controlled create, edit, and delete permissions.',
    'Task attachments through Multer, organization-authorized downloads, and Socket.IO notification events.',
    'Configurable Orbit branding, navigation, colors, theme modes, sidebar sections, and workspace footer.'
  ],
  ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  'The React client maintains the selected organization and workspace state, renders organization discovery, overview, project, team, My Tasks, and Kanban views, and opens task or permission forms with SweetAlert2 and toast feedback. The Express API authenticates users with JWT, checks organization and team permissions on every operation, and uses Sequelize models for PostgreSQL persistence. Multer stores task attachments, dnd-kit handles accessible board movement, and Socket.IO emits realtime notifications. The Express service serves the built React frontend in production.',
  'Frontend: React 18, Vite, dnd-kit, Socket.IO client, SweetAlert2, and Lucide icons. Backend: Express 5, Sequelize, JWT authentication, Multer uploads, and Socket.IO. Database: PostgreSQL with organization, user, project, team, task, permission, and notification models. Hosting: A single Render web service serving the API and built frontend.',
  'Project Management System was developed as a workspace instead of a simple task list. It begins with organization membership and role context, then exposes projects, teams, members, task boards, permissions, and notifications around the selected organization. The server applies RBAC and scoped task rights so UI controls match real authorization rules. Sequelize models and startup schema synchronization keep the PostgreSQL database available in development and Render deployments.',
  'A multi-level permission model created the main engineering challenge: owners, team leaders, organization-wide administrators, and project-scoped delegated users can have different task abilities. The API centralizes effective task permissions and checks them for create, edit, delete, status movement, and attachment operations instead of relying only on frontend state. Socket.IO notifications keep members informed while authorization remains enforced on the server.',
  ARRAY[
    'Add due-date calendar views and scheduled task digests.',
    'Add comments and activity history for each task.',
    'Support direct file previews and cloud object-storage uploads.'
  ],
  '[
    {"label":"Access levels","value":"3"},
    {"label":"Kanban columns","value":"3"},
    {"label":"Task rights","value":"3"},
    {"label":"Realtime events","value":"1"}
  ]'::jsonb,
  E'## Orbit as an organization-first workspace\n\nProject Management System gives team work a structured hierarchy: organizations contain projects and teams, teams contain membership and leaders, and tasks carry project, team, assignee, priority, due date, and attachment context. That structure makes it possible to keep several workspaces inside one account.\n\n## A MERN-style application with PostgreSQL\n\nThe React and Vite frontend presents organization discovery, overview dashboards, project and team pages, My Tasks, a Kanban board, and Master Cabin controls. Express and Sequelize provide the API and PostgreSQL models, while JWT authentication keeps protected operations tied to the signed-in account.\n\n## Permissions that match real workflows\n\nOrganization owners, admins, team leaders, and delegated members receive carefully separated rights. Task creation, editing, deletion, and status movement are checked by the backend, and User Master can add organization- or project-scoped task rights independently of general master permissions.\n\n## Moving work and staying informed\n\ndnd-kit lets users drag, tap, or keyboard-navigate task cards between board columns. Multer handles task attachments and Socket.IO sends realtime task notifications, while the site-wide request bar, toast alerts, and notification chime keep interactions visible without overwhelming the interface.',
  '[
    {"title":"Orbit sign in","src":"/projects/project-management/login.png","alt":"Orbit project management sign-in workspace"}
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
  WHEN 'bhram-paradox' THEN ARRAY['React', 'Fastify', 'PostgreSQL', 'Vite', 'PWA', 'JWT', 'bcryptjs', 'Tailwind CSS', 'JavaScript', 'SQL', 'HTML', 'CSS', 'Render']
  WHEN 'project-management-system' THEN ARRAY['React', 'Express', 'Sequelize', 'PostgreSQL', 'Vite', 'JWT', 'Socket.IO', 'dnd-kit', 'JavaScript', 'SQL', 'HTML', 'CSS', 'Render']
  ELSE ARRAY[]::TEXT[]
END)
WHERE p.slug IN ('bhram-paradox', 'project-management-system')
ON CONFLICT DO NOTHING;
