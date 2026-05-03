import { Dispatch, SetStateAction } from "react";
import styles from "./paginationControl.module.css";
import { Pagination } from "@/app/api/shopsApi";

interface PaginationControlProps {
  productsPerPage: number;
  totalProductsCount: number;
  pagination: Pagination;
  changePage: () => void;
  loading: boolean;
}

function PaginationControl({
  productsPerPage,
  totalProductsCount,
  pagination,
  changePage,
  loading
}: PaginationControlProps) {
  const disableIfFirstPage = () => {
    if (!pagination.skip || loading) return styles.disabled;
    return "";
  };

  const disableIfLastPage = () => {
    if (pagination.skip + productsPerPage >= totalProductsCount || loading)
      return styles.disabled;
    return "";
  };

  const goBack = () => {
    if (!pagination.skip || loading) return;
    pagination.skip = pagination.skip - productsPerPage;
    changePage(); 
  };

  const goNext = () => {
    if (pagination.skip + productsPerPage >= totalProductsCount || loading)
      return;
    pagination.skip = pagination.skip + productsPerPage;
    changePage(); 
  };

  return (
    <div className={styles.pageControls}>
      <span onClick={goBack} className={`${styles.arrow} ${disableIfFirstPage()}`}>
        <b>{"<"}</b>
      </span>
      <span>
        {pagination.skip + 1}-{Math.min(pagination.skip + productsPerPage, totalProductsCount)} of{" "}
        {totalProductsCount}
      </span>
      <span onClick={goNext} className={`${styles.arrow} ${disableIfLastPage()}`}>
        <b>{">"}</b>
      </span>
    </div>
  );
}

export default PaginationControl;
