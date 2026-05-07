'use client';
import React, { useState } from 'react';
import styles from './ProductCard.module.css';
import type { ProductCardProps } from './ProductCard.types';
import { squirclePaths, squircleRawPaths, squircleDimensions } from '@/lib/squircle';

// Used on ADD button (thin stroked +)
const PlusIconStroked = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// Used inside stepper (filled, matching Figma design)
const PlusIconFilled = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M11 3C11 2.44772 10.5523 2 10 2C9.44771 2 9 2.44772 9 3V9H3C2.44772 9 2 9.44771 2 10C2 10.5523 2.44772 11 3 11H9V17C9 17.5523 9.44771 18 10 18C10.5523 18 11 17.5523 11 17V11H17C17.5523 11 18 10.5523 18 10C18 9.44771 17.5523 9 17 9H11V3Z" />
  </svg>
);

const MinusIconFilled = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M16.665 10C16.665 10.6434 16.1434 11.165 15.5 11.165H4.5C3.8566 11.165 3.335 10.6434 3.335 10C3.335 9.3566 3.8566 8.835 4.5 8.835H15.5C16.1434 8.835 16.665 9.3566 16.665 10Z" />
  </svg>
);

const AdTag = () => (
  <svg
    width="18" height="8" viewBox="0 0 18 8" fill="none"
    style={{ position: 'absolute', bottom: 8, left: 8, pointerEvents: 'none' }}
    aria-hidden="true"
  >
    <g opacity="0.5">
      <path d="M5.0021 8H6.66151L4.29775 0H2.36376L0 8H1.65941L2.02949 6.57271H4.63202L5.0021 8ZM3.33076 1.42729L4.30969 5.16942H2.35182L3.33076 1.42729Z" fill="#02060C" fillOpacity="0.1"/>
      <path d="M6.97121 8H9.53792C11.7465 8 13 6.35682 13 4.006C13 1.65517 11.7346 0 9.53792 0H6.97121V8ZM8.57093 6.58471V1.41529H9.53792C10.7437 1.41529 11.3645 2.42279 11.3645 4.006C11.3645 5.52924 10.7198 6.58471 9.53792 6.58471H8.57093Z" fill="#02060C" fillOpacity="0.1"/>
    </g>
    <rect opacity="0.5" x="15" width="2" height="8" fill="#02060C" fillOpacity="0.1"/>
  </svg>
);

function SquircleBorder({ pathKey, stroke, borderWidth }: {
  pathKey: keyof typeof squircleRawPaths;
  stroke: string;
  borderWidth: number;
}) {
  const { w, h } = squircleDimensions[pathKey];
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} aria-hidden="true">
      <path d={squircleRawPaths[pathKey]} fill="none" stroke={stroke} strokeWidth={borderWidth * 2} />
    </svg>
  );
}

export function ProductCard({
  size = 'large',
  state = 'default',
  theme = 'light',
  hasImage = true,
  name,
  price,
  originalPrice,
  weight,
  description,
  skuLabel,
  skuValue,
  imageSrc,
  imageAlt,
  onAdd,
}: ProductCardProps) {
  const [qty, setQty] = useState(0);

  const isOos = state === 'out-of-stock';
  const isDark = theme === 'dark';
  const isLarge = size === 'large';
  const showStepper = qty > 0 && !isOos;

  const imagePathKey = size === 'medium' ? 'imageMedium' : size === 'small' ? 'imageSmall' : 'imageLarge';
  const btnPathKey   = isLarge ? 'btnLarge'    : size === 'medium' ? 'btnMedium'    : 'btnSmall';
  // Large card stepper uses medium dimensions (88×36) to match the ADD button footprint
  const stepPathKey  = size === 'small' ? 'stepperSmall' : 'stepperMedium';

  const iconSize = size === 'large' ? 20 : size === 'medium' ? 20 : 16;

  const cardClasses = [
    styles.card,
    size === 'medium' ? styles['card--medium'] : null,
    size === 'small'  ? styles['card--small']  : null,
    isDark            ? styles['card--dark']   : null,
  ].filter(Boolean).join(' ');

  const imageAreaClasses = [
    styles.imageArea,
    size === 'medium' ? styles['imageArea--medium'] : null,
    size === 'small'  ? styles['imageArea--small']  : null,
  ].filter(Boolean).join(' ');

  const addButtonClasses = [
    styles.addButton,
    isLarge          ? styles['addButton--large']  : null,
    size === 'medium' ? styles['addButton--medium'] : null,
    size === 'small'  ? styles['addButton--small']  : null,
    isOos             ? styles['addButton--oos']    : null,
  ].filter(Boolean).join(' ');

  const stepperClasses = [
    styles.stepper,
    isLarge           ? styles['stepper--large']   : null,
    size === 'medium' ? styles['stepper--medium']  : null,
    size === 'small'  ? styles['stepper--small']   : null,
  ].filter(Boolean).join(' ');

  const handleAdd = () => {
    setQty(1);
    onAdd?.();
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQty(q => q + 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQty(q => Math.max(0, q - 1));
  };

  return (
    <div className={cardClasses} data-theme={isDark ? 'dark' : undefined}>
      {hasImage && (
        <div className={imageAreaClasses} style={{ clipPath: squirclePaths[imagePathKey] }}>
          {imageSrc ? (
            <img src={imageSrc} alt={imageAlt ?? name} className={styles.productImage} />
          ) : (
            <div className={styles.imagePlaceholder} aria-hidden="true" />
          )}
          {(!showStepper || isLarge) && <AdTag />}
          <SquircleBorder pathKey={imagePathKey} stroke="var(--color-border-quaternary)" borderWidth={1} />

          {showStepper ? (
            <div
              className={stepperClasses}
              style={{ clipPath: squirclePaths[stepPathKey] }}
            >
              <button
                className={styles.stepperBtn}
                onClick={handleDecrement}
                aria-label="Remove one"
                type="button"
              >
                <MinusIconFilled size={iconSize} />
              </button>
              <span className={styles.stepperCount}>{qty}</span>
              <button
                className={styles.stepperBtn}
                onClick={handleIncrement}
                aria-label="Add one more"
                type="button"
              >
                <PlusIconFilled size={iconSize} />
              </button>
            </div>
          ) : (
            <button
              className={addButtonClasses}
              style={{ clipPath: squirclePaths[btnPathKey] }}
              onClick={isOos ? undefined : handleAdd}
              disabled={isOos}
              aria-label={isOos ? 'Out of stock' : `Add ${name} to cart`}
              type="button"
            >
              {isLarge ? <span>ADD</span> : <PlusIconStroked size={size === 'small' ? 12 : 14} />}
              <SquircleBorder
                pathKey={btnPathKey}
                stroke={
                  isOos
                    ? (isLarge
                        ? (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(2,6,12,0.10)')
                        : 'var(--color-icon-disabled)')
                    : 'var(--color-border-accent-primary)'
                }
                borderWidth={1}
              />
            </button>
          )}
        </div>
      )}

      <div className={styles.textBlock}>
        <div className={styles.pricing}>
          <p className={styles.name}>{price}</p>
          {originalPrice && <p className={styles.originalPrice}>{originalPrice}</p>}
        </div>
        {weight && <p className={styles.weight}>{weight}</p>}
        <p className={styles.productTitle}>{name}</p>
        {description && <p className={styles.description}>{description}</p>}
        {(skuLabel || skuValue) && (
          <div className={styles.skuInfo}>
            {skuLabel && <p className={styles.skuLabel}>{skuLabel}</p>}
            {skuValue && <p className={styles.skuValue}>{skuValue}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
