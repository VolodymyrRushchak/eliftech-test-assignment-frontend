import styles from "./page.module.css";

async function Page({ params }: { params: Promise<{ shopId: string }> }) {
  const { shopId } = await params;
  
  return <div>Page</div>;
}

export default Page;
