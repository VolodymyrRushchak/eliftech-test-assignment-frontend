import { Order } from "@/app/types/order";
import styles from "./ordersList.module.css";
import SpinningWheel from "@/app/components/spinningWheel/spinningWheel";
import OrderedProduct from "./orderedProduct";
import { useCartContext } from "@/app/contexts/cartContext";

function OrdersList({
  orders,
  addToCart,
  error,
  loading,
}: {
  orders: Order[];
  addToCart: (order: Order) => void;
  error: string;
  loading: boolean;
}) {
  const { cart, setCart } = useCartContext();

  const isInCart = (order: Order) => {
    const productCount = new Map();
    order.products.forEach((p) => {
      if (typeof p.product === "string") return;
      productCount.set(p.product._id, p.count);
    });
    for (const cartItem of cart) {
      const id = cartItem.product._id;
      const count = productCount.get(id) ?? 0;
      if (count > cartItem.count) return false;
      productCount.delete(id);
    }
    return !productCount.size;
  };

  const totalPrice = (order: Order) => {
    return order.products
      .reduce(
        (total, p) =>
          typeof p.product === "string"
            ? total
            : total + p.product.price * p.count,
        0,
      )
      .toFixed(2);
  };

  if (loading) return <SpinningWheel />;
  if (error)
    return (
      <div className={styles.ordersList}>
        <span className="error">{error}</span>
      </div>
    );
  if (!orders.length)
    return (
      <div className={styles.ordersList}>
        <span>No orders to display.</span>
      </div>
    );
  return (
    <div className={styles.ordersList}>
      {orders.map((order, idx) => (
        <div style={{width: "100%"}} key={order._id}>
          {!idx || orders[idx - 1].date?.slice(0, 10) !== order.date?.slice(0, 10) ? (
            <div className={styles.date}>
              <div></div>
              {new Date(order.date ?? 0).toLocaleDateString()}
              <div></div>
            </div>
          ) : (
            <></>
          )}
          <div className={styles.order}>
            <div className={styles.products}>
              {order.products.map((product) => (
                <OrderedProduct
                  product={product}
                  key={
                    typeof product.product === "string"
                      ? product.product
                      : product.product._id
                  }
                />
              ))}
            </div>
            <div className={styles.orderBottom}>
              <span>Total price: ${totalPrice(order)}</span>
              {isInCart(order) ? (
                <span style={{ whiteSpace: "nowrap" }}>
                  Already in the cart ✅
                </span>
              ) : (
                <button onClick={() => addToCart(order)}>Reorder</button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default OrdersList;
