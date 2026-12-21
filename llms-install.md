# Installing Noidium — Parano1d Blockchain & DeFi MCP

Noidium provides two hosted **Streamable HTTP** MCP endpoints — no local packages, Docker containers, or API keys are required:

- **Zero-Auth Public Endpoint (`https://mcp.noidium.com/mcp/public`)**: Instant read-only access to live Parano1d (NOID) market data, OHLCV candles, technical analysis, token forensics, SafeTrade order-book depth, ONE staking analytics, NFTs, blocks, transactions, and mempool fees.
- **OAuth 2.1 + PKCE S256 Endpoint (`https://mcp.noidium.com/mcp`)**: Everything in `/mcp/public` plus authenticated portfolio analytics, PnL, staking positions, and non-custodial human-approved supervised transactions (your private keys never leave your Noidium Wallet).

## Configuration

### Zero-Auth Public Mode (works in every MCP client with zero login)

Add to your MCP client config (Cline Remote Servers, Claude Desktop, Cursor `.cursor/mcp.json`, VS Code, Windsurf, Codex, or Antigravity):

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

### Full OAuth 2.1 Mode (Portfolio + Supervised Non-Custodial Wallet Actions)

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

### CLI Quick Install

```bash
# Claude Code
claude mcp add --transport http noidium https://mcp.noidium.com/mcp

# Antigravity CLI
agy mcp add noidium https://mcp.noidium.com/mcp
```

## Verify Connection

```bash
curl -sS -X POST https://mcp.noidium.com/mcp/public \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```
