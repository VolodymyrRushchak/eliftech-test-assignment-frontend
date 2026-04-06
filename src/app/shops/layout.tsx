import ShopsList from "./components/shopsList/shopsList";
import styles from "./shops.module.css";

export default async function ShopsLayout({ children }: { children: React.ReactNode,  }) {
  return (
    <div className={styles.page}>
      <ShopsList />
      <div className={styles.products}>
        {children}
      </div>
    </div>
  );
}
