import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { getPublishedProgrammes } from '../data/programmes';
import { BrandMark } from './BrandMark';
import './Footer.css';

export function Footer() {
  const programmes = getPublishedProgrammes();

  return (
    <footer className="site-footer section--deep">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__intro">
            <Link to="/" aria-label="FREAK SCHOOL Home">
              <BrandMark size={44} lightText />
            </Link>
            <p className="site-footer__tagline muted-on-dark">
              {siteConfig.tagline} Built for management students, first-year engineering students,
              working professionals, and aspiring entrepreneurs.
            </p>
            <a
              href={siteConfig.communityLinks.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Join WhatsApp Community
            </a>
          </div>

          <div className="site-footer__cols">
            <div>
              <h3 className="site-footer__heading">Explore</h3>
              <ul className="site-footer__list">
                {siteConfig.navLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="site-footer__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/enquiry" className="site-footer__link">
                    Enquiry Form
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="site-footer__heading">Programmes</h3>
              <ul className="site-footer__list">
                {programmes.map((prog) => (
                  <li key={prog.id}>
                    <Link to={`/programmes/${prog.slug}`} className="site-footer__link">
                      {prog.name.replace(' (Placeholder Title)', '')}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="site-footer__heading">Contact & Social</h3>
              <ul className="site-footer__list">
                <li className="site-footer__meta">{siteConfig.contact.email}</li>
                <li className="site-footer__meta">{siteConfig.contact.phone}</li>
                <li className="site-footer__meta">{siteConfig.contact.businessHours}</li>
              </ul>

              <div className="site-footer__socials">
                {siteConfig.communityLinks.socials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__social-pill"
                  >
                    {soc.label} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="muted-on-dark">{siteConfig.legal.copyright}</p>
          <div className="site-footer__legal">
            <Link to={siteConfig.legal.privacyRoute} className="site-footer__link">
              Privacy Policy
            </Link>
            <Link to={siteConfig.legal.termsRoute} className="site-footer__link">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
