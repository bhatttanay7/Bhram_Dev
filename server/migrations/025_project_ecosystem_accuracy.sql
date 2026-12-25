UPDATE projects
SET ecosystem = 'PERN',
    updated_at = NOW()
WHERE slug IN ('project-management-system', 'northstar');

UPDATE projects
SET ecosystem = 'PERN',
    key_features = ARRAY[
      'Organization-scoped RBAC for owners, administrators, and members with Auto, Approval, and Locked join modes.',
      'Discover organizations and create organizations, projects, teams, and invitations.',
      'Organization and project workflows with team leaders, individual invitations, and bulk team membership.',
      'Accessible Kanban board for To Do, In Progress, and Done with mouse, touch, and keyboard controls.',
      'Organization-wide and project-specific task create, edit, and delete rights managed through User Master.',
      'Task attachments, organization-authorized downloads, Socket.IO notifications, toast alerts, and notification chimes.',
      'Configurable workspace themes, branding, navigation sections, sidebar choices, and footer controls.'
    ],
    updated_at = NOW()
WHERE slug = 'project-management-system';

UPDATE projects
SET ecosystem = 'PERN',
    key_features = ARRAY[
      'Editorial dark and light marketing layouts with reusable header, footer, and call-to-action patterns.',
      'Five connected routes: Home, Studio, Services, Selected Work, and Contact.',
      'Service, process, selected-project, testimonial, and contact story sections.',
      'Brand and appearance controls including light/dark mode and configurable page navigation placement.',
      'JWT account registration and login backed by bcrypt password hashing and PostgreSQL.',
      'Saved-palette CRUD with update and activation actions stored through the Express API.',
      'PWA install support, repeat-visit caching, and responsive motion with reduced-motion awareness.'
    ],
    updated_at = NOW()
WHERE slug = 'northstar';

UPDATE projects
SET screenshots = '[
  {"title":"Orbit sign in","src":"/projects/project-management/login.png","alt":"Orbit project management sign-in workspace"},
  {"title":"Organizations","src":"/projects/project-management/organizations.svg","alt":"Project management organization discovery and overview"},
  {"title":"Kanban task board","src":"/projects/project-management/board.svg","alt":"Project management Kanban board with To Do, In Progress, and Done columns"},
  {"title":"Master permissions","src":"/projects/project-management/permissions.svg","alt":"Project management Master Cabin task permissions interface"}
]'::jsonb,
    metrics = '[
      {"label":"Access levels","value":"3"},
      {"label":"Kanban columns","value":"3"},
      {"label":"Task rights","value":"3"},
      {"label":"Captured screens","value":"4"}
    ]'::jsonb,
    updated_at = NOW()
WHERE slug = 'project-management-system';
