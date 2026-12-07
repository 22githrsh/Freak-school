import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, UserCheck, LogOut } from 'lucide-react';
import { siteConfig, trackCtaClick } from '../data/siteConfig';
import { useAuth } from '../context/AuthContext';
import { BrandMark } from './BrandMark';
import './Header.css';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, openAuthModal, logoutUser } = useAuth();
  const location = useLocation();
  const mobileDrawerRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="site-header__brand" aria-label="FREAK SCHOOL Home">
            <BrandMark size={38} />
          </Link>

          <nav className="site-header__nav" aria-label="Main navigation">
            {siteConfig.navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `site-header__link ${isActive ? 'site-header__link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <Link
              to="/enquiry"
              className="site-header__enquiry"
              onClick={() => trackCtaClick('header_enquire_click')}
            >
              Enquire <ArrowUpRight size={15} aria-hidden="true" />
            </Link>

            {user ? (
              <div className="site-header__user-pill">
                <Link to="/toolkit" className="site-header__user-name" title="Go to FREAK Toolkit">
                  <UserCheck size={15} aria-hidden="true" />
                  <span>{user.fullName.split(' ')[0]}</span>
                </Link>
                <button
                  type="button"
                  className="site-header__logout-btn"
                  onClick={logoutUser}
                  aria-label="Log out"
                  title="Log out"
                >
                  <LogOut size={14} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => {
                  trackCtaClick('header_signup_click');
                  openAuthModal({ mode: 'signup', reason: 'header_general' });
                }}
              >
                Sign Up
              </button>
            )}

            <button
              type="button"
              className="site-header__burger"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer rendered outside header so backdrop-filter does not clip fixed positioning */}
      <div
        id="mobile-nav-drawer"
        ref={mobileDrawerRef}
        className={`mobile-drawer ${mobileOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer__inner container">
          <div className="mobile-drawer__links" role="navigation" aria-label="Mobile navigation">
            {siteConfig.navLinks.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
                }
                tabIndex={mobileOpen ? 0 : -1}
              >
                <span className="mobile-drawer__num">0{idx + 1}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>

          <div className="mobile-drawer__footer">
            {user ? (
              <div className="mobile-drawer__user-row">
                <div>
                  <div className="eyebrow">Signed in as</div>
                  <strong>{user.fullName}</strong>
                </div>
                <button
                  type="button"
                  className="btn btn--outline-light btn--sm"
                  onClick={logoutUser}
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  Log Out
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn--cream"
                style={{ width: '100%' }}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => {
                  setMobileOpen(false);
                  openAuthModal({ mode: 'signup', reason: 'mobile_header' });
                }}
              >
                Sign Up Free
              </button>
            )}
            <Link
              to="/enquiry"
              className="btn btn--outline-light"
              style={{ width: '100%' }}
              tabIndex={mobileOpen ? 0 : -1}
            >
              Enquire About Programmes
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
