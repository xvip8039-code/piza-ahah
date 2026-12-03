import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ContactPage() {
  const { t } = useApp();
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSent(true);
    setForm({ name: '', phone: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="container">
        <div className="page-header">
          <h1>{t.contact.title}</h1>
          <p>{t.contact.subtitle}</p>
        </div>

        <div className="contact-grid section-bottom">
          <div className="contact-info-card">
            <h2>{t.contact.infoTitle}</h2>

            <div className="contact-item">
              <div className="contact-icon">
                <MapPin size={20} />
              </div>
              <div>
                <span>{t.contact.addressLabel}</span>
                <strong>{t.contact.address}</strong>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <Phone size={20} />
              </div>
              <div>
                <span>{t.contact.phoneLabel}</span>
                <strong>{t.contact.phone}</strong>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <Clock size={20} />
              </div>
              <div>
                <span>{t.contact.hoursLabel}</span>
                <strong>{t.contact.hours}</strong>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <Mail size={20} />
              </div>
              <div>
                <span>{t.contact.emailLabel}</span>
                <strong>{t.contact.email}</strong>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h2>{t.contact.formTitle}</h2>

            {sent ? (
              <div className="form-sent-box">
                <CheckCircle2 size={44} className="success-icon" />
                <h3>{t.contact.sentTitle}</h3>
                <p>{t.contact.sentDesc}</p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSent(false)}
                >
                  OK
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={t.contact.namePlaceholder}
                />
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder={t.contact.phonePlaceholder}
                />
                <textarea
                  rows="4"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={t.contact.messagePlaceholder}
                />
                <button type="submit" className="btn btn-primary">
                  <Send size={17} />
                  {t.contact.sendBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
