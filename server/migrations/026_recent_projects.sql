INSERT INTO technologies (name, category, sort_order) VALUES
  ('Fastify', 'Backend', 2),
  ('React', 'Frontend', 3),
  ('Node.js', 'Backend', 4),
  ('JavaScript', 'Language', 5),
  ('Tailwind CSS', 'Frontend', 6),
  ('Express', 'Backend', 7),
  ('Vite', 'Build tool', 13),
  ('React Router', 'Frontend', 22),
  ('PWA', 'Platform', 14),
  ('SQL', 'Language', 15),
  ('Zod', 'Validation', 37),
  ('HTML', 'Language', 16),
  ('CSS', 'Language', 17),
  ('JWT', 'Authentication', 18),
  ('PostgreSQL', 'Database', 1),
  ('bcryptjs', 'Security', 26),
  ('Lucide', 'Icons', 36)
ON CONFLICT (name) DO NOTHING;

INSERT INTO projects (
  title, slug, summary, description, image_url, live_url, source_url, featured, sort_order,
  ecosystem, project_type, deployment_platform, status, target_audience, uses, key_features,
  languages, how_it_works, architecture_summary, challenges_and_solutions,
  future_improvements, metrics, blog_content, screenshots
)
VALUES
(
  'The Pavilion',
  'pavilion',
  'A cricket community and event platform for clubs to host tournaments and friendly matches, register teams, and follow fixtures and scorecards.',
  $pavilion_description$The Pavilion is a responsive cricket community and event-management application. Members can create password-protected accounts and player profiles, host tournaments or two-team friendly matches, register team rosters, and follow organizer decisions. Tournament tools cover scheduling, fixtures, match scoring, standings, and results, while player eligibility, roster rules, and event terms are checked as part of registration. The interface pairs a considered forest-green and lime visual identity with a clean, light workspace, club-focused navigation, and installable PWA support.$pavilion_description$,
  '/projects/pavilion/home.png',
  'https://pavilion-z933.onrender.com',
  'https://github.com/bhatttanay7/Pavilion',
  TRUE,
  11,
  'PFRN',
  'Cricket Community & Event Management Platform',
  'Render Web Service + Neon PostgreSQL',
  'Live & Deployed',
  'Cricket clubs, tournament organizers, team captains, scorers, and players coordinating local fixtures and competitions.',
  ARRAY[
    'Create an account, manage a player profile, and receive personalized account and event notifications.',
    'Publish tournaments or two-team friendly matches with schedules, eligibility rules, fees, and event-specific terms.',
    'Register a team roster and submit it for organizer review, including proof-of-age documents when required.',
    'Generate tournament fixtures and timetables from approved teams, venues, match days, capacity, and rest rules.',
    'Record ball-by-ball match events and review scorecards, standings, partnerships, player figures, and results.',
    'Browse completed scorecards and use the searchable guide to understand available pages and workflows.'
  ],
  ARRAY[
    'Split, responsive sign-in and registration layouts with a forest-green and lime cricket-club identity.',
    'Tournament and friendly-match creation, event calendars, roster registration, and organizer approval tools.',
    'Age, roster-size, playing-role, registration-window, and event-status validation in both the interface and API.',
    'Automatic fixture generation with venue, capacity, match-day, and minimum-rest constraints.',
    'Delivery-based scorecards for limited-overs and multi-innings Test matches, with corrections and undo support.',
    'Scorer assignment, match lineups, innings summaries, standings, and configured tournament points.',
    'Versioned website and event terms with recorded consent, plus an installable PWA experience.'
  ],
  ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  $pavilion_flow$The React client renders the presentation and workspace flows, while shared application state and repository modules keep API data access separate from the screens. A Fastify API validates account, event, roster, timetable, and scoring operations before persisting them to PostgreSQL. Tournament scoring is normalized across lineups, innings, deliveries, and player performances, so scorecards and results can be recalculated from saved events. Render serves the production application and API together, with Neon PostgreSQL available as the hosted database.$pavilion_flow$,
  'Frontend: React, React Router, Vite, Tailwind CSS, and an installable PWA. Backend: Node.js, Fastify, and Zod request validation. Database: PostgreSQL, with migrations and normalized event, team, match, innings, delivery, and player-performance data. Hosting: a combined Render web service with Neon support.',
  $pavilion_challenges$The central challenge is keeping competition rules consistent across organizers, captains, and scorers. Event eligibility, roster limits, age checks, approval states, and match-day constraints are validated by the API as well as the client. Ball-by-ball scoring is stored as structured delivery data rather than a manually edited total, which supports scorecard recalculation, corrections, and undo without losing the underlying match events.$pavilion_challenges$,
  ARRAY[]::TEXT[],
  '[
    {"label":"Competition formats","value":"2"},
    {"label":"Scoring formats","value":"2"},
    {"label":"Website terms sections","value":"17"},
    {"label":"Test innings maximum","value":"4"}
  ]'::jsonb,
  $pavilion_blog$## A considered home for cricket communities

