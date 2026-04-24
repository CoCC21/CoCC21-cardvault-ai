# CardVault AI Advanced — Setup for Non-Coders

## What this version adds
1. AI grading predictor: estimates PSA 10 chance.
2. Profit decision engine: decides Grade / Maybe / Sell Raw.
3. Global eBay market data: US, Australia, UK, Canada and more.
4. Auto eBay sniper: finds listings that may be underpriced.
5. Phone scanning: open the web app on your phone and upload card photos.
6. Auto listing: publishes fixed-price listings through eBay Inventory API after you approve.

## Accounts you need
- Vercel: hosts the website.
- Supabase: stores your cards and images.
- OpenAI: identifies cards and helps with listing text.
- eBay Developer: pulls market data and publishes listings.

## Setup steps
1. Upload this folder to GitHub.
2. Create a Vercel project from that GitHub repo.
3. Create a Supabase project and copy your database URL.
4. In Vercel > Settings > Environment Variables, paste the values from `.env.example`.
5. In eBay Developer, create Production keys and complete OAuth for a seller account.
6. Set your eBay business policies: payment, return and fulfillment.
7. Add those policy IDs to Vercel environment variables.
8. Deploy.

## Daily workflow
1. Open the app on your phone.
2. Upload card photo.
3. AI identifies the card.
4. If wrong, use Manual Search and save the correction.
5. Click Global Market Value.
6. Click Grading Decision.
7. If the decision is GRADE, add to grading batch.
8. If SELL RAW, click Create Listing.
9. Review the title, price, images, and shipping.
10. Click Publish to eBay.

## Safety rules
Never auto-buy or auto-list without review. The sniper should produce candidates, not spend money automatically. The listing publisher should require a final approval click.
