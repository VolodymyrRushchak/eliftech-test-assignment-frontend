import {
  ChangeEvent,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import styles from "./productsFilters.module.css";
import { useParams } from "next/navigation";
import { getShopById } from "@/app/api/shopsApi";
import { ProductsFilterOptions } from "@/app/types/product";

function ProductsFilters({
  filters,
  setFilters,
  applyFilters,
}: {
  filters: ProductsFilterOptions;
  setFilters: Dispatch<SetStateAction<ProductsFilterOptions>>;
  applyFilters: () => void;
}) {
  const { shopId } = useParams();
  const [categories, setCategories] = useState<string[]>([]);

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
      <button onClick={applyFilters}>Apply</button>
    </div>
  );
}

export default ProductsFilters;
