export interface Product {
  _id: string;
  name: string;
  price: number;
  shop: string;
  category: string;
  picture?: string;
}

export interface ProductsFilterOptions {
  categories: string[];
  sorting: ProductsSorting;
}

export enum ProductsSorting {
  DontSort = "dont-sort",
  ByPriceAsc = "by-price-asc",
  ByPriceDesc = "by-price-desc",
  ByName = "by-name",
}
