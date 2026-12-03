import { Link } from 'react-router-dom';
import { Clock, Flame, Mail, MapPin, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand-logo">
            <span className="brand-icon">
              <Flame size={20} strokeWidth={2.4} />
            </span>
            <span className="brand-name">{t.brand}</span>
          </Link>
          <p className="footer-desc">{t.footer.desc}</p>
        </div>

        <div className="footer-col">
          <h4>{t.footer.pagesTitle}</h4>
          <ul className="footer-links">
            <li><Link to="/">{t.nav.home}</Link></li>
            <li><Link to="/menu">{t.nav.menu}</Link></li>
            <li><Link to="/favorites">{t.nav.favorites}</Link></li>
            <li><Link to="/about">{t.nav.about}</Link></li>
            <li><Link to="/contact">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>{t.footer.contactTitle}</h4>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={16} />
              <span>{t.contact.address}</span>
            </li>
            <li>
              <Phone size={16} />
              <span>{t.contact.phone}</span>
            </li>
            <li>
              <Clock size={16} />
              <span>{t.contact.hours}</span>
            </li>
            <li>
              <Mail size={16} />
              <span>{t.contact.email}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
