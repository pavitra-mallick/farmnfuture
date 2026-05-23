import { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('farmfuture_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('farmfuture_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantityStr, price, count = 1) => {
    setCartItems(prev => {
      const existingItemIndex = prev.findIndex(
        item => item.product.id === product.id && item.quantityStr === quantityStr
      );

      if (existingItemIndex >= 0) {
        const newCart = [...prev];
        newCart[existingItemIndex].count += count;
        return newCart;
      } else {
        return [...prev, { product, quantityStr, price, count }];
      }
    });
  };

  const removeFromCart = (productId, quantityStr) => {
    setCartItems(prev => prev.filter(
      item => !(item.product.id === productId && item.quantityStr === quantityStr)
    ));
  };

  const updateCount = (productId, quantityStr, newCount) => {
    if (newCount < 1) return;
    setCartItems(prev => prev.map(item => {
      if (item.product.id === productId && item.quantityStr === quantityStr) {
        return { ...item, count: newCount };
      }
      return item;
    }));
  };

  const clearCart = () => setCartItems([]);

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.count), 0);
  const cartCount = cartItems.reduce((total, item) => total + item.count, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateCount, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};
