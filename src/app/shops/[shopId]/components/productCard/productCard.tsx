import { Product } from "@/app/types/product";
import styles from "./productCard.module.css";
import { useCartContext } from "@/app/contexts/cartContext";
import { useState } from "react";

function ProductCard({ product }: { product: Product }) {
  const { cart, setCart } = useCartContext();

  const addToCart = () => {
    setCart([...cart, { product: product, count: 1 }]);
  };

  const removeFromCart = () => {
    setCart(cart.filter((cartItem) => cartItem.product._id !== product._id));
  };

  const alreadyInCart = cart.some((item) => item.product._id === product._id);

  return (
    <div className={styles.productCard}>
      <img
        className={styles.productPicture}
        src={product.picture}
        alt="product's picture"
      />
      <b style={{ paddingLeft: "10px" }}>{product.name}</b>
      <div className={styles.priceAndAddToCart}>
        <span className={styles.productPrice}>${product.price}</span>
        {alreadyInCart ? (
          <button onClick={removeFromCart}>
            <span className={styles.alreadyIn}>Already in the cart ✅</span>
            <span className={styles.remove}>Remove? 🗑️</span>
          </button>
        ) : (
          <button onClick={addToCart}>Add to cart</button>
        )}
      </div> 
    </div>
  );
}

export default ProductCard;
