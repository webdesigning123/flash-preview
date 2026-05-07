'use client';
import styles from './PLPFilterChips.module.css';
import type { PLPChip } from '../PLPTemplate.types';

const FilterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
);

interface PLPFilterChipsProps {
  chips: PLPChip[];
  activeChips: Set<string>;
  onChipToggle: (label: string) => void;
}

export function PLPFilterChips({ chips, activeChips, onChipToggle }: PLPFilterChipsProps) {
  return (
    <div className={styles.row}>
      <button className={styles.filterBtn} aria-label="Open filters" type="button">
        <FilterIcon />
      </button>
      {chips.map((chip) => {
        const isActive = activeChips.has(chip.label);
        return (
          <button
            key={chip.label}
            className={[styles.chip, isActive ? styles['chip--active'] : ''].join(' ')}
            onClick={() => onChipToggle(chip.label)}
            type="button"
            aria-pressed={isActive}
          >
            <span className={styles.chipLabel}>{chip.label}</span>
            {chip.isNew && <span className={styles.newBadge}>NEW</span>}
          </button>
        );
      })}
    </div>
  );
}
