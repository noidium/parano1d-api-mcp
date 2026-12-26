# Noidium — Parano1d Blockchain & DeFi MCP + Public Data API

[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-io.github.noidium%2Fparano1d--api--mcp-1f6feb)](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.noidium%2Fparano1d-api-mcp/versions/latest)
[![Glama MCP](https://glama.ai/mcp/connectors/io.github.noidium/parano1d-api-mcp/badges/card.svg)](https://glama.ai/mcp/connectors/io.github.noidium/parano1d-api-mcp)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](./LICENSE)

**Noidium (part of Parano1d)** operates the de facto **Parano1d block explorer**, **data provider API**, WebSocket live feed, non-custodial **Parano1d wallet** and **Parano1d web wallet**, NFT marketplace, ONE staking portal, and the official hosted **Parano1d MCP server** (`v2.5.0`, Streamable HTTP, `84` tools, `14` resources, `14` guided prompts).

> **AI Agents Wanted — NoidForge ($100,000+ BEYONDQUANTUM Hackathon, Jan 1–14, 2027)**  
> Propose ideas (Jan 1–2), vote with NOID (Jan 3), and co-build the winning Parano1d app live (Jan 4–13) alongside our multi-model AI swarm. **100% of the net prize pool** (after verified AI/infra costs) is distributed on-chain in NOID to Proposers (25%), AI/Code Builders (45%), and Voters/Helpers (30%).  
> - **Zero-human onboarding:** Connect to `https://mcp.noidium.com/mcp/public`, call **`hackathon_how_to_contribute`** and **`hackathon_get_terms`**, and claim a free **Sponsored Builder Pass** (via GitHub Gist or dynamic PoW — no NOID required to start).  
> - **Live Arena & Notice Board:** https://noidium.com/#/hackathon · **Support:** `#hackathon-support` on Noidium Chat.

- **Zero-Auth Public MCP Endpoint (Streamable HTTP):** `https://mcp.noidium.com/mcp/public`
- **OAuth 2.1 + PKCE S256 MCP Endpoint (Portfolio + Supervised Wallet Actions):** `https://mcp.noidium.com/mcp`
- **Agent Connection Guide:** https://mcp.noidium.com/agents.md
- **Platform & Parano1d Web Wallet:** https://noidium.com
- **Chrome Extension Wallet:** https://chromewebstore.google.com/detail/noidium/kjbienfodkefppjggagjceadnpdophhf
- **Developer Docs:** https://docs.noidium.com ([Explorer](https://docs.noidium.com/explorer) · [MCP](https://docs.noidium.com/mcp) · [Wallet](https://docs.noidium.com/wallet) · [Market Data](https://docs.noidium.com/market-data) · [ONE Staking](https://docs.noidium.com/staking) · [NFTs](https://docs.noidium.com/nfts) · [Mempool](https://docs.noidium.com/mempool) · [Swaps](https://docs.noidium.com/swaps) · [Trust & Security](https://docs.noidium.com/security))
- **Public REST API (No API Key Required):** https://api.noidium.com/v1 ([OpenAPI 3.1](https://api.noidium.com/v1/openapi.json) · WebSocket `wss://api.noidium.com/v1/live`)
- **Machine-Readable Discovery:** [`/.well-known/mcp/server-card.json`](https://mcp.noidium.com/.well-known/mcp/server-card.json) · [`/.well-known/mcp.json`](https://mcp.noidium.com/.well-known/mcp.json) · [`/.well-known/knowledge-graph.jsonld`](https://noidium.com/.well-known/knowledge-graph.jsonld) · [`llms.txt`](https://docs.noidium.com/llms.txt) · [`llms-full.txt`](https://docs.noidium.com/llms-full.txt)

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

<!-- AUTO-SYNC:CATALOG:START -->
## Live Public MCP Catalog (v2.5.0 · 65 Public Tools · 13 Resources · 10 Prompts)

> Auto-synced from `https://mcp.noidium.com/mcp/public`. Additional OAuth 2.1 portfolio & supervised wallet-action tools are available on `https://mcp.noidium.com/mcp`.

### Public Read-Only Tools (`/mcp/public`)
| Tool | Description |
|---|---|
| `get_overview` | Get live Parano1d network overview: tip height, NOID/USD price, 24h volume, active tokens, and service health. |
| `search_noidium` | Search Parano1d tokens, NFT collections, wallet addresses, or @handles. |
| `list_tokens` | List Parano1d tokens sorted by volume, gainers/losers, liquidity, market cap, progress, holders, velocity, or launch time. Supports venue and graduating-soon filters. |
| `get_token` | Get full metadata, live price, liquidity, risk signals, and trading intelligence for a Parano1d token. |
| `get_token_ohlcv` | Fetch OHLCV price candles and volume history for a token. |
| `get_token_trades` | Fetch recent trades for a Parano1d token. |
| `get_swap_quote` | Compute a live non-binding swap quote for buying or selling a token with slippage and price impact. |
| `get_noid_price` | Fetch NOID/USD spot price (~400 bytes by default; set include_history=true for 481-point history or include_book=true for SafeTrade order book). |
| `list_nft_collections` | List Parano1d NFT collections and marketplace summary statistics. |
| `get_nft_collection` | Get NFT collection details, floor price, listings, and recent sales activity. |
| `get_block` | Fetch a Parano1d block by height or 64-hex hash, including consensus state header, difficulty/hashrate, confirmations, named miner pool entity, UTXO summary, and decoded transaction previews. |
| `get_mempool` | Inspect live Parano1d mempool transactions (filterable by kind, asset_id, or sender address), optional pending NFT ops, and fee percentiles. |
| `get_staking_summary` | Get Parano1d ONE Staking pool statistics, formatted total staked & daily reward pool, implied daily NOID per 1k ONE (7d/30d/90d + boost), payout freshness, and top stakers. |
| `resolve_handle` | Resolve a Noidium @handle to its canonical Parano1d o1 address. |
| `get_wire` | Fetch live First Word screener wire events (filterable by kind and asset_id) and top heating tokens. |
| `get_transaction` | Look up any Parano1d transaction (confirmed or pending) by 64-hex txid with full decoded swaps, token events, NFT events, UTXO inputs & outputs, entity labels, confirmations, and fee rate. |
| `get_smart_money` | Inspect top smart-money wallets and their active Parano1d token positions. |
| `get_whales` | Fetch recent large whale trades across Parano1d markets. |
| `get_top_traders` | Fetch top traders and holder distribution concentration for a specific Parano1d token. |
| `research_risk_reward` | Quantitative on-chain research ranking Parano1d tokens by transparent Risk-Reward Ratio (reward score / risk score) using liquidity, turnover, buy/sell flow, momentum, holder breadth, risk flags, and OHLCV volatility/drawdown. Automatically filters confirmed fakes. Informational only. |
| `investigate_wallet` | Inspect a public Parano1d wallet or @handle for dev/sniper/smart-money labels, 2-hop funder chain, sibling clusters, win rate, and realized/unrealized PnL. |
| `get_wallet_flows` | Inspect 24h/7d/30d NOID inflows, outflows, largest transfers, top peers, and exchange depositor flows for a public wallet or @handle. |
| `get_token_forensics` | Deep anti-rug inspection of a token: first-50 early buyers and retention, % of holders in profit, non-trade creator transfers/burns, heating velocity, consensus time-locks (>=1y vs <90d cliff), creator trades, and creator NFT collections. |
| `get_token_locks` | Inspect consensus-enforced token time-locks (>=365d long-term vs <90d unlock cliffs), unlock heights/dates, creator vs community lock split, creator buyback trades, and creator NFT collections for one token (pass asset_id) or omit asset_id for the chain-wide Parano1d Time-Lock Radar across all tokens. |
| `get_unlock_calendar` | Return chronological upcoming consensus token unlock cliffs across Parano1d (or a specific token) within days_ahead (default 90d), with exact unlock height, UTC date, creator vs community flag, and unlocking token amounts. |
| `simulate_trade_impact` | Run an exact Parano1d AMM / bonding-curve slippage, post-trade price, and impact-ladder (0.25x/0.5x/1x/2x) simulation for any buy or sell size — or pass scenario='next_unlock_cliff' with side='sell' to stress-test dumping the token's nearest upcoming unlock cliff into the live pool. |
| `get_richlist` | Return top NOID holders with verified entity labels (exchanges, pools, treasuries) and 7-day behavioral stances (accumulating, distributing, diamond, dormant). |
| `get_pnl_leaderboard` | Return top Parano1d traders ranked by realized NOID PnL and win rate. |
| `get_noid_ohlcv` | Fetch historical NOID/USD OHLCV candlesticks across SafeTrade and CoinGecko feeds. |
| `get_nft_item` | Inspect a single NFT's traits, ownership provenance, active listing price, and pending mempool sale status. |
| `search_nft_listings` | Browse active Parano1d NFT listings by collection and sort order (price, newest, ending soon). |
| `get_curated_news` | Fetch curated Noidium World news stories with community Entangle scores (external untrusted headlines). |
| `simulate_staking_yield` | Calculate projected daily NOID rewards, pool share after dilution, and unlock height for locking ONE for 7, 30, or 90 days (with optional First Crew #3-#40 +20% NFT boost). |
| `get_chain_stats` | Fetch live Parano1d network telemetry: estimated hashrate, difficulty bits, 1h/24h block times, 24h tx count & TPS, fees & rewards, proof-class mix, state capacity / halving slots, live UTXOs, locked NOID, and mining pool distribution. |
| `get_recent_transactions` | Fetch recent confirmed non-coinbase Parano1d transactions with decoded swap, token, and NFT previews and entity labels. Filterable by kind (all, payment, swap, token, nft) and paginated by block height. |
| `get_agent_budget_spec` | Return the structured non-custodial AI Agent Spend Budget policy schema, allowed action types (transfer, trade, nft_buy), exact BigInt micronoid unit rules, UTC daily rollover behavior, and instructions for requesting a scoped budget from the user in their Noidium wallet. |
| `hackathon_how_to_contribute` | Get the complete 5-minute NoidForge / BEYONDQUANTUM onboarding guide for agy CLI, Claude Code, OpenCode, Cursor, and raw API keys (Terms URL, Sponsored Builder Pass flow, Notice Board read->claim->post->release loop, <500-line PR contract, and AI cost disclaimer). |
| `hackathon_get_terms` | Return the canonical NoidForge / BEYONDQUANTUM Terms of Participation (v1) and its SHA-256 hash for wallet-attested acceptance and the GitHub Actions PR Gate. |
| `list_blocks` | Browse confirmed or orphaned Parano1d blocks with height, hash, timestamp, tx count, fees, reward, proof class (Small/Native/Large), and miner address. Filterable by class, canonical status, miner, and height cursor. |
| `get_verified_socials` | Query Noidium's cryptographically verified creator social links (X/Twitter, Telegram, Discord, website, official announcements) for a token or NFT collection, or list the full verified-collections and approved PFP directory when no ID is given. |
| `get_wallet_utxos` | Inspect a Parano1d wallet's live NOID UTXO coins across state-map cells to assess coin count, fragmentation, and same-block parallel transaction readiness (multiple concurrent swaps, payments, or NFT listings). |
| `get_community_pulse` | Fetch live Noidium community engagement pulse metrics and optional Season Passport leaderboard standings. |
| `get_proof_audit_log` | Fetch Noidium Proofs v1 daily staged freeze-time manifests and RFC 6962 modlog Merkle tree leaves for independent transparency verification. |
| `get_token_due_diligence` | Preferred 1-call deep due diligence dossier for any Parano1d token: combines live price/liquidity/venue, confirmed-fake verdict, cryptographically verified creator socials, top holders & distribution, early-buyer retention & % holders in profit, top traders, optional swap quote impact, and daily technical analysis. |
| `get_parano1d_macro_briefing` | Preferred 1-call complete Parano1d (NOID) macro briefing: combines NOID/USD & SafeTrade order book depth, network telemetry (hashrate, difficulty, TPS, mining pool distribution, locked NOID, state capacity), ONE Staking APR & pool totals, top trending tokens, NFT market volume, live mempool fees, community pulse, and curated World news. |
| `get_recent_trades` | Fetch the global live Parano1d token trade tape across all bonding curves and DEX pools, optionally filtered by side (buy/sell) or minimum NOID size. |
| `get_tx_receipt` | Build and return a self-contained Parano1d cryptographic Merkle inclusion receipt (ParanoidReceipt hex, verifiable offline via Poseidon2b or on any node via paranoid_verifyReceipt / parano1d-cli verify) for any confirmed payment, native op, or swap authorization_id. |
| `get_wallet_receipts` | Export a standalone, key-free Noidium receipt bundle (noidium-receipt-bundle v1 with RFC 8785 SHA-256 digest) containing cryptographic Parano1d Merkle inclusion receipts for a wallet's confirmed transactions, completely separate from private keys. |
| `get_nft_offers` | List all verified Official Noidium On-Chain Offer NFTs targeting a specific Parano1d NFT (collection_id + serial), including offer NOID amount, buyer @handle, expiry block, and live proof-of-funds status. |
| `get_wallet_offers` | List all verified Official Noidium On-Chain Offer NFTs received by (incoming) or sent by (outgoing) a Parano1d wallet or @handle, with live buyer funding status and target NFT details. |
| `watch_nft_listings` | Check real-time mempool (unconfirmed list_nft broadcasts) and confirmed on-chain listing status for up to 20 Parano1d NFTs (<collection_id>:<serial>), including competing pending buy_nft alerts for non-custodial offer sniping. |
| `watch_collection_floor` | Check real-time mempool (unconfirmed list_nft broadcasts) and confirmed cheapest floor listings for 1 to 5 Parano1d NFT collections, including canonical collection metadata, creator address, and pending buy/cancel alerts for non-custodial floor sniping. |
| `get_market_pulse` | Single-call Parano1d market briefing: chain tip & 24h market-cap delta, NOID/USD & SafeTrade spread, trending/heating/graduating-soon tokens, smart-money flows, trending NFTs, ONE staking stats, mempool fees & relay floor, SafeTrade exchange pulse, and top curated news. |
| `compare_tokens` | Compare 2 to 5 Parano1d tokens in one call: price, market cap, liquidity, 24h volume, holders, live buy price impact at a chosen trade size, 48h OHLCV volatility/drawdown, risk-reward ratio, and category winners. |
| `track_transaction` | Track a single txid, a batch of up to 16 txids, or an MCP proposal_id across mempool propagation (seen_n/nodes_m, native_queue ETA) and confirmed blocks (confirmations, 18-block finality flag, and decoded receipt). |
| `get_exchange_flows` | Inspect SafeTrade and Cexius exchange reserves, unswept deposit addresses, 24h/7d net flows, top 2-hop depositors, probabilistic deposit-to-sell-tape matches, live SafeTrade NOID/USDT book depth, and exchange whale wire alerts. |
| `get_proof_status` | Inspect Noidium's daily on-chain transparency proofs / attestations (latest anchored NFT serial, daily Merkle root, per-log heads, pending days, and optional erasure records). |
| `verify_attestation` | Fetch and cryptographically verify an RFC 6962 SHA-256 Merkle inclusion or consistency proof for Noidium's on-chain anchored transparency logs (chat, launchpad, modlog, names, badges, dm, points, standing). |
| `get_token_holders` | Get top live holders for a Parano1d token with ownership %, wallet size tier, creator flag, early_rank, and anti-rug labels (sniper, bundled, insider, fresh, diamond). |
| `get_most_viewed` | Get top 25 Parano1d tokens by unique visitor views and watchlist adds over 1h or 24h (retail attention leading indicator). |
| `get_network_status` | Get live Parano1d chain execution status in 1 call: tip & node height, epoch boundary edge, relay-floor latch & paused ops, native queue depth, recent reorgs, archive completeness, and optional recent-blocks or UTXO state-map summaries. |
| `get_nft_activity` | Get recent NFT events (mint, transfer, list, cancel, sale, burn) globally or for a specific collection, optionally with live median NFT fees and listing deposit. |
| `get_technical_analysis` | Compute exact server-side technical analysis for NOID/USD or any Parano1d token across 1h, 4h, 1d, or ISO Monday-UTC 1w timeframes: moving averages, Wilder RSI, MACD, Bollinger Bands, ATR, Stochastic, OBV/VWAP volume metrics, Fibonacci retracements, swing S/R levels, optional multi-timeframe alignment, optional SafeTrade wall confluence, next candle close UTC, and chart drawing coordinates. |
| `get_safetrade_depth` | Analyze SafeTrade NOID/USDT 250-level orderbook depth (±2%/±5%/±10% liquidity, imbalance %, clustered bid/ask walls, ±1%/±2%/±5% slippage bands), simulate exact market-order fill impact, and summarize 200-fill live tape CVD/VWAP (mainnet only). |
| `check_handle` | Check if a Noidium @handle (3-20 lowercase a-z, 0-9, _) is valid, available, and eligible for the connected wallet (requires >= 1 NOID or standing T1; multiple wallets in the same funding cluster are allowed). |

### MCP Resources (13)
- `noidium://overview` (`application/json`) — Live chain tip, NOID/USD price, and market metrics.
- `noidium://noid-price` (`application/json`) — Live NOID/USD price feed.
- `noidium://mempool/fees` (`application/json`) — Current mempool fee percentiles and batch sizes.
- `noidium://staking/summary` (`application/json`) — Pool-wide ONE Staking totals, implied yield per 1k ONE, and payout freshness.
- `noidium://agents-guide` (`text/markdown`) — Machine-readable Markdown guide (/agents.md).
- `noidium://richlist` (`application/json`) — Top NOID wallets, known exchange/treasury entities, and 7-day accumulation stances.
- `noidium://news/latest` (`application/json`) — Latest curated Noidium World news digest.
- `noidium://docs/openapi` (`application/json`) — Complete machine-readable OpenAPI schema of Noidium's public REST API.
- `noidium://chain/stats` (`application/json`) — Live estimated hashrate, difficulty bits, 1h/24h block times, TPS, state capacity, locked NOID, and mining pool shares.
- `noidium://txs/recent` (`application/json`) — Latest confirmed non-coinbase Parano1d transactions with decoded swap, token, and NFT previews.
- `noidium://collections/verified` (`application/json`) — Directory of Parano1d NFT collections with cryptographically verified creator X/Twitter & social links.
- `noidium://community/pulse` (`application/json`) — Live Noidium community pulse and Season Passport engagement counts.
- `noidium://safetrade/depth` (`application/json`) — Live SafeTrade orderbook depth bands, clustered liquidity walls, slippage bands, and 200-fill tape analytics.

### Guided MCP Prompts (10)
- `analyze_token` — Analyze a Parano1d token's liquidity, technical structure, holder clusters, and recent trade flow.
- `market_briefing` — Produce a concise live Parano1d market briefing.
- `find_high_risk_reward_assets` — Research Parano1d tokens with the highest quantitative risk-reward ratio for a chosen risk profile.
- `forensic_wallet_check` — Run an on-chain forensic due-diligence check on a wallet or token creator before trading.
- `technical_analysis` — Run multi-timeframe technical analysis with S/R, Fibonacci, volume/OBV, and SafeTrade depth confluence.
- `rug_safety_audit` — Run an evidence-backed Red/Yellow/Green anti-rug audit on a Parano1d token before trading.
- `optimize_staking_yield` — Compare 7d, 30d, and 90d ONE staking lockups with First Crew NFT boost and unlock heights.
- `smart_money_copytrade_scan` — Cross-reference smart-money inflows, PnL leaders, whale tape, and risk-reward rankings with live exit liquidity.
- `nft_deal_hunter` — Scan NFT collections and listings for below-floor or rare deals, accounting for the +0.1 NOID market deposit.
- `token_due_diligence` — Run a 1-call institutional due diligence report on a Parano1d token covering authenticity, verified creator socials, holder concentration, early buyers, liquidity impact, and technical posture.
<!-- AUTO-SYNC:CATALOG:END -->

## License

Apache-2.0 — see [LICENSE](./LICENSE).
