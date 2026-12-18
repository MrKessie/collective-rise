export const siteConfig = {
  name: 'Collective Rise',
  description:
    'A community-driven initiative empowering African diaspora youth across Italy through health, skill, enterprise, and partnership.',
  url: 'https://collectiverise.org',
  ogImage: '/og-image.png',
};

export const navLinks = [
  'About', 'Platform', 'Pulse Run', 'Podcast', 'Training', 'Careers', 'Founders', 'Youth', 'Contact',
].map((label) => ({ label, href: `/${label.toLowerCase().replace(/\s+/g, '-')}` }));

// Footer link map, grouped by pillar type. Also the route list for sitemap.xml (seo/sitemap.ts).
export const footerLinkGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Ecosystem', href: '/ecosystem' },
      { label: 'Platform', href: '/platform' },
      { label: 'Pulse Run', href: '/pulse-run' },
    ],
  },
  {
    title: 'Grow',
    links: [
      { label: 'Podcast', href: '/podcast' },
      { label: 'Training & Skills', href: '/training' },
      { label: 'Careers', href: '/careers' },
      { label: "Founders' Showcase", href: '/founders' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Foundation', href: '/foundation' },
      { label: 'Youth & Kids', href: '/youth' },
      { label: 'Partnerships', href: '/partnerships' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];
