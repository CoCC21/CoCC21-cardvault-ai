# Advanced Feature Specification

## AI grading predictor
Uses image quality scores plus manual inspection scores for centering, corners, edges and surface. Output: PSA 10 probability, expected sale price, expected profit and recommendation.

## Profit decision engine
Formula: expected sale value across PSA 10 / PSA 9 / raw outcomes minus purchase cost, grading fees, shipping and selling fees.

## Auto eBay sniper
Searches selected eBay marketplaces. Flags cards where estimated resale value exceeds buy price by configured ROI and profit thresholds.

## Phone scanning app
The hosted web app functions as a mobile scanning app. Future native app can be built with React Native/Expo using the same API.

## Direct eBay listing
Creates inventory item, creates offer, then publishes offer. Requires eBay seller OAuth, inventory location, and business policies.
