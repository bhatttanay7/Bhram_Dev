UPDATE projects
SET screenshots = '[
  {"title":"Home page","src":"/projects/digifarm-cover.png","alt":"Digifarm Technologies home page with application development hero and service highlights"},
  {"title":"About page","src":"/projects/digifarm/about.png","alt":"Digifarm Technologies about page"},
  {"title":"Services page","src":"/projects/digifarm/services.png","alt":"Digifarm Technologies services overview"},
  {"title":"Portfolio page","src":"/projects/digifarm/portfolio.png","alt":"Digifarm Technologies portfolio page"},
  {"title":"Contact page","src":"/projects/digifarm/contact.png","alt":"Digifarm Technologies contact page"},
  {"title":"Terms and conditions","src":"/projects/digifarm/terms.png","alt":"Digifarm Technologies terms and conditions page"},
  {"title":"Refund policy","src":"/projects/digifarm/refund.png","alt":"Digifarm Technologies refund policy page"},
  {"title":"Privacy policy","src":"/projects/digifarm/privacy.png","alt":"Digifarm Technologies privacy policy page"},
  {"title":"Web design and development","src":"/projects/digifarm/web-design.png","alt":"Digifarm Technologies web design and development service page"},
  {"title":"Software development","src":"/projects/digifarm/software-dev.png","alt":"Digifarm Technologies software development service page"},
  {"title":"Mobile application development","src":"/projects/digifarm/mobile-dev.png","alt":"Digifarm Technologies mobile application development service page"},
  {"title":"Hosting and domains","src":"/projects/digifarm/hosting-domains.png","alt":"Digifarm Technologies hosting and domains service page"},
  {"title":"Enterprise solutions","src":"/projects/digifarm/enterprise-solutions.png","alt":"Digifarm Technologies enterprise solutions service page"},
  {"title":"Content management systems","src":"/projects/digifarm/cms.png","alt":"Digifarm Technologies content management system service page"},
  {"title":"SEO and SMO services","src":"/projects/digifarm/seo-smo.png","alt":"Digifarm Technologies SEO and SMO service page"}
]'::jsonb,
updated_at = NOW()
WHERE slug = 'digifarm-technologies';
