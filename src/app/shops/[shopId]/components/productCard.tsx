import { Product } from "@/app/types/product";
import styles from "./productCard.module.css";

function ProductCard({ product }: { product: Product }) {
  return (
    <div className={styles.productCard}>
      <img
        className={styles.productPicture}
        src={product.picture}
        alt="product's picture"
      />
      <b style={{paddingLeft:'10px'}}>{product.name}</b>
      <div className={styles.priceAndAddToCart}>
        <span>${product.price}</span>
        <button>Add to cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
