import { Award, Flame, HeartHandshake } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AboutPage() {
  const { t } = useApp();
  const icons = [
    <Award key="award" size={24} />,
    <Flame key="flame" size={24} />,
    <HeartHandshake key="heart" size={24} />,
  ];

  return (
    <div className="about-page">
      <div className="container">
        <div className="page-header">
          <h1>{t.about.title}</h1>
          <p>{t.about.subtitle}</p>
        </div>

        <section className="about-story-grid">
          <div className="about-image-card">
            <img src="/images/truffle-mushroom.jpg" alt="Ahah Pizza Craft" />
          </div>
          <div className="about-story-text">
            <h2>{t.about.storyTitle}</h2>
            <p>{t.about.storyP1}</p>
            <p>{t.about.storyP2}</p>
          </div>
        </section>

        <section className="section">
          <h2 className="section-center-title">{t.about.valuesTitle}</h2>
          <div className="features-grid">
            {t.about.values.map((val, idx) => (
              <div key={val.title} className="feature-card">
                <div className="feature-icon">{icons[idx]}</div>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
