"use client";
import { getShops } from "@/app/api/shopsApi";
import { Shop } from "@/app/types/shop";
import styles from "./shopsList.module.css";
import ShopButton from "../shopButton/shopButton";
import { useEffect, useState } from "react";

function ShopsList() {
  const [shops, setShops] = useState<Shop[]>([]);
  const [error, setError] = useState("");
  const [showShops, setShowShops] = useState(false);

  useEffect(() => {
    getShops()
      .then((res) => {
        if (!res.ok) throw new Error(res.error);
        setShops(res.data);
      })
      .catch((err) => setError(err.message));
  }, []);

  const hideShops = () => setShowShops(false);

  return (
    <>
      <aside className={`${styles.shops} ${showShops ? styles.open : ""}`}>
        {error ? (
          <span className="error">{error}</span>
        ) : (
          <div className={styles.shopsContent}>
            <p style={{ textAlign: "center" }}>
              <b>Choose a shop:</b>
            </p>
            <div className={styles.shopsList}>
              {shops.map((shop) => (
                <ShopButton hideShops={hideShops} shop={shop} key={shop._id} />
              ))}
            </div>
          </div>
        )}
        <img
          onClick={() => setShowShops(!showShops)}
          className={styles.toggleShopsList}
          src="/burger-menu.svg"
          alt="toggle view all shops"
        />
      </aside>
      { showShops && <div onClick={hideShops} className={styles.backdrop}></div>}
    </>
  );
}

export default ShopsList;
