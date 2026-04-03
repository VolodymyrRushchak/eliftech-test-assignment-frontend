export interface Order {
    _id?: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    products: {product: string, count: number}[];
    date?: string;
}