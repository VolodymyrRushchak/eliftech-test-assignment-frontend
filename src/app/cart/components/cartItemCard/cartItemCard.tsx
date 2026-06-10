import { ChangeEvent } from "react";
import { CartItem, useCartContext } from "../../../contexts/cartContext";
import styles from "./cartItemCard.module.css";

function CartItemCard({ cartItem }: { cartItem: CartItem }) {
  const { cart, setCart } = useCartContext();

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

  const incrementCount = () => {
    ++cartItem.count;
    setCart([...cart]);
  };

  const decrementCount = () => {
    cartItem.count = Math.max(1, cartItem.count - 1);
    setCart([...cart]);
  };

  return (
    <div className={styles.cartItem}>
      <img src={cartItem.product.picture} alt="Product's picture" />
      <div className={styles.cartItemDetails}>
        <div className={styles.cartItemNameAndPrice}>
          <span style={{textAlign:"center", paddingRight:"14px"}}>
            <b>{cartItem.product.name}</b>
          </span>
          <span style={{ fontSize: "0.9rem" }}>
            Price: ${cartItem.product.price}
          </span>
        </div>
        <div className={styles.countInput}>
          <input
            value={cartItem.count}
            onChange={(e) => changeCount(e, cartItem)}
            type="number"
            min={1}
          />
          <div>
            <button onClick={incrementCount} className={styles.upButton}>&#9650;</button>
            <button onClick={decrementCount} className={styles.downButton}>&#9660;</button>
          </div>
        </div>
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
