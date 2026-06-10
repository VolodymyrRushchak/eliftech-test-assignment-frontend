import Link from "next/link";
import CartButton from "./cartButton";
import styles from "./header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <Link href="/shops">
        <h3>Delivery App</h3>
      </Link>
      <CartButton />
      <Link title="Orders history" className={styles.historyLink} href="/history">
        <img src="/history.png" alt="Orders history" />
      </Link>
    </header>
  );
}

export default Header;
