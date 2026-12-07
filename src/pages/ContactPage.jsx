import { useRef } from 'react';
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useSectionMotion } from '../utils/useEditorialMotion';
import { EnquiryForm } from '../components/EnquiryForm';
import './ContactPage.css';

export function ContactPage() {
  const pageRef = useRef(null);
  useSectionMotion(pageRef, { hero: true });

  return (
    <div ref={pageRef}>
      <section className="section section--cream">
        <div className="container">
          <span className="eyebrow" data-hero-reveal>
            Contact FREAK SCHOOL
          </span>
          <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '18ch' }} data-hero-reveal>
            Questions about programmes, workshops, or collaborations?
          </h1>
          <p className="lead-copy muted-on-light" style={{ marginTop: '1.35rem' }} data-hero-reveal>
            Reach us directly or use our unified enquiry form below.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container contact-layout">
          {/* 11.1 Contact Info, 11.3 Social Links, 11.4 Conditional Map/Location */}
          <aside className="contact-sidebar" data-reveal>
            <div className="contact-info-box">
              <span className="eyebrow">11.1 • Official Contact</span>
              <ul className="contact-list">
                <li>
                  <Phone size={18} aria-hidden="true" />
                  <div>
                    <strong>Phone</strong>
                    <span>{siteConfig.contact.phone}</span>
                  </div>
                </li>
                <li>
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <strong>Email</strong>
                    <span>{siteConfig.contact.email}</span>
                  </div>
                </li>
                <li>
                  <Clock size={18} aria-hidden="true" />
                  <div>
                    <strong>Business Hours</strong>
                    <span>{siteConfig.contact.businessHours}</span>
                  </div>
                </li>
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  <div>
                    <strong>Office / Campus Location</strong>
                    <span>{siteConfig.contact.officeAddressNote}</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="contact-info-box">
              <span className="eyebrow">11.3 • Official Channels</span>
              <div className="contact-socials">
                {siteConfig.communityLinks.socials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline-cream btn--sm"
                  >
                    {soc.label} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
                <a
                  href={siteConfig.communityLinks.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  <MessageCircle size={15} aria-hidden="true" /> WhatsApp Community
                </a>
              </div>
            </div>
          </aside>

          {/* 11.2 Contact Route uses common Enquiry Form */}
          <div className="contact-form-panel" data-reveal>
            <span className="eyebrow">11.2 • Send an Enquiry</span>
            <h2 className="section-title" style={{ marginTop: '0.6rem', marginBottom: '1.5rem' }}>
              Write to the FREAK SCHOOL team
            </h2>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
