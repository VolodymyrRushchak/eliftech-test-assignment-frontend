"use client";
import { Shop } from "@/app/types/shop";
import Link from "next/link";
import styles from "./shopButton.module.css";
import { getCurrentShopId } from "../../util";

function ShopButton({
  shop,
  hideShops,
}: {
  shop: Shop;
  hideShops: () => void;
}) {
  const shopId = getCurrentShopId();
  const highlightIfSelected =
    shopId === shop._id ? { backgroundColor: "var(--button-primary)" } : {};

  return (
    <Link href={`/shops/${shop._id}`} key={shop._id}>
      <div
        onClick={hideShops}
        className={styles.shop}
        style={highlightIfSelected}
      >
        {shop.name}&nbsp;
        <span>
          <span className={styles.shopRating}>
            {shop.rating}
            <span style={{ fontSize: "0.6rem" }}>⭐</span>
          </span>
        </span>
      </div>
    </Link>
  );
}

export default ShopButton;
