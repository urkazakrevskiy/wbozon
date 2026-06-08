import { useState } from 'react';
import { BarChart2, Download, RefreshCw } from 'lucide-react';
import DropZone from './components/DropZone';
import PriceTable from './components/PriceTable';
import PaywallModal from './components/PaywallModal';
import { parseCSV } from './utils/csv';
import { PriceRow } from './types';

function SummaryCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl px-5 py-4">
      <p className="text-slate-500 text-xs uppercase tracking-wide">{label}</p>
      <p className="text-white text-2xl font-semibold mt-1">{value}</p>
      {sub && <p className="text-slate-500 text-xs mt-1">{sub}</p>}
    </div>
  );
}

export default function App() {
  const [rows, setRows] = useState<PriceRow[]>([]);
  const [filename, setFilename] = useState('');
  const [showPaywall, setShowPaywall] = useState(false);

  function handleFile(text: string, name: string) {
    const parsed = parseCSV(text);
    setRows(parsed);
    setFilename(name);
  }

  function handleReset() {
    setRows([]);
    setFilename('');
  }

  function handleDownload() {
    setShowPaywall(true);
  }

  const cheaper = rows.filter(r => r.my_price < r.competitor_price).length;
  const pricier = rows.filter(r => r.my_price > r.competitor_price).length;
  const avgDiff =
    rows.length > 0
      ? rows.reduce((s, r) => s + r.difference_pct, 0) / rows.length
      : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {showPaywall && <PaywallModal onClose={() => setShowPaywall(false)} />}

      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BarChart2 size={22} className="text-sky-400" />
            <span className="font-semibold text-white tracking-tight">PriceWatch</span>
          </div>
          {rows.length > 0 && (
            <div className="flex items-center gap-3">
              <span className="text-slate-500 text-sm hidden sm:block">{filename}</span>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors"
              >
                <RefreshCw size={14} />
                New file
              </button>
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 bg-sky-600 hover:bg-sky-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
              >
                <Download size={14} />
                Download Report
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {rows.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
            <div className="text-center">
              <h1 className="text-3xl font-semibold text-white tracking-tight">
                Competitor Price Monitor
              </h1>
              <p className="text-slate-500 mt-2 text-base">
                Upload a CSV to instantly compare your prices against competitors.
              </p>
            </div>
            <DropZone onFile={handleFile} />
            <p className="text-slate-600 text-xs text-center">
              Expected columns:{' '}
              <span className="font-mono text-slate-500">Product_Name, My_Price, Competitor_Price</span>
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            <div>
              <h1 className="text-2xl font-semibold text-white tracking-tight">
                Price Comparison
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                {rows.length} products analyzed from{' '}
                <span className="text-slate-400">{filename}</span>
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <SummaryCard label="Total Products" value={String(rows.length)} />
              <SummaryCard
                label="You're Cheaper"
                value={String(cheaper)}
                sub={`${((cheaper / rows.length) * 100).toFixed(0)}% of products`}
              />
              <SummaryCard
                label="You're Pricier"
                value={String(pricier)}
                sub={`${((pricier / rows.length) * 100).toFixed(0)}% of products`}
              />
              <SummaryCard
                label="Avg. Difference"
                value={`${avgDiff > 0 ? '+' : ''}${avgDiff.toFixed(1)}%`}
                sub="vs competitor"
              />
            </div>

            <PriceTable rows={rows} />

            <div className="flex justify-end pb-4">
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
              >
                <Download size={15} />
                Download Report as CSV
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
