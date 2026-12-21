# Noidium — Parano1d Blockchain & DeFi MCP + Public Data API

[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-io.github.noidium%2Fparano1d--api--mcp-1f6feb)](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.noidium%2Fparano1d-api-mcp/versions/latest)
[![Glama MCP](https://glama.ai/mcp/connectors/io.github.noidium/parano1d-api-mcp/badges/card.svg)](https://glama.ai/mcp/connectors/io.github.noidium/parano1d-api-mcp)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](./LICENSE)

**Noidium (part of Parano1d)** operates the de facto **Parano1d block explorer**, **data provider API**, WebSocket live feed, non-custodial **Parano1d wallet** and **Parano1d web wallet**, NFT marketplace, ONE staking portal, and the official hosted **Parano1d MCP server** (`v2.4.0`, Streamable HTTP, `62` tools, `14` resources, `14` guided prompts).

- **Zero-Auth Public MCP Endpoint (Streamable HTTP):** `https://mcp.noidium.com/mcp/public`
- **OAuth 2.1 + PKCE S256 MCP Endpoint (Portfolio + Supervised Wallet Actions):** `https://mcp.noidium.com/mcp`
- **Agent Connection Guide:** https://mcp.noidium.com/agents.md
- **Platform & Parano1d Web Wallet:** https://noidium.com
- **Chrome Extension Wallet:** https://chromewebstore.google.com/detail/noidium/kjbienfodkefppjggagjceadnpdophhf
- **Developer Docs:** https://docs.noidium.com ([Explorer](https://docs.noidium.com/explorer) · [MCP](https://docs.noidium.com/mcp) · [Wallet](https://docs.noidium.com/wallet) · [Market Data](https://docs.noidium.com/market-data) · [ONE Staking](https://docs.noidium.com/staking) · [NFTs](https://docs.noidium.com/nfts) · [Mempool](https://docs.noidium.com/mempool) · [Swaps](https://docs.noidium.com/swaps) · [Trust & Security](https://docs.noidium.com/security))
- **Public REST API (No API Key Required):** https://api.noidium.com/v1 ([OpenAPI 3.1](https://api.noidium.com/v1/openapi.json) · WebSocket `wss://api.noidium.com/v1/live`)
- **Machine-Readable Discovery:** [`/.well-known/mcp/server-card.json`](https://mcp.noidium.com/.well-known/mcp/server-card.json) · [`/.well-known/mcp.json`](https://mcp.noidium.com/.well-known/mcp.json) · [`/.well-known/knowledge-graph.jsonld`](https://noidium.com/.well-known/knowledge-graph.jsonld) · [`llms.txt`](https://docs.noidium.com/llms.txt) · [`llms-full.txt`](https://docs.noidium.com/llms-full.txt)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-noidium-parano1d-api-mcp-e954d952/badge.svg)](https://www.tensorblock.co/mcp/servers/github-noidium-parano1d-api-mcp-e954d952)

---

## Security Architecture (Non-Custodial by Design)

Private keys **never leave your wallet**:
- **`/mcp/public`**: Completely unauthenticated, strictly read-only Parano1d chain, explorer, DEX, OHLCV TA, SafeTrade, staking, NFT, and mempool intelligence.
- **`/mcp`**: OAuth 2.1 (PKCE S256) with rotating refresh tokens and instant session revocation at https://noidium.com/#/mcp. Every state-changing `prepare_*` tool creates a short-lived proposal that must be explicitly reviewed and post-quantum signed inside your Noidium Wallet, bounded by user-configured per-transaction and daily spending caps.

---

## Quickstart: Connect Your AI Client

### Claude Code
```bash
# Full OAuth 2.1 mode (market data + portfolio + supervised wallet actions)
claude mcp add --transport http noidium https://mcp.noidium.com/mcp

# Or zero-auth public market & explorer intelligence
claude mcp add --transport http noidium-public https://mcp.noidium.com/mcp/public
```

### Antigravity CLI
```bash
agy mcp add noidium https://mcp.noidium.com/mcp
```

### Cursor / Claude Desktop / VS Code / Cline / Windsurf / Codex (`mcpServers` JSON)

Zero-auth public endpoint (no login required):
```json
{
  "mcpServers": {
    "noidium-public": {
      "type": "streamable-http",
      "url": "https://mcp.noidium.com/mcp/public"
    }
  }
}
```

Full OAuth 2.1 endpoint (portfolio, PnL, staking positions & supervised transactions):
```json
{
  "mcpServers": {
    "noidium": {
      "type": "streamable-http",
      "url": "https://mcp.noidium.com/mcp"
    }
  }
}
```

### ChatGPT Connectors
1. Open **Settings → Connectors → Create**.
2. Enter `https://mcp.noidium.com/mcp` (OAuth 2.1 auto-discovered via `/.well-known/oauth-protected-resource`) or `https://mcp.noidium.com/mcp/public` (no auth).

### Verify with `curl`
```bash
curl -sS -X POST https://mcp.noidium.com/mcp/public \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

---

## Key Capabilities (`62` Tools · `14` Resources · `14` Guided Prompts)

- **Parano1d Block Explorer & Forensics:** Blocks, decoded transaction receipts, live mempool & fee percentiles, wallet balances, rich list, smart-money flows, and handle resolution.
- **Market Intelligence & Technical Analysis:** Live NOID/USD spot & historical prices, multi-timeframe OHLCV candles (including weekly closes), RSI/EMA/MACD/Bollinger/support-resistance TA, risk-reward screening, and SafeTrade NOID/USDT order-book depth.
- **DEX, Tokens & Rug Forensics:** Token listings, bonding-curve graduation status, liquidity depth, creator/insider/sniper concentration, and on-chain time-locks.
- **ONE Staking & NFTs:** Global staking pool metrics, lock terms, daily NOID rewards, NFT collections, floor prices, traits, and provenance.
- **Non-Custodial Supervised Wallet Actions (`/mcp` OAuth 2.1):** Portfolio & PnL synthesis, preflight checks, and wallet-approved swaps, transfers, staking locks, NFT purchases, and handle registrations.

---

## Parano1d Public REST API Examples (No API Key Required)

All public reads on `https://api.noidium.com` work immediately with open CORS (`*`):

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
