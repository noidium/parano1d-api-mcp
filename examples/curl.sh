#!/usr/bin/env bash
set -euo pipefail
API="https://api.noidium.com"

echo "=== Parano1d Overview ==="
curl -sS "$API/v1/overview" | head -c 400; echo ""

echo "=== NOID/USD Price ==="
curl -sS "$API/v1/noid-price" | head -c 400; echo ""

echo "=== ONE Staking Summary ==="
curl -sS "$API/v1/staking/summary" | head -c 400; echo ""

echo "=== Mempool Fees ==="
curl -sS "$API/v1/mempool/fees" | head -c 400; echo ""
