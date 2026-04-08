import { ProductsFilterOptions } from "../types/product";
import { getRequest } from "./utils";

const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL + '/shops';

export async function getShops() {
    return await getRequest(baseUrl);
}

export async function getShopById(id: string){
    return await getRequest(baseUrl + '/' + id);
}

export async function getShopProducts(shopId: string, filters?: ProductsFilterOptions) {
    let url = `${baseUrl}/${shopId}/products`;
    if (filters) {
        const params = new URLSearchParams();
        filters.categories.forEach((category) => params.append("categories", category));
        url += "?" + params.toString();
    }
    return await getRequest(url);
}