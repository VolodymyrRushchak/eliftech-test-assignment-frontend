import { Order } from "../types/order";
import { postRequest } from "./utils";

const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL + '/orders';

export async function createOrder(order: Order) {
    return await postRequest(baseUrl, order);
}