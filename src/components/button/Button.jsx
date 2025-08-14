import { useState } from "react";
import styles from "./button.module.css"; 

export default function Button() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 10);
  };

  const decrement = () => {
    setCount(count - 10);
  };

  return (
    <div className={styles.counter}>
      <h1 className={styles.title}>Счётчик: {count}</h1>
      <div className={styles.buttons}>
        <button onClick={decrement} className={styles.btn}>-</button>
        <button onClick={increment} className={styles.btn}>+</button>
      </div>
    </div>
  );
}
