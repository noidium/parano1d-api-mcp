// Zero-dependency Node.js 20+ example querying the Noidium Parano1d Data Provider API.
const API = "https://api.noidium.com";

const [overview, price, staking, fees, nfts] = await Promise.all([
  fetch(`${API}/v1/overview`).then((r) => r.json()),
  fetch(`${API}/v1/noid-price`).then((r) => r.json()),
  fetch(`${API}/v1/staking/summary`).then((r) => r.json()),
  fetch(`${API}/v1/mempool/fees`).then((r) => r.json()),
  fetch(`${API}/v1/nfts/market`).then((r) => r.json()),
]);

console.log({
  tipHeight: overview.tip_height ?? overview.height,
  noidUsd: price.usd ?? price.price_usd,
  stakingParticipants: staking.participants,
  mempoolPending: fees.pending_count ?? fees.count,
  nftMarket: nfts,
});