The Pavilion brings clubs, players, captains, organizers, and scorers into one cricket-focused workspace. A forest-green canvas, fresh lime accents, spacious typography, and a split sign-in experience establish the identity; responsive workspace layouts keep event details and actions easy to follow.

## From event post to approved team

Organizers can publish a tournament or a two-team friendly match. Captains submit a roster, and event rules such as age eligibility, role limits, roster size, and registration windows are enforced before organizers approve or reject the entry. Optional event terms sit alongside the 17-section website terms, and acceptance is recorded with the relevant version and event context.

## Fixtures backed by match events

Tournament scheduling uses approved teams, venues, available match days, daily capacity, and minimum rest between rounds. Scorers record lineups, toss choices, runs, extras, and dismissals delivery by delivery. Limited-overs matches and multi-innings Test matches use the saved event data to produce scorecards, figures, partnerships, results, and standings.

## A layered, installable application

The client and API are organized around presentation, application state, repository access, and network entry points. Vite builds the responsive React application, Fastify serves the API, and PostgreSQL stores accounts and competition data. The PWA shell supports installation and repeat visits.$pavilion_blog$,
  '[
    {"title":"Pavilion sign-in and club introduction","src":"/projects/pavilion/home.png","alt":"The Pavilion split sign-in screen with forest-green cricket branding and a club account form"},
    {"title":"Player registration","src":"/projects/pavilion/register.png","alt":"The Pavilion account registration form for player profiles, playing roles, and club membership"},
    {"title":"Website terms","src":"/projects/pavilion/terms.png","alt":"The Pavilion terms page with its 17-section table of contents"}
  ]'::jsonb
),
(
  'InterviewOS',
  'interview-os',
  'A company-scoped interview workspace connecting candidate requests, sequential interview stages, timed assessments, reviews, and offers.',
  $interview_description$InterviewOS is a full-stack interview-management MVP for companies and candidates. Candidates can request interviews from companies, submit qualifications and a private certificate image, and follow written, oral, and technical stages as they unlock. Company owners manage their own requests, schedules, assessments, and Interview Library, with review tools for written and code answers. A clear, responsive sign-in and registration experience pairs a deep-blue and teal gradient hero with a light workspace, compact forms, and accessible motion.$interview_description$,
  '/projects/interview-os/home.png',
  'https://interview-os-1.onrender.com',
  'https://github.com/bhatttanay7/Interview-OS',
  TRUE,
  12,
  'PFRN',
  'Interview Management MVP',
  'Render Web Service + Neon PostgreSQL',
  'Live & Deployed',
  'Candidates and company owners coordinating interview requests, interview stages, assessments, reviews, and hiring offers.',
  ARRAY[
    'Register, sign in, manage an account, and register a company from the signed-in profile.',
    'Request an interview from a company with qualifications and a private certificate image.',
    'Schedule written, oral, and technical stages in sequence, with Live or Local arrangements where supported.',
    'Assign questions from the Interview Library and deliver timed, one-time assessments with exact-choice MCQ scoring.',
    'Review written and code submissions with reference answers, rubrics, and manually assigned points.',
    'Record stage outcomes and send or respond to offers with salary, joining date, and joining details.',
    'Receive request, schedule, assessment, stage-result, and offer notifications with reminders.'
  ],
  ARRAY[
    'Responsive Tailwind interface with a blue-to-teal hero, light form panel, and compact account workflows.',
    'Company-scoped administration of interview requests, schedules, assessments, and reusable library content.',
    'Sequential written, oral, and technical stages that unlock only after the prior stage is passed.',
    'Live written interviews, with Live or Local options for oral and technical interviews.',
    'Nested written-question folders and reusable technical tasks for MCQ, short, long, and code prompts.',
    'Timed, one-time online assessments with automatic exact-choice MCQ scoring and human-reviewed free responses.',
    'Company-photo carousel, paginated libraries and review queues, reminders, and installable PWA support.'
  ],
  ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  $interview_flow$The React and Vite client presents authentication, company discovery, requests, staged interviews, assessments, library tools, and company administration. Its PFRN-style structure separates presentation, framework state, repository data access, and network communication. A Fastify API uses PostgreSQL for company, candidate, schedule, assessment, library, review, offer, and notification data. Written, oral, and technical stages are unlocked sequentially; scores of 60 percent or higher pass. Assessment answers are stored for automatic MCQ scoring or company-owner review, and submitted candidate code is never executed by the API.$interview_flow$,
  'Frontend: React, Vite, Tailwind CSS, Lucide icons, and a PWA shell. Backend: Node.js, Fastify, JWT authentication, bcryptjs, and multipart uploads. Database: PostgreSQL with idempotent migrations. Hosting: one Render service serving the client and API, with Neon PostgreSQL support.',
  $interview_challenges$The product needs to support different company hiring workflows without exposing one company’s requests or reviews to another. Company-owner operations are scoped to their own records, and the candidate journey is gated by stage outcomes. Free-response and code questions remain human-reviewed; candidate code is accepted as a submission for review and is not run on the server. Per-question countdowns currently run in the browser, so the application documents that additional server-side timing and production controls are needed before consequential hiring use.$interview_challenges$,
  ARRAY[
    'Add isolated code-execution infrastructure with deterministic test cases rather than running candidate code in the API process.',
    'Expand audit history, account recovery, rescheduling and cancellation controls, and session revocation.',
    'Add deployment-specific notification delivery, backups, monitoring, and stronger assessment timing enforcement.'
  ],
  '[
    {"label":"Interview stages","value":"3"},
    {"label":"Question formats","value":"4"},
    {"label":"Passing score","value":"60%"},
    {"label":"Interview modes","value":"2"}
  ]'::jsonb,
  $interview_blog$## A clear path from application to offer

