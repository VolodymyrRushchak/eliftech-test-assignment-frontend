import { ChangeEvent, Dispatch, SetStateAction, useRef } from "react";
import styles from "./ratingRange.module.css";

function RatingRange({
  range,
  setRange,
}: {
  range: { min: number; max: number };
  setRange: Dispatch<
    SetStateAction<{
      min: number;
      max: number;
    }>
  >;
}) {
  const setMinimum = (e: ChangeEvent<HTMLInputElement>) => {
    let newMin = Math.min(+e.target.value, range.max);
    setRange({ min: newMin, max: range.max });
  };

  const setMaximum = (e: ChangeEvent<HTMLInputElement>) => {
    let newMax = Math.max(+e.target.value, range.min);
    setRange({ max: newMax, min: range.min });
  };

  return (
    <div className={styles.rangeContainer}>
      <div
        className={styles.selectedRange}
        style={{ 
          left: `${(range.min - 1) / 4 * 100}%`,
          width: `${(range.max - range.min) / 4 * 100}%`
        }}
      ></div>
      <div className={styles.ticks}>
        <span className={styles.tick}></span>
        <span className={styles.tick}></span>
        <span className={styles.tick}></span>
        <span className={styles.tick}></span>
        <span className={styles.tick}></span>
      </div>
      <input
        value={range.min}
        onChange={setMinimum}
        type="range"
        min={1}
        max={5}
        step={1}
      />
      <input
        value={range.max}
        onChange={setMaximum}
        type="range"
        min={1}
        max={5}
        step={1}
        className={styles.max}
      />
      <div className={styles.labels}>
        <span>1⭐</span>
        <span>2⭐</span>
        <span>3⭐</span>
        <span>4⭐</span>
        <span>5⭐</span>
      </div>
    </div>
  );
}

export default RatingRange;
