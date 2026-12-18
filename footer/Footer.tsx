import { footerLinkGroups, siteConfig } from '@/metadata/site.config';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <strong>{siteConfig.name}</strong>
          <p className="footer-tagline">{siteConfig.description}</p>
        </div>
        {footerLinkGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="footer-heading">{group.title}</h2>
            <ul>
              {group.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} {siteConfig.name}</span>
        <span>Digital Platform Architecture · Italy</span>
      </div>
    </footer>
  );
}
