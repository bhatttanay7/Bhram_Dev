UPDATE projects
SET screenshots = '[
  {"title":"Tea discovery and map","src":"/projects/t4u-navsari/find-tea.png","alt":"T4U Navsari tea finder with nearby location options and map selection"},
  {"title":"Local franchise directory","src":"/projects/t4u-navsari/franchises.png","alt":"T4U Navsari franchise directory with local tea brands and ratings"}
]'::jsonb,
updated_at = NOW()
WHERE slug = 't4u-navsari';
