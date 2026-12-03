import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PIZZAS, formatPrice } from '../data/pizzas';

export default function CartDrawer() {
  const {
    lang,
    t,
    cart,
    updateQty,
    removeFromCart,
    clearCart,
    isCartOpen,
    setIsCartOpen,
  } = useApp();

  const [ordered, setOrdered] = useState(false);

  if (!isCartOpen) return null;

  const items = cart
    .map((entry) => {
      const pizza = PIZZAS.find((p) => p.id === entry.id);
      return pizza ? { ...pizza, qty: entry.qty } : null;
    })
    .filter(Boolean);

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    setOrdered(true);
    clearCart();
    setTimeout(() => {
      setOrdered(false);
      setIsCartOpen(false);
    }, 2200);
  };

  return (
    <div className="cart-backdrop" onClick={() => setIsCartOpen(false)}>
      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label={t.cart.title}
      >
        <div className="cart-drawer-header">
          <div className="cart-title-row">
            <ShoppingBag size={20} />
            <h3>{t.cart.title}</h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cart-drawer-body">
          {ordered ? (
            <div className="cart-empty">
              <CheckCircle2 size={48} className="success-icon" />
              <p>{t.cart.orderSuccess}</p>
            </div>
          ) : items.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={44} strokeWidth={1.5} />
              <p>{t.cart.empty}</p>
            </div>
          ) : (
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name[lang]}
                    onError={(e) => {
                      e.currentTarget.src = item.fallbackImage;
                    }}
                  />
                  <div className="cart-item-info">
                    <h4>{item.name[lang]}</h4>
                    <span className="cart-item-price">
                      {formatPrice(item.price * item.qty)} {t.card.currency}
                    </span>
                    <div className="cart-qty-controls">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        aria-label="Decrease"
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        aria-label="Increase"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove"
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !ordered && (
          <div className="cart-drawer-footer">
            <div className="cart-total-row">
              <span>{t.cart.total}</span>
              <strong>
                {formatPrice(total)} {t.card.currency}
              </strong>
            </div>
            <button type="button" className="btn btn-primary cart-checkout-btn" onClick={handleCheckout}>
              {t.cart.checkout}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
