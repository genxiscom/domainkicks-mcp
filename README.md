# DomainKicks MCP Server

Zero-auth MCP server for **real-time registrar domain availability** (up to 50 domains/call across 800+ TLDs), **AI brand naming**, and **GAVEL evidence-backed domain valuation**.

- **Official MCP Registry:** `com.domainkicks/domainkicks`
- **Remote Endpoint:** `https://domainkicks.com/mcp` (Streamable HTTP, no API key required)
- **Docs:** https://domainkicks.com/mcp-docs
- **OpenAPI 3.1:** https://domainkicks.com/openapi.json

## Quick Setup (Remote HTTP — Recommended)

Add this to Claude Desktop, Cursor, Windsurf, VS Code, or Antigravity:

```json
{
  "mcpServers": {
    "domainkicks": {
      "url": "https://domainkicks.com/mcp"
    }
  }
}
```

## Quick Setup (stdio via `npx`)

For MCP clients that only support stdio:

```json
{
  "mcpServers": {
    "domainkicks": {
      "command": "npx",
      "args": ["-y", "domainkicks-mcp"]
    }
  }
}
```

## Tools

| Tool | Auth | Description |
| :--- | :--- | :--- |
| `search_domains` | None | Keyword-driven available domain search with live registrar pricing, brandability scores, and direct registration links. |
| `suggest_for_project` | None | Pass a plain-language project description and get live-verified available brandable domains. |
| `check_domains` | None | Check up to 50 exact domain names per call across 800+ TLDs. |
| `gavel_appraise_domain` | None (quick) | Evidence-backed GAVEL valuation for a single domain. |
| `gavel_appraise_domains` | None (quick) | Batch GAVEL valuation across multiple domains. |

## License

MIT — Part of the [GenXis](https://genxis.com) portfolio of sites. © 2026 GenXis, Inc.
