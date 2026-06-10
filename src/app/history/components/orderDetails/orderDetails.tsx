"use client";
import {
  ChangeEvent,
  SubmitEvent,
  useState,
} from "react";
import styles from "./orderDetails.module.css";

export enum SearchByOption {
  EmailAndPhone = "emailAndPhone",
  OrderId = "orderId",
}

export interface OrderSearchDetails {
  email: string;
  phone: string;
  id: string;
}

function OrderDetails({
  fetchOrders,
  loading,
}: {
  fetchOrders: (
    searchBy: SearchByOption,
    orderDetails: OrderSearchDetails,
  ) => void;
  loading: boolean;
}) {
  const [searchBy, setSearchBy] = useState(SearchByOption.EmailAndPhone);
  const [orderDetails, setOrderDetails] = useState({
    email: "",
    phone: "",
    id: "",
  });

  const changeSearchBy = (e: ChangeEvent<HTMLSelectElement>) => {
    setSearchBy(e.target.value as SearchByOption);
  };

  const changeOrderDetails = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setOrderDetails({
      ...orderDetails,
      [name]: value,
    });
  };

  const searchOrders = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetchOrders(searchBy, orderDetails);
  };

  return (
    <div className={styles.orderDetails}>
      <div>
        <div style={{ marginBottom: "1rem" }}>
          <span>Search orders by </span>
          <select onChange={changeSearchBy}>
            <option value={SearchByOption.EmailAndPhone}>
              email and phone number
            </option>
            <option value={SearchByOption.OrderId}>order ID</option>
          </select>
        </div>

        <form onSubmit={searchOrders}>
          {searchBy === SearchByOption.EmailAndPhone ? (
            <>
              <label>
                Email:
                <input
                  onChange={changeOrderDetails}
                  value={orderDetails.email}
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  required
                />
              </label>
              <label>
                Phone:
                <input
                  onChange={changeOrderDetails}
                  value={orderDetails.phone}
                  type="tel"
                  name="phone"
                  pattern="\d{3}-?\d{3}-?\d{4}"
                  title="Phone number must be in the format: 123-456-7890"
                  placeholder="123-456-7890"
                  required
                />
              </label>
            </>
          ) : (
            <>
              <label>
                Order ID:
                <input
                  onChange={changeOrderDetails}
                  value={orderDetails.id}
                  type="text"
                  name="id"
                  pattern="[0-9a-fA-F]{24}"
                  title="Order ID must be a 24-character hexadecimal number"
                  placeholder="0123456789abcdefABCDEF01"
                  required
                />
              </label>
            </>
          )}

          <button
            disabled={loading}
            style={{ marginTop: "10px" }}
            type="submit"
          >
            Search
          </button>
        </form>
      </div>
    </div>
  );
}

export default OrderDetails;
