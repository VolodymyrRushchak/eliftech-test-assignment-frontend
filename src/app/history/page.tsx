"use client";
import { useState } from "react";
import OrderDetails, {
  OrderSearchDetails,
  SearchByOption,
} from "./components/orderDetails/orderDetails";
import OrdersList from "./components/ordersList/ordersList";
import { Order } from "../types/order";
import { getOrderById, getOrdersByEmailAndPhone } from "../api/orderApi";
import { useCartContext } from "../contexts/cartContext";

function HistoryPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { cart, setCart } = useCartContext();

  const fetchOrders = (
    searchBy: SearchByOption,
    orderDetails: OrderSearchDetails,
  ) => {
    let getOrders;
    if (searchBy === SearchByOption.OrderId) {
      const id = orderDetails.id.trim();
      if (!id) return;
      getOrders = () =>
        getOrderById(id).then((res) =>
          res.ok ? { ...res, data: [res.data] } : res,
        );
    } else {
      const email = orderDetails.email.trim();
      const phone = orderDetails.phone.trim();
      if (!email || !phone) return;
      getOrders = () => getOrdersByEmailAndPhone(email, phone);
    }
    if (!getOrders) return;
    setLoading(true);
    setError("");
    setOrders([]);
    getOrders()
      .then((res) => {
        if (!res.ok) throw new Error(res.error);
        setOrders(res.data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  const addToCart = (order: Order) => {
    const productsToAdd = new Map();
    order.products.forEach((p) => {
      if (typeof p.product === "string") return;
      productsToAdd.set(p.product._id, p);
    });
    const newCart = [...cart];
    newCart.forEach((cartItem) => {
      const p = productsToAdd.get(cartItem.product._id);
      if (!p) return;
      cartItem.count = p.count;
      productsToAdd.delete(p.product._id);
    });
    productsToAdd.values().forEach((p) => newCart.push(p));
    setCart(newCart);
  };

  return (
    <>
      <OrderDetails fetchOrders={fetchOrders} loading={loading} />
      <OrdersList
        orders={orders}
        addToCart={addToCart}
        error={error}
        loading={loading}
      />
    </>
  );
}

export default HistoryPage;