InterviewOS gives candidates and company owners a shared view of requests, interview stages, assessments, and hiring decisions. Its responsive sign-in and account-creation screen pairs a deep navy-to-teal gradient panel with a spacious white form. In the workspace, restrained transitions, concise status feedback, and reduced-motion support keep long review flows approachable.

## Company-scoped workflow

Candidates can maintain one active request per company while applying to other companies in parallel. Owners manage only their own requests, schedules, assessments, and question library. Written, oral, and technical stages are scheduled in order, and the next stage opens only after a passing result.

## Assessments with clear review boundaries

The Interview Library organizes nested written-question folders and reusable technical tasks. Online assessments support MCQ, short, long, and code questions. Exact-choice MCQs are scored automatically; free responses are reviewed by a company owner with a rubric and reference answer. Candidate code is submitted for human review and is never executed by the application.

## Notifications, offers, and production caveats

Candidates and administrators receive notifications for requests, schedule changes, reminders, outcomes, and offers. A passing technical result can lead to an offer with salary and joining details. The project README also calls out server-side assessment timing, audit history, recovery, and operational hardening as important next steps before the MVP is used for consequential hiring decisions.$interview_blog$,
  '[
    {"title":"InterviewOS sign-in and workspace introduction","src":"/projects/interview-os/home.png","alt":"InterviewOS sign-in screen with a blue and teal workflow panel and a light account form"},
    {"title":"Create an InterviewOS account","src":"/projects/interview-os/register.png","alt":"InterviewOS account-creation form for a candidate profile"}
  ]'::jsonb
),
(
  'Bhram Gaming E-Sports',
  'bhram-gaming-e-sports',
  'A neon esports community for tournament hosts and players, with teams, organizations, matches, messaging, reviews, and administration.',
  $gaming_description$Bhram Gaming E-Sports is a responsive esports community platform with player and host registration, account and profile management, tournaments, friendly matches, teams, organizations, friends, messaging, notifications, reviews, and suggestions. A separate administration experience manages accounts, competitions, and feedback. Its near-black interface uses an electric-cyan accent with blue and purple neon tones, angular clipped panels, customizable theme colors, and dark or light appearance.$gaming_description$,
  '/projects/bhram-gaming-e-sports/home.png',
  'https://bhram-gaming-e-sports.onrender.com',
  'https://github.com/bhatttanay7/Bhram_Gaming_E-Sports',
  TRUE,
  13,
  'PERN',
  'Esports Community & Competition Platform',
  'Render Web Service + PostgreSQL',
  'Live & Deployed',
  'Players, tournament hosts, teams, gaming organizations, and administrators running community competitions.',
  ARRAY[
    'Create a player or host account, personalize the profile and accent color, and manage sign-in details.',
    'Organize tournaments and friendly matches, register teams, and manage competition participation.',
    'Create or join gaming organizations, connect with friends, and use community messaging.',
    'Follow notifications, submit suggestions and reviews, and manage community feedback.',
    'Use the administration workspace for accounts, competitions, platform overview, and feedback.'
  ],
  ARRAY[
    'Player and host account paths with profile, mobile number, date of birth, and theme-color settings.',
    'Competition areas for tournaments, friendly matches, teams, and organizations.',
    'Friend connections, messaging, notifications, reviews, and categorized suggestions.',
    'Separate administrator navigation for overview, accounts, competitions, and feedback.',
    'Near-black esports styling with cyan, blue, and purple neon accents, angular panels, and adaptable light/dark themes.',
    'Responsive navigation, visible toast feedback, offline connection page, and installable PWA shell.',
    'Express API and additive PostgreSQL migrations that preserve existing data during startup.'
  ],
  ARRAY['JavaScript', 'SQL', 'HTML', 'CSS'],
  $gaming_flow$The React client uses Vite and React Router to render player, host, community, and administrator screens. An Express API handles account, profile, competition, social, and feedback operations, while PostgreSQL persists application data. JWT authentication and bcryptjs password hashing protect account flows; the API applies same-origin requests by default and supports explicitly configured cross-origin clients. In production, Express serves both the built frontend and API. A service worker precaches the app shell and offers an offline connection page.$gaming_flow$,
  'Frontend: React, React Router, Vite, Tailwind CSS, Lucide icons, and a PWA service worker. Backend: Node.js, Express, JWT, and bcryptjs. Database: PostgreSQL with additive migrations. Hosting: one Render web service serving the built client and API.',
  $gaming_challenges$The platform combines public-facing competition features, private account data, community interactions, and administrative tools. These areas are kept in separate route and navigation groups, with protected routes checking the signed-in account before rendering workspace pages. The API uses additive, non-destructive schema migrations so a service restart updates existing database structures without resetting stored community data.$gaming_challenges$,
  ARRAY[
  ARRAY[]::TEXT[],
  '[
    {"label":"Competition types","value":"2"},
    {"label":"Registration roles","value":"2"},
    {"label":"Theme modes","value":"2"},
    {"label":"Admin workspaces","value":"4"}
  ]'::jsonb,
  $gaming_blog$## A community around competition

Bhram Gaming E-Sports brings tournaments and friendly matches together with the people who play and organize them. Players and hosts have distinct registration paths, while teams, organizations, friends, messaging, reviews, suggestions, and notifications make the site a community space as well as a competition portal.

## An arena-inspired interface

The visual system starts with near-black surfaces and high-contrast typography, then layers in cyan, blue, and purple neon. Clipped panel corners, glowing borders, compact labels, and responsive side navigation make the layout feel at home in an esports setting. Account preferences can change the theme color and switch between dark and light modes; alerts animate into view without blocking the workflow.

## Protected roles and persistent data

React and Vite build the player, host, and admin experiences. Express and PostgreSQL provide the account, competition, social, and feedback services. JWT-backed sessions protect account flows, bcryptjs hashes passwords, and additive schema migrations allow the API to update an existing database without destructive resets.

## Ready for repeat visits

The production service serves the frontend and API together. A PWA service worker precaches the application shell and shows a dedicated offline page when a navigation request cannot reach the server.$gaming_blog$,
  '[
    {"title":"Bhram Gaming sign-in and arena introduction","src":"/projects/bhram-gaming-e-sports/home.png","alt":"Bhram Gaming E-Sports login page with neon cyan arena branding and player access"},
    {"title":"Player and host registration","src":"/projects/bhram-gaming-e-sports/register.png","alt":"Bhram Gaming account creation with player and host roles, profile settings, and neon styling"}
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

UPDATE projects
SET image_url = '/projects/master-page/home.png',
    live_url = 'https://master-page.onrender.com',
    source_url = 'https://github.com/bhatttanay7/Master-Page',
    screenshots = '[
      {"title":"Northstar Studio home","src":"/projects/master-page/home.png","alt":"Northstar Studio homepage with editorial typography, abstract artwork, and navigation controls"},
      {"title":"Studio story","src":"/projects/master-page/studio.png","alt":"Northstar Studio about page with its studio story, values, and editorial artwork"},
      {"title":"Services and process","src":"/projects/master-page/services.png","alt":"Northstar Studio services page with brand, identity, digital, and campaign services"},
      {"title":"Selected work","src":"/projects/master-page/work.png","alt":"Northstar Studio selected-work page with three editorial project cards"},
      {"title":"Contact the studio","src":"/projects/master-page/contact.png","alt":"Northstar Studio contact page with a project enquiry form"}
    ]'::jsonb,
    updated_at = NOW()
