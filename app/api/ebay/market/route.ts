import { NextResponse } from 'next/server';
import { searchEbayMarket } from '../../../../lib/ebay';
export async function POST(req: Request) {
  const { query, marketplaces = ['EBAY_US','EBAY_AU','EBAY_GB','EBAY_CA'] } = await req.json();
  const results = await Promise.all(marketplaces.map(async (m:string)=>({ marketplace:m, data: await searchEbayMarket(query,m,25) })));
  return NextResponse.json({ query, results });
}
