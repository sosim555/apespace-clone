"use client";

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
import { ExternalLink, Filter } from "lucide-react";
import { mockTransactions } from "@/lib/mock-data";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function TransactionsTable() {
  return (
    <div className="bg-card rounded-lg border border-border/50 overflow-hidden">
      {/* Table Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
        <Tabs defaultValue="all" className="w-auto">
          <TabsList className="bg-muted/50 h-8">
            <TabsTrigger value="all" className="text-xs h-7 px-3">
              Trade History
            </TabsTrigger>
            <TabsTrigger value="positions" className="text-xs h-7 px-3">
              My positions
            </TabsTrigger>
            <TabsTrigger value="alerts" className="text-xs h-7 px-3">
              Price Alerts
            </TabsTrigger>
            <TabsTrigger value="swaps" className="text-xs h-7 px-3">
              My swaps
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">WETH (last 375 trades)</span>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Amount Filter */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border/50">
        <span className="text-xs text-muted-foreground">Filter:</span>
        {["All", "> $100", "> $1K", "> $5K", "> $10K"].map((filter) => (
          <Button
            key={filter}
            variant={filter === "All" ? "default" : "ghost"}
            size="sm"
            className={`h-6 px-2 text-xs ${
              filter === "All" ? "bg-primary/20 text-primary" : "text-muted-foreground"
            }`}
          >
            {filter}
          </Button>
        ))}
      </div>

      {/* Transactions Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border/50">
              <TableHead className="text-xs text-muted-foreground font-medium">TIME</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium">TYPE</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">PRICE (ETH)</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">PRICE (USD)</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">AMOUNT (WETH)</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium text-right">TOTAL USD</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium">FROM</TableHead>
              <TableHead className="text-xs text-muted-foreground font-medium">TX</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockTransactions.map((tx) => (
              <TableRow
                key={tx.id}
                className="table-row-hover border-border/30 cursor-pointer"
              >
                <TableCell className="text-xs text-cyan-400">{tx.time}</TableCell>
                <TableCell>
                  <span
                    className={`text-xs font-medium ${
                      tx.type === "buy" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {tx.type === "buy" ? "Buy" : "Sell"}
                  </span>
                </TableCell>
                <TableCell className="text-xs text-right font-mono">
                  {tx.priceToken.toFixed(6)}
                </TableCell>
                <TableCell className="text-xs text-right font-mono text-cyan-400">
                  ${tx.priceUsd.toLocaleString()}
                </TableCell>
                <TableCell className="text-xs text-right font-mono">
                  {tx.amount.toFixed(4)}
                </TableCell>
                <TableCell className="text-xs text-right font-mono font-medium">
                  ${tx.totalUsd.toLocaleString()}
                </TableCell>
                <TableCell className="text-xs text-cyan-400">{tx.maker}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" className="h-6 text-xs text-cyan-400 hover:text-cyan-300">
                    View
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2 px-4 py-3 border-t border-border/50">
        <Button variant="outline" size="sm" className="h-7 text-xs">
          Prev
        </Button>
        {[1, 2, 3, 4].map((page) => (
          <Button
            key={page}
            variant={page === 1 ? "default" : "ghost"}
            size="sm"
            className={`h-7 w-7 text-xs ${page === 1 ? "bg-primary text-primary-foreground" : ""}`}
          >
            {page}
          </Button>
        ))}
        <Button variant="outline" size="sm" className="h-7 text-xs">
          Next
        </Button>
      </div>

      {/* Attribution */}
      <div className="flex items-center justify-center px-4 py-2 border-t border-border/50 text-xs text-muted-foreground">
        Powered by <span className="text-cyan-400 ml-1">GeckoTerminal</span>
      </div>
    </div>
  );
}
