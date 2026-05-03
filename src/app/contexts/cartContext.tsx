"use client";
import {
  createContext, useContext,
  useEffect,
  useState
} from "react";
import { Product } from "../types/product";

export interface CartItem {
  product: Product;
  count: number;
}

export const cartContext = createContext<null | {
  cart: CartItem[];
  setCart: (newCart: CartItem[]) => void;
}>(null);

export const useCartContext = () => {
  const context = useContext(cartContext);
  if (context === null) throw new Error("useCartContext must be used inside <CartProvider>");
  return context;
};

export default function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const cartKey = process.env.NEXT_PUBLIC_CART_SESSION_STORAGE_KEY ?? "";

  useEffect(() => {
    const cartData = sessionStorage.getItem(cartKey);
    if (!cartData) return;
    setCart(JSON.parse(cartData));
  }, []);

  const saveCartToSessionStorage = (newCart: CartItem[]) => {
    sessionStorage.setItem(cartKey, JSON.stringify(newCart));
    setCart(newCart);
  };

  return (
    <cartContext.Provider value={{ cart, setCart: saveCartToSessionStorage }}>
      {children}
    </cartContext.Provider>
  );
}
