# J K Fertilizers API documentation

> Read the J K Fertilizers product catalog, services and articles as JSON. The API is free, read-only and needs no key or sign-up.

## Quick start

The base URL is `https://jkfertilizers.com/api/v1`. There is no key, login or sign-up, so you can try it now:

```bash
curl "https://jkfertilizers.com/api/v1/products?q=phosphate&limit=1"
```

```json
{
  "data": [
    {
      "slug": "prom",
      "name": "Phosphate Rich Organic Manure (PROM)",
      "category": "Organic Fertilizers",
      "url": "https://jkfertilizers.com/products/prom"
    }
  ],
  "total": 2,
  "has_more": true,
  "next_cursor": "MQ"
}
```

The sample is shortened. The full contract is in the [OpenAPI file](https://jkfertilizers.com/openapi.json).

## Endpoints

| Request | What it returns |
| --- | --- |
| `GET /api/v1/products` | Products. Filter with `q` and `category`. |
| `GET /api/v1/products/{slug}` | One product with its specifications, benefits and application steps. |
| `GET /api/v1/services` | Manufacturing services. |
| `GET /api/v1/articles` | Blog articles, newest first. Filter with `q`. |
| `GET /api/v1/ordering-terms` | Minimum quantities, price basis and sales contacts. |
| `POST /ask` | Search the whole site with a plain-language question. |

The API cannot place an order or send an inquiry. To ask for a quote, send the buyer to a prefilled form such as `https://jkfertilizers.com/contact?product=PROM&tonnes=20#inquiry`.

## Ask a question

`POST /ask` follows [NLWeb](https://github.com/nlweb-ai/website/blob/main/NLWEBSPEC.md) 0.55. It matches keywords and returns a list of pages. It does not write an answer.

```bash
curl https://jkfertilizers.com/ask \
  -H "Content-Type: application/json" \
  -d '{"query": {"text": "organic replacement for DAP"}}'
```

Add `"prefer": {"streaming": true}` to receive the results as server-sent events.

## Pages

Lists take `limit` (1 to 50, normally 20) and `cursor`. When `has_more` is true, send `next_cursor` back as `cursor` to get the next page.

## Errors

Errors use `application/problem+json` (RFC 9457). Read `code` in your program and show `detail` to people.

```json
{
  "type": "https://jkfertilizers.com/developers#errors",
  "title": "Not Found",
  "status": 404,
  "code": "product_not_found",
  "detail": "There is no product with the slug \"dap\".",
  "hint": "List the valid slugs with GET /api/v1/products."
}
```

## Rate limits

The limit is 60 requests a minute for each IP address. It is counted separately on each server, so treat it as approximate. Every API response carries `RateLimit-Policy` and `RateLimit` headers. Over the limit you get status 429 with `Retry-After` in seconds.

## Versions

The version is in the path. Changes that could break your program go in a new version, such as `/api/v2`. Before an old version is removed, its responses carry the `Deprecation` and `Sunset` headers for at least six months.

## Markdown pages

Send `Accept: text/markdown` to get a page as Markdown. Product, service and article addresses also work with `.md` at the end, for example `https://jkfertilizers.com/products/prom.md`. Start from [llms.txt](https://jkfertilizers.com/llms.txt).

## For AI agents

- [MCP servers](https://jkfertilizers.com/developers/mcp) for Claude, ChatGPT and other clients.
- [Resource catalog](https://jkfertilizers.com/.well-known/ai-catalog.json) with every server, skill and API.
- [Source code and agent skills](https://github.com/jaainil/jkfertilizers.com) on GitHub.
