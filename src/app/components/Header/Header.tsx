import Link from "next/link";
import CartButton from "./cartButton";
import styles from "./header.module.css";

function Header() {

  return (
    <header className={styles.header}>
      <Link href='/shops'><h3>Delivery App</h3></Link> 
      <CartButton/>
    </header>
  );
}

export default Header;
