"use client";
import { createContext, Dispatch, SetStateAction, useState } from "react";
import { Product } from "../types/product";

export interface CartItem {
  product: Product
  count: number;
};

export const CartContext = createContext<null | {cart: CartItem[], setCart: Dispatch<SetStateAction<CartItem[]>>}>(null);

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  return (
    <CartContext.Provider value={{ cart, setCart }}>
      {children}
    </CartContext.Provider>
  );
}
