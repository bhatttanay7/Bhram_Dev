INSERT INTO technologies (name, category, sort_order) VALUES
  ('Tailwind CSS', 'Frontend', 6),
  ('Vite', 'Build tool', 13),
  ('React Router', 'Frontend', 22),
  ('Fastify', 'Backend', 2),
  ('PWA', 'Web platform', 25)
ON CONFLICT (name) DO UPDATE SET category = EXCLUDED.category, sort_order = EXCLUDED.sort_order;

INSERT INTO projects (
  title, slug, summary, description, image_url, live_url, source_url, featured, sort_order,
  ecosystem, languages, how_it_works, development_story, blog_content, screenshots
)
VALUES
(
  'Digifarm Technologies',
  'digifarm-technologies',
  'A responsive company website introducing Digifarm Technologies, its web development services, industries, and team.',
  'Digifarm Technologies presents a digital agency through a multi-page website. Visitors can learn about the company, explore web design and software development services, browse portfolio work, and find information about the team and contact options. The homepage combines a technology-themed hero with service highlights, company information, industry sections, and a team carousel.',
  '/projects/digifarm-cover.png',
  'https://digifarm-clone-web.netlify.app/',
  'https://github.com/bhatttanay7/digifarm-clone',
  TRUE,
  5,
  'React website',
  ARRAY['JavaScript', 'HTML', 'CSS'],
  'React Router maps the site routes to focused pages for the home page, company information, services, portfolio, contact, and policy content. Shared React components provide navigation, the hero, feature cards, service sections, industry highlights, team content, and footer. The interface uses Tailwind CSS through the Vite plugin, while static images and icons are served from the public assets directory. The site is built as a static frontend and hosted on Netlify.',
  'Digifarm Technologies was built as a branded company website using React and Vite. The home page is composed from reusable sections, and separate route components provide company, service, portfolio, contact, and policy pages. The project uses Tailwind CSS for styling and local public assets for its illustrations and visual identity. Netlify hosts the production frontend.',
  E'## A digital agency website with a clear service story\n\nDigifarm Technologies introduces its work through a business-focused homepage, then gives visitors dedicated routes for company information, services, portfolio, and contact. The landing page pairs a technology-themed hero with service and feature highlights, company context, industries, and a team carousel.\n\nThe interface is built from React components and uses React Router for page navigation. Reusable sections keep the header, hero, services, team, and footer consistent while each route focuses on its own content. Tailwind CSS is integrated with the Vite build setup, and the illustrations and brand imagery are served as static public assets.\n\nThe result is a responsive, multi-page agency website that explains the company offering and gives prospective clients clear paths to explore services or get in touch. The live site is deployed on Netlify.',
  '[{"title":"Homepage","src":"/projects/digifarm-cover.png","alt":"Digifarm Technologies homepage with web application development hero and service highlights"}]'::jsonb
),
(
  'Library Management System',
  'library-management-system',
  'A library web app for exploring a book catalog, managing member accounts, and handling book requests and loans.',
  'The Library Management System is a demo application that brings a digital book catalog and library operations into one web app. Visitors can explore books, while members can create an account and track their library activity. Administrative tools support catalog and loan management. The responsive interface includes a member experience and an admin area, with a PostgreSQL-backed API for persistent records.',
  '/projects/library-management-cover.svg',
  'https://lms-library-management-system-q50e.onrender.com/',
  'https://github.com/bhatttanay7/library-managment-system',
  TRUE,
  6,
  'React + Fastify + PostgreSQL',
  ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  'The React client uses Vite and communicates with a Fastify API. PostgreSQL stores member accounts, books, genres, loans, application settings, and menu configuration. The API handles account access and catalog or loan operations, while role-aware routes provide separate member and administrator views. The app is packaged as a progressive web app, and the production server serves the frontend and API together.',
  'The library app combines a React interface and Fastify server in a single deployable project. Its database schema separates books and genres from members and loan records, and includes audit and application settings tables for operational data. The interface supports catalog discovery and member account flows alongside an administrator loan board. Vite builds the client, PostgreSQL provides persistent storage, and Render hosts the web service and database.',
  E'## Bringing a library catalog and loan workflow online\n\nThe Library Management System is a demo web application for organizing a library online. It gives visitors a place to explore books and provides member account flows for keeping track of library activity. Administrative pages support managing the catalog and reviewing loan requests.\n\nThe application uses React on the client and Fastify for its API. PostgreSQL stores books, genres, member accounts, loans, and supporting application settings. Separating those records gives the catalog and loan workflow a structured foundation, while role-aware pages distinguish member tasks from administrator tools.\n\nVite builds the frontend, and the production service delivers the client and API together. The app also includes progressive web app support. The live service is hosted on Render, with a PostgreSQL database backing the library records.',
  '[{"title":"Library home","src":"/projects/library-management-cover.svg","alt":"Library Management System concept cover showing the library catalog, navigation, and book collection"}]'::jsonb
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
JOIN technologies t ON t.name = ANY(CASE p.slug
  WHEN 'digifarm-technologies' THEN ARRAY['React', 'React Router', 'JavaScript', 'Tailwind CSS', 'Vite', 'HTML', 'CSS', 'Netlify']
  WHEN 'library-management-system' THEN ARRAY['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'Fastify', 'Node.js', 'PostgreSQL', 'SQL', 'HTML', 'CSS', 'JWT', 'PWA', 'Render']
  ELSE ARRAY[]::TEXT[]
END)
WHERE p.slug IN ('digifarm-technologies', 'library-management-system')
ON CONFLICT DO NOTHING;
