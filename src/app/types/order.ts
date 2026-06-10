import { Product } from "./product";

export interface Order {
    _id?: string;
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    products: {product: string | Product, count: number}[];
    date?: string;
}