import { getShops } from "@/app/api/shopsApi";
import { Shop } from "@/app/types/shop";
import styles from "./shopsList.module.css";
import ShopButton from "../shopButton/shopButton";

async function ShopsList() {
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
    <aside className={styles.shops}>
      {error ? (
        <span className="error">{error}</span>
      ) : (
        <>
          <p style={{ textAlign: "center" }}>
            <b>Choose a shop:</b>
          </p>
          <div className={styles.shopsList}>
            {shops.map((shop) => (
              <ShopButton shop={shop} key={shop._id} />
            ))}
          </div>
        </>
      )}
    </aside>
  );
}

export default ShopsList;
