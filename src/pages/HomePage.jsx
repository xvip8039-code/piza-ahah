import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Flame, Award, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PIZZAS } from '../data/pizzas';
import PizzaCard from '../components/PizzaCard';

export default function HomePage() {
  const { t } = useApp();
  const featured = PIZZAS.slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-pill">
              <Flame size={15} />
              {t.home.badge}
            </span>
            <h1 className="hero-title">
              {t.home.heroTitle}{' '}
              <span className="hero-highlight">{t.home.heroHighlight}</span>
            </h1>
            <p className="hero-subtitle">{t.home.heroSubtitle}</p>

            <div className="hero-cta-row">
              <Link to="/menu" className="btn btn-primary">
                {t.home.orderNow}
                <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn btn-secondary">
                {t.home.ourStory}
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <strong>{t.home.stats.delivery}</strong>
                <span>{t.home.stats.deliveryLabel}</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <strong>{t.home.stats.oven}</strong>
                <span>{t.home.stats.ovenLabel}</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <strong>{t.home.stats.rating}</strong>
                <span>{t.home.stats.ratingLabel}</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img src="/images/pepperoni.jpg" alt="Ahah Pizza" />
              <div className="hero-floating-card">
                <Sparkles size={18} />
                <span>480°C Wood-Fired</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pizzas */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>{t.home.featuredTitle}</h2>
              <p>{t.home.featuredSubtitle}</p>
            </div>
            <Link to="/menu" className="view-all-link">
              {t.home.viewAll}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="pizza-grid">
            {featured.map((pizza) => (
              <PizzaCard key={pizza.id} pizza={pizza} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Ahah Pizza */}
      <section className="section section-subtle">
        <div className="container">
          <h2 className="section-center-title">{t.home.whyTitle}</h2>
          <div className="features-grid">
            {t.home.features.map((item, idx) => {
              const icons = [<Flame key="f" size={24} />, <Award key="a" size={24} />, <Clock key="c" size={24} />];
              return (
                <div key={item.title} className="feature-card">
                  <div className="feature-icon">{icons[idx]}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="section">
        <div className="container">
          <div className="promo-banner">
            <div className="promo-text">
              <h2>{t.home.promoBannerTitle}</h2>
              <p>{t.home.promoBannerDesc}</p>
            </div>
            <Link to="/menu" className="btn btn-primary">
              {t.home.promoBannerBtn}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
