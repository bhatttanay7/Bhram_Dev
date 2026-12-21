-- Add consistent, rich case-study columns so every project exposes the exact same depth of information.
ALTER TABLE projects ADD COLUMN IF NOT EXISTS project_type TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS deployment_platform TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'Live & Deployed';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS created_date TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS target_audience TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS uses TEXT[] NOT NULL DEFAULT '{}';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS key_features TEXT[] NOT NULL DEFAULT '{}';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS architecture_summary TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS challenges_and_solutions TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS future_improvements TEXT[] NOT NULL DEFAULT '{}';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS metrics JSONB NOT NULL DEFAULT '[]'::jsonb;

INSERT INTO technologies (name, category, sort_order) VALUES
  ('PostgreSQL', 'Database', 1),
  ('Fastify', 'Backend', 2),
  ('React', 'Frontend', 3),
  ('Node.js', 'Backend', 4),
  ('JavaScript', 'Language', 5),
  ('Tailwind CSS', 'Frontend', 6),
  ('Express', 'Backend', 7),
  ('Vite', 'Build tool', 13),
  ('PWA', 'Platform', 14),
  ('SQL', 'Language', 15),
  ('HTML', 'Language', 16),
  ('CSS', 'Language', 17),
  ('JWT', 'Authentication', 18),
  ('Render', 'Deployment', 20),
  ('Leaflet', 'Mapping', 21),
  ('React Router', 'Frontend', 22),
  ('PokeAPI', 'External API', 23),
  ('localStorage', 'Browser storage', 24),
  ('Netlify', 'Deployment', 25),
  ('bcryptjs', 'Security', 26),
  ('Multer', 'File uploads', 27),
  ('React Leaflet', 'Mapping', 28),
  ('canvas-confetti', 'UI effects', 29),
  ('SweetAlert2', 'UI feedback', 30),
  ('Sonner', 'Notifications', 31)
ON CONFLICT (name) DO UPDATE SET
  category = EXCLUDED.category,
  sort_order = EXCLUDED.sort_order;

