'use client';
import styles from './StatusBar.module.css';

const SignalBars = () => (
  <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor" aria-hidden="true">
    <rect x="0" y="8" width="3" height="4" rx="1" opacity="0.35" />
    <rect x="4.5" y="5.5" width="3" height="6.5" rx="1" opacity="0.35" />
    <rect x="9" y="3" width="3" height="9" rx="1" />
    <rect x="13.5" y="0" width="3" height="12" rx="1" />
  </svg>
);

const WifiIcon = () => (
  <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor" aria-hidden="true">
    <path d="M8 9.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" />
    <path d="M8 6c1.38 0 2.63.56 3.54 1.46L13 6c-1.29-1.29-3.07-2.09-5-2.09S3.29 4.71 2 6l1.46 1.46A5.01 5.01 0 0 1 8 6Z" />
    <path d="M8 2.5C10.76 2.5 13.25 3.6 15.07 5.43L16 4.5A10.47 10.47 0 0 0 8 1C5.1 1 2.46 2.1.5 3.95L1.43 4.9A9.47 9.47 0 0 1 8 2.5Z" opacity="0.35" />
  </svg>
);

const BatteryIcon = () => (
  <svg width="25" height="12" viewBox="0 0 25 12" fill="currentColor" aria-hidden="true">
    <rect x="0" y="0.5" width="21" height="11" rx="3.5" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.35" />
    <rect x="1" y="1.5" width="18" height="9" rx="2.5" />
    <path d="M22 4v4c.83-.37 1.5-1.13 1.5-2S22.83 4.37 22 4Z" opacity="0.4" />
  </svg>
);

export function StatusBar() {
  return (
    <div className={styles.statusBar}>
      <span className={styles.time}>9:41</span>
      <div className={styles.icons}>
        <SignalBars />
        <WifiIcon />
        <BatteryIcon />
      </div>
    </div>
  );
}
