import { getRequest } from "./utils";

const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL + '/shops';

export async function getShops() {
    return await getRequest(baseUrl);
}

export async function getShopProducts(shopId: string) {
    return await getRequest(`${baseUrl}/${shopId}/products`);
}