-- 1) Bhram Gaming Mini Games (PERN)
UPDATE projects SET
  ecosystem = 'PERN',
  project_type = 'Full-Stack Social Gaming Hub',
  deployment_platform = 'Render (Web Service + PostgreSQL)',
  status = 'Live & Deployed',
  created_date = 'December 2026',
  summary = 'A social browser gaming hub with 12 playable mini-games, 4 AI difficulty tiers, local & online multiplayer, player profiles, friendships, and an admin moderation pipeline.',
  description = 'Bhram Gaming Mini Games brings 12 classic and fast-paced casual games together inside a single responsive web application. Players can jump straight into solo matches against the computer with four difficulty levels (Easy, Medium, Hard, and Extreme Hard), play locally with a friend on the same device, or challenge friends online through server-verified match sessions. Around the arcade sits a full social layer with accounts, customizable avatars, friend requests, chat messages, notifications, game suggestions, reviews, light/dark themes, and an admin panel for reviewing community feedback.',
  target_audience = 'Casual gamers, friends looking for quick browser matches without downloads, and solo players who enjoy strategy, memory, word, and reflex challenges against adaptive AI.',
  uses = ARRAY[
    'Play 12 quick-session browser games solo, locally on one device, or online with friends.',
    'Challenge AI opponents tuned across four difficulty levels from Easy to Extreme Hard.',
    'Build a personal player profile, connect with friends, send game invites, and chat inside the hub.',
    'Submit game suggestions and reviews that administrators triage through a structured approval pipeline.'
  ],
  key_features = ARRAY[
    '12 modular browser games: Neon Tic-Tac-Toe, Connect Four, Word Duel, Memory Match, Rock Paper Scissors, Dots & Boxes, Sea Battle, Racing Duel, Take Away, Five Lines, Math Sprint, and Penalty Shootout.',
    'Three play modes per game: VS Computer (4 AI tiers), local pass-and-play, and online multiplayer.',
    'JWT authentication with bcryptjs password hashing, player profiles, avatars, and privacy visibility toggles.',
    'Social graph with player directory search, friend requests, direct chat messages, and live signal feed notifications.',
    'Built-in website and per-game review ratings plus a game suggestion workflow with Inbox, In Progress, Approved, Made Into Game, and Declined stages.',
    'PWA-ready app shell with service worker, manifest, custom accent colors, and light/dark theme switching.'
  ],
  languages = ARRAY['JavaScript', 'SQL', 'PLpgSQL', 'HTML', 'CSS'],
  how_it_works = 'The React and React Router client renders the player dashboard, catalog, individual game engines, social hub, profile settings, and admin panel. In development, Vite proxies /api requests to the Express server; in production, a single Node.js Express service serves both the built frontend and REST API. PostgreSQL stores 19 normalized tables covering users, player profiles, games, sessions, scores, friendships, challenges, chat messages, word targets, achievements, notifications, reviews, and suggestions. During online matches, clients submit moves to dedicated server-side game engines that validate turn order and rules before persisting the updated shared state.',
  architecture_summary = 'Frontend: React 18, React Router, Tailwind CSS, Vite, canvas-confetti, PWA service worker. Backend: Node.js, Express, JWT auth, bcryptjs, modular route handlers and server-side online game engines. Database: PostgreSQL with 19 relational tables and idempotent schema initialization. Hosting: Single Render web service connected to managed PostgreSQL.',
  development_story = 'Bhram Gaming started as a PERN stack mini-games starter and expanded step by step into a full social arcade platform. Each of the 12 games was organized into its own modular folder under src/games alongside shared mode pickers, settings, reviews, and notification helpers. After completing the core solo and local gameplay, online match engines were added on the Express backend alongside a 19-table PostgreSQL schema so players could keep accounts, friend lists, scores, word libraries, and suggestion history persistently. Finally, the app gained light/dark theming, accent controls, an admin triage panel, and a single-service Render deployment setup.',
  challenges_and_solutions = 'Keeping online multiplayer matches fair across devices meant clients could not be trusted to decide winners or turns. Dedicated server-side rule engines in server/games/onlineEngines.js now validate every submitted move and synchronize consistent board states. Similarly, Word Duel avoids repeating secret answers by tracking per-account word_library and word_targets tables in PostgreSQL.',
  future_improvements = ARRAY[
    'Add real-time WebSocket updates for instant turn delivery and live chat notifications without polling.',
    'Expand achievement badges and seasonal global leaderboards across all 12 games.',
    'Add tournament brackets so friend groups can run multi-round knockouts inside the hub.'
  ],
  metrics = '[
    {"label":"Mini-games","value":"12"},
    {"label":"DB tables","value":"19"},
    {"label":"AI levels","value":"4"},
    {"label":"Captured screens","value":"18"}
  ]'::jsonb,
  blog_content = E'## Turning quick browser games into a shared arcade\n\nBhram Gaming began with a simple goal: open a browser, pick a game, and start playing in seconds without installing anything. That idea grew into a curated hub of 12 distinct mini-games spanning board classics, reflex sprints, word duels, and naval strategy.\n\n## Choosing the PERN stack\n\nBecause the project needed reliable accounts, friend graphs, persistent scores, and authoritative online game state, the PERN stack (PostgreSQL, Express, React, and Node.js) was a natural fit. Express exposes clean REST endpoints for auth, social features, admin moderation, and word lists, while PostgreSQL organizes 19 relational tables from game_sessions and scores to chat_messages and game_suggestions.\n\n## Designing for solo, local, and online play\n\nEvery game lives in its own React module with shared UI components for mode selection, game settings, and reviews. Players without a friend nearby can still enjoy four tuned AI difficulty levels, while two friends can share a screen or start a server-validated online match.\n\n## Building a community around the games\n\nBeyond gameplay, the platform includes a player directory, friend requests, a signal feed notification center, website and game ratings, and an admin panel where submitted game ideas move from Inbox to Approved or Made Into Game. Vite builds the client cleanly and Express serves the entire application from one Render service.',
  screenshots = '[
    {"title":"Player dashboard","src":"/projects/bhram-gaming/dashboard.png","alt":"Bhram Gaming authenticated player dashboard with most played games"},
    {"title":"Games catalog","src":"/projects/bhram-gaming/games.png","alt":"Bhram Gaming searchable arcade catalog featuring 12 mini-games"},
    {"title":"Neon Tic-Tac-Toe","src":"/projects/bhram-gaming/neon-tic-tac-toe.png","alt":"Neon Tic-Tac-Toe game interface with play mode selector"},
    {"title":"Connect Four","src":"/projects/bhram-gaming/connect-four.png","alt":"Connect Four game board with computer, local, and online modes"},
    {"title":"Word Duel","src":"/projects/bhram-gaming/word-sprint.png","alt":"Word Duel word guessing game screen"},
    {"title":"Memory Match","src":"/projects/bhram-gaming/memory-match.png","alt":"Memory Match card flipping game board"},
    {"title":"Rock Paper Scissors","src":"/projects/bhram-gaming/rock-paper-scissors.png","alt":"Rock Paper Scissors duel interface"},
    {"title":"Dots & Boxes","src":"/projects/bhram-gaming/dots-and-boxes.png","alt":"Dots and Boxes strategy grid game"},
    {"title":"Sea Battle","src":"/projects/bhram-gaming/sea-battle.png","alt":"Sea Battle fleet placement grid and mode selection"},
    {"title":"Racing Duel","src":"/projects/bhram-gaming/racing-duel.png","alt":"Racing Duel head-to-head sprint game"},
    {"title":"Take Away","src":"/projects/bhram-gaming/take-away.png","alt":"Take Away turn-based number strategy game"},
    {"title":"Five Lines","src":"/projects/bhram-gaming/five-lines.png","alt":"Five Lines board challenge game"},
    {"title":"Math Sprint","src":"/projects/bhram-gaming/math-sprint.png","alt":"Math Sprint timed arithmetic challenge"},
    {"title":"Penalty Shootout","src":"/projects/bhram-gaming/penalty-shootout.png","alt":"Penalty Shootout reflex game interface"},
    {"title":"Friends directory","src":"/projects/bhram-gaming/friends.png","alt":"Bhram Gaming social page with player search and friend list"},
    {"title":"Admin panel","src":"/projects/bhram-gaming/admin.png","alt":"Bhram Gaming staff admin panel for suggestion triage and review moderation"},
    {"title":"Sign in page","src":"/projects/mini-games/login.png","alt":"Bhram Gaming player login page"},
    {"title":"Registration page","src":"/projects/mini-games/register.png","alt":"Bhram Gaming account registration page"}
  ]'::jsonb,
  updated_at = NOW()
WHERE slug = 'bhram-gaming-mini-games';

