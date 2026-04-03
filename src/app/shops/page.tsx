import styles from "./shops.module.css";

function Page() {
  return (
    <div style={{display: 'flex', justifyContent: 'center'}}>
      <div className={styles.selectShopMessage}>
        <p>What shop would you like to order from?</p>
        <p style={{textAlign: 'center'}}>👀</p>
      </div>
    </div>
  );
}

export default Page;
