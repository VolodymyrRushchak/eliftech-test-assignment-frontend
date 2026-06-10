"use client";
import styles from "./header.module.css";
import { useCartContext } from "@/app/contexts/cartContext";
import Link from "next/link";

function CartButton() {
  const { cart, setCart } = useCartContext();

  if (!cart.length) return <></>;

  return (
    <div className={styles.cartButton}>
      <Link title="Shopping cart" style={{ height: "28px" }} href="/cart">
        <img className={styles.cartIcon} src="/cart-icon.png" alt="My Cart" />
        <span className={styles.cartItemsCount}>{cart.length}</span>
      </Link>
    </div>
  );
}
export default CartButton;
