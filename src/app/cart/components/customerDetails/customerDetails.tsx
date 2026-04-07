import { ChangeEvent } from "react";
import { CustomerInfo } from "../../page";
import styles from "./customerDetails.module.css";

function CustomerDetails({
  placeAnOrder,
  customerDetails,
  handleDetailsChange,
}: {
  placeAnOrder: (e: React.SubmitEvent) => void,
  customerDetails: CustomerInfo,
  handleDetailsChange: (e: ChangeEvent<HTMLInputElement>) => void
}) {
  return (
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
  );
}

export default CustomerDetails;
