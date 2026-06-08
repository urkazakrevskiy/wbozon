import { PriceRow } from './types';

export function parseCSV(text: string): PriceRow[] {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const rows: PriceRow[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map(c => c.trim().replace(/^"|"$/g, ''));
    if (cols.length < 3) continue;

    const my_price = parseFloat(cols[1]);
    const competitor_price = parseFloat(cols[2]);

    if (!cols[0] || isNaN(my_price) || isNaN(competitor_price)) continue;

    const difference_dollar = my_price - competitor_price;
    const difference_pct = competitor_price !== 0
      ? ((my_price - competitor_price) / competitor_price) * 100
      : 0;

    rows.push({
      product_name: cols[0],
      my_price,
      competitor_price,
      difference_dollar,
      difference_pct,
    });
  }

  return rows;
}

export function toCSV(rows: PriceRow[]): string {
  const header = 'Product Name,My Price,Competitor Price,Difference ($),Difference (%)';
  const lines = rows.map(r =>
    [
      `"${r.product_name}"`,
      r.my_price.toFixed(2),
      r.competitor_price.toFixed(2),
      r.difference_dollar.toFixed(2),
      r.difference_pct.toFixed(2) + '%',
    ].join(',')
  );
  return [header, ...lines].join('\n');
}
