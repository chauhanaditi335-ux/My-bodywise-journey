import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Code2,
  Plus,
  Upload,
  X,
} from 'lucide-react';
import { useJourney } from '../context/JourneyContext';
import {
  CheckInMetricDefinition,
  PRODUCT_CATEGORIES,
  Product,
  ProductCategory,
  UsageFrequency,
} from '../types';
import { resolveBaseMetricsForProduct } from '../utils/trackingEngine';

export const ImportProductModal: React.FC = () => {
  const {
    isImportModalOpen,
    setIsImportModalOpen,
    importProductToCatalogue,
    importCatalogueBatch,
    catalogue,
  } = useJourney();

  const [tab, setTab] = useState<'single' | 'json'>('single');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Face Care');
  const [productType, setProductType] = useState('');
  const [officialUrl, setOfficialUrl] = useState('https://bebodywise.com/shop/all');
  const [imageUrl, setImageUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [concernsText, setConcernsText] = useState('');
  const [usageOverview, setUsageOverview] = useState('');
  const [defaultFrequency, setDefaultFrequency] =
    useState<UsageFrequency>('Daily (Once a day)');
  const [customMetricLabel, setCustomMetricLabel] = useState('');
  const [customMetrics, setCustomMetrics] = useState<CheckInMetricDefinition[]>([]);

  const [jsonInput, setJsonInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isImportModalOpen) return null;

  const previewProduct: Product = {
    id: 'preview',
    name: name || 'New Be Bodywise Product',
    shortName: name || 'New Product',
    category,
    productType: productType || 'Personal Care',
    officialUrl: officialUrl || 'https://bebodywise.com/shop/all',
    summary: summary || 'Self-reported progress tracking item.',
    concerns: concernsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    suggestedGoals: ['Track consistency and personal observations over 8 weeks'],
    defaultFrequency,
    usageOverview: usageOverview || 'Follow official product packaging instructions.',
  };

  const autoMetrics = resolveBaseMetricsForProduct(previewProduct);

  const handleAddCustomMetric = () => {
    const label = customMetricLabel.trim();
    if (!label) return;
    setCustomMetrics((prev) => [
      ...prev,
      {
        key: `custom_${Date.now()}_${prev.length}`,
        label,
        lowAnchor: 'Low / severe',
        midAnchor: 'Moderate / unchanged',
        highAnchor: 'High / improved',
        helperText: 'Custom product-specific observation.',
        isCustom: true,
      },
    ]);
    setCustomMetricLabel('');
  };

  const isSafeHttpUrl = (value: string): boolean => {
    try {
      const parsed = new URL(value);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  };

  const sanitizeImageUrl = (value: unknown): string | undefined => {
    if (typeof value !== 'string') return undefined;
    const trimmed = value.trim();
    if (!trimmed) return undefined;
    if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
      return trimmed;
    }
    return isSafeHttpUrl(trimmed) ? trimmed : undefined;
  };

  const handleSingleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter the product name.');
      return;
    }
    if (!isSafeHttpUrl(officialUrl.trim())) {
      setError('Official product page link must be a valid https:// or http:// URL.');
      return;
    }
    const safeImageUrl = sanitizeImageUrl(imageUrl);
    if (imageUrl.trim() && !safeImageUrl) {
      setError('Product image URL must be a valid https://, http://, or local / path.');
      return;
    }

    const cleanName = name.trim();
    const slug = cleanName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const concerns = concernsText
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const newProduct: Product = {
      id: `imported-${slug}-${Date.now().toString(36)}`,
      name: cleanName,
      shortName: cleanName.replace(/^Be Bodywise\s+/i, ''),
      category,
      productType: productType.trim() || category,
      officialUrl: officialUrl.trim(),
      imageUrl: safeImageUrl,
      summary:
        summary.trim() ||
        `Added to personal Be Bodywise catalogue under ${category}.`,
      concerns: concerns.length > 0 ? concerns : [`${category} Routine Goal`],
      suggestedGoals: [
        `Track consistency and personal observations for ${cleanName} over 8 weeks`,
      ],
      defaultFrequency,
      usageOverview:
        usageOverview.trim() ||
        'General guidance: Follow the exact usage directions printed on the physical Be Bodywise packaging.',
      metricOverrides:
        customMetrics.length > 0 ? [...autoMetrics.slice(0, 3), ...customMetrics] : undefined,
    };

    importProductToCatalogue(newProduct);
    setName('');
    setProductType('');
    setImageUrl('');
    setSummary('');
    setConcernsText('');
    setUsageOverview('');
    setCustomMetrics([]);
    setIsImportModalOpen(false);
  };

  const handleJsonImport = () => {
    setError(null);
    try {
      const parsed = JSON.parse(jsonInput);
      const list = Array.isArray(parsed) ? parsed : [parsed];
      const normalized: Product[] = list.map((item, idx) => {
        const rawOfficialUrl = typeof item?.officialUrl === 'string' ? item.officialUrl.trim() : '';
        return {
          id:
            item.id ||
            `imported-json-${Date.now()}-${idx}`,
          name: String(item.name || '').trim(),
          shortName: String(item.shortName || item.name || '').replace(/^Be Bodywise\s+/i, ''),
          category: PRODUCT_CATEGORIES.includes(item.category)
            ? item.category
            : 'Face Care',
          productType: String(item.productType || 'Product'),
          officialUrl: isSafeHttpUrl(rawOfficialUrl)
            ? rawOfficialUrl
            : 'https://bebodywise.com/shop/all',
          imageUrl: sanitizeImageUrl(item?.imageUrl),
          summary: String(item.summary || 'Imported Be Bodywise product.'),
          concerns: Array.isArray(item.concerns) && item.concerns.length > 0
            ? item.concerns
            : ['General Routine Tracking'],
          suggestedGoals: Array.isArray(item.suggestedGoals) && item.suggestedGoals.length > 0
            ? item.suggestedGoals
            : ['Evaluate personal experience over 8 weeks'],
          defaultFrequency: item.defaultFrequency || 'Daily (Once a day)',
          usageOverview:
            item.usageOverview ||
            'Verify exact usage instructions on official product packaging.',
          metricOverrides: Array.isArray(item.metricOverrides)
            ? item.metricOverrides
            : undefined,
        };
      });

      const count = importCatalogueBatch(normalized);
      if (count === 0) {
        setError('No new valid products found in JSON (ensure unique id and name).');
        return;
      }
      setJsonInput('');
      setIsImportModalOpen(false);
    } catch {
      setError('Invalid JSON format. Please check syntax and try again.');
    }
  };

  const sampleJsonSnippet = JSON.stringify(
    [
      {
        id: 'niacinamide-10-serum',
        name: 'Be Bodywise 10% Niacinamide Face Serum',
        category: 'Face Care',
        productType: 'Facial Serum',
        officialUrl: 'https://bebodywise.com/shop/all',
        imageUrl: '',
        summary: 'Targeted niacinamide serum for pore appearance and oil balance.',
        concerns: ['Enlarged Pores', 'Excess Oiliness', 'Uneven Skin Tone'],
        usageOverview: 'Apply 2-3 drops on clean skin before moisturizer.',
      },
    ],
    null,
    2
  );

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="import-product-title"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsImportModalOpen(false)}
          className="fixed inset-0 bg-[#0F2942]/45 backdrop-blur-[2px]"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#D6E4F0] bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4">
            <div>
              <p className="text-xs font-semibold text-[#347DB7]">
                Catalogue Maintenance · {catalogue.length} Products Loaded
              </p>
              <h2
                id="import-product-title"
                className="font-display text-lg font-bold text-[#174F80]"
              >
                Import New Be Bodywise Product
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsImportModalOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#4A6078] hover:bg-[#EAF3FC]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Mode Tabs */}
          <div className="flex gap-1 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-2.5">
            <button
              type="button"
              onClick={() => {
                setTab('single');
                setError(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                tab === 'single'
                  ? 'bg-white text-[#174F80] shadow-xs'
                  : 'text-[#4A6078]'
              }`}
            >
              <Plus className="h-3.5 w-3.5" />
              Single Product Form
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('json');
                setError(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                tab === 'json'
                  ? 'bg-white text-[#174F80] shadow-xs'
                  : 'text-[#4A6078]'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              Bulk JSON Import
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {tab === 'single' ? (
              <form id="import-single-form" onSubmit={handleSingleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2942]">
                      Product name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Be Bodywise 10% Niacinamide Serum"
                      className="mt-1 w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2942]">
                      Category *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as ProductCategory)}
                      className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#0F2942]"
                    >
                      {PRODUCT_CATEGORIES.filter((c) => c !== 'Product Kits and Combos').map(
                        (c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2942]">
                      Product type
                    </label>
                    <input
                      type="text"
                      value={productType}
                      onChange={(e) => setProductType(e.target.value)}
                      placeholder="e.g., Facial Serum, Gummies, Body Wash"
                      className="mt-1 w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2942]">
                      Official product page URL *
                    </label>
                    <input
                      type="url"
                      value={officialUrl}
                      onChange={(e) => setOfficialUrl(e.target.value)}
                      placeholder="https://bebodywise.com/..."
                      className="mt-1 w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2942]">
                      Official product image URL (optional)
                    </label>
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://... (leave blank if unavailable)"
                      className="mt-1 w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2942]">
                      Default frequency
                    </label>
                    <select
                      value={defaultFrequency}
                      onChange={(e) => setDefaultFrequency(e.target.value as UsageFrequency)}
                      className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#0F2942]"
                    >
                      <option value="Daily (Once a day)">Daily (Once a day)</option>
                      <option value="Twice Daily">Twice Daily</option>
                      <option value="Every Other Day">Every Other Day</option>
                      <option value="3x per Week">3x per Week</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F2942]">
                    Trackable customer concerns (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={concernsText}
                    onChange={(e) => setConcernsText(e.target.value)}
                    placeholder="e.g., Enlarged Pores, Excess Oiliness, Uneven Skin Tone"
                    className="mt-1 w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F2942]">
                    Product description & usage guidance
                  </label>
                  <textarea
                    rows={2}
                    value={usageOverview}
                    onChange={(e) => setUsageOverview(e.target.value)}
                    placeholder="Brief description and packaging usage guidance..."
                    className="mt-1 w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                  />
                </div>

                {/* Live Universal Engine Preview */}
                <div className="rounded-xl border border-[#D6E4F0] bg-[#EAF3FC]/55 p-4">
                  <p className="text-xs font-bold text-[#174F80]">
                    Auto-Configured Tracking Questions ({category})
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#4A6078]">
                    The Universal Tracking Engine automatically generates these metrics:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-[#0F2942]">
                    {autoMetrics.map((m) => (
                      <span key={m.key} className="inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#347DB7]" />
                        {m.label}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 border-t border-[#D6E4F0] pt-3">
                    <p className="text-[11px] font-semibold text-[#0F2942]">
                      Add optional product-specific metric
                    </p>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        type="text"
                        value={customMetricLabel}
                        onChange={(e) => setCustomMetricLabel(e.target.value)}
                        placeholder="e.g., Pore visibility on cheeks"
                        className="flex-1 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleAddCustomMetric}
                        className="rounded-lg bg-[#174F80] px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        Add
                      </button>
                    </div>
                    {customMetrics.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {customMetrics.map((cm) => (
                          <span
                            key={cm.key}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#174F80]"
                          >
                            + {cm.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="rounded-xl border border-[#D6E4F0] bg-[#EAF3FC]/55 p-4 text-xs leading-relaxed text-[#0F2942]">
                  <p className="font-bold text-[#174F80]">
                    Scalable Catalogue Import Guide
                  </p>
                  <p className="mt-1 text-[#4A6078]">
                    You can expand the catalogue by appending entries to{' '}
                    <code className="font-mono text-[#174F80]">src/data/catalogue.ts</code>{' '}
                    or pasting a JSON array below. Existing products and saved customer progress remain intact.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#0F2942]">
                      Product JSON Array
                    </label>
                    <button
                      type="button"
                      onClick={() => setJsonInput(sampleJsonSnippet)}
                      className="text-xs font-semibold text-[#347DB7] hover:underline"
                    >
                      Load Sample JSON
                    </button>
                  </div>
                  <textarea
                    rows={8}
                    value={jsonInput}
                    onChange={(e) => setJsonInput(e.target.value)}
                    placeholder={sampleJsonSnippet}
                    className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 font-mono text-xs text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                  />
                </div>
              </div>
            )}

            {error && (
              <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
            <button
              type="button"
              onClick={() => setIsImportModalOpen(false)}
              className="rounded-lg px-4 py-2 text-xs font-semibold text-[#4A6078] hover:bg-[#EAF3FC]"
            >
              Cancel
            </button>
            {tab === 'single' ? (
              <button
                type="submit"
                form="import-single-form"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#174F80] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#347DB7]"
              >
                <Upload className="h-3.5 w-3.5" />
                Add to Catalogue
              </button>
            ) : (
              <button
                type="button"
                onClick={handleJsonImport}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#174F80] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#347DB7]"
              >
                <Upload className="h-3.5 w-3.5" />
                Import JSON Products
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
