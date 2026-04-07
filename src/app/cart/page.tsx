"use client";
import { ChangeEvent, useContext, useState } from "react";
import styles from "./page.module.css";
import { CartContext, CartItem } from "../contexts/cartContext";
import Link from "next/link";
import CartItemCard from "./components/cartItemCard/cartItemCard";
import { createOrder } from "../api/orderApi";

function Page() {
  const cartContext = useContext(CartContext);
  if (!cartContext) throw new Error("Cart must be used inside CartProvider");
  const { cart, setCart } = cartContext;
  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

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
      })
      .catch((err) => setError(err.message))
      .finally(() => setSubmitting(false));
  };

  const getTotal = () => {
    return cart.reduce(
      (total, item) => total + item.product.price * item.count,
      0,
    );
  };

  if (success)
    return (
      <main className={styles.cartContainer}>
        <div
          className={styles.customerDetails}
          style={{ height: "fit-content" }}
        >
          <p style={{ textAlign: "center" }}>Your order is placed 🎉</p>
          <Link href="/shops">
            <button style={{ width: "100%" }}>Continue shopping?</button>
          </Link>
        </div>
      </main>
    );

  if (!cart.length)
    return (
      <main className={styles.cartContainer}>
        <div
          className={styles.customerDetails}
          style={{ height: "fit-content" }}
        >
          <p style={{ textAlign: "center" }}>Your cart is empty.</p>
          <Link href="/shops">
            <button style={{ width: "100%" }}>Go shopping 👜</button>
          </Link>
        </div>
      </main>
    );

  return (
    <main className={styles.cartContainer}>
      <form
        className={styles.customerDetails}
        id="customer-details"
        onSubmit={placeAnOrder}
      >
        <div className={styles.inputGroup}>
          <label htmlFor="name">Your name:</label>
          <input
            value={customerDetails.name}
            onChange={handleDetailsChange}
            name="name"
            id="name"
            required
            minLength={2}
            maxLength={50}
            placeholder="John Doe"
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="email">Your email:</label>
          <input
            value={customerDetails.email}
            onChange={handleDetailsChange}
            type="email"
            name="email"
            id="email"
            required
            placeholder="example@email.com"
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="phone">Your phone:</label>
          <input
            value={customerDetails.phone}
            onChange={handleDetailsChange}
            type="tel"
            name="phone"
            id="phone"
            placeholder="123-456-7890"
            required
            pattern="[0-9]{3}-?[0-9]{3}-?[0-9]{4}"
            title="Please enter a phone number in the format: 123-456-7890"
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="address">Your address:</label>
          <input
            value={customerDetails.address}
            onChange={handleDetailsChange}
            name="address"
            id="address"
            required
            minLength={2}
            placeholder="Wall Street 3"
          />
        </div>
      </form>

      <div className={styles.cart}>
        <div className={styles.cartItems}>
          {cart.map((cartItem) => (
            <CartItemCard cartItem={cartItem} key={cartItem.product._id} />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "5px",
            borderTop: "1px solid black",
          }}
        >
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
