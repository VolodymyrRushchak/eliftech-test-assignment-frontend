"use client";
import { useParams } from "next/navigation";
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import { getShopProducts } from "@/app/api/shopsApi";
import ProductCard from "./components/productCard/productCard";
import { Product } from "@/app/types/product";
import SpinningWheel from "@/app/components/spinningWheel/spinningWheel";

function Page() {
  const { shopId } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!shopId || Array.isArray(shopId)) {
      setError("shopId is invalid");
      return;
    }
    setError("");
    setLoading(true);
    getShopProducts(shopId)
      .then((res) => {
        if (!res.ok) throw new Error(res.error);
        setProducts(res.data);
      })
      .catch((err) => setError(err.message))
      .finally(() => {
        setLoading(false);
      });
  }, [shopId]);

  return (
    <main className={styles.productsContainer}>
      { loading && <SpinningWheel/> }
      {error ? (
        <span className="error">{error}</span>
      ) : (
        <div className={styles.productsList}>
          {products.map((product) => (
            <ProductCard product={product} key={product._id} />
          ))}
        </div>
      )}
    </main>
  );
}

export default Page;
