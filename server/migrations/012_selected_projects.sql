-- Replace the starter project list with the two projects requested for the portfolio.
DELETE FROM projects;

INSERT INTO technologies (name, category, sort_order) VALUES
  ('React', 'Frontend', 3),
  ('Node.js', 'Backend', 4),
  ('PostgreSQL', 'Database', 1),
  ('JavaScript', 'Language', 5),
  ('Tailwind CSS', 'Frontend', 6),
  ('Vite', 'Build tool', 13),
  ('SQL', 'Language', 15),
  ('HTML', 'Language', 16),
  ('CSS', 'Language', 17),
  ('Express', 'Backend', 6),
  ('JWT', 'Authentication', 18),
  ('Leaflet', 'Mapping', 21),
  ('React Router', 'Frontend', 22),
  ('Render', 'Deployment', 20)
ON CONFLICT (name) DO UPDATE SET
  category = EXCLUDED.category,
  sort_order = EXCLUDED.sort_order;

INSERT INTO projects (
  title, slug, summary, description, image_url, live_url, source_url, featured, sort_order,
  ecosystem, languages, how_it_works, development_story, blog_content, screenshots
)
VALUES
(
  'Bhram Gaming Mini Games',
  'bhram-gaming-mini-games',
  'A social gaming hub with quick-play classics, multiplayer rooms, profiles, and a growing collection of browser games.',
  'Bhram Gaming brings a collection of casual games together in one responsive web app. Players can browse games, play solo or challenge friends, and use accounts, profiles, and social features to make the experience feel like a shared gaming space. The project includes twelve games, a game catalog, player profiles, friendships, notifications, reviews, and an installable app experience.',
  '/projects/mini-games/cover.png',
  'https://bhram-gaming-mini-games.onrender.com/',
  'https://github.com/bhatttanay7/Bhram_Gaming_Mini_Games',
  TRUE,
  1,
  'PERN',
  ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  'The React client renders the game catalog, accounts, profiles, and game interfaces. The Express API handles registration, authentication, player data, friend relationships, notifications, game sessions, and feedback. PostgreSQL stores accounts, profiles, game definitions, sessions, scores, friendships, and other player data. In multiplayer games, clients send moves to the server, which validates turn order and game rules before updating the shared session. Vite serves the client in development and the production Express server serves both the built app and API.',
  'The project started as a PERN stack mini-games app and grew into a social platform around the games. The game catalog and each game interface are organized as separate React modules, while shared components provide account, profile, and multiplayer flows. PostgreSQL migrations establish the database tables and starter game catalog. The production setup combines the Vite-built frontend and Express API in one Node.js service, with PostgreSQL persistence and a PWA shell for installable, offline-friendly visits.',
  E'## Turning quick games into a shared space\n\nBhram Gaming began with a simple idea: make it easy to open a browser and start a short game. The catalog now includes twelve games, from familiar board and memory games to head-to-head word and racing challenges. The interface groups them into a single hub so players can choose a game without installing separate apps.\n\nThe PERN stack supports both the games and the community around them. React renders the interface, Express exposes the API, and PostgreSQL keeps accounts, game sessions, scores, friendships, and feedback organized. JWT-based authentication protects account features, while the server checks multiplayer moves so both players see a consistent match state.\n\nThe build is organized around reusable account and social features alongside modular game components. That structure makes it possible to add games while keeping shared concerns such as profiles, notifications, themes, and online challenges in one place. Vite handles the client build, and the production Node server delivers the app and API together.\n\nThe result is a browser-based gaming hub that supports quick solo play as well as longer sessions with friends. The live version is hosted on Render, and the source repository contains the client, server, database schema, and game implementations.',
  '[
    {"title":"Game hub","src":"/projects/mini-games/home.png","alt":"Bhram Gaming home page and mini-game hub"},
    {"title":"Sign in","src":"/projects/mini-games/login.png","alt":"Bhram Gaming sign-in page"},
    {"title":"Create an account","src":"/projects/mini-games/register.png","alt":"Bhram Gaming account registration page"}
  ]'::jsonb
),
(
  'T4U Navsari',
  't4u-navsari',
  'A local tea discovery and chai companion for finding tea spots, exploring the community, and sharing recommendations in Navsari.',
  'T4U Navsari is a city-focused tea discovery app that helps people find tea stalls and cafes around Navsari. The public directory includes searchable listings and map views, while community features support tea requests, member discovery, reviews, photos, and friend connections. Shop owners and members can contribute information through account flows, with moderation tools for submitted shops and themes.',
  '/projects/t4u-navsari/cover.png',
  'https://t4u-navsari.onrender.com/',
  'https://github.com/bhatttanay7/T4U-NVS',
  TRUE,
  2,
  'PFRN',
  ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  'The React client uses React Router for app pages and Leaflet for the interactive location map. It requests directory, account, review, and community data from an Express API. The server validates requests, applies Navsari location boundaries to map and listing operations, and reads or writes records in PostgreSQL. Authentication protects member actions, while approval and admin flows moderate contributed listings and themes. Vite builds the client, and Express serves the production app and API from the Node.js service.',
  'T4U Navsari was shaped around a specific local use case: making the city’s tea spots easier to discover and giving people a place to share recommendations. The app combines a map-based finder with a public directory, community pages, member accounts, reviews, and owner submissions. The React client and Express API are developed together, with PostgreSQL holding the directory and user data. A Render deployment blueprint describes the web service, database, and persistent upload storage used by the live app.',
  E'## A local guide to chai in Navsari\n\nT4U Navsari brings tea discovery into a city-specific web app. Visitors can browse local listings, search for places, and explore them on a map. The product also makes room for the people around those places: members can connect, share tea requests, and contribute reviews or photos.\n\nThe PFRN stack combines PostgreSQL, Express, React, and Node.js. The React interface uses Leaflet for mapping and React Router for navigation. Express provides the API and validates location-aware requests, while PostgreSQL stores directory, account, and community records. Authentication and moderation tools support member actions and owner-submitted information.\n\nThe project was developed around the geography and needs of Navsari. The location picker supports searching, selecting a point on the map, and browser geolocation, with an approximate city boundary enforced by both the client and server. Listing and community features extend that local foundation into a practical tea companion.\n\nVite builds the client, and the Node.js service serves the production frontend and API. The Render configuration connects the service to PostgreSQL and persistent storage for uploads. The result is a city-focused directory that combines maps, discovery, and community participation.',
  '[
    {"title":"Tea discovery and map","src":"/projects/t4u-navsari/home.png","alt":"T4U Navsari tea discovery app with local listings and map"}
  ]'::jsonb
);

INSERT INTO project_technologies (project_id, technology_id)
SELECT p.id, t.id
FROM projects p
JOIN technologies t ON t.name = ANY(CASE p.slug
  WHEN 'bhram-gaming-mini-games' THEN ARRAY['React', 'JavaScript', 'Tailwind CSS', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'SQL', 'HTML', 'CSS', 'JWT', 'Render']
  WHEN 't4u-navsari' THEN ARRAY['React', 'React Router', 'JavaScript', 'Tailwind CSS', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'SQL', 'HTML', 'CSS', 'JWT', 'Leaflet', 'Render']
  ELSE ARRAY[]::TEXT[]
END)
WHERE p.slug IN ('bhram-gaming-mini-games', 't4u-navsari')
ON CONFLICT DO NOTHING;