-- 2) T4U Navsari (PERN)
UPDATE projects SET
  ecosystem = 'PERN',
  project_type = 'Local Discovery & Community Web App',
  deployment_platform = 'Render (Web Service + PostgreSQL)',
  status = 'Live & Deployed',
  created_date = 'December 2026',
  summary = 'A city-focused tea discovery platform for Navsari with interactive Leaflet maps, franchise listings, shop owner dashboards, community chat, custom themes, and multi-role admin moderation.',
  description = 'T4U Navsari is a hyper-local tea discovery and chai companion web application built exclusively around Navsari, Gujarat. Visitors can search tea stalls and franchise outlets, inspect locations on an interactive Leaflet map, view external ratings and community reviews, and explore photos. Registered members can connect through Find Company, send tea requests, chat privately with friends, and submit custom color themes. Dedicated owner and multi-tier admin portals handle shop submissions, review replies, theme approvals, admin account management, and dynamic menu permissions.',
  target_audience = 'Tea lovers and residents of Navsari looking for nearby chai spots, local cafe and franchise owners managing their listings, and community members looking for company over tea.',
  uses = ARRAY[
    'Discover nearby tea stalls and franchise outlets across Navsari using search filters and an interactive map.',
    'Check shop details, directions, ratings, reviews, and community-uploaded photos before visiting.',
    'Meet local chai companions via Find Company, accept tea requests, and chat in direct messages.',
    'Let shop owners submit listings while administrators approve shops, themes, and role-based menus.'
  ],
  key_features = ARRAY[
    'Interactive Leaflet & React Leaflet map picker enforcing Navsari city coordinate boundaries.',
    'Franchise directory, individual shop detail pages with external platform ratings, reviews, and Multer image uploads.',
    'Role-separated login flows for Users, Shop Owners, Admins, and Master Admins.',
    'Social features including Find Company directory, friend/tea requests, conversations, and notifications.',
    'Community theme studio allowing users to design custom palettes, apply private themes, or submit them for admin approval.',
    'Comprehensive Admin Panel featuring Theme Approval, Approve Shop, Add Admin, and dynamic Menu Master controls.'
  ],
  languages = ARRAY['JavaScript', 'SQL', 'PLpgSQL', 'HTML', 'CSS'],
  how_it_works = 'The React frontend organizes public, member, owner, and admin routes with React Router and renders interactive maps through Leaflet and React Leaflet. Requests flow to an Express backend secured with JWT and bcryptjs that enforces role checks across User, Owner, Admin, and Master Admin accounts. Uploaded shop and profile photos are processed by Multer. PostgreSQL stores 16 normalized tables including users, franchises, shops, reviews, review_replies, shop_images, conversations, messages, friend_requests, theme_submissions, and explored_shops. Both client and server validate map coordinates so submitted locations stay within Navsari.',
  architecture_summary = 'Frontend: React, React Router, Tailwind CSS, Vite, Leaflet, React Leaflet, PWA manifest & service worker. Backend: Node.js, Express, JWT auth, bcryptjs, Multer file uploads. Database: PostgreSQL with 16 tables and seeded Navsari directory data. Hosting: Render Blueprint with web service, PostgreSQL, and persistent upload storage.',
  development_story = 'T4U Navsari was created to solve a focused local problem: making it effortless to discover great tea spots around the city while adding a friendly social layer for going out with company. Development began with the PostgreSQL schema and seeded Navsari directory, followed by the Leaflet-powered map finder and franchise catalog. Next came multi-role authentication separating members, shop owners, and administrators, plus Multer uploads for real shop photos. Finally, the custom theme studio, messaging inbox, and Master Admin Menu Master turned the directory into a full community platform deployed on Render.',
  challenges_and_solutions = 'Because listings are community-contributed, locations needed to stay strictly inside Navsari and unapproved content needed moderation before going live. Both the React location picker and Express API validate approximate city bounds, while pending shops and theme submissions route through dedicated Admin Panel approval queues. Role-specific login validation prevents accidental cross-role sign-ins.',
  future_improvements = ARRAY[
    'Add live WebSocket delivery for friend requests and direct chat messages.',
    'Support opening hours, live busy-status indicators, and route distance sorting from browser geolocation.',
    'Add automated image optimization and cloud object storage for community shop photos.'
  ],
  metrics = '[
    {"label":"User roles","value":"4"},
    {"label":"DB tables","value":"16"},
    {"label":"App routes","value":"18"},
    {"label":"Captured screens","value":"15"}
  ]'::jsonb,
  blog_content = E'## A local guide to chai in Navsari\n\nT4U Navsari started with a neighborhood idea: build a clean, city-specific web app dedicated to discovering tea stalls and cafes in Navsari. Instead of a generic restaurant directory, every screen—from the map boundaries to the seeded franchise list—focuses on the local chai experience.\n\n## Powered by the PERN stack and Leaflet\n\nUnder the hood, T4U Navsari runs on PostgreSQL, Express, React, and Node.js. React Router organizes 18 routes across public discovery, member messaging, owner listings, and administrative moderation. Leaflet and React Leaflet power the interactive map, while Multer handles image uploads for shop galleries and profile pictures.\n\n## Multi-role workflows and moderation\n\nUnlike a single-user directory, the app supports four account tiers: User, Owner, Admin, and Master Admin. Owners can submit shops and reply to reviews, while admins moderate pending shops, approve community themes, add new administrators, and dynamically toggle navigation links per role through Menu Master.\n\n## Community themes and social discovery\n\nWhat makes the app feel personal is its social and visual customization layer. Members can opt into Find Company, send tea requests, chat privately once connected, and design custom color palettes to personalize their experience. Deployed via a Render Blueprint, the entire service and database run cleanly in production.',
  screenshots = '[
    {"title":"Home page","src":"/projects/t4u-navsari/home.png","alt":"T4U Navsari homepage and tea discovery overview"},
    {"title":"Find tea & map","src":"/projects/t4u-navsari/find-tea.png","alt":"T4U Navsari tea finder with nearby location options and Leaflet map"},
    {"title":"Shop detail page","src":"/projects/t4u-navsari/shop-detail.png","alt":"Boston Tea shop detail page showing location, ratings, photos, and reviews"},
    {"title":"Franchises directory","src":"/projects/t4u-navsari/franchises.png","alt":"T4U Navsari franchise directory with local tea brands and ratings"},
    {"title":"Find company","src":"/projects/t4u-navsari/find-company.png","alt":"T4U Navsari local social directory for meeting chai companions"},
    {"title":"Messages inbox","src":"/projects/t4u-navsari/messages.png","alt":"T4U Navsari direct messaging screen for accepted tea friends"},
    {"title":"Notifications","src":"/projects/t4u-navsari/notifications.png","alt":"T4U Navsari inbox for updates, tea requests, and theme submissions"},
    {"title":"Theme style studio","src":"/projects/t4u-navsari/theme.png","alt":"T4U Navsari theme settings and custom palette options"},
    {"title":"Profile (Me)","src":"/projects/t4u-navsari/me.png","alt":"T4U Navsari personal profile settings page"},
    {"title":"Admin: Theme approval","src":"/projects/t4u-navsari/admin.png","alt":"T4U Navsari admin panel for approving community themes"},
    {"title":"Admin: Approve shop","src":"/projects/t4u-navsari/admin-approve-shop.png","alt":"T4U Navsari admin panel for reviewing owner-submitted tea shops"},
    {"title":"Admin: Add admin","src":"/projects/t4u-navsari/admin-add-admin.png","alt":"T4U Navsari master admin page for creating administrator accounts"},
    {"title":"Admin: Menu Master","src":"/projects/t4u-navsari/admin-menu-master.png","alt":"T4U Navsari Menu Master for reordering pages and toggling role visibility"},
    {"title":"Login page","src":"/projects/t4u-navsari/login.png","alt":"T4U Navsari multi-role account login page"},
    {"title":"Registration page","src":"/projects/t4u-navsari/register.png","alt":"T4U Navsari account registration page"}
  ]'::jsonb,
  updated_at = NOW()
