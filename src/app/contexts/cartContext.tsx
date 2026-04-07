"use client";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";
import { Product } from "../types/product";

export interface CartItem {
  product: Product;
  count: number;
}

export const cartContext = createContext<null | {
  cart: CartItem[];
  setCart: Dispatch<SetStateAction<CartItem[]>>;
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
  return (
    <cartContext.Provider value={{ cart, setCart }}>
      {children}
    </cartContext.Provider>
  );
}
