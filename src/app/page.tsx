import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <span style={{color: "var(--text-secondary)"}}>hi</span> 
      <button>Click</button>
    </div>
  );
}