WHERE slug = 't4u-navsari';

-- 3) Poke World (React SPA)
UPDATE projects SET
  ecosystem = 'React SPA',
  project_type = 'Interactive Pokédex & Tracker SPA',
  deployment_platform = 'Netlify (Static Hosting)',
  status = 'Live & Deployed',
  created_date = 'November 2026',
  summary = 'An interactive Pokédex and journey tracker covering all 1,025 Pokémon, nine regions, Gym Leaders, Leagues, and animated films with local trainer progress.',
  description = 'Poke World brings the wider Pokémon universe into a single fast, frontend-only React application. Trainers register a local profile, select a home region and buddy Pokémon, and then explore all 1,025 Pokémon alongside curated directories of regional Gym Leaders, Pokémon Leagues, and animated films. Search bars, region and type filters, favorites, and explored checkmarks turn passive browsing into a personal completion tracker saved right inside the browser.',
  target_audience = 'Pokémon fans, casual collectors, and completionists who want a fast, account-free hub to browse Pokémon stats, gyms, leagues, and movies while tracking discoveries.',
  uses = ARRAY[
    'Search and filter all 1,025 Pokémon by name, region, or elemental type with official artwork and stats.',
    'Browse regional Gym Leaders, championship Leagues, and the Pokémon movie catalog in one place.',
    'Create a local trainer profile with a home region and buddy Pokémon without signing up on a server.',
    'Track explored entries and save favorites across Pokémon, Gyms, Leagues, and Movies locally.'
  ],
  key_features = ARRAY[
    'Live Pokédex powered by PokeAPI covering 1,025 Pokémon with detailed types, stats, and artwork.',
    'Curated JavaScript data catalogs for 9 regions, Gym Leaders, championship Leagues, and Pokémon films.',
    'Reusable search inputs, multi-criteria filtering, and clean pagination across large collections.',
    'Trainer registration onboarding flow to choose a trainer name, home region, and buddy Pokémon.',
    'Persistent favorites and explored progress tracker powered by browser localStorage.',
    'Responsive multi-page layout routed smoothly with React Router and built with Vite.'
  ],
  languages = ARRAY['JavaScript', 'HTML', 'CSS'],
  how_it_works = 'React Router connects the Pokédex home, Gyms, Leagues, Movies, trainer registration, and Me profile pages. Live Pokémon lists, details, types, stats, and official artwork are fetched asynchronously from PokeAPI, while curated Gym, League, and Movie entries live in local JavaScript data modules for instant filtering. All trainer profile metadata, buddy selections, favorites, and explored progress are persisted to browser localStorage so returning visitors pick up right where they left off without requiring a backend database.',
  architecture_summary = 'Frontend: React 18, React Router, Vite, custom CSS design system. Data layer: Live REST fetches to PokeAPI combined with structured local JS data modules for Gyms, Leagues, and Movies. Persistence: Client-side localStorage. Hosting: Static build deployed on Netlify.',
  development_story = 'Poke World was designed as a focused client-side React project to practice consuming a rich public REST API alongside structured local datasets. First came the Pokédex view with search, region/type filters, and pagination connected to PokeAPI. Next, dedicated Gym, League, and Movie catalogs were added so trainers could explore lore beyond individual Pokémon. Finally, a trainer registration flow and localStorage progress engine unified everything into an interactive personal journey deployed on Netlify.',
  challenges_and_solutions = 'Rendering over a thousand Pokémon smoothly from an external API required careful pagination and state handling so pages stay responsive without excessive requests. Splitting static lore (Gyms, Leagues, Movies) into local modules kept those views instant, while storing only compact ID lists for explored progress and favorites kept localStorage fast and lightweight.',
  future_improvements = ARRAY[
    'Add an evolution chain visualizer and side-by-side stat comparison tool.',
    'Add JSON export/import so trainers can back up or transfer their exploration progress across devices.',
    'Cache PokeAPI responses in IndexedDB for faster repeat loads and offline browsing.'
  ],
  metrics = '[
    {"label":"Pokémon indexed","value":"1,025"},
    {"label":"Regions covered","value":"9"},
    {"label":"Core pages","value":"6"},
    {"label":"Captured screens","value":"6"}
  ]'::jsonb,
  blog_content = E'## A personal journey through the Pokémon world\n\nPoke World started from a fan-first question: what if a Pokédex felt like a real trainer journal instead of just a static table? The app combines live data for all 1,025 Pokémon with curated directories for Gyms, Leagues, and Movies so every corner of the universe sits one click away.\n\n## Mixing live API data with curated modules\n\nThe frontend runs on React, React Router, and Vite. PokeAPI supplies live Pokémon lists, types, stats, and official artwork, while regional Gym Leaders, Leagues, and films are structured in local JavaScript modules. That hybrid approach keeps the catalog accurate while making secondary pages load instantaneously.\n\n## Zero-backend persistence with localStorage\n\nTo keep the app lightweight and friction-free, trainer profiles live entirely in the browser. During onboarding, visitors choose a trainer name, home region, and buddy Pokémon. From there, favorites and explored flags are saved in localStorage, giving returning users an instant sense of progress with no server account required.\n\n## Fast static deployment\n\nBuilt with Vite and custom CSS, Poke World ships as a fast static SPA on Netlify—easy to explore on desktop or mobile and structured cleanly with reusable cards, search bars, filters, and pagination.',
  screenshots = '[
    {"title":"Pokédex home","src":"/projects/poke-world/home.png","alt":"Poke World homepage with the Pokédex, regional filters, and Pokémon cards"},
    {"title":"Gym directory","src":"/projects/poke-world/gyms.png","alt":"Poke World regional Pokémon Gym directory with leader and type details"},
    {"title":"League directory","src":"/projects/poke-world/leagues.png","alt":"Poke World Pokémon League catalog with regional championship information"},
    {"title":"Movie collection","src":"/projects/poke-world/movies.png","alt":"Poke World Pokémon movie catalog with search and film cards"},
    {"title":"Trainer profile","src":"/projects/poke-world/me.png","alt":"Poke World trainer profile with explored progress and favorites"},
    {"title":"Trainer registration","src":"/projects/poke-world/registration.png","alt":"Poke World registration form for trainer name, region, and buddy Pokémon"}
  ]'::jsonb,
  updated_at = NOW()
