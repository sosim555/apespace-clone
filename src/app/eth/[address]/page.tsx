import { Header } from "@/components/Header";
import { TradingChart } from "@/components/TradingChart";
import { TokenMetadata, LiquidityInfo } from "@/components/TokenMetadata";
import { TransactionsTable } from "@/components/TransactionsTable";
import { TokenOwnership, NotesPanel, SupportedDexes } from "@/components/TokenOwnership";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Share2, ExternalLink, Copy, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { formatNumber } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ address: string }>;
}

export default async function TokenDetailPage({ params }: PageProps) {
  const { address } = await params;

  // Mock token data
  const tokenData = {
    name: "Wrapped Ether",
    symbol: "WETH",
    pairSymbol: "USDC",
    address: address,
    price: 3245.67,
    priceChange24h: 2.34,
    priceChange1h: 0.45,
    high24h: 3298.45,
    low24h: 3189.23,
    volume24h: 1245678900,
    liquidity: 567890123,
    marketCap: 38976543210,
    fdv: 45678901234,
    holders: 456789,
    txCount: 12345,
    dex: "Uniswap V3",
  };

  return (
    <div className="min-h-screen bg-[#0f1114]">
      <Header />

      <main className="container max-w-screen-2xl mx-auto px-4 py-6">
        {/* Token Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center">
              <span className="text-lg font-bold text-black">{tokenData.symbol.slice(0, 2)}</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold">{tokenData.name}</h1>
                <Badge variant="outline" className="text-cyan-400 border-cyan-400/50">
                  {tokenData.symbol}/{tokenData.pairSymbol}
                </Badge>
                <Badge variant="outline" className="text-muted-foreground border-border/50">
                  {tokenData.dex}
                </Badge>
              </div>
              <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                <span>Token: {address.slice(0, 10)}...{address.slice(-8)}</span>
                <Copy className="h-3 w-3 cursor-pointer hover:text-foreground" />
                <ExternalLink className="h-3 w-3 cursor-pointer hover:text-foreground" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-3xl font-bold">${tokenData.price.toLocaleString()}</p>
              <p
                className={`text-sm flex items-center justify-end gap-1 ${
                  tokenData.priceChange24h >= 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                {tokenData.priceChange24h >= 0 ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowDownRight className="h-4 w-4" />
                )}
                {Math.abs(tokenData.priceChange24h)}% (24h)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Star className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Share2 className="h-4 w-4" />
              </Button>
              <Button className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-black font-semibold">
                Swap
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
          {[
            { label: "24h High", value: `$${tokenData.high24h.toLocaleString()}` },
            { label: "24h Low", value: `$${tokenData.low24h.toLocaleString()}` },
            { label: "24h Volume", value: formatNumber(tokenData.volume24h) },
            { label: "Liquidity", value: formatNumber(tokenData.liquidity) },
            { label: "Market Cap", value: formatNumber(tokenData.marketCap) },
            { label: "FDV", value: formatNumber(tokenData.fdv) },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-card rounded-lg border border-border/50 p-3"
            >
              <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-sm font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Left Sidebar - Token Info */}
          <div className="space-y-6">
            <TokenMetadata
              tokenName={tokenData.name}
              tokenSymbol={tokenData.symbol}
              tokenAddress={tokenData.address}
              pairSymbol={tokenData.pairSymbol}
              pairAddress={tokenData.address}
              dex={tokenData.dex}
            />
            <LiquidityInfo dex={tokenData.dex} pairAddress={tokenData.address.slice(0, 10) + "...5640"} />
            <LiquidityInfo dex="SushiSwap" pairAddress="0x5a32...747f" />
          </div>

          {/* Center - Chart and Transactions */}
          <div className="xl:col-span-2 space-y-6">
            <TradingChart symbol={tokenData.symbol} pairSymbol={tokenData.pairSymbol} />
            <TransactionsTable />
          </div>

          {/* Right Sidebar - Ownership and Notes */}
          <div className="space-y-6">
            <TokenOwnership />
            <NotesPanel />
            <SupportedDexes />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-12 py-8">
        <div className="container max-w-screen-2xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              </div>
              <span className="font-bold text-lg ape-gradient">ApeSpace</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">API</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
            <p className="text-xs text-muted-foreground">
              2024 ApeSpace. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
