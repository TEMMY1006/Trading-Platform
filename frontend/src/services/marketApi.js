
const demoMarkets = [
  {
    id: "btc",
    name: "Bitcoin",
    symbol: "BTC",
    price: 67250.42,
    change: 2.41,
    volume: 28400000000,
    color: "#f7931a"
  },
  {
    id: "eth",
    name: "Ethereum",
    symbol: "ETH",
    price: 3520.18,
    change: 1.28,
    volume: 14200000000,
    color: "#8795f5"
  },
  {
    id: "sol",
    name: "Solana",
    symbol: "SOL",
    price: 148.62,
    change: -0.84,
    volume: 3100000000,
    color: "#9b8cff"
  },
  {
    id: "bnb",
    name: "BNB",
    symbol: "BNB",
    price: 598.30,
    change: 0.67,
    volume: 1800000000,
    color: "#f3ba2f"
  },
  {
    id: "xrp",
    name: "XRP",
    symbol: "XRP",
    price: 0.624,
    change: -1.16,
    volume: 1200000000,
    color: "#8b98a9"
  },
  {
    id: "ada",
    name: "Cardano",
    symbol: "ADA",
    price: 0.452,
    change: 3.08,
    volume: 780000000,
    color: "#3478c8"
  }
];

export async function getMarketData() {
  return Promise.resolve(demoMarkets);
}

export async function getMarketById(id) {
  const markets = await getMarketData();

  return markets.find((item) => item.id === id) ?? null;
}
