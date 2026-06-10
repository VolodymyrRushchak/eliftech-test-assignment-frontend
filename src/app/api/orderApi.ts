import { Order } from "../types/order";
import { getRequest, postRequest } from "./utils";

const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL + "/orders";

export async function createOrder(order: Order) {
  return await postRequest(baseUrl, order);
}

export async function getOrderById(id: string) {
  return await getRequest(baseUrl + "/" + id);
}

export async function getOrdersByEmailAndPhone(email: string, phone: string) {
  const params = new URLSearchParams();
  params.append("email", email);
  params.append("phone", phone);
  const url = baseUrl + "?" + params.toString();
  return getRequest(url);
}