WHERE slug = 'poke-world';

-- 4) Task Flow (React SPA)
UPDATE projects SET
  ecosystem = 'React SPA',
  project_type = 'Daily Productivity Task Manager',
  deployment_platform = 'Netlify (Static Hosting)',
  status = 'Live & Deployed',
  created_date = 'December 2026',
  summary = 'A focused React daily to-do workspace featuring a live clock, instant progress metrics, quick task controls, localStorage persistence, and crisp light/dark themes.',
  description = 'Task Flow strips away the clutter of heavy project management suites to deliver a calm, instant daily task manager on one clean screen. Users can see the live date and time, add new tasks, toggle completion status, delete individual items, or clear the entire list at once. Live summary cards track total, active, and completed counts alongside a daily progress indicator, and a single-click theme toggle switches smoothly between light and dark mode.',
  target_audience = 'Students, developers, and everyday users who want a fast, distraction-free checklist in their browser with zero login or setup.',
  uses = ARRAY[
    'Capture daily to-dos quickly in one distraction-free browser tab without signing in.',
    'Monitor total, active, and completed counts with a live daily progress indicator.',
    'Keep task lists and preferred light/dark theme saved automatically across page reloads.',
    'Switch effortlessly between clean daylight mode and a high-contrast dark theme.'
  ],
  key_features = ARRAY[
    'Live ticking digital clock and formatted local date banner anchored at the top of the workspace.',
    'Instant task creation with empty-input trimming and unique ID generation.',
    'One-click task completion toggling, individual delete actions, and Clear All control.',
    'Real-time summary counters showing Total, Active, Completed tasks, and completion ratio.',
    'Persistent light and dark theme toggle saved automatically to localStorage.',
    'Componentized React architecture with zero external backend dependencies.'
  ],
  languages = ARRAY['JavaScript', 'HTML', 'CSS'],
  how_it_works = 'Task Flow maintains the task input, task array, and active theme inside React state. Submitting the form validates and trims input before appending a new task item with a unique ID. Derived counts recompute Total, Active, Completed, and progress ratio automatically on every state update. React effects synchronize both the task list and selected theme to localStorage, while an interval updates the live clock once per second and cleans itself up on unmount.',
  architecture_summary = 'Frontend: React 18, Vite, handcrafted responsive CSS with CSS custom properties for light/dark themes. Persistence: Browser localStorage for tasks and theme preference. Hosting: Static single-page build hosted on Netlify.',
  development_story = 'Task Flow was built as a sharp, minimal exercise in clean React state management and UI polish. Rather than piling on nested menus or accounts, the layout centers on a tight vertical flow: brand header with theme toggle, live clock banner, headline focus card, quick input form, summary metric cards, and the task list. After finalizing light and dark color tokens in CSS, the finished Vite build was deployed statically to Netlify.',
  challenges_and_solutions = 'Balancing visual polish with extreme simplicity meant avoiding heavy UI libraries while still keeping accessible contrast in both light and dark modes. CSS custom properties power instant theme switching without flicker, and derived state prevents counter drift whenever tasks are added, toggled, deleted, or cleared.',
  future_improvements = ARRAY[
    'Add drag-and-drop task reordering and priority/category tags.',
    'Add filter tabs (All, Active, Completed) plus inline editing for existing tasks.',
    'Add optional due dates and browser notification reminders for daily goals.'
  ],
  metrics = '[
    {"label":"Backend deps","value":"0"},
    {"label":"Themes","value":"2"},
    {"label":"Persistence","value":"Local"},
    {"label":"Captured screens","value":"3"}
  ]'::jsonb,
  blog_content = E'## A small workspace for daily focus\n\nNot every productivity tool needs workspaces, kanban boards, or authentication walls. Task Flow was built around the core loop that actually helps people finish their day: write a task, check it off, watch your progress climb, and move on.\n\n## Clean React state and derived counters\n\nThe interface is split into small, easy-to-read React pieces for the clock, task input, summary cards, and task rows. Instead of storing redundant totals that could fall out of sync, total, active, and completed counts are derived straight from the task array on every render.\n\n## Thoughtful light and dark themes\n\nWith CSS custom properties driving both palettes, toggling between crisp light mode and deep purple-accented dark mode feels instantaneous. Effects mirror both the chosen theme and the task list to localStorage so the workspace survives page reloads right in the browser.\n\n## Zero-friction deployment\n\nPackaged with Vite and hosted on Netlify, Task Flow loads almost instantly and demonstrates how clean design, typography, and clear visual hierarchy can elevate even a compact utility app.',
  screenshots = '[
    {"title":"Empty workspace","src":"/projects/task-flow/home.png","alt":"Task Flow initial workspace with live clock, summary cards, and empty list"},
    {"title":"Active tasks (Light mode)","src":"/projects/task-flow/active-tasks.png","alt":"Task Flow light mode displaying active and completed tasks with progress count"},
    {"title":"Active tasks (Dark mode)","src":"/projects/task-flow/dark-theme.png","alt":"Task Flow dark mode theme showing the same live tasks and progress summary"}
  ]'::jsonb,
  updated_at = NOW()
