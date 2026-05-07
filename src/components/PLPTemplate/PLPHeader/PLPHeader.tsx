'use client';
import styles from './PLPHeader.module.css';

const ChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
    <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

interface PLPHeaderProps {
  categoryName: string;
  itemCount: number;
  onBack?: () => void;
}

export function PLPHeader({ categoryName, itemCount, onBack }: PLPHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <button className={styles.iconBtn} onClick={onBack} aria-label="Go back" type="button">
          <ChevronLeft />
        </button>
        <div className={styles.titles}>
          <span className={styles.categoryName}>{categoryName}</span>
          <span className={styles.itemCount}>{itemCount} items</span>
        </div>
      </div>
      <button className={styles.iconBtn} aria-label="Search" type="button">
        <SearchIcon />
      </button>
    </div>
  );
}
