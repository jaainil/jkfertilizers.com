# J K Fertilizers MCP server

> Connect Claude, ChatGPT or another MCP client to the J K Fertilizers catalog and documentation. Two free, read-only servers that need no login.

## The two servers

| Server | Address | Use it to |
| --- | --- | --- |
| Catalog | `https://jkfertilizers.com/mcp` | Find products, read specifications and prepare a quote request. |
| Documentation | `https://jkfertilizers.com/mcp/docs` | Search and read our articles, product pages and API documentation. |

Both use the Streamable HTTP transport. Neither needs a key or login.

## Connect

In an app that accepts remote MCP servers, add a custom connector and paste an address from the table. In Claude Code:

```bash
claude mcp add --transport http jkfertilizers https://jkfertilizers.com/mcp
claude mcp add --transport http jkfertilizers-docs https://jkfertilizers.com/mcp/docs
```

For clients that read a JSON file:

```json
{
  "mcpServers": {
    "jkfertilizers": { "type": "http", "url": "https://jkfertilizers.com/mcp" },
    "jkfertilizers-docs": { "type": "http", "url": "https://jkfertilizers.com/mcp/docs" }
  }
}
```

## Catalog tools

| Tool | What it does |
| --- | --- |
| `search_products` | Finds products by nutrient, use or name, with an optional category. |
| `get_product` | Returns one product with its specifications and application steps. |
| `list_services` | Lists contract manufacturing, coating, packaging, leasing and storage. |
| `get_ordering_terms` | Returns minimum quantities, price basis and sales contacts. |
| `prepare_quote_request` | Makes a link to the quote form with the product and quantity filled in. |

`prepare_quote_request` sends nothing to us. The buyer opens the link, checks the form and submits it.

## Documentation tools

| Tool | What it does |
| --- | --- |
| `search_docs` | Searches every page on this site and returns matching pages. |
| `read_doc` | Returns one page as Markdown. |

## Limits

The servers share the [API rate limit](https://jkfertilizers.com/developers#rate-limits) of 60 requests a minute for each IP address. Prices are not published, so no tool returns one.