WHERE slug = 'task-flow';

-- 5) Digifarm Technologies (React SPA)
UPDATE projects SET
  ecosystem = 'React SPA',
  project_type = 'Multi-Page Digital Agency Website',
  deployment_platform = 'Netlify (Static Hosting)',
  status = 'Live & Deployed',
  created_date = 'December 2026',
  summary = 'A polished multi-page digital agency website featuring 15 dedicated routes across company info, 7 service specializations, portfolio showcase, contact page, and legal policies.',
  description = 'Digifarm Technologies is a responsive multi-page corporate website presenting a full-service web and software agency. The landing page pairs a floating-particle hero with service highlights, feature cards, company statistics, industry coverage, and a team carousel. Dedicated routes dive deeper into seven individual services—from web design and mobile development to enterprise solutions and SEO—alongside About, Portfolio, Contact, and complete policy pages.',
  target_audience = 'Businesses, startups, and prospective clients evaluating a digital agency’s engineering services, industry experience, portfolio work, and policies.',
  uses = ARRAY[
    'Present a digital agency’s brand identity, core stats, industries served, and team clearly online.',
    'Give prospective clients dedicated landing pages for each of 7 specialized IT and web services.',
    'Showcase agency portfolio work alongside clear navigation to contact and inquiry details.',
    'Provide complete Terms, Privacy, and Refund policy pages expected on professional company sites.'
  ],
  key_features = ARRAY[
    '15 dedicated routes built with React Router covering home, company, portfolio, contact, policies, and 7 service pages.',
    'Reusable landing sections including Hero, FloatingParticles, FeatureCards, AboutSection, Services, Industries, StatsSection, WhyChooseUs, and TeamCarousel.',
    'Individual deep-dive pages for Web Design, Software Dev, Mobile Dev, Hosting & Domains, Enterprise Solutions, CMS, and SEO & SMO.',
    'Modern responsive styling powered by Tailwind CSS v4 integrated via @tailwindcss/vite.',
    'Dedicated SPA redirect configuration (public/_redirects) so deep links work seamlessly on Netlify.',
    'Consistent shared header and footer navigation across desktop, tablet, and mobile viewports.'
  ],
  languages = ARRAY['JavaScript', 'HTML', 'CSS'],
  how_it_works = 'React Router maps 15 client-side routes to modular page components under src/pages/ and src/pages/services/. Shared layout and landing components under src/components/ keep the Header, Hero, service highlights, statistics, team carousel, and Footer visually consistent across the site. Tailwind CSS compiles utility styles directly through the Vite plugin, and public/_redirects rewrites deep URL requests to index.html so direct refreshes work on Netlify static hosting.',
  architecture_summary = 'Frontend: React 18, React Router, Tailwind CSS v4 (@tailwindcss/vite), Vite, ESLint. Architecture: 10 reusable landing/layout components + 15 routed pages (including 7 service sub-pages and 3 legal policy pages). Hosting: Netlify static SPA with rewrite rules.',
  development_story = 'Digifarm Technologies was built as a structured React & Vite agency website clone to master multi-page marketing layout architecture. Starting with shared design tokens, header navigation, and footer structure, the landing page was broken into focused visual sections including floating particles, stats, industries, and a team carousel. From there, each of the seven services and three legal policies received its own clean routed page before deploying the complete bundle to Netlify.',
  challenges_and_solutions = 'Managing 15 marketing and service routes without duplicated header, footer, or styling code required disciplined component decomposition. Shared section components handle recurring visual patterns while individual service pages stay concise and readable. Adding a Netlify _redirects rule prevented 404 errors when refreshing nested routes like /services/web-design.',
  future_improvements = ARRAY[
    'Connect the Contact page form to an email API or serverless function for live lead capture.',
    'Add interactive portfolio case-study modals with category filters.',
    'Add structured SEO metadata and Open Graph tags per route for stronger search visibility.'
  ],
  metrics = '[
    {"label":"Routes","value":"15"},
    {"label":"Service pages","value":"7"},
    {"label":"UI components","value":"10"},
    {"label":"Captured screens","value":"15"}
  ]'::jsonb,
  blog_content = E'## A digital agency website with a clear service story\n\nA strong company website should answer three questions quickly: what do you build, who do you help, and how can someone reach you? Digifarm Technologies structures that story across a lively homepage and 15 focused routes so visitors can scan the overview or explore a single service in depth.\n\n## Modular components across 15 pages\n\nBuilt with React, React Router, Tailwind CSS v4, and Vite, the codebase separates reusable landing blocks—like Hero, FeatureCards, StatsSection, Industries, and TeamCarousel—from route-level pages. Seven specialized service pages cover everything from Web Design and Mobile Development to CMS, Hosting, Enterprise Solutions, and SEO & SMO.\n\n## Built for clean static hosting\n\nAdding Netlify’s _redirects file ensures every nested route loads smoothly on direct visits or page refreshes. Combined with lightweight CSS styling and responsive grids, the finished agency website presents a cohesive corporate presence on any screen size.',
  screenshots = '[
    {"title":"Home page","src":"/projects/digifarm-cover.png","alt":"Digifarm Technologies home page with application development hero and service highlights"},
    {"title":"About page","src":"/projects/digifarm/about.png","alt":"Digifarm Technologies about page"},
    {"title":"Services overview","src":"/projects/digifarm/services.png","alt":"Digifarm Technologies services overview"},
    {"title":"Portfolio page","src":"/projects/digifarm/portfolio.png","alt":"Digifarm Technologies portfolio page"},
    {"title":"Contact page","src":"/projects/digifarm/contact.png","alt":"Digifarm Technologies contact page"},
    {"title":"Terms & conditions","src":"/projects/digifarm/terms.png","alt":"Digifarm Technologies terms and conditions page"},
    {"title":"Refund policy","src":"/projects/digifarm/refund.png","alt":"Digifarm Technologies refund policy page"},
    {"title":"Privacy policy","src":"/projects/digifarm/privacy.png","alt":"Digifarm Technologies privacy policy page"},
    {"title":"Web design & development","src":"/projects/digifarm/web-design.png","alt":"Digifarm Technologies web design and development service page"},
    {"title":"Software development","src":"/projects/digifarm/software-dev.png","alt":"Digifarm Technologies software development service page"},
    {"title":"Mobile app development","src":"/projects/digifarm/mobile-dev.png","alt":"Digifarm Technologies mobile application development service page"},
    {"title":"Hosting & domains","src":"/projects/digifarm/hosting-domains.png","alt":"Digifarm Technologies hosting and domains service page"},
    {"title":"Enterprise solutions","src":"/projects/digifarm/enterprise-solutions.png","alt":"Digifarm Technologies enterprise solutions service page"},
    {"title":"CMS development","src":"/projects/digifarm/cms.png","alt":"Digifarm Technologies content management system service page"},
    {"title":"SEO & SMO services","src":"/projects/digifarm/seo-smo.png","alt":"Digifarm Technologies SEO and SMO service page"}
  ]'::jsonb,
  updated_at = NOW()
