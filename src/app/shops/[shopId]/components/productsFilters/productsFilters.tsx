import { ChangeEvent, useEffect, useState } from "react";
import styles from "./productsFilters.module.css";
import { useParams } from "next/navigation";
import {
  getShopById,
  ProductsFilterOptions,
  ProductsSorting,
} from "@/app/api/shopsApi";

function ProductsFilters({
  applyFilters,
  loading,
}: {
  applyFilters: (newFilters: ProductsFilterOptions) => void;
  loading: boolean;
}) {
  const { shopId } = useParams();
  const [categories, setCategories] = useState<string[]>([]);
  const [filters, setFilters] = useState<ProductsFilterOptions>({
    categories: [],
    sorting: ProductsSorting.DontSort,
  });

  useEffect(() => {
    setCategories([]);
    if (!shopId || Array.isArray(shopId)) return;
    getShopById(shopId)
      .then((res) => {
        if (!res.ok) throw new Error(res.error);
        setCategories(res.data.categories);
      })
      .catch((err) => console.log(err));
  }, [shopId]);

  const toggleCategory = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    if (checked) filters.categories.push(value);
    else
      filters.categories = filters.categories.filter(
        (category) => category !== value,
      );
  };

  const changeSortingOrder = (e: ChangeEvent<HTMLSelectElement>) => {
    filters.sorting = e.target.value as ProductsSorting;
  };

  if (!categories.length) return;

  return (
    <div className={styles.mainContainer}>
      <div className={styles.filters}>
        {categories.map((category) => (
          <div className={styles.category} key={category}>
            <input
              onChange={toggleCategory}
              type="checkbox"
              id={category}
              value={category}
            />
            <label htmlFor={category}>&nbsp;{category}</label>
          </div>
        ))}
      </div>
      <div className={styles.applyAndSort}>
        <button disabled={loading} onClick={() => applyFilters(filters)}>
          Apply
        </button>
        <select onChange={changeSortingOrder}>
          <option value={ProductsSorting.DontSort}>Don't sort</option>
          <option value={ProductsSorting.ByPriceAsc}>
            Sort by price (ascending)
          </option>
          <option value={ProductsSorting.ByPriceDesc}>
            Sort by price (descending)
          </option>
          <option value={ProductsSorting.ByName}>Sort by name</option>
        </select>
      </div>
    </div>
  );
}

export default ProductsFilters;
