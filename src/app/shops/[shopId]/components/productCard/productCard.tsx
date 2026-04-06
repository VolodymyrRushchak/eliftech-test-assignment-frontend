import { Product } from "@/app/types/product";
import styles from "./productCard.module.css";
import { useContext } from "react";
import { CartContext } from "@/app/contexts/cartContext";

function ProductCard({ product }: { product: Product }) {
  const cartContext = useContext(CartContext);
  if (!cartContext)
    throw new Error("ProductCard must be used inside CartProvider");
  const { cart, setCart } = cartContext;

  const addToCart = () => {
    setCart([...cart, { product: product, count: 1 }]);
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
        <span>${product.price}</span>
        {alreadyInCart ? (
          <button>Already in the cart ✅</button>
        ) : (
          <button onClick={addToCart}>Add to cart</button>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