WHERE slug = 'digifarm-technologies';

-- 6) Library Management System (PFRN)
UPDATE projects SET
  ecosystem = 'PFRN',
  project_type = 'Full-Stack Library Management Portal',
  deployment_platform = 'Render (Web Service + PostgreSQL)',
  status = 'Live & Deployed',
  created_date = 'December 2026',
  summary = 'A full-stack PFRN library platform managing 900+ books with member borrowing requests, a drag-and-drop admin Loan Board, audit logs, member management, and live Theme & Menu masters.',
  description = 'The Library Management System (LMS) modernizes catalog browsing and circulation desk operations inside a single responsive PFRN web application. Members can explore a 900-book searchable collection, inspect copy availability, request books, and manage their profile settings. Administrators gain a complete operational workspace featuring a three-column drag-and-drop Loan Board (Pending, Borrowed, Returned), book CRUD management, member suspension controls, time-ordered audit reports, and live Theme & Menu masters that customize colors and sidebar visibility across the whole workspace.',
  target_audience = 'Libraries, schools, colleges, and community reading rooms needing a clean digital catalog for members and an organized circulation & audit dashboard for librarians.',
  uses = ARRAY[
    'Let members search a 900+ book catalog by title, author, or ISBN and check live copy availability.',
    'Submit online borrow requests and prevent double-booking automatically through server-checked inventory.',
    'Manage circulation workflows with a drag-and-drop Loan Board, offline loans, and return tracking.',
    'Audit administrative changes, suspend/reactivate accounts, and customize workspace theme & sidebar menus.'
  ],
  key_features = ARRAY[
    'Seeded 900-book catalog with genre filtering, search by title/author/ISBN, and real-time copy availability.',
    'Interactive admin Loan Board with Pending, Borrowed, and Returned columns plus offline loan recording.',
    'Full administrative CRUD for books, member management (search and Active/Suspend toggles), and settings.',
    'Time-ordered Reports & Activity audit log tracking loans, password changes, and menu modifications.',
    'Live Theme & Menu Masters allowing admins to pick workspace colors and control sidebar link visibility.',
    'PWA-enabled React + Fastify + PostgreSQL single-service deployment with SweetAlert2 and Sonner feedback.'
  ],
  languages = ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  how_it_works = 'The React and Vite client communicates with a Fastify REST API secured for separate member and administrator workflows. PostgreSQL persists 9 normalized tables: users, members, books, genres, book_genres, loans, audit_logs, app_settings, and menu_items. Moving a loan card on the Loan Board updates the database status and recalculates available book copies immediately to prevent double-booking. Administrative mutations automatically write entries to audit_logs for the Reports & Activity timeline, and saved Theme & Menu preferences apply dynamically across the app.',
  architecture_summary = 'Frontend: React 18, React Router, Tailwind CSS v4, Lucide icons, SweetAlert2, Sonner toasts, Vite PWA plugin. Backend: Node.js, Fastify (@fastify/cors, @fastify/static, @fastify/formbody), custom security helpers. Database: PostgreSQL with 9 relational tables and seeded 900-book catalog. Hosting: Render Blueprint (single web service + PostgreSQL).',
  development_story = 'LMS was built as a cohesive PFRN (PostgreSQL, Fastify, React, Node.js) demo demonstrating real-world operational software. The schema separates catalog data (books, genres, book_genres) from accounts (users, members) and circulation history (loans, audit_logs), plus dynamic configuration (app_settings, menu_items). On top of that foundation, the UI balances a calm, editorial reading aesthetic with practical librarian workflows like the Kanban-style Loan Board and live Theme Master preview.',
  challenges_and_solutions = 'Preventing books from being over-borrowed when online requests and offline desk loans happen concurrently required server-side copy availability checks tied directly to loan status transitions. Keeping administrative visibility clear across every action was solved by recording structured audit_logs rows whenever loans, member statuses, or menu items change.',
  future_improvements = ARRAY[
    'Add due dates, automated overdue status badges, and fine calculation on returned books.',
    'Add barcode/QR code scanning for instant check-in and check-out at the circulation desk.',
    'Add CSV/PDF export for monthly Reports & Activity circulation summaries.'
  ],
  metrics = '[
    {"label":"Catalog books","value":"900"},
    {"label":"DB tables","value":"9"},
    {"label":"Admin modules","value":"5"},
    {"label":"Captured screens","value":"11"}
  ]'::jsonb,
  blog_content = E'## Bringing a library catalog and circulation desk online\n\nLibrary workflows naturally split between two audiences: readers looking for their next book and librarians keeping loans, copies, and member records accurate. The Library Management System brings both experiences together in a clean PFRN web app.\n\n## Choosing Fastify and PostgreSQL (PFRN)\n\nUsing Fastify on Node.js paired with PostgreSQL keeps the API fast, structured, and easy to deploy alongside the Vite-built React frontend as a single Render service. Nine normalized tables organize books, genres, members, loans, audit logs, and live app settings—seeded out of the box with a 900-book catalog.\n\n## Designing the admin workspace\n\nRather than burying circulation tasks in dense spreadsheets, the Loan Board lets librarians move requests across Pending, Borrowed, and Returned columns while updating copy counts automatically. Dedicated views handle book management, member status controls, and a chronological Reports & Activity audit trail.\n\n## Built-in Theme & Menu customization\n\nTwo standout admin tools—Theme Master and Menu Master—let administrators adjust primary, background, and text colors with a live preview and toggle which links appear in the sidebar. Packaged with PWA support and Render Blueprint configuration, LMS shows how operational tools can still feel calm and welcoming.',
  screenshots = '[
    {"title":"Overview dashboard","src":"/projects/library-management/overview.png","alt":"Library Management System overview dashboard with collection metrics and recent activity"},
    {"title":"Browse books catalog","src":"/projects/library-management/catalog.png","alt":"Library Management System searchable 900-book catalog with genre filter"},
    {"title":"Book details","src":"/projects/library-management/book-detail.png","alt":"Library Management System individual book detail page showing available copies"},
    {"title":"Admin: Loan board","src":"/projects/library-management/admin-loans.png","alt":"Library Management System Kanban-style Loan Board with Pending, Borrowed, and Returned columns"},
    {"title":"Admin: Manage books","src":"/projects/library-management/admin-books.png","alt":"Library Management System catalog management view with Add Book and Remove actions"},
    {"title":"Admin: Members","src":"/projects/library-management/admin-members.png","alt":"Library Management System member directory with loan counts and suspend controls"},
    {"title":"Admin: Reports & activity","src":"/projects/library-management/admin-reports.png","alt":"Library Management System time-ordered audit log of circulation and admin events"},
    {"title":"Admin: Theme & menu masters","src":"/projects/library-management/admin-settings.png","alt":"Library Management System Theme Master with live preview and Menu Master tab"},
    {"title":"Account settings","src":"/projects/library-management/settings.png","alt":"Library Management System member account profile and password settings"},
    {"title":"Member sign-in","src":"/projects/library-management/login.png","alt":"Library Management System member sign-in page"},
    {"title":"Create member account","src":"/projects/library-management/register.png","alt":"Library Management System account registration page"}
  ]'::jsonb,
  updated_at = NOW()
