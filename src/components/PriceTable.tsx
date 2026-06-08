import { PriceRow } from '../types';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';

interface PriceTableProps {
  rows: PriceRow[];
}

function fmt(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function PriceTable({ rows }: PriceTableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-700">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-800 border-b border-slate-700">
            <th className="text-left px-5 py-3.5 text-slate-400 font-medium tracking-wide text-xs uppercase">Product</th>
            <th className="text-right px-5 py-3.5 text-slate-400 font-medium tracking-wide text-xs uppercase">My Price</th>
            <th className="text-right px-5 py-3.5 text-slate-400 font-medium tracking-wide text-xs uppercase">Competitor</th>
            <th className="text-right px-5 py-3.5 text-slate-400 font-medium tracking-wide text-xs uppercase">Diff ($)</th>
            <th className="text-right px-5 py-3.5 text-slate-400 font-medium tracking-wide text-xs uppercase">Diff (%)</th>
            <th className="text-center px-5 py-3.5 text-slate-400 font-medium tracking-wide text-xs uppercase">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const cheaper = row.my_price < row.competitor_price;
            const equal = row.my_price === row.competitor_price;
            const rowBg = equal
              ? 'bg-slate-900 hover:bg-slate-800/60'
              : cheaper
                ? 'bg-emerald-950/30 hover:bg-emerald-950/50'
                : 'bg-red-950/30 hover:bg-red-950/50';
            const diffColor = equal
              ? 'text-slate-400'
              : cheaper
                ? 'text-emerald-400'
                : 'text-red-400';

            return (
              <tr
                key={i}
                className={`border-b border-slate-800 last:border-0 transition-colors ${rowBg}`}
              >
                <td className="px-5 py-3.5 text-slate-200 font-medium">{row.product_name}</td>
                <td className="px-5 py-3.5 text-slate-200 text-right font-mono">${fmt(row.my_price)}</td>
                <td className="px-5 py-3.5 text-slate-400 text-right font-mono">${fmt(row.competitor_price)}</td>
                <td className={`px-5 py-3.5 text-right font-mono font-medium ${diffColor}`}>
                  {row.difference_dollar > 0 ? '+' : ''}{fmt(row.difference_dollar)}
                </td>
                <td className={`px-5 py-3.5 text-right font-mono font-medium ${diffColor}`}>
                  {row.difference_pct > 0 ? '+' : ''}{row.difference_pct.toFixed(1)}%
                </td>
                <td className="px-5 py-3.5 text-center">
                  {equal ? (
                    <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-slate-700 text-slate-400">
                      <Minus size={12} /> Equal
                    </span>
                  ) : cheaper ? (
                    <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-emerald-900/60 text-emerald-400 border border-emerald-800">
                      <TrendingDown size={12} /> Cheaper
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-red-900/60 text-red-400 border border-red-800">
                      <TrendingUp size={12} /> Pricier
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
