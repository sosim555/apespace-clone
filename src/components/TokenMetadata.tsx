"use client";

import { Copy, ExternalLink, Shield, AlertTriangle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { shortenAddress, formatNumber } from "@/lib/mock-data";
import { useState } from "react";

interface TokenMetadataProps {
  tokenName: string;
  tokenSymbol: string;
  tokenAddress: string;
  pairSymbol: string;
  pairAddress: string;
  dex: string;
}

export function TokenMetadata({
  tokenName = "Wrapped Ether",
  tokenSymbol = "WETH",
  tokenAddress = "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
  pairSymbol = "USDC",
  pairAddress = "0x88e6a0c2ddd26feeb64f039a2c41296fcb3f5640",
  dex = "Uniswap V3",
}: TokenMetadataProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-card rounded-lg border border-border/50 p-4 space-y-4">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
        Token Metadata
      </h3>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Token Name:</span>
          <span className="text-sm font-medium">{tokenName}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Token Symbol:</span>
          <span className="text-sm font-medium">{tokenSymbol}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Total Supply:</span>
          <span className="text-sm font-medium">1,000,000,000</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Max TX:</span>
          <span className="text-sm font-medium">-</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Burned %:</span>
          <span className="text-sm font-medium text-cyan-400">0.00%</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Token Address:</span>
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium text-cyan-400">{shortenAddress(tokenAddress)}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-5 w-5"
              onClick={() => handleCopy(tokenAddress)}
            >
              {copied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3" />}
            </Button>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Contract Verified:</span>
          <Badge variant="outline" className="text-green-500 border-green-500/50 text-xs">
            Verified
          </Badge>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Trading Cooldown:</span>
          <span className="text-sm font-medium">No</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Can Self Destruct:</span>
          <span className="text-sm font-medium">No</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Blacklist Function:</span>
          <span className="text-sm font-medium">No</span>
        </div>
      </div>

      <Separator className="bg-border/50" />

      {/* Honeypot Check */}
      <div className="bg-[#0a2a1f] rounded-lg p-3 border border-green-500/30">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="h-4 w-4 text-green-500" />
          <span className="text-sm font-semibold text-green-500">HONEYPOT CHECK ({dex})</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Buy Tax:</span>
            <span className="text-green-500">0.0%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Sell Tax:</span>
            <span className="text-green-500">0.0%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Buy Gas:</span>
            <span>166,414</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Sell Gas:</span>
            <span>151,242</span>
          </div>
        </div>
        <div className="mt-2 p-2 bg-green-500/10 rounded text-xs text-green-400">
          [Honeypot Status]: Not Honeypot
        </div>
      </div>
    </div>
  );
}

export function LiquidityInfo({ dex = "Uniswap V3", pairAddress = "0x88e6...5640" }) {
  return (
    <div className="bg-card rounded-lg border border-border/50 p-4 space-y-3">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-pink-500/20 flex items-center justify-center">
          <span className="text-pink-500 text-xs">U</span>
        </div>
        <span className="text-sm font-semibold">Token {dex} Liquidity Info</span>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Pair:</span>
          <div className="flex items-center gap-1">
            <span className="text-sm text-cyan-400">{pairAddress}</span>
            <Copy className="h-3 w-3 text-muted-foreground cursor-pointer hover:text-foreground" />
          </div>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Total Liquidity (WETH):</span>
          <span className="text-sm font-medium">1,004,196 WETH</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Buy Tax:</span>
          <span className="text-sm text-green-500">0.0%</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Sell Tax:</span>
          <span className="text-sm text-green-500">0.0%</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Buy Gas:</span>
          <span className="text-sm">242,302</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Sell Gas:</span>
          <span className="text-sm">202,493</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Honeypot:</span>
          <span className="text-sm text-green-500 font-medium">NO</span>
        </div>
      </div>
    </div>
  );
}
