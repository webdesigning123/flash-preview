export type ProductCardSize = 'small' | 'medium' | 'large';
export type ProductCardState = 'default' | 'out-of-stock';
export type ProductCardTheme = 'light' | 'dark';

export interface ProductCardProps {
  size?: ProductCardSize;
  state?: ProductCardState;
  theme?: ProductCardTheme;
  hasImage?: boolean;
  name: string;
  price: string;
  originalPrice?: string;
  weight?: string;
  description?: string;
  skuLabel?: string;
  skuValue?: string;
  imageSrc?: string;
  imageAlt?: string;
  onAdd?: () => void;
}
