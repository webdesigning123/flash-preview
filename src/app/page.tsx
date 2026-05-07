'use client';

import { useState } from 'react';
import { ProductCard } from '@/components/ProductCard';
import type { ProductCardSize, ProductCardState, ProductCardTheme } from '@/components/ProductCard';

type SegmentedOption<T extends string> = {
  label: string;
  value: T;
};

function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex rounded-md border border-zinc-200 overflow-hidden text-sm">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`flex-1 px-3 py-1.5 font-medium transition-colors ${
            value === opt.value
              ? 'bg-zinc-900 text-white'
              : 'bg-white text-zinc-600 hover:bg-zinc-50'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function ControlRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-zinc-400 uppercase tracking-wide">{label}</span>
      {children}
    </div>
  );
}

const ALL_SIZES: ProductCardSize[] = ['large', 'medium', 'small'];
const ALL_STATES: ProductCardState[] = ['default', 'out-of-stock'];
const ALL_THEMES: ProductCardTheme[] = ['light', 'dark'];

export default function PlaygroundPage() {
  const [size, setSize] = useState<ProductCardSize>('large');
  const [state, setState] = useState<ProductCardState>('default');
  const [theme, setTheme] = useState<ProductCardTheme>('light');
  const [hasImage, setHasImage] = useState(true);
  const [name, setName] = useState('Organic Pure Harvest Strawberries');
  const [price, setPrice] = useState('₿ 18.23');
  const [originalPrice, setOriginalPrice] = useState('8.23');
  const [weight, setWeight] = useState('210g');
  const [description, setDescription] = useState('Hand picked at peak ripeness');
  const [skuLabel, setSkuLabel] = useState('');
  const [skuValue, setSkuValue] = useState('');

  const isDark = theme === 'dark';

  const cardProps = {
    name,
    price,
    originalPrice: originalPrice || undefined,
    weight: weight || undefined,
    description: description || undefined,
    skuLabel: skuLabel || undefined,
    skuValue: skuValue || undefined,
    hasImage,
  };

  return (
    <div className="min-h-screen flex bg-zinc-50">
      {/* Controls panel */}
      <aside className="w-72 min-h-screen bg-white border-r border-zinc-200 flex flex-col gap-0">
        <div className="px-5 py-4 border-b border-zinc-100">
          <h1 className="text-sm font-semibold text-zinc-900">Flash Design System</h1>
          <p className="text-xs text-zinc-400 mt-0.5">ProductCard playground</p>
        </div>

        <div className="flex flex-col gap-5 px-5 py-5 overflow-y-auto flex-1">
          <ControlRow label="Size">
            <SegmentedControl<ProductCardSize>
              options={[
                { label: 'Small', value: 'small' },
                { label: 'Medium', value: 'medium' },
                { label: 'Large', value: 'large' },
              ]}
              value={size}
              onChange={setSize}
            />
          </ControlRow>

          <ControlRow label="State">
            <SegmentedControl<ProductCardState>
              options={[
                { label: 'Default', value: 'default' },
                { label: 'Out of stock', value: 'out-of-stock' },
              ]}
              value={state}
              onChange={setState}
            />
          </ControlRow>

          <ControlRow label="Theme">
            <SegmentedControl<ProductCardTheme>
              options={[
                { label: 'Light', value: 'light' },
                { label: 'Dark', value: 'dark' },
              ]}
              value={theme}
              onChange={setTheme}
            />
          </ControlRow>

          <ControlRow label="Has Image">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hasImage}
                onChange={(e) => setHasImage(e.target.checked)}
                className="w-4 h-4 rounded border-zinc-300 accent-zinc-900"
              />
              <span className="text-sm text-zinc-600">Show image area</span>
            </label>
          </ControlRow>

          <div className="border-t border-zinc-100 pt-4 flex flex-col gap-4">
            <ControlRow label="Product Name">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-sm border border-zinc-200 rounded-md px-3 py-2 text-zinc-800 outline-none focus:border-zinc-400"
              />
            </ControlRow>

            <ControlRow label="Price">
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full text-sm border border-zinc-200 rounded-md px-3 py-2 text-zinc-800 outline-none focus:border-zinc-400"
              />
            </ControlRow>

            <ControlRow label="Original Price">
              <input
                type="text"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                className="w-full text-sm border border-zinc-200 rounded-md px-3 py-2 text-zinc-800 outline-none focus:border-zinc-400"
              />
            </ControlRow>

            <ControlRow label="Weight">
              <input
                type="text"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full text-sm border border-zinc-200 rounded-md px-3 py-2 text-zinc-800 outline-none focus:border-zinc-400"
              />
            </ControlRow>

            <ControlRow label="Description">
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full text-sm border border-zinc-200 rounded-md px-3 py-2 text-zinc-800 outline-none focus:border-zinc-400 resize-none"
              />
            </ControlRow>

            <ControlRow label="SKU Label">
              <input
                type="text"
                value={skuLabel}
                onChange={(e) => setSkuLabel(e.target.value)}
                className="w-full text-sm border border-zinc-200 rounded-md px-3 py-2 text-zinc-800 outline-none focus:border-zinc-400"
              />
            </ControlRow>

            <ControlRow label="SKU Value">
              <input
                type="text"
                value={skuValue}
                onChange={(e) => setSkuValue(e.target.value)}
                className="w-full text-sm border border-zinc-200 rounded-md px-3 py-2 text-zinc-800 outline-none focus:border-zinc-400"
              />
            </ControlRow>
          </div>
        </div>
      </aside>

      {/* Preview area */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* Single card preview */}
        <section className="flex flex-col items-center justify-center py-16 px-8">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-8">Preview</p>
          <div
            className={`flex items-center justify-center p-12 rounded-2xl transition-colors ${
              isDark ? 'bg-zinc-900' : 'bg-white border border-zinc-100'
            }`}
            data-theme={isDark ? 'dark' : undefined}
          >
            <ProductCard
              {...cardProps}
              size={size}
              state={state}
              theme={theme}
            />
          </div>
        </section>

        {/* All Variants grid */}
        <section className="px-8 pb-16">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide mb-6">
            All Variants — {ALL_SIZES.length} sizes × {ALL_STATES.length} states × {ALL_THEMES.length} themes
          </p>
          <div className="flex flex-col gap-8">
            {ALL_THEMES.map((t) => (
              <div key={t}>
                <p className="text-xs text-zinc-400 mb-4 font-medium capitalize">{t} theme</p>
                <div
                  className={`rounded-2xl p-6 transition-colors ${
                    t === 'dark' ? 'bg-zinc-900' : 'bg-white border border-zinc-100'
                  }`}
                  data-theme={t === 'dark' ? 'dark' : undefined}
                >
                  <div className="flex flex-wrap gap-6">
                    {ALL_SIZES.map((s) =>
                      ALL_STATES.map((st) => (
                        <div key={`${s}-${st}`} className="flex flex-col items-center gap-2">
                          <ProductCard
                            {...cardProps}
                            size={s}
                            state={st}
                            theme={t}
                          />
                          <span className="text-xs font-mono text-zinc-400">
                            {s} / {st === 'out-of-stock' ? 'oos' : 'default'}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
