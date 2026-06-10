import { Product } from "@/app/types/product";
import styles from "./ordersList.module.css";


function OrderedProduct({
  product,
}: {
  product: { product: string | Product; count: number };
}) {
  return typeof product.product === "string" ? (
    <span className="error">Received product ID instead of object.</span>
  ) : (
    <div className={styles.product}>
      <img src={product.product.picture} alt="Product's picture" />
      <div>
        <span>{product.product.name}</span>
        <span style={{fontSize: "0.85rem"}}>Price: ${product.product.price}</span>
      </div>
      <span className={styles.productCount}><b>x{product.count}</b></span>
    </div>
  );
}

export default OrderedProduct;
