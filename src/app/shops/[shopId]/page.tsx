"use client";
import { useParams } from "next/navigation";
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import { getShopProducts } from "@/app/api/shopsApi";
import ProductCard from "./components/productCard/productCard";
import {
  Product,
  ProductsFilterOptions,
  ProductsSorting,
} from "@/app/types/product";
import SpinningWheel from "@/app/components/spinningWheel/spinningWheel";
import ProductsFilters from "./components/productsFilters/productsFilters";

function Page() {
  const { shopId } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState<ProductsFilterOptions>({
    categories: [],
    sorting: ProductsSorting.DontSort,
  });

  const fetchProducts = (filters?: ProductsFilterOptions) => {
    if (!shopId || Array.isArray(shopId)) {
      setError("shopId is invalid"); 
      return;
    }
    setError("");
    setLoading(true);
    getShopProducts(shopId, filters)
      .then((res) => {
        if (!res.ok) throw new Error(res.error);
        setProducts(res.data);
      })
      .catch((err) => setError(err.message))
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, [shopId]);

  const applyFilters = () => {
    fetchProducts(filters);
  };

  return (
    <main className={styles.productsContainer}>
      {error ? (
        <span className="error">{error}</span>
      ) : (
        <>
          <ProductsFilters
            filters={filters}
            setFilters={setFilters}
            applyFilters={applyFilters}
          />
          {loading && <SpinningWheel />}
          <div className={styles.productsList}>
            {products.map((product) => (
              <ProductCard product={product} key={product._id} />
            ))}
          </div>
        </>
      )}
    </main>
  );
}

export default Page;
