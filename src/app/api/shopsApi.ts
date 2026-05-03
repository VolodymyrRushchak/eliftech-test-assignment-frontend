import { getRequest } from "./utils";

const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL + "/shops";

export async function getShops() {
  return await getRequest(baseUrl);
}

export async function getShopById(id: string) {
  return await getRequest(baseUrl + "/" + id);
}

export interface Pagination {
  skip: number; 
  take: number;
}

export enum ProductsSorting {
  DontSort = "dont-sort",
  ByPriceAsc = "by-price-asc",
  ByPriceDesc = "by-price-desc",
  ByName = "by-name",
}

export interface ProductsFilterOptions {
  categories: string[];
  sorting: ProductsSorting;
}

export async function getShopProducts(
  shopId: string,
  pagination: Pagination,
  filters?: ProductsFilterOptions,
) {
  let url = `${baseUrl}/${shopId}/products`;
  const params = new URLSearchParams();
  params.append("skip", pagination.skip.toString());
  params.append("take", pagination.take.toString());
  if (filters) {
    filters.categories.forEach((category) =>
      params.append("categories", category),
    );
    if (filters.sorting !== ProductsSorting.DontSort)
      params.append("sort", filters.sorting);
  }
  url += "?" + params.toString();
  return await getRequest(url);
}

export async function getShopProductsCount(id: string, categories?: string[]) {
  let url = baseUrl + `/${id}/product-count`;
  if (categories && categories.length) {
    const queryParams = new URLSearchParams();
    categories.forEach((category) => queryParams.append("categories", category));
    url += "?" + queryParams.toString();
  } 
  return await getRequest(url);
}
