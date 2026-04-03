import { getShops } from "../api/shopsApi";
import styles from "./shops.module.css";
import { Shop } from "../types/shop";
import Link from "next/link";
import ShopButton from "./components/shopButton";

export default async function ShopsLayout({ children }: { children: React.ReactNode,  }) {
  let shops: Shop[] = [];
  let error: string = "";
  try {
    const response = await getShops();
    if (response.ok) {
      shops = response.data;
    } else {
      error = response.error;
    }
  } catch (err: any) {
    console.log(err);
    error = err.message;
  }

  return (
    <div className={styles.page}>
      <aside className={styles.shops}>
        {error ? (
          <span className="error">{error}</span>
        ) : (
          <>
            <p style={{ textAlign: "center" }}>
              <b>Choose a shop:</b>
            </p>
            <div className={styles.shopsList}>
              {shops.map((shop) => <ShopButton shop={shop} key={shop._id}/>)}
            </div>
          </>
        )}
      </aside> 
      <div className={styles.products}>
        {children}
      </div>
    </div>
  );
}
