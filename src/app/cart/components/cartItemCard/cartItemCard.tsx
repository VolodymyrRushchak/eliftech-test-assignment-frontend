import { ChangeEvent, useContext, useState } from "react";
import { CartContext, CartItem } from "../../../contexts/cartContext";
import styles from "./cartItemCard.module.css";

function CartItemCard({ cartItem }: { cartItem: CartItem }) {
  const cartContext = useContext(CartContext);
  if (!cartContext)
    throw new Error("CartItemCard must be used inside CartProvider");
  const { cart, setCart } = cartContext;

  const removeItem = (cartItem: CartItem) => {
    setCart(cart.filter((item) => item !== cartItem));
  };

  const changeCount = (
    e: ChangeEvent<HTMLInputElement>,
    cartItem: CartItem,
  ) => {
    const newCount = Math.max(1, +e.target.value);
    cartItem.count = newCount;
    setCart([...cart]);
  };

  return (
    <div className={styles.cartItem}>
      <img src={cartItem.product.picture} alt="Product's picture" />
      <div className={styles.cartItemDetails}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <span>
            <b>{cartItem.product.name}</b>
          </span>
          <span style={{ fontSize: "0.9rem" }}>
            Price: ${cartItem.product.price}
          </span>
        </div>
        <input
          value={cartItem.count}
          onChange={(e) => changeCount(e, cartItem)}
          style={{ width: "100%", textAlign: "center" }}
          type="number"
          min={1}
        />
      </div>
      <span
        onClick={() => removeItem(cartItem)}
        className={styles.removeItemButton}
      >
        <b>X</b>
      </span>
    </div>
  );
}

export default CartItemCard;
