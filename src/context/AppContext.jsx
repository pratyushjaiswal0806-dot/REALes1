import React, { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Page loader state
  const [isLoaded, setIsLoaded] = useState(false);

  // Favorites state (list of property IDs)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('sai_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Toast state
  const [toast, setToast] = useState({
    visible: false,
    message: '',
    type: 'success', // 'success' | 'error' | 'info'
  });

  // Synchronize favorites to local storage
  useEffect(() => {
    localStorage.setItem('sai_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Handle loader timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 1800); // Allow loader animation to finish (1.5s + buffer)
    return () => clearTimeout(timer);
  }, []);

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Property removed from favorites', 'info');
        return prev.filter((favId) => favId !== id);
      } else {
        showToast('Property added to favorites', 'success');
        return [...prev, id];
      }
    });
  };

  const showToast = (message, type = 'success') => {
    setToast({
      visible: true,
      message,
      type,
    });
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, visible: false }));
  };

  return (
    <AppContext.Provider
      value={{
        isLoaded,
        setIsLoaded,
        favorites,
        toggleFavorite,
        toast,
        showToast,
        hideToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
