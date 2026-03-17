"use client";

import { Copy, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { shortenAddress } from "@/lib/mock-data";

export function TokenOwnership() {
  return (
    <div className="bg-card rounded-lg border border-border/50 p-4 space-y-4">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
        Token Ownership Details
      </h3>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <span className="text-xs text-muted-foreground block mb-1">Current Owner Address</span>
          <div className="flex items-center gap-1">
            <span className="text-sm text-cyan-400 font-mono">0xa6ca...d2aa</span>
            <Copy className="h-3 w-3 text-muted-foreground cursor-pointer hover:text-foreground" />
          </div>
        </div>

        <div>
          <span className="text-xs text-muted-foreground block mb-1">Current Owner Holding %</span>
          <span className="text-sm font-medium">0.00%</span>
        </div>

        <div>
          <span className="text-xs text-muted-foreground block mb-1">Ownership Renounced</span>
          <span className="text-sm font-medium text-green-500">YES</span>
        </div>
      </div>
    </div>
  );
}

export function NotesPanel() {
  return (
    <div className="bg-card rounded-lg border border-border/50 p-4">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        Notes
      </h3>

      <div className="bg-[#1a1d24] rounded-lg p-3 text-xs text-muted-foreground space-y-2">
        <p>If the contract source code was not verified it cannot be analyzed for vulnerabilities.</p>
        <p>If blacklist function exist some addresses may not be able to trade normally.</p>
        <p>If self destruct function exist and is triggered, the contract will be destroyed.</p>
        <p>If there is no enough liquidity it could potentially cause high slippage and other problems when swapping.</p>
        <p>Renouncing ownership means token creator cannot call owner only functions (eg there might be a function which lets the owner mint new tokens or make trades disable). However owner can remove liquidity if it not locked!</p>
        <p>If the token contract has the trading cooldown function, within a certain time or block after buying, the user will not be able to sell the token. Our system is able to jump in time to sell the token again.</p>
        <p>Other things you should check are the holders. It does not matter if liquidity is locked or burned, if the devs hold a huge amount of tokens, they can dump them and drain liquidity that way.</p>
      </div>
    </div>
  );
}

export function SupportedDexes() {
  const dexes = [
    { name: "Uniswap v2", logo: "U", color: "text-pink-500" },
    { name: "Uniswap v3", logo: "U", color: "text-pink-500" },
    { name: "Sushi Swap", logo: "S", color: "text-pink-400" },
    { name: "Shiba Swap", logo: "S", color: "text-orange-500" },
    { name: "Degen Swap", logo: "D", color: "text-purple-500" },
    { name: "Defi Swap", logo: "D", color: "text-blue-500" },
    { name: "Radio Shack", logo: "R", color: "text-red-500" },
    { name: "Safe Moon", logo: "S", color: "text-green-500" },
    { name: "Swapr", logo: "S", color: "text-cyan-500" },
  ];

  return (
    <div className="bg-card rounded-lg border border-border/50 p-4">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        Supported DEXes
      </h3>

      <div className="grid grid-cols-3 gap-2">
        {dexes.map((dex) => (
          <div key={dex.name} className="flex items-center gap-2 text-xs">
            <div className={`w-5 h-5 rounded-full bg-muted flex items-center justify-center ${dex.color}`}>
              {dex.logo}
            </div>
            <span className="text-muted-foreground">{dex.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
