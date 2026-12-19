INSERT INTO site_settings (id, site_name, tagline)
VALUES (1, 'Bhram Dev', 'Turning ideas into digital reality.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO profile (id, display_name, role, age, projects_completed, bio)
VALUES (
  1,
  'Bhram',
  'Full Stack Developer',
  21,
  25,
  'I build polished, useful web experiences with the PFRN and MERN stacks. I have completed more than 25 projects.'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO skills (name, category, sort_order) VALUES
  ('PostgreSQL', 'Database', 1),
  ('Fastify', 'Backend', 2),
  ('React', 'Frontend', 3),
  ('Node.js', 'Backend', 4),
  ('JavaScript', 'Language', 5),
  ('Tailwind CSS', 'Frontend', 6)
ON CONFLICT (name) DO NOTHING;

INSERT INTO technologies (name, category, sort_order) VALUES
  ('PostgreSQL', 'Database', 1),
  ('Fastify', 'Backend', 2),
  ('React', 'Frontend', 3),
  ('Node.js', 'Backend', 4),
  ('MongoDB', 'Database', 5),
  ('Express', 'Backend', 6)
ON CONFLICT (name) DO NOTHING;

INSERT INTO social_links (platform, url, username, is_visible, sort_order) VALUES
  ('github', NULL, NULL, TRUE, 1),
  ('linkedin', NULL, NULL, TRUE, 2),
  ('instagram', NULL, NULL, TRUE, 3),
  ('twitter', NULL, NULL, TRUE, 4)
ON CONFLICT (platform) DO NOTHING;
