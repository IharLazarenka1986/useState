import { useState } from "react";
import styles from "./button.module.css"; 

export default function Counter() {

  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  
  const increment1 = () => setCount1(count1 + 1);
  const decrement1 = () => setCount1(count1 - 1);
  const increment2 = () => {
    if (count2 < 100) {
      setCount2(count2 + 1);
    }
  };

  const decrement2 = () => {
    if (count2 > 0) {
      setCount2(count2 - 1);
    }
  };

  return (
    <div className={styles.wrapper}>
      
      <div className={styles.counter}>
        <h1 className={styles.title}>Счётчик : {count1}</h1>
        <div className={styles.buttons}>
          <button onClick={decrement1} className={styles.btn}>-</button>
          <button onClick={increment1} className={styles.btn}>+</button>
        </div>
      </div>

      <div className={styles.counter}>
        <h1 className={styles.title}>Счётчик 0–100: {count2}</h1>
        <div className={styles.buttons}>
          <button 
            onClick={decrement2} 
            className={styles.btn} 
            disabled={count2 === 0}
          >
            -
          </button>
          <button 
            onClick={increment2} 
            className={styles.btn} 
            disabled={count2 === 100}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
