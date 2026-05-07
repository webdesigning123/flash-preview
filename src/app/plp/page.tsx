'use client';
import { useState } from 'react';
import { PLPTemplate } from '@/components/PLPTemplate';
import { ProductCard } from '@/components/ProductCard';

const TABS = [
  { label: 'All', value: 'all' },
  { label: 'Seasonal', value: 'seasonal' },
  { label: 'Organic', value: 'organic' },
  { label: 'Exotic', value: 'exotic' },
  { label: 'Imported', value: 'imported' },
];

const CHIPS = [
  { label: 'Bought Earlier' },
  { label: 'Organic', isNew: true },
  { label: 'Seasonal', isNew: true },
  { label: 'Import', isNew: true },
];

const PRODUCTS = [
  { name: 'Alphonso Mango',  price: 'dhm 85',  originalPrice: '100', weight: '500g',  state: 'default' as const },
  { name: 'Watermelon',      price: 'dhm 45',  originalPrice: undefined, weight: '1 kg',   state: 'default' as const },
  { name: 'Strawberry',      price: 'dhm 120', originalPrice: '150', weight: '250g',  state: 'default' as const },
  { name: 'Banana',          price: 'dhm 30',  originalPrice: undefined, weight: '6 pcs',  state: 'default' as const },
  { name: 'Dragon Fruit',    price: 'dhm 95',  originalPrice: '115', weight: '400g',  state: 'default' as const },
  { name: 'Kiwi',            price: 'dhm 60',  originalPrice: undefined, weight: '4 pcs',  state: 'out-of-stock' as const },
  { name: 'Papaya',          price: 'dhm 35',  originalPrice: '45',  weight: '800g',  state: 'default' as const },
  { name: 'Blueberry',       price: 'dhm 140', originalPrice: '160', weight: '125g',  state: 'default' as const },
  { name: 'Pomegranate',     price: 'dhm 55',  originalPrice: undefined, weight: '500g',  state: 'default' as const },
  { name: 'Guava',           price: 'dhm 25',  originalPrice: undefined, weight: '500g',  state: 'default' as const },
  { name: 'Pineapple',       price: 'dhm 65',  originalPrice: '80',  weight: '1 pc',  state: 'out-of-stock' as const },
  { name: 'Litchi',          price: 'dhm 90',  originalPrice: '110', weight: '300g',  state: 'default' as const },
  { name: 'Cherry',          price: 'dhm 200', originalPrice: undefined, weight: '200g',  state: 'default' as const },
  { name: 'Coconut',         price: 'dhm 40',  originalPrice: undefined, weight: '1 pc',  state: 'out-of-stock' as const },
  { name: 'Passion Fruit',   price: 'dhm 110', originalPrice: '130', weight: '3 pcs', state: 'default' as const },
  { name: 'Green Grapes',    price: 'dhm 75',  originalPrice: undefined, weight: '500g',  state: 'default' as const },
];

export default function PLPPage() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <main style={{ minHeight: '100vh', background: '#888', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px 16px', gap: '16px' }}>
      <button
        onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
        style={{ padding: '8px 20px', borderRadius: '8px', border: 'none', background: theme === 'dark' ? '#fff' : '#02060c', color: theme === 'dark' ? '#02060c' : '#fff', fontWeight: 600, cursor: 'pointer', fontSize: '14px' }}
      >
        {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
      </button>

      <PLPTemplate
        categoryName="Fruits"
        itemCount={16}
        tabs={TABS}
        chips={CHIPS}
        defaultTab="all"
        theme={theme}
      >
        {PRODUCTS.map((p) => (
          <ProductCard
            key={p.name}
            size="large"
            state={p.state}
            theme={theme}
            hasImage
            name={p.name}
            price={p.price}
            originalPrice={p.originalPrice}
            weight={p.weight}
          />
        ))}
      </PLPTemplate>
    </main>
  );
}
