import { useState } from 'react';
import { Check, Flame, Heart, Leaf, Plus, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/pizzas';

export default function PizzaCard({ pizza }) {
  const { lang, t, isFavorite, toggleFavorite, addToCart } = useApp();
  const [imgSrc, setImgSrc] = useState(pizza.image);
  const [justAdded, setJustAdded] = useState(false);

  const fav = isFavorite(pizza.id);

  const handleAdd = () => {
    addToCart(pizza.id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const renderBadge = () => {
    if (!pizza.badge) return null;
    const badgeConfig = {
      bestseller: { label: t.card.bestseller, icon: <Sparkles size={13} />, cls: 'badge-best' },
      spicy: { label: t.card.spicy, icon: <Flame size={13} />, cls: 'badge-spicy' },
      veg: { label: t.card.veg, icon: <Leaf size={13} />, cls: 'badge-veg' },
      new: { label: t.card.new, icon: <Sparkles size={13} />, cls: 'badge-new' },
    }[pizza.badge];

    if (!badgeConfig) return null;
    return (
      <span className={`pizza-badge ${badgeConfig.cls}`}>
        {badgeConfig.icon}
        {badgeConfig.label}
      </span>
    );
  };

  return (
    <article className="pizza-card">
      <div className="pizza-card-media">
        <img
          src={imgSrc}
          alt={pizza.name[lang]}
          loading="lazy"
          onError={() => {
            if (imgSrc !== pizza.fallbackImage) {
              setImgSrc(pizza.fallbackImage);
            }
          }}
        />
        {renderBadge()}
        <button
          type="button"
          className={`fav-btn ${fav ? 'active' : ''}`}
          onClick={() => toggleFavorite(pizza.id)}
          aria-label={fav ? t.card.favoriteRemove : t.card.favoriteAdd}
          title={fav ? t.card.favoriteRemove : t.card.favoriteAdd}
        >
          <Heart size={18} fill={fav ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="pizza-card-body">
        <div className="pizza-meta">
          <span>{pizza.sizeCm} cm</span>
          <span>•</span>
          <span>{pizza.calories} kcal</span>
        </div>

        <h3 className="pizza-title">{pizza.name[lang]}</h3>
        <p className="pizza-desc">{pizza.description[lang]}</p>

        <div className="pizza-card-footer">
          <div className="pizza-price">
            <span className="price-value">{formatPrice(pizza.price)}</span>
            <span className="price-currency">{t.card.currency}</span>
          </div>

          <button
            type="button"
            className={`add-cart-btn ${justAdded ? 'added' : ''}`}
            onClick={handleAdd}
          >
            {justAdded ? <Check size={17} /> : <Plus size={17} />}
            <span>{justAdded ? t.card.added : t.card.addToCart}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
