#!/usr/bin/env python3
"""Zero-dependency Python 3 example querying the Noidium Parano1d Data Provider API."""
import json
import urllib.request

API = "https://api.noidium.com"

def get_json(path: str):
    with urllib.request.urlopen(f"{API}{path}", timeout=15) as r:
        return json.loads(r.read().decode("utf-8"))

if __name__ == "__main__":
    overview = get_json("/v1/overview")
    price = get_json("/v1/noid-price")
    staking = get_json("/v1/staking/summary")
    print("Tip:", overview.get("tip_height", overview.get("height")))
    print("NOID/USD:", price.get("usd", price.get("price_usd")))
    print("ONE Staking Participants:", staking.get("participants"))
