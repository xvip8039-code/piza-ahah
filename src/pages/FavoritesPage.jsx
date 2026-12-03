import { Link } from 'react-router-dom';
import { Heart, Trash2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PIZZAS } from '../data/pizzas';
import PizzaCard from '../components/PizzaCard';

export default function FavoritesPage() {
  const { t, favorites, clearFavorites } = useApp();

  const favoritePizzas = PIZZAS.filter((pizza) => favorites.includes(pizza.id));

  return (
    <div className="favorites-page">
      <div className="container">
        <div className="page-header">
          <h1>{t.favorites.title}</h1>
          <p>{t.favorites.subtitle}</p>
        </div>

        {favoritePizzas.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon-circle">
              <Heart size={36} />
            </div>
            <h2>{t.favorites.emptyTitle}</h2>
            <p>{t.favorites.emptyDesc}</p>
            <Link to="/menu" className="btn btn-primary">
              {t.favorites.goToMenu}
              <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <>
            <div className="favorites-toolbar">
              <span className="favorites-count">
                <strong>{favoritePizzas.length}</strong> {t.favorites.countLabel}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={clearFavorites}
              >
                <Trash2 size={16} />
                {t.favorites.clearAll}
              </button>
            </div>

            <div className="pizza-grid section-bottom">
              {favoritePizzas.map((pizza) => (
                <PizzaCard key={pizza.id} pizza={pizza} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
