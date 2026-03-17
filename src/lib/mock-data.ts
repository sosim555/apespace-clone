export interface Token {
  id: string;
  name: string;
  symbol: string;
  address: string;
  price: number;
  priceChange1h: number;
  priceChange24h: number;
  volume24h: number;
  liquidity: number;
  marketCap: number;
  holders: number;
  txCount: number;
  chain: string;
  dex: string;
  logo?: string;
}

export interface Transaction {
  id: string;
  time: string;
  type: "buy" | "sell";
  priceUsd: number;
  priceToken: number;
  amount: number;
  totalUsd: number;
  maker: string;
  txHash: string;
}

export const mockTokens: Token[] = [
  {
    id: "1",
    name: "Wrapped Ether",
    symbol: "WETH",
    address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
    price: 3245.67,
    priceChange1h: 0.45,
    priceChange24h: 2.34,
    volume24h: 1245678900,
    liquidity: 567890123,
    marketCap: 38976543210,
    holders: 456789,
    txCount: 12345,
    chain: "eth",
    dex: "Uniswap V3",
    logo: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
  },
  {
    id: "2",
    name: "USD Coin",
    symbol: "USDC",
    address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    price: 1.0001,
    priceChange1h: 0.01,
    priceChange24h: 0.02,
    volume24h: 2345678901,
    liquidity: 987654321,
    marketCap: 32456789012,
    holders: 789012,
    txCount: 23456,
    chain: "eth",
    dex: "Uniswap V3",
    logo: "https://cryptologos.cc/logos/usd-coin-usdc-logo.png",
  },
  {
    id: "3",
    name: "Pepe",
    symbol: "PEPE",
    address: "0x6982508145454Ce325dDbE47a25d4ec3d2311933",
    price: 0.00001234,
    priceChange1h: 5.67,
    priceChange24h: 15.89,
    volume24h: 234567890,
    liquidity: 45678901,
    marketCap: 5678901234,
    holders: 234567,
    txCount: 8901,
    chain: "eth",
    dex: "Uniswap V2",
    logo: "https://cryptologos.cc/logos/pepe-pepe-logo.png",
  },
  {
    id: "4",
    name: "Shiba Inu",
    symbol: "SHIB",
    address: "0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE",
    price: 0.00002456,
    priceChange1h: -1.23,
    priceChange24h: -3.45,
    volume24h: 345678901,
    liquidity: 67890123,
    marketCap: 14567890123,
    holders: 1234567,
    txCount: 34567,
    chain: "eth",
    dex: "Uniswap V2",
    logo: "https://cryptologos.cc/logos/shiba-inu-shib-logo.png",
  },
  {
    id: "5",
    name: "Chainlink",
    symbol: "LINK",
    address: "0x514910771AF9Ca656af840dff83E8264EcF986CA",
    price: 14.56,
    priceChange1h: 0.89,
    priceChange24h: 4.56,
    volume24h: 456789012,
    liquidity: 123456789,
    marketCap: 8567890123,
    holders: 567890,
    txCount: 12345,
    chain: "eth",
    dex: "Uniswap V3",
    logo: "https://cryptologos.cc/logos/chainlink-link-logo.png",
  },
  {
    id: "6",
    name: "Uniswap",
    symbol: "UNI",
    address: "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984",
    price: 7.89,
    priceChange1h: -0.45,
    priceChange24h: 1.23,
    volume24h: 123456789,
    liquidity: 234567890,
    marketCap: 4789012345,
    holders: 345678,
    txCount: 7890,
    chain: "eth",
    dex: "Uniswap V3",
    logo: "https://cryptologos.cc/logos/uniswap-uni-logo.png",
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: "1",
    time: "2 mins ago",
    type: "buy",
    priceUsd: 3245.67,
    priceToken: 0.000308,
    amount: 1.5,
    totalUsd: 4868.50,
    maker: "0x1234...5678",
    txHash: "0xabcd...efgh",
  },
  {
    id: "2",
    time: "5 mins ago",
    type: "sell",
    priceUsd: 3244.12,
    priceToken: 0.000308,
    amount: 2.3,
    totalUsd: 7461.48,
    maker: "0x2345...6789",
    txHash: "0xbcde...fghi",
  },
  {
    id: "3",
    time: "8 mins ago",
    type: "buy",
    priceUsd: 3246.89,
    priceToken: 0.000308,
    amount: 0.8,
    totalUsd: 2597.51,
    maker: "0x3456...7890",
    txHash: "0xcdef...ghij",
  },
  {
    id: "4",
    time: "12 mins ago",
    type: "buy",
    priceUsd: 3243.45,
    priceToken: 0.000308,
    amount: 5.2,
    totalUsd: 16865.94,
    maker: "0x4567...8901",
    txHash: "0xdefg...hijk",
  },
  {
    id: "5",
    time: "15 mins ago",
    type: "sell",
    priceUsd: 3241.23,
    priceToken: 0.000308,
    amount: 1.1,
    totalUsd: 3565.35,
    maker: "0x5678...9012",
    txHash: "0xefgh...ijkl",
  },
  {
    id: "6",
    time: "18 mins ago",
    type: "buy",
    priceUsd: 3248.90,
    priceToken: 0.000308,
    amount: 3.7,
    totalUsd: 12020.93,
    maker: "0x6789...0123",
    txHash: "0xfghi...jklm",
  },
  {
    id: "7",
    time: "22 mins ago",
    type: "sell",
    priceUsd: 3240.56,
    priceToken: 0.000308,
    amount: 0.5,
    totalUsd: 1620.28,
    maker: "0x7890...1234",
    txHash: "0xghij...klmn",
  },
  {
    id: "8",
    time: "25 mins ago",
    type: "buy",
    priceUsd: 3247.34,
    priceToken: 0.000308,
    amount: 2.0,
    totalUsd: 6494.68,
    maker: "0x8901...2345",
    txHash: "0xhijk...lmno",
  },
];

export const generateCandleData = () => {
  const data = [];
  let basePrice = 3200;
  const now = Date.now();

  for (let i = 100; i >= 0; i--) {
    const time = now - i * 15 * 60 * 1000; // 15 min intervals
    const open = basePrice + (Math.random() - 0.5) * 50;
    const close = open + (Math.random() - 0.5) * 40;
    const high = Math.max(open, close) + Math.random() * 20;
    const low = Math.min(open, close) - Math.random() * 20;
    const volume = Math.random() * 1000000 + 500000;

    data.push({
      time: Math.floor(time / 1000),
      open: Number.parseFloat(open.toFixed(2)),
      high: Number.parseFloat(high.toFixed(2)),
      low: Number.parseFloat(low.toFixed(2)),
      close: Number.parseFloat(close.toFixed(2)),
      volume: Number.parseFloat(volume.toFixed(0)),
    });

    basePrice = close;
  }

  return data;
};

export const formatNumber = (num: number, decimals = 2): string => {
  if (num >= 1e9) return `$${(num / 1e9).toFixed(decimals)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(decimals)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(decimals)}K`;
  return `$${num.toFixed(decimals)}`;
};

export const formatPrice = (price: number): string => {
  if (price >= 1) return `$${price.toFixed(2)}`;
  if (price >= 0.01) return `$${price.toFixed(4)}`;
  if (price >= 0.0001) return `$${price.toFixed(6)}`;
  return `$${price.toFixed(10)}`;
};

export const shortenAddress = (address: string): string => {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};
