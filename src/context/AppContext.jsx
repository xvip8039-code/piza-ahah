import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../data/translations';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  theme: 'ahah_pizza_theme',
  lang: 'ahah_pizza_lang',
  favorites: 'ahah_pizza_favorites',
  cart: 'ahah_pizza_cart',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.theme, null);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [lang, setLang] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.lang, 'uz');
    return translations[saved] ? saved : 'uz';
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.favorites, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [cart, setCart] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.cart, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isFavorite = (id) => favorites.includes(id);

  const clearFavorites = () => setFavorites([]);

  const addToCart = (id) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { id, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const value = {
    theme,
    toggleTheme,
    lang,
    setLang,
    t: translations[lang],
    favorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
    cart,
    cartCount,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    isCartOpen,
    setIsCartOpen,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
