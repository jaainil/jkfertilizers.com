# AGENTS.md

Website of J K Fertilizers (https://jkfertilizers.com): React 19, Vite 8 and Tailwind 4, prerendered to static pages and hosted on Vercel. [AGENT.md](AGENT.md) describes the design system, content format and components. Read it before changing pages.

## Commands

```bash
bun install
bun run dev        # http://localhost:3000, without the API
bun run build      # pages, sitemap, Markdown, RSS, skills and server/data.json
bun run typecheck
bun run test:api   # needs a build first
```

## Where things are

| Path | Contents |
| --- | --- |
| `src/content/` | Products, services, articles and reference pages (`docs/`) as MDX. The source of truth for all facts. |
| `api/index.mjs`, `server/` | REST API, `/ask` and the two MCP servers. They only read `server/data.json`, which the build writes. |
| `middleware.ts` | Sends Markdown to agents that ask for it. |
| `scripts/generate-agent-files.mjs` | Writes `server/data.json`, server cards, the resource catalog and section `llms.txt` files. |
| `public/.well-known/agent-skills/` | Our public skills. The build copies them to `skills/`; edit the originals. |
| `plugin.json`, `mcp.json` | Agent Plugins manifest for `skills/` and the MCP servers. |

## Rules

- Do not invent product facts, prices or certifications. Take them from `src/content/`.
- Changing the API means changing `public/openapi.json`, `src/content/docs/developers/index.mdx` and the tests too.
- `.agents/skills/` holds third-party tools for developing this site. They are not part of our product.

## Using the business, not the code

Connect to `https://jkfertilizers.com/mcp` or read https://jkfertilizers.com/developers. No key is needed.
