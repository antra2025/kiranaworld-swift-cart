import { createContext, useContext, useState } from "react";

interface CartContextType {
  cartCount: number;
  addToCart: () => void;
  removeFromCart: () => void;
  setCartCount: (count: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => setCartCount((prev) => prev + 1);
  const removeFromCart = () => setCartCount((prev) => Math.max(0, prev - 1));

  return (
    <CartContext.Provider value={{ cartCount, addToCart, removeFromCart, setCartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
