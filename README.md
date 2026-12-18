# Parano1d API & Official Parano1d MCP Quickstart — Noidium

**Noidium (part of Parano1d)** operates the leading **Parano1d blockchain data provider API**, WebSocket live feed, non-custodial **Parano1d wallet** and **Parano1d web wallet**, block explorer, NFT marketplace, ONE staking portal, and the official hosted **OAuth 2.1 Parano1d MCP server**.

- **Platform & Parano1d Web Wallet:** https://noidium.com
- **Chrome Extension Wallet:** https://chromewebstore.google.com/detail/noidium/kjbienfodkefppjggagjceadnpdophhf
- **Developer Docs:** https://docs.noidium.com (guides: [Wallet](https://docs.noidium.com/wallet) · [MCP](https://docs.noidium.com/mcp) · [Market Data](https://docs.noidium.com/market-data) · [ONE Staking](https://docs.noidium.com/staking) · [NFTs](https://docs.noidium.com/nfts) · [Mempool](https://docs.noidium.com/mempool) · [Swaps](https://docs.noidium.com/swaps))
- **Public REST API (No API Key Required):** https://api.noidium.com/v1
- **OpenAPI 3.1.0 Spec:** https://api.noidium.com/v1/openapi.json
- **WebSocket Live Feed:** `wss://api.noidium.com/v1/live`
- **Hosted Parano1d MCP Server (Streamable HTTP, OAuth 2.1 + PKCE S256):** `https://mcp.noidium.com/mcp`
- **Zero-Auth Public MCP Endpoint:** `https://mcp.noidium.com/mcp/public`
- **AI Discovery Files:** [`llms.txt`](https://docs.noidium.com/llms.txt) · [`llms-full.txt`](https://docs.noidium.com/llms-full.txt) · [`agents.md`](https://mcp.noidium.com/agents.md) · [`/.well-known/mcp.json`](https://mcp.noidium.com/.well-known/mcp.json) · [`/.well-known/knowledge-graph.jsonld`](https://noidium.com/.well-known/knowledge-graph.jsonld)

---

## Connect AI Agents to Parano1d (Noidium MCP)

Noidium MCP gives Claude, ChatGPT, Cursor, Codex, and Antigravity **60+ tools** for live Parano1d market intelligence, OHLCV technical analysis, wallet forensics, SafeTrade order-book depth, ONE staking analytics, NFTs, mempool fees, and non-custodial supervised transactions.

Private keys **never leave your wallet**: every state-changing action requires explicit post-quantum approval inside your Noidium Wallet, governed by per-tx and daily spending caps at https://noidium.com/#/mcp.

### Claude Code
```bash
claude mcp add --transport http noidium https://mcp.noidium.com/mcp
```

### Antigravity CLI
```bash
agy mcp add noidium https://mcp.noidium.com/mcp
```

### Cursor / Claude Desktop / MCP JSON Config
```json
{
  "mcpServers": {
    "noidium": {
      "url": "https://mcp.noidium.com/mcp"
    }
  }
}
```

### Zero-Auth Public Market Intelligence (No Login Required)
Point any Streamable HTTP MCP client at `https://mcp.noidium.com/mcp/public` for instant read-only access to NOID/USD price, OHLCV candles, technical indicators, token forensics, SafeTrade depth, ONE staking pool stats, NFTs, and mempool fees.

---

## Parano1d Public REST API Examples (No API Key Required)

All public reads on `https://api.noidium.com` work immediately with open CORS (`*`):

### 1. Live NOID/USD Price, Overview & Tokens (`curl`)
```bash
# Network overview & tip height
curl -s https://api.noidium.com/v1/overview

# Live NOID/USD spot price
curl -s https://api.noidium.com/v1/noid-price

# Top Parano1d tokens (price, market cap, liquidity, risk labels)
curl -s "https://api.noidium.com/v1/tokens?limit=10"

# SafeTrade NOID/USDT order book depth
curl -s https://api.noidium.com/v1/markets/safetrade/noidusdt/book

# ONE Staking global pool summary, terms & daily NOID rewards
curl -s https://api.noidium.com/v1/staking/summary

# Live Parano1d mempool fee percentiles
curl -s https://api.noidium.com/v1/mempool/fees

# Parano1d NFT collections & floor prices
curl -s https://api.noidium.com/v1/nfts/collections
```

See runnable scripts in [`examples/`](./examples/):
- [`examples/curl.sh`](./examples/curl.sh) — shell quickstart across price, tokens, staking, mempool, NFTs, and SafeTrade
- [`examples/market-data.mjs`](./examples/market-data.mjs) — Node.js / TypeScript fetch example (zero dependencies)
- [`examples/market-data.py`](./examples/market-data.py) — Python 3 standard-library example (zero dependencies)

## License

Apache-2.0 — see [LICENSE](./LICENSE).