WHERE slug = 'northstar';

INSERT INTO project_technologies (project_id, technology_id)
SELECT p.id, t.id
FROM projects p
JOIN technologies t ON t.name = ANY(CASE p.slug
  WHEN 'pavilion' THEN ARRAY[
    'React', 'React Router', 'Fastify', 'Node.js', 'PostgreSQL', 'Vite',
    'Tailwind CSS', 'PWA', 'Zod', 'JavaScript', 'SQL', 'HTML', 'CSS'
  ]
  WHEN 'interview-os' THEN ARRAY[
    'React', 'Fastify', 'Node.js', 'PostgreSQL', 'Vite', 'Tailwind CSS',
    'PWA', 'JWT', 'bcryptjs', 'Lucide', 'JavaScript', 'SQL', 'HTML', 'CSS'
  ]
  WHEN 'bhram-gaming-e-sports' THEN ARRAY[
    'React', 'React Router', 'Express', 'Node.js', 'PostgreSQL', 'Vite',
    'Tailwind CSS', 'PWA', 'JWT', 'bcryptjs', 'Lucide', 'JavaScript', 'SQL', 'HTML', 'CSS'
  ]
  ELSE ARRAY[]::TEXT[]
END)
WHERE p.slug IN ('pavilion', 'interview-os', 'bhram-gaming-e-sports')
ON CONFLICT DO NOTHING;

