UPDATE projects
SET ecosystem = 'PFRN',
    development_story = replace(development_story, 'PERN', 'PFRN'),
    blog_content = replace(blog_content, 'PERN', 'PFRN'),
    screenshots = '[
      {"title":"Home page","src":"/projects/mini-games/home.png","alt":"Bhram Gaming home page and full game hub"},
      {"title":"Login page","src":"/projects/mini-games/login.png","alt":"Bhram Gaming player login page"},
      {"title":"Registration page","src":"/projects/mini-games/register.png","alt":"Bhram Gaming account registration page"}
    ]'::jsonb,
    updated_at = NOW()
WHERE slug = 'bhram-gaming-mini-games';

UPDATE projects
SET screenshots = '[
      {"title":"Home page","src":"/projects/t4u-navsari/home.png","alt":"T4U Navsari homepage and tea discovery overview"},
      {"title":"Find tea page","src":"/projects/t4u-navsari/find-tea.png","alt":"T4U Navsari tea finder with nearby location options and map selection"},
      {"title":"Franchises page","src":"/projects/t4u-navsari/franchises.png","alt":"T4U Navsari franchise directory with local tea brands and ratings"},
      {"title":"Find company page","src":"/projects/t4u-navsari/find-company.png","alt":"T4U Navsari local social directory for meeting chai companions"},
      {"title":"Theme page","src":"/projects/t4u-navsari/theme.png","alt":"T4U Navsari theme settings and palette options"},
      {"title":"Login page","src":"/projects/t4u-navsari/login.png","alt":"T4U Navsari account login page"},
      {"title":"Registration page","src":"/projects/t4u-navsari/register.png","alt":"T4U Navsari account registration page"}
    ]'::jsonb,
    updated_at = NOW()
WHERE slug = 't4u-navsari';
