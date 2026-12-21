UPDATE projects
SET screenshots = '[
  {"title":"Library overview concept","src":"/projects/library-management-cover.svg","alt":"Library Management System catalog overview illustration"},
  {"title":"Member sign-in","src":"/projects/library-management/login.png","alt":"Library Management System member sign-in page"},
  {"title":"Create a member account","src":"/projects/library-management/register.png","alt":"Library Management System account registration page"}
]'::jsonb,
updated_at = NOW()
WHERE slug = 'library-management-system';
