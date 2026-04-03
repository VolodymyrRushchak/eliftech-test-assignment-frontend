"use client";
import { useContext } from "react";
import styles from "./header.module.css";
import { CartContext } from "@/app/contexts/cartContext";
import Link from "next/link";

function CartButton() {
  const cartContext = useContext(CartContext);
  if (!cartContext) throw new Error('CartButton must be used inside CartProvider');
  const {cart, setCart} = cartContext;

  if (!cart.length) return <></>;
 
  return (
      <div className={styles.cartButton}>
        <Link style={{height: '28px'}} href='/cart'>
          <img className={styles.cartIcon} src="/cart-icon.png" alt="My Cart" />
          <span className={styles.cartItemsCount}>{cart.length}</span>
        </Link>
      </div>
  );
}
export default CartButton;
