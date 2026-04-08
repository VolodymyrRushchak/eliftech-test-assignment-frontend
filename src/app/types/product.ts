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
}