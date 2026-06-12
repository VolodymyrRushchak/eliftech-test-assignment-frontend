"use client";
import { useEffect, useState } from "react";
import styles from "./productsList.module.css";
import { Product } from "@/app/types/product";
import {
  getShopProducts,
  getShopProductsCount,
  ProductsFilterOptions,
  ProductsSorting,
} from "@/app/api/shopsApi";
import ProductsFilters from "./components/productsFilters/productsFilters";
import PaginationControl from "./components/paginationControl/paginationControl";
import SpinningWheel from "@/app/components/spinningWheel/spinningWheel";
import ProductCard from "./components/productCard/productCard";
import { getCurrentShopId } from "../../util";

function ProductsList() {
  const shopId = getCurrentShopId();
  if (!shopId)
    return (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div className={styles.selectShopMessage}>
          <p>What shop would you like to order from?</p>
          <p style={{ textAlign: "center" }}>👀</p>
        </div>
      </div>
    );
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState<ProductsFilterOptions>({
    categories: [],
    sorting: ProductsSorting.DontSort,
  });

  let productsPerPage = +(process.env.NEXT_PUBLIC_PRODUCTS_PER_PAGE || 10);
  if (!Number.isInteger(productsPerPage)) productsPerPage = 10;
  const [totalProductsCount, setTotalProductsCount] = useState(0);
  const [pagination, setPagination] = useState({
    skip: 0,
    take: productsPerPage,
  });

  const fetchProductsCount = () => {
    if (!shopId) return;
    getShopProductsCount(shopId, filters.categories)
      .then((res) => {
        if (!res.ok) throw new Error(res.error);
        setTotalProductsCount(res.data.count);
      })
      .catch((err) => {
        alert("Failed to load products count.");
        console.log(err);
      });
  };

  const fetchProducts = (filters?: ProductsFilterOptions) => {
    if (!shopId) {
      setError("Shop id is invalid");
      return;
    }
    setError("");
    setLoading(true);
    getShopProducts(shopId, pagination, filters)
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
    fetchProductsCount();
    fetchProducts();
  }, [shopId]);

  const equalArrays = (arr1: string[], arr2: string[]) => {
    return arr1.length === arr2.length && arr1.every((el) => arr2.includes(el));
  };

  const applyFilters = (newFilters: ProductsFilterOptions) => {
    if (!equalArrays(filters.categories, newFilters.categories)) {
      filters.categories = [...newFilters.categories];
      fetchProductsCount();
    }
    filters.sorting = newFilters.sorting;
    pagination.skip = 0;
    fetchProducts(newFilters);
  };

  const changePage = () => {
    fetchProducts(filters);
  };

  return (
    <main className={styles.productsContainer}>
      {error ? (
        <span className="error">{error}</span>
      ) : (
        <>
          <ProductsFilters applyFilters={applyFilters} loading={loading} />
          <PaginationControl
            productsPerPage={productsPerPage}
            totalProductsCount={totalProductsCount}
            pagination={pagination}
            changePage={changePage}
            loading={loading}
          />
          {loading ? (
            <SpinningWheel />
          ) : (
            <div className={styles.productsList}>
              {products.map((product) => (
                <ProductCard product={product} key={product._id} />
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default ProductsList;
