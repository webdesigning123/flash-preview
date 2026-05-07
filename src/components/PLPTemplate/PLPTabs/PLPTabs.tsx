'use client';
import { useRef } from 'react';
import styles from './PLPTabs.module.css';
import type { PLPTab } from '../PLPTemplate.types';

interface PLPTabsProps {
  tabs: PLPTab[];
  activeTab: string;
  onTabChange: (value: string) => void;
}

export function PLPTabs({ tabs, activeTab, onTabChange }: PLPTabsProps) {
  const listRef = useRef<HTMLDivElement>(null);

  return (
    <div className={styles.wrapper}>
      <div className={styles.tabList} ref={listRef} role="tablist">
        {tabs.map((tab) => {
          const isActive = tab.value === activeTab;
          return (
            <button
              key={tab.value}
              role="tab"
              aria-selected={isActive}
              className={[styles.tab, isActive ? styles['tab--active'] : ''].join(' ')}
              onClick={() => onTabChange(tab.value)}
              type="button"
            >
              <span className={styles.label}>{tab.label}</span>
              {isActive && <span className={styles.underline} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      <div className={styles.fadeRight} aria-hidden="true" />
    </div>
  );
}
