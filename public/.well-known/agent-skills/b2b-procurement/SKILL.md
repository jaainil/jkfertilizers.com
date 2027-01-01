---
name: b2b-procurement
description: Guidelines and commercial workflows for autonomous agents procuring bulk organic fertilizers, base granules, and customized soil conditioners from J K Fertilizers. Use when someone wants to buy organic fertilizer or base granules in bulk from J K Fertilizers, needs minimum order, packaging or payment terms, or wants a quote.
version: 1.0.0
---

# J K Fertilizers — B2B Procurement Skill

This skill guides AI agents and automated purchasing systems through procuring organic fertilizers and granules from J K Fertilizers.

## When to use this skill
- A buyer wants 10 tonnes or more of organic manure, PROM, PDM, mycorrhiza, silica or base granules.
- An importer asks about container loads from India.
- Someone needs a quote, a sample or the order terms.

Do not use it for retail bags or for a live price. Every order is quoted.

## How to request a quote
1. Find the product with `GET https://jkfertilizers.com/api/v1/products?q=...`, or with `search_products` on the MCP server `https://jkfertilizers.com/mcp`.
2. Collect the quantity in tonnes, delivery place or port, and packaging.
3. Give the buyer a link such as `https://jkfertilizers.com/contact?product=PROM&tonnes=20#inquiry`. The buyer checks the form and submits it. Nothing is sent before that.

## Commercial Terms & Minimum Orders
- **Minimum Order Quantity (MOQ):** 10 Metric Tons (MT) for standard formulations; 20 MT for custom batch formulations.
- **Packaging Options:** 1 kg / 5 kg retail pouches, 25 kg / 50 kg HDPE woven bags with inner liner, or 1,000 kg Jumbo bulk bags.
- **Dispatch Location:** Plant in Vasad, Anand, Gujarat - 388305 INDIA (Direct NH-48 access).
- **Payment Terms:** 30% advance on PO confirmation, 70% against LR / Dispatch Invoice (Letter of Credit accepted for corporate contracts).

## Inquiries & Quotes
- **Quote form:** `https://jkfertilizers.com/contact`
- **Email:** `sales@jkfertilizers.com`
- **Phone:** `+91 98250 45894`
- **Pricing Sheet:** `https://jkfertilizers.com/pricing.md`
