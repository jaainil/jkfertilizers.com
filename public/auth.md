# J K Fertilizers: access for AI agents

> No login, key or registration is needed. Everything we offer to agents is public and read-only.

## What you can use

- **Catalog MCP server:** `https://jkfertilizers.com/mcp`
- **Documentation MCP server:** `https://jkfertilizers.com/mcp/docs`
- **JSON API:** `https://jkfertilizers.com/api/v1`
- **Site search:** `POST https://jkfertilizers.com/ask`
- **Documentation:** `https://jkfertilizers.com/developers`

Send requests without an `Authorization` header. We have no OAuth server and issue no tokens.

## Limits

60 requests a minute for each IP address. Responses carry `RateLimit` headers, and a 429 carries `Retry-After`.

## Orders and quotes

Agents cannot place an order or send an inquiry. Give the buyer a link to the form, such as `https://jkfertilizers.com/contact?product=PROM&tonnes=20#inquiry`. The buyer checks and submits it.

## Contact

- **Technical:** info@jkfertilizers.com
- **Sales:** sales@jkfertilizers.com
