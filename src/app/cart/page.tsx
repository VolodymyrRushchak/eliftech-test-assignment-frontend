"use client";
import { ChangeEvent, useState } from "react";
import styles from "./page.module.css";
import { useCartContext } from "../contexts/cartContext";
import CartItemCard from "./components/cartItemCard/cartItemCard";
import { createOrder } from "../api/orderApi";
import MessageDisplay from "./components/messageDisplay/messageDisplay";
import CustomerDetails from "./components/customerDetails/customerDetails";

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
}

function Page() {
  const { cart, setCart } = useCartContext();
  const [customerDetails, setCustomerDetails] = useState<CustomerInfo>({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState<null | string>(null);

  const handleDetailsChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCustomerDetails({ ...customerDetails, [name]: value });
  };

  const placeAnOrder = (e: React.SubmitEvent) => {
    e.preventDefault();
    if (submitting || !cart.length) return;
    setSubmitting(true);
    setError("");
    const order = {
      name: customerDetails.name.trim(),
      email: customerDetails.email.trim(),
      phone: customerDetails.phone.trim(),
      address: customerDetails.address.trim(),
      products: cart.map((item) => {
        return { product: item.product._id, count: item.count };
      }),
    };
    createOrder(order)
      .then((res) => {
        if (!res.ok) throw new Error(res.error);
        setCart([]);
        setSuccess(true);
        setOrderId(res.data._id);
      })
      .catch((err) => setError(err.message))
      .finally(() => setSubmitting(false));
  };

  const getTotal = () => {
    return cart.reduce(
      (total, item) => total + item.product.price * item.count,
      0,
    ).toFixed(2);
  };

  if (success)
    return (
      <MessageDisplay
        message={`Your order is placed 🎉\nOrder ID:\n${orderId}`}
        buttonTitle="Continue shopping?"
      />
    );

  if (!cart.length)
    return (
      <MessageDisplay
        message="Your cart is empty."
        buttonTitle="Go shopping 👜"
      />
    );

  return (
    <main className={styles.cartContainer}>
      <CustomerDetails
        placeAnOrder={placeAnOrder}
        customerDetails={customerDetails}
        handleDetailsChange={handleDetailsChange}
      />

      <div className={styles.cart}>
        <div className={styles.cartItems}>
          {cart.map((cartItem) => (
            <CartItemCard cartItem={cartItem} key={cartItem.product._id} />
          ))}
        </div>
        <div className={styles.orderSummary}>
          <span>Total price: ${getTotal()}</span>
          <button disabled={submitting} type="submit" form="customer-details">
            Submit
          </button>
        </div>
        {error && <span className="error">{error}</span>}
      </div>
    </main>
  );
}

export default Page;
