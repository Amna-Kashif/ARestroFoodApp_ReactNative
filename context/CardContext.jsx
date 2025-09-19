import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

 const addToCart = (newItem) => {
  setCartItems((prevItems) => {
    const existingIndex = prevItems.findIndex(
      (item) =>
        item.restaurantId === newItem.restaurantId &&
        item.item.name === newItem.item.name
    );

    if (existingIndex >= 0) {
      const updatedItems = [...prevItems];
      updatedItems[existingIndex].quantity += newItem.quantity;
      return updatedItems;
    } else {
      return [...prevItems, newItem];
    }
  });
};


  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
