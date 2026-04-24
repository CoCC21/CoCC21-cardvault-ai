const EBAY_ENDPOINT = 'https://api.ebay.com';

export async function getEbayAccessToken() {
  const basic = Buffer.from(`${process.env.EBAY_CLIENT_ID}:${process.env.EBAY_CLIENT_SECRET}`).toString('base64');
  const res = await fetch('https://api.ebay.com/identity/v1/oauth2/token', {
    method: 'POST',
    headers: { 'Authorization': `Basic ${basic}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: process.env.EBAY_REFRESH_TOKEN || '', scope: 'https://api.ebay.com/oauth/api_scope https://api.ebay.com/oauth/api_scope/sell.inventory' })
  });
  if (!res.ok) throw new Error(`eBay token failed: ${await res.text()}`);
  return (await res.json()).access_token as string;
}

export async function searchEbayMarket(query: string, marketplaceId = 'EBAY_US', limit = 30) {
  const token = await getEbayAccessToken();
  const url = `${EBAY_ENDPOINT}/buy/browse/v1/item_summary/search?q=${encodeURIComponent(query)}&category_ids=261328&limit=${limit}`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}`, 'X-EBAY-C-MARKETPLACE-ID': marketplaceId } });
  if (!res.ok) throw new Error(`eBay search failed: ${await res.text()}`);
  return res.json();
}

export async function createInventoryItem(sku: string, product: any, condition = 'NEW') {
  const token = await getEbayAccessToken();
  const res = await fetch(`${EBAY_ENDPOINT}/sell/inventory/v1/inventory_item/${encodeURIComponent(sku)}`, {
    method: 'PUT', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Language': 'en-AU' },
    body: JSON.stringify({ availability: { shipToLocationAvailability: { quantity: 1 } }, condition, product })
  });
  if (!res.ok) throw new Error(`Inventory item failed: ${await res.text()}`);
  return res.status === 204 ? { ok: true } : res.json();
}

export async function createOfferAndPublish(sku: string, marketplaceId: string, price: number, title: string) {
  const token = await getEbayAccessToken();
  const offerRes = await fetch(`${EBAY_ENDPOINT}/sell/inventory/v1/offer`, {
    method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Language': 'en-AU' },
    body: JSON.stringify({ sku, marketplaceId, format: 'FIXED_PRICE', availableQuantity: 1, categoryId: process.env.EBAY_DEFAULT_CATEGORY_ID, listingDescription: title, listingPolicies: { fulfillmentPolicyId: process.env.EBAY_FULFILLMENT_POLICY_ID, paymentPolicyId: process.env.EBAY_PAYMENT_POLICY_ID, returnPolicyId: process.env.EBAY_RETURN_POLICY_ID }, pricingSummary: { price: { value: String(price), currency: marketplaceId === 'EBAY_AU' ? 'AUD' : 'USD' } }, merchantLocationKey: process.env.EBAY_MERCHANT_LOCATION_KEY })
  });
  if (!offerRes.ok) throw new Error(`Create offer failed: ${await offerRes.text()}`);
  const offer = await offerRes.json();
  const pubRes = await fetch(`${EBAY_ENDPOINT}/sell/inventory/v1/offer/${offer.offerId}/publish`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } });
  if (!pubRes.ok) throw new Error(`Publish offer failed: ${await pubRes.text()}`);
  return pubRes.json();
}
