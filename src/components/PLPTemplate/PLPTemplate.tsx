'use client';
import { useState } from 'react';
import styles from './PLPTemplate.module.css';
import type { PLPTemplateProps } from './PLPTemplate.types';
import { StatusBar } from './StatusBar/StatusBar';
import { PLPHeader } from './PLPHeader/PLPHeader';
import { PLPTabs } from './PLPTabs/PLPTabs';
import { PLPFilterChips } from './PLPFilterChips/PLPFilterChips';

export function PLPTemplate({
  categoryName,
  itemCount,
  tabs,
  chips,
  defaultTab,
  theme = 'light',
  onBack,
  children,
}: PLPTemplateProps) {
  const [activeTab, setActiveTab] = useState(defaultTab ?? tabs[0]?.value ?? '');
  const [activeChips, setActiveChips] = useState<Set<string>>(new Set());

  const handleChipToggle = (label: string) => {
    setActiveChips(prev => {
      const next = new Set(prev);
      next.has(label) ? next.delete(label) : next.add(label);
      return next;
    });
  };

  return (
    <div className={styles.shell} data-theme={theme === 'dark' ? 'dark' : undefined}>
      <div className={styles.stickyHeader}>
        <StatusBar />
        <PLPHeader categoryName={categoryName} itemCount={itemCount} onBack={onBack} />
        <PLPTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        <PLPFilterChips chips={chips} activeChips={activeChips} onChipToggle={handleChipToggle} />
      </div>
      <div className={styles.slot}>
        {children}
      </div>
    </div>
  );
}
