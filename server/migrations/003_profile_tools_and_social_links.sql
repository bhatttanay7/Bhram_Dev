INSERT INTO skills (name, category, sort_order) VALUES
  ('React Router', 'Frontend', 7),
  ('Express.js', 'Backend', 8),
  ('MySQL', 'Database', 9),
  ('GitHub', 'Tools', 10)
ON CONFLICT (name) DO NOTHING;

INSERT INTO technologies (name, category, sort_order) VALUES
  ('React Router', 'Frontend', 7),
  ('Express.js', 'Backend', 8),
  ('MySQL', 'Database', 9),
  ('JavaScript', 'Language', 10),
  ('Tailwind CSS', 'Frontend', 11),
  ('GitHub', 'Tools', 12)
ON CONFLICT (name) DO NOTHING;

INSERT INTO social_links (platform, url, username, is_visible, sort_order) VALUES
  ('github', NULL, NULL, TRUE, 1),
  ('mail', NULL, NULL, TRUE, 2),
  ('youtube', NULL, NULL, TRUE, 3),
  ('instagram', NULL, NULL, TRUE, 4),
  ('facebook', NULL, NULL, TRUE, 5)
ON CONFLICT (platform) DO UPDATE SET
  is_visible = EXCLUDED.is_visible,
  sort_order = EXCLUDED.sort_order;

UPDATE social_links SET is_visible = FALSE WHERE platform IN ('linkedin', 'twitter');
