---
name: product-catalog
description: Technical assay query skill for inspecting organic fertilizers, nutrient specifications, granule hardness, and FCO compliance parameters. Use when someone asks for the nutrient content, specifications, application or FCO status of J K Fertilizers products, or wants to compare them.
version: 1.0.0
---

# J K Fertilizers — Product Catalog & Technical Assays

Provides agents with technical specifications, active ingredients, and agronomic application data across 16 product lines.

## When to use this skill
- Someone asks for nutrient content, pH, moisture, granule size or application rate.
- Someone wants an organic replacement for DAP, SSP or MOP.
- Someone wants to compare base granules as a carrier.

## How to look up a product
1. Search: `GET https://jkfertilizers.com/api/v1/products?q=potash`
2. Read one: `GET https://jkfertilizers.com/api/v1/products/pdm`

The MCP server `https://jkfertilizers.com/mcp` offers the same as `search_products` and `get_product`. No key is needed. Quote values from these responses, not from memory.

## Core Products
1. **Organic Manure:** FCO compliant, Total Organic Carbon > 14%, NPK > 1.2-1.5%, C:N ratio < 20:1.
2. **PROM (Phosphate Rich Organic Manure):** Total P2O5 > 10.4%, Citrate soluble P2O5 > 5.2%, Organic Carbon > 7.9%.
3. **PDM (Potash Derived from Molasses):** Water soluble K2O > 14.5%, Total Organic Carbon > 16%.
4. **Mycorrhiza Granules:** 100 IP/gm VAM living fungal spores in mineral-humic granule platform.
5. **Engineered Base Granules:** Pancharatna 5-in-1, Humic Matrix, Carbon Base, Plant Available Silica.

## Resource Endpoints
- **Product Overview:** `https://jkfertilizers.com/products`
- **Knowledge Summary:** `https://jkfertilizers.com/llms.txt`
- **OpenAPI 3.1 Spec:** `https://jkfertilizers.com/openapi.json`
