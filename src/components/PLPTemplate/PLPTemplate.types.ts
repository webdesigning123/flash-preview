export interface PLPTab {
  label: string;
  value: string;
}

export interface PLPChip {
  label: string;
  isNew?: boolean;
}

export interface PLPTemplateProps {
  categoryName: string;
  itemCount: number;
  tabs: PLPTab[];
  chips: PLPChip[];
  defaultTab?: string;
  theme?: 'light' | 'dark';
  onBack?: () => void;
  children: React.ReactNode;
}
