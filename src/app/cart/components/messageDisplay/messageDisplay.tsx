import Link from "next/link";
import styles from "./messageDisplay.module.css";

function MessageDisplay({
  message,
  buttonTitle,
}: {
  message: string;
  buttonTitle: string;
}) {
  return (
    <main className={styles.main}>
      <p>{message}</p>
      <Link style={{width: "100%"}} href="/shops">
        <button style={{width: "100%"}}>{buttonTitle}</button>
      </Link>
    </main>
  );
}

export default MessageDisplay;
