import { NextResponse } from 'next/server';
import { createInventoryItem, createOfferAndPublish } from '../../../../lib/ebay';
export async function POST(req: Request) {
  const { sku, marketplaceId, price, title, imageUrls, aspects } = await req.json();
  await createInventoryItem(sku, { title, imageUrls, aspects, description: title }, 'LIKE_NEW');
  const published = await createOfferAndPublish(sku, marketplaceId, price, title);
  return NextResponse.json(published);
}
