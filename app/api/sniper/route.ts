import { NextResponse } from 'next/server';
import { searchEbayMarket } from '../../../lib/ebay';
export async function POST(req: Request) {
  const { queries, marketplace='EBAY_US', maxBuyPrice=200, minRoi=25 } = await req.json();
  const opportunities:any[] = [];
  for (const query of queries) {
    const data = await searchEbayMarket(query, marketplace, 50);
    for (const item of data.itemSummaries || []) {
      const price = Number(item.price?.value || 0);
      if (!price || price > maxBuyPrice) continue;
      const estimatedMarketValue = price * 1.45;
      const expectedProfit = estimatedMarketValue * .87 - price;
      const roiPercent = expectedProfit / price * 100;
      if (roiPercent >= minRoi) opportunities.push({ query, title:item.title, itemUrl:item.itemWebUrl, buyPrice:price, estimatedMarketValue, expectedProfit, roiPercent, decision:'WATCH_OR_BUY' });
    }
  }
  return NextResponse.json({ opportunities });
}
