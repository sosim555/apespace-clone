import { Header } from "@/components/Header";
import { TokenListTable } from "@/components/TokenListTable";
import { TrendingUp, Flame, Zap, BarChart3, Users, Clock } from "lucide-react";

export default function HomePage() {
  const stats = [
    { label: "Total Pairs", value: "2,345,678", icon: BarChart3, color: "text-cyan-400" },
    { label: "24h Volume", value: "$12.5B", icon: TrendingUp, color: "text-green-400" },
    { label: "Active Traders", value: "156,789", icon: Users, color: "text-purple-400" },
    { label: "New Pairs Today", value: "1,234", icon: Zap, color: "text-yellow-400" },
  ];

  const trendingTokens = [
    { rank: 1, symbol: "PEPE", change: "+125.4%", hot: true },
    { rank: 2, symbol: "SHIB", change: "+45.2%", hot: true },
    { rank: 3, symbol: "DOGE", change: "+23.1%", hot: false },
    { rank: 4, symbol: "FLOKI", change: "+18.7%", hot: false },
    { rank: 5, symbol: "BONK", change: "+15.3%", hot: false },
  ];

  return (
    <div className="min-h-screen bg-[#0f1114]">
      <Header />

      <main className="container max-w-screen-2xl mx-auto px-4 py-6">
        {/* Hero Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            <span className="ape-gradient">ApeSpace</span> - DeFi Trading Analytics
          </h1>
          <p className="text-muted-foreground">
            Real-time trading data, analytics & market stats from the best crypto analytics platform
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-card rounded-lg border border-border/50 p-4 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-muted ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Token Table */}
          <div className="lg:col-span-3">
            <TokenListTable />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Tokens */}
            <div className="bg-card rounded-lg border border-border/50 p-4">
              <h3 className="text-sm font-semibold flex items-center gap-2 mb-4">
                <Flame className="h-4 w-4 text-orange-500" />
                Trending Now
              </h3>
              <div className="space-y-3">
                {trendingTokens.map((token) => (
                  <div
                    key={token.symbol}
                    className="flex items-center justify-between hover:bg-muted/50 p-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground w-4">#{token.rank}</span>
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center">
                        <span className="text-xs font-bold text-black">{token.symbol.slice(0, 1)}</span>
                      </div>
                      <span className="text-sm font-medium">{token.symbol}</span>
                      {token.hot && <Flame className="h-3 w-3 text-orange-500" />}
                    </div>
                    <span className="text-sm text-green-500 font-medium">{token.change}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-card rounded-lg border border-border/50 p-4">
              <h3 className="text-sm font-semibold flex items-center gap-2 mb-4">
                <Clock className="h-4 w-4 text-cyan-400" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {[
                  { action: "Buy", token: "PEPE", amount: "$12,456", time: "2s ago" },
                  { action: "Sell", token: "WETH", amount: "$45,789", time: "15s ago" },
                  { action: "Buy", token: "SHIB", amount: "$8,234", time: "32s ago" },
                  { action: "Buy", token: "LINK", amount: "$23,456", time: "1m ago" },
                  { action: "Sell", token: "UNI", amount: "$5,678", time: "2m ago" },
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-medium px-1.5 py-0.5 rounded ${
                          activity.action === "Buy"
                            ? "bg-green-500/20 text-green-500"
                            : "bg-red-500/20 text-red-500"
                        }`}
                      >
                        {activity.action}
                      </span>
                      <span className="text-muted-foreground">{activity.token}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-medium">{activity.amount}</span>
                      <span className="text-xs text-muted-foreground ml-2">{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* New Pairs Alert */}
            <div className="bg-gradient-to-br from-cyan-500/10 to-teal-500/10 rounded-lg border border-cyan-500/30 p-4">
              <h3 className="text-sm font-semibold flex items-center gap-2 mb-2">
                <Zap className="h-4 w-4 text-cyan-400" />
                New Pairs Alert
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                Get notified when new high-potential pairs are listed
              </p>
              <button className="w-full py-2 bg-gradient-to-r from-cyan-500 to-teal-500 text-black text-sm font-semibold rounded-lg hover:from-cyan-600 hover:to-teal-600 transition-all">
                Enable Alerts
              </button>
            </div>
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
