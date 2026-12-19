INSERT INTO technologies (name, category, sort_order) VALUES
  ('PokeAPI', 'External API', 23),
  ('localStorage', 'Browser storage', 24)
ON CONFLICT (name) DO UPDATE SET
  category = EXCLUDED.category,
  sort_order = EXCLUDED.sort_order;

INSERT INTO projects (
  title, slug, summary, description, image_url, live_url, source_url, featured, sort_order,
  ecosystem, languages, how_it_works, development_story, blog_content, screenshots
)
VALUES
(
  'Poke World',
  'poke-world',
  'An interactive Pokédex and Pokémon journey tracker covering 1,025 Pokémon, nine regions, Gym Leaders, Leagues, and films.',
  'Poke World gives Pokémon fans one place to explore the Pokédex, discover regional Gym Leaders and Leagues, browse Pokémon films, and keep track of a personal journey. Trainers create a local profile, choose a buddy Pokémon, mark discoveries, and save favorites across Pokémon, Gyms, Movies, and Leagues.',
  '/projects/poke-world/cover.png',
  'https://poke-world-app.netlify.app/',
  'https://github.com/bhatttanay7/Poke-World',
  TRUE,
  3,
  'React SPA',
  ARRAY['JavaScript', 'HTML', 'CSS'],
  'React Router selects the Home, Gyms, Leagues, Movies, and trainer profile pages. The Home and registration pages request Pokémon lists and details from PokeAPI, while the Gym, League, and Movie catalogs are defined in local JavaScript data modules. A trainer profile, favorites, and exploration progress are stored in browser localStorage, so returning to the same browser restores the journey without a server account.',
  'Poke World was built as a client-side React application with a set of focused pages and reusable cards, filters, search fields, and pagination. The Pokédex connects to PokeAPI for Pokémon data and artwork, while regional Gym, League, and film information is organized in local data files. Browser storage keeps trainer profiles and their progress private to the device. Vite handles development and production builds, and the static application is hosted on Netlify.',
  E'## A personal journey through the Pokémon world\n\nPoke World brings several kinds of Pokémon discovery together: a Pokédex, regional Gym Leaders, Leagues, and a film collection. The Pokédex starts with all 1,025 Pokémon and offers search, region and type filters, and pages of results. Trainers can also explore the featured catalogs and keep a record of what they have found.\n\nThe application uses React and React Router to organize its pages and shared interface components. PokeAPI supplies Pokémon lists, details, types, stats, and official artwork. The curated Gym, League, and Movie information lives in JavaScript data modules, so each collection can be rendered with its own cards and filters.\n\nA trainer profile gives the experience a sense of progress. During registration, a trainer chooses a home region and a buddy Pokémon. Favorites and explored items are saved in localStorage, which lets the app restore that profile on the same browser without a remote account database.\n\nThe project is a frontend-only React SPA built with Vite and deployed on Netlify. Its page structure keeps the Pokédex, regional challenges, films, and trainer profile distinct while shared components handle navigation, search, and pagination.',
  '[
    {"title":"Pokédex home","src":"/projects/poke-world/home.png","alt":"Poke World homepage with the Pokédex, regional filters, and Pokémon cards"},
    {"title":"Gym directory","src":"/projects/poke-world/gyms.png","alt":"Poke World regional Pokémon Gym directory with leader and type details"},
    {"title":"League directory","src":"/projects/poke-world/leagues.png","alt":"Poke World Pokémon League catalog with regional championship information"},
    {"title":"Movie collection","src":"/projects/poke-world/movies.png","alt":"Poke World Pokémon movie catalog with search and film cards"},
    {"title":"Trainer profile","src":"/projects/poke-world/me.png","alt":"Poke World trainer profile with explored progress and favorites"},
    {"title":"Trainer registration","src":"/projects/poke-world/registration.png","alt":"Poke World registration form for trainer name, region, and buddy Pokémon"}
  ]'::jsonb
),
(
  'Task Flow',
  'task-flow',
  'A focused React task manager with a live clock, daily progress, quick task controls, and a theme toggle.',
  'Task Flow keeps a simple daily to-do list in one uncluttered screen. Users can add tasks, mark them complete, delete individual items, or clear the list. A progress summary separates active and completed work, a live date and time keeps the page grounded in the day, and a light/dark toggle adjusts the interface. Tasks and the theme preference persist in the current browser.',
  '/projects/task-flow/cover.png',
  'https://to-do-app-task-flow.netlify.app/',
  'https://github.com/bhatttanay7/Task-Flow',
  TRUE,
  4,
  'React SPA',
  ARRAY['JavaScript', 'HTML', 'CSS'],
  'The React app keeps the task input, task array, and theme selection in component state. Adding a task trims empty input and assigns a unique ID; each task can then be toggled or deleted, and the list can be cleared. Derived counts calculate total, active, completed, and progress values. Effects synchronize task data and the selected theme to localStorage, while a timer refreshes the displayed clock every second.',
  'Task Flow was built with React components for the header, clock, task form, individual task rows, and task list. The app uses local component state for interactions and localStorage for persistence, keeping the project independent of a backend or account system. Its Vite setup provides the development server and production build, and the static site is deployed on Netlify.',
  E'## A small workspace for daily tasks\n\nTask Flow focuses on the core actions that make a to-do list useful: add a task, mark it complete, remove it, or clear the list. The summary cards show total, active, and completed work at a glance, while the progress indicator makes the day’s momentum easy to scan.\n\nThe page is composed from small React components: a header with the theme control, a live clock, the task form, task rows, and the list empty state. React state drives the task interactions, and derived values keep the counts in sync as the list changes.\n\nThe task list and light/dark preference are saved to localStorage. That gives the app persistence across reloads in the same browser without introducing a server or login flow. The clock updates once a second and formats the local date and time for the user.\n\nTask Flow is a frontend-only React SPA built with Vite and CSS, then deployed as a static site on Netlify. Its deliberately compact scope keeps everyday task capture quick and the interface easy to understand.',
  '[
    {"title":"Task Flow homepage","src":"/projects/task-flow/home.png","alt":"Task Flow task manager with live clock, daily progress, summary cards, and empty list"}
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
JOIN technologies t ON t.name = ANY(CASE p.slug
  WHEN 'poke-world' THEN ARRAY['React', 'React Router', 'Vite', 'JavaScript', 'HTML', 'CSS', 'PokeAPI', 'localStorage']
  WHEN 'task-flow' THEN ARRAY['React', 'Vite', 'JavaScript', 'HTML', 'CSS', 'localStorage']
  ELSE ARRAY[]::TEXT[]
END)
WHERE p.slug IN ('poke-world', 'task-flow')
ON CONFLICT DO NOTHING;
