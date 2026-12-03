import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PIZZAS } from '../data/pizzas';
import PizzaCard from '../components/PizzaCard';

const CATEGORIES = ['all', 'classic', 'spicy', 'gourmet', 'vegetarian'];

export default function MenuPage() {
  const { lang, t } = useApp();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PIZZAS.filter((pizza) => {
      const matchCat = category === 'all' || pizza.category === category;
      const matchQuery =
        !q ||
        pizza.name[lang].toLowerCase().includes(q) ||
        pizza.description[lang].toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query, lang]);

  return (
    <div className="menu-page">
      <div className="container">
        <div className="page-header">
          <h1>{t.menu.title}</h1>
          <p>{t.menu.subtitle}</p>
        </div>

        <div className="menu-controls">
          <div className="category-pills" role="tablist">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`category-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {t.menu.categories[cat]}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.menu.searchPlaceholder}
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>{t.menu.emptySearch}</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
            >
              {t.menu.resetFilters}
            </button>
          </div>
        ) : (
          <div className="pizza-grid section-bottom">
            {filtered.map((pizza) => (
              <PizzaCard key={pizza.id} pizza={pizza} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