WHERE slug = 'library-management-system';

-- Rebuild project_technologies links accurately from each project's real GitHub package.json
DELETE FROM project_technologies
WHERE project_id IN (SELECT id FROM projects WHERE slug IN (
  'bhram-gaming-mini-games', 't4u-navsari', 'poke-world', 'task-flow', 'digifarm-technologies', 'library-management-system'
));

INSERT INTO project_technologies (project_id, technology_id)
SELECT p.id, t.id
FROM projects p
JOIN technologies t ON t.name = ANY(CASE p.slug
  WHEN 'bhram-gaming-mini-games' THEN ARRAY['PostgreSQL', 'Express', 'React', 'Node.js', 'React Router', 'JavaScript', 'Tailwind CSS', 'Vite', 'JWT', 'bcryptjs', 'canvas-confetti', 'PWA', 'SQL', 'HTML', 'CSS', 'Render']
  WHEN 't4u-navsari' THEN ARRAY['PostgreSQL', 'Express', 'React', 'Node.js', 'React Router', 'JavaScript', 'Tailwind CSS', 'Vite', 'Leaflet', 'React Leaflet', 'Multer', 'JWT', 'bcryptjs', 'PWA', 'SQL', 'HTML', 'CSS', 'Render']
  WHEN 'poke-world' THEN ARRAY['React', 'React Router', 'Vite', 'JavaScript', 'HTML', 'CSS', 'PokeAPI', 'localStorage', 'Netlify']
  WHEN 'task-flow' THEN ARRAY['React', 'Vite', 'JavaScript', 'HTML', 'CSS', 'localStorage', 'Netlify']
  WHEN 'digifarm-technologies' THEN ARRAY['React', 'React Router', 'Tailwind CSS', 'Vite', 'JavaScript', 'HTML', 'CSS', 'Netlify']
  WHEN 'library-management-system' THEN ARRAY['PostgreSQL', 'Fastify', 'React', 'Node.js', 'React Router', 'JavaScript', 'Tailwind CSS', 'Vite', 'SweetAlert2', 'Sonner', 'PWA', 'SQL', 'HTML', 'CSS', 'Render']
  ELSE ARRAY[]::TEXT[]
END)
WHERE p.slug IN (
  'bhram-gaming-mini-games', 't4u-navsari', 'poke-world', 'task-flow', 'digifarm-technologies', 'library-management-system'
)
ON CONFLICT DO NOTHING;

