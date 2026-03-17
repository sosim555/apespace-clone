"use client";

import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, TrendingUp, TrendingDown, ExternalLink, Flame } from "lucide-react";
import { mockTokens, formatNumber, formatPrice } from "@/lib/mock-data";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function TokenListTable() {
  return (
    <div className="bg-card rounded-lg border border-border/50 overflow-hidden">
      {/* Table Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
        <Tabs defaultValue="hotPairs" className="w-auto">
          <TabsList className="bg-muted/50 h-8">
            <TabsTrigger value="favorites" className="text-xs h-7 px-3 gap-1">
              <Star className="h-3 w-3" />
              Favorites
            </TabsTrigger>
            <TabsTrigger value="hotPairs" className="text-xs h-7 px-3 gap-1">
              <Flame className="h-3 w-3" />
              Hot Pairs
            </TabsTrigger>
            <TabsTrigger value="rising" className="text-xs h-7 px-3 gap-1">
              <TrendingUp className="h-3 w-3" />
              Rising stars
            </TabsTrigger>
            <TabsTrigger value="aiSignals" className="text-xs h-7 px-3">
              AI Signals
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Token Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border/50">
              <TableHead className="text-xs text-muted-foreground font-medium w-12">#</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium">Name</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">Price</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">1h %</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">24h %</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">24h Vol</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">Liquidity</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">Market Cap</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium">DEX</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium w-20">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockTokens.map((token, index) => (
              <TableRow
                key={token.id}
                className="table-row-hover border-border/30 cursor-pointer"
              >
                <TableCell className="text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Star className="h-3 w-3 text-muted-foreground/50 hover:text-yellow-500 cursor-pointer" />
                    {index + 1}
                  </div>
                </TableCell>
                <TableCell>
                  <Link href={`/eth/${token.address}`} className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center overflow-hidden">
                      {token.logo ? (
                        <img src={token.logo} alt={token.symbol} className="w-6 h-6 rounded-full" />
                      ) : (
                        <span className="text-xs font-bold text-black">{token.symbol.slice(0, 2)}</span>
                      )}
                    </div>
                    <div>
                      <span className="text-sm font-medium block">{token.name}</span>
                      <span className="text-xs text-muted-foreground">{token.symbol}</span>
                    </div>
                  </Link>
                </TableCell>
                <TableCell className="text-sm text-right font-mono">
                  {formatPrice(token.price)}
                </TableCell>
                <TableCell className="text-right">
                  <span
                    className={`text-sm font-medium flex items-center justify-end gap-1 ${
                      token.priceChange1h >= 0 ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {token.priceChange1h >= 0 ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {Math.abs(token.priceChange1h).toFixed(2)}%
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <span
                    className={`text-sm font-medium ${
                      token.priceChange24h >= 0 ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {token.priceChange24h >= 0 ? "+" : ""}
                    {token.priceChange24h.toFixed(2)}%
                  </span>
                </TableCell>
                <TableCell className="text-sm text-right font-mono text-muted-foreground">
                  {formatNumber(token.volume24h)}
                </TableCell>
                <TableCell className="text-sm text-right font-mono text-muted-foreground">
                  {formatNumber(token.liquidity)}
                </TableCell>
                <TableCell className="text-sm text-right font-mono">
                  {formatNumber(token.marketCap)}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="text-xs border-border/50">
                    {token.dex}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Link href={`/eth/${token.address}`}>
                    <Button
                      size="sm"
                      className="h-7 text-xs bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 border border-cyan-500/30"
                    >
                      Trade
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
