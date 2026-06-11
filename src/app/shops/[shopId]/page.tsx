import { getShops } from "@/app/api/shopsApi";
import { Shop } from "@/app/types/shop";
import ProductsList from "./components/productsList/productsList";

export async function generateStaticParams() {
  const response = await getShops();
  if (!response.ok) {
    console.log(response.error);
    return [];
  }
  const shops = response.data;
  return shops.map((shop: Shop) => ({ shopId: shop._id }));
}

async function Page({ params }: { params: Promise<{ shopId: string }> }) {
  const { shopId } = await params;
  return <ProductsList shopId={shopId} />;
}

export default Page;
