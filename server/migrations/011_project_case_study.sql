ALTER TABLE projects ADD COLUMN IF NOT EXISTS ecosystem TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS languages TEXT[] NOT NULL DEFAULT '{}';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS how_it_works TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS development_story TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS blog_content TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS screenshots JSONB NOT NULL DEFAULT '[]'::jsonb;

INSERT INTO technologies (name, category, sort_order) VALUES
  ('Vite', 'Build tool', 13),
  ('PWA', 'Platform', 14),
  ('SQL', 'Language', 15),
  ('HTML', 'Language', 16),
  ('CSS', 'Language', 17),
  ('JWT', 'Authentication', 18),
  ('Neon', 'Database hosting', 19),
  ('Render', 'Deployment', 20)
ON CONFLICT (name) DO UPDATE SET
  category = EXCLUDED.category,
  sort_order = EXCLUDED.sort_order;

INSERT INTO projects (
  title, slug, summary, description, image_url, live_url, source_url, featured, sort_order,
  ecosystem, languages, how_it_works, development_story, blog_content, screenshots
)
VALUES (
  'Bhram Dev',
  'bhram-dev',
  'A full-stack portfolio and project showcase built with the PFRN ecosystem.',
  'Bhram Dev is a personal portfolio for presenting a developer profile, skills, projects, contact options, and website requests in one place. It pairs a polished, responsive React interface with a Fastify API and PostgreSQL data store. The project is organized page by page and includes account access, a PWA foundation, and a database structure ready to grow as new projects are added.',
  '/projects/bhram-dev/cover.png',
  NULL,
  NULL,
  TRUE,
  1,
  'PFRN',
  ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  'The React app uses React Router to render separate page components and calls the Fastify REST API for profile, project, contact, and website request data. Fastify validates requests, checks signed HTTP-only session cookies for protected routes, and reads or writes records through PostgreSQL. Vite builds the frontend and the PWA plugin creates installable-app assets. Database migrations keep the local PostgreSQL and hosted Neon schema in sync, while the API is configured to run as a Render web service.',
  'The site is being developed one page at a time, starting with the home and about pages before moving into projects and the rest of the portfolio. Shared navigation, footer, authentication, and visual styles are kept in reusable components, while each page has its own folder. PostgreSQL migrations provide a repeatable way to initialize the database and add new project details without scattering content through the UI. The project is prepared for deployment with Neon and Render, with website and source links intentionally left empty until the project is published.',
  E'## Building Bhram Dev\n\nBhram Dev began as a practical portfolio: a place to introduce the developer, explain the tools and stacks used, and make completed work easy to explore. The interface uses a dark, blue-accented visual system with responsive layouts, clear navigation, and reusable page components.\n\nThe frontend is built with React, React Router, JavaScript, Tailwind CSS, and Vite. The backend uses Node.js and Fastify to expose JSON endpoints. PostgreSQL stores the portfolio content, user accounts, messages, and website requests. This separation keeps the interface focused on presentation while the API handles validation, authentication, and persistence.\n\nThe project is structured to grow: project information lives in relational tables, and each project can carry a cover image, screenshots, technology list, ecosystem, language list, implementation notes, and a longer build story. The image assets are stored under the public directory so the built site can serve them from Render. The database is designed to move from local PostgreSQL to Neon by changing the connection string.\n\nThis is an evolving portfolio rather than a finished product. The live website and source repository links will be added after publication, and more projects and details will be added as their pages are completed.',
  '[
    {"title":"Home page","src":"/projects/bhram-dev/home.png","alt":"Bhram Dev portfolio home page"},
    {"title":"About page","src":"/projects/bhram-dev/about.png","alt":"About Bhram Dev page with profile and technology stack"},
    {"title":"Projects page","src":"/projects/bhram-dev/projects.png","alt":"Bhram Dev project showcase page"},
    {"title":"Contact page","src":"/projects/bhram-dev/contact.png","alt":"Bhram Dev contact page"}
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
  languages = EXCLUDED.languages,
  how_it_works = EXCLUDED.how_it_works,
  development_story = EXCLUDED.development_story,
  blog_content = EXCLUDED.blog_content,
  screenshots = EXCLUDED.screenshots,
  updated_at = NOW();

INSERT INTO project_technologies (project_id, technology_id)
SELECT p.id, t.id
FROM projects p
CROSS JOIN technologies t
WHERE p.slug = 'bhram-dev'
  AND t.name = ANY(ARRAY[
    'React', 'React Router', 'JavaScript', 'Tailwind CSS', 'Vite', 'PWA',
    'Node.js', 'Fastify', 'PostgreSQL', 'SQL', 'HTML', 'CSS', 'JWT', 'Neon', 'Render'
  ])
ON CONFLICT DO NOTHING;
