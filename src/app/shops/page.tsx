import ProductsList from "./components/productsList/productsList";
import ShopsList from "./components/shopsList/shopsList";
import styles from "./page.module.css";

export default async function ShopsLayout() {
  return (
    <div className={styles.page}>
      <ShopsList />
      <div className={styles.products}>
        <ProductsList />
      </div>
    </div>
  );
}
