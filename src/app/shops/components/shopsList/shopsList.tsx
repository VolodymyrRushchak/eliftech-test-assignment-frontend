"use client";
import { getShops } from "@/app/api/shopsApi";
import { Shop } from "@/app/types/shop";
import styles from "./shopsList.module.css";
import ShopButton from "../shopButton/shopButton";
import { useEffect, useState } from "react";
import RatingRange from "./ratingRange";

function ShopsList() {
  const [shops, setShops] = useState<Shop[]>([]);
  const [error, setError] = useState("");
  const [showShops, setShowShops] = useState(false);
  const [ratingRange, setRatingRange] = useState({ min: 1, max: 5 });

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
              <b>Select rating range:</b>
            </p>
            <RatingRange range={ratingRange} setRange={setRatingRange} />
            <p style={{ textAlign: "center", marginTop: "35px" }}>
              <b>Choose a shop:</b>
            </p>
            <div className={styles.shopsList}>
              {shops
                .filter(
                  (shop) =>
                    shop.rating &&
                    shop.rating >= ratingRange.min &&
                    shop.rating <= ratingRange.max,
                )
                .map((shop) => (
                  <ShopButton
                    hideShops={hideShops}
                    shop={shop}
                    key={shop._id}
                  />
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
      {showShops && <div onClick={hideShops} className={styles.backdrop}></div>}
    </>
  );
}

export default ShopsList;
