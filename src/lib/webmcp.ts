/**
 * WebMCP tools: what a browser agent can do on this site.
 * Draft: https://webmachinelearning.github.io/webmcp/
 * Chrome's trial exposes document.modelContext; navigator.modelContext is its older name.
 */

interface WebMCPTool {
  name: string;
  title: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, unknown>;
    required?: string[];
    additionalProperties: false;
  };
  annotations: { readOnlyHint: boolean };
  execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContext {
  registerTool: (tool: WebMCPTool, options?: { signal?: AbortSignal }) => unknown;
}

declare global {
  interface Document {
    modelContext?: ModelContext;
  }
  interface Navigator {
    modelContext?: ModelContext;
  }
}

/** Reads the public API. Its error bodies explain the problem, so the agent gets those as well. */
const api = async (path: string, params: Record<string, unknown> = {}) => {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== '').map(([key, value]) => [key, String(value)]),
  );
  const response = await fetch(`/api/v1/${path}?${query}`);
  return response.json();
};

const tools: WebMCPTool[] = [
  {
    name: 'search_products',
    title: 'Search products',
    description: 'Find J K Fertilizers products by nutrient, use or name. Returns the best matches first. Leave query out to list the whole catalog.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'What to look for, such as "potash", "mycorrhiza" or "silica"',
          maxLength: 200,
        },
        category: {
          type: 'string',
          enum: ['Organic Fertilizers', 'Coated Granules', 'Base Granules'],
          description: 'Only return products in this category',
        },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: ({ query, category }) => api('products', { q: query, category, limit: 50 }),
  },
  {
    name: 'get_product_details',
    title: 'Get a product',
    description: 'Get the specifications, benefits and application steps of one product. Use search_products first to find the slug.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: {
          type: 'string',
          description: 'Product slug, such as "organic-manure", "prom" or "pdm"',
        },
      },
      required: ['slug'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: ({ slug }) => api(`products/${encodeURIComponent(String(slug))}`),
  },
  {
    name: 'get_ordering_terms',
    title: 'Get ordering terms',
    description: 'Get minimum order quantities, price basis and sales contacts. Prices are quoted for each order and are not included.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: () => api('ordering-terms'),
  },
  {
    name: 'get_manufacturing_services',
    title: 'List services',
    description: 'List manufacturing services: coating, contract manufacturing, private-label packaging, plant leasing and storage.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: () => api('services'),
  },
  {
    name: 'calculate_fertilizer_requirement',
    title: 'Estimate fertilizer quantities',
    description: 'Calculate recommended organic manure, PROM, and PDM application quantities based on crop and acreage.',
    inputSchema: {
      type: 'object',
      properties: {
        crop: {
          type: 'string',
          description: 'Crop name (e.g. "sugarcane", "cotton", "wheat", "potato", "groundnut", "banana", "vegetables")',
        },
        acres: {
          type: 'number',
          description: 'Land area in acres',
          exclusiveMinimum: 0,
        },
      },
      required: ['crop', 'acres'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: async (args) => {
      const acres = Number(args.acres || 1);
      const crop = String(args.crop || 'general').toLowerCase();

      let manurePerAcre = 500; // kg
      let promPerAcre = 100; // kg
      let pdmPerAcre = 50; // kg
      let mycorrhizaPerAcre = 4; // kg

      if (crop.includes('sugarcane') || crop.includes('banana')) {
        manurePerAcre = 1000;
        promPerAcre = 200;
        pdmPerAcre = 100;
        mycorrhizaPerAcre = 8;
      } else if (crop.includes('potato') || crop.includes('onion')) {
        manurePerAcre = 750;
        promPerAcre = 150;
        pdmPerAcre = 75;
        mycorrhizaPerAcre = 4;
      }

      return {
        crop: args.crop,
        acres,
        recommendation: {
          organic_manure_kg: manurePerAcre * acres,
          prom_bio_phosphorus_kg: promPerAcre * acres,
          pdm_potash_kg: pdmPerAcre * acres,
          mycorrhiza_biofertilizer_kg: mycorrhizaPerAcre * acres,
        },
        unit_bags_50kg: {
          organic_manure_bags: Math.ceil((manurePerAcre * acres) / 50),
          prom_bags: Math.ceil((promPerAcre * acres) / 50),
          pdm_bags: Math.ceil((pdmPerAcre * acres) / 50),
        },
        note: 'Recommendations comply with standard organic agronomy practices. For tailored soil tests, contact J K Fertilizers agronomy specialists.',
      };
    },
  },
  {
    name: 'request_quotation',
    title: 'Prepare a quote request',
    description: 'Make a link to the quote form with the product and quantity filled in. This sends nothing: the user must open the link and submit the form.',
    inputSchema: {
      type: 'object',
      properties: {
        product: {
          type: 'string',
          description: 'Product name or the formulation needed',
          minLength: 1,
        },
        quantity_mt: {
          type: 'number',
          description: 'Quantity in metric tonnes',
          exclusiveMinimum: 0,
        },
      },
      required: ['product', 'quantity_mt'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: ({ product, quantity_mt }) => ({
      status: 'not_submitted',
      message: 'Nothing has been sent yet. Open quote_url, complete the form and submit it, or contact sales directly.',
      quote_url: `https://jkfertilizers.com/contact?${new URLSearchParams({ product: String(product), tonnes: String(quantity_mt) })}#inquiry`,
      phone: '+91 98250 45894',
      sales_email: 'sales@jkfertilizers.com',
    }),
  },
];

/** Registers the tools in browsers that support WebMCP. Does nothing elsewhere. */
export function initWebMCP() {
  const modelContext = document.modelContext ?? navigator.modelContext;
  if (!modelContext?.registerTool) return;
  for (const tool of tools) {
    try {
      modelContext.registerTool(tool);
    } catch (error) {
      console.warn(`[WebMCP] ${tool.name} was not registered:`, error);
    }
  }
}
