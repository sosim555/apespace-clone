"use client";

import Link from "next/link";
import { Search, Menu, Settings, Bell, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

const chains = [
  { id: "eth", name: "Ethereum", icon: "https://ext.same-assets.com/4274732210/2231858472.png" },
  { id: "bsc", name: "BNB Chain", icon: "https://cryptologos.cc/logos/bnb-bnb-logo.png" },
  { id: "polygon", name: "Polygon", icon: "https://cryptologos.cc/logos/polygon-matic-logo.png" },
  { id: "arbitrum", name: "Arbitrum", icon: "https://cryptologos.cc/logos/arbitrum-arb-logo.png" },
  { id: "base", name: "Base", icon: "https://www.base.org/document/favicon-32x32.png" },
];

export function Header() {
  const [selectedChain, setSelectedChain] = useState(chains[0]);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-[#0f1114]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0f1114]/60">
      <div className="container flex h-14 max-w-screen-2xl items-center px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mr-6">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          </div>
          <span className="font-bold text-xl ape-gradient hidden sm:block">ApeSpace</span>
        </Link>

        {/* Chain Selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="h-9 px-3 border-border/50 bg-card hover:bg-muted gap-2">
              <img src={selectedChain.icon} alt={selectedChain.name} className="w-5 h-5 rounded-full" />
              <span className="hidden sm:inline">{selectedChain.name}</span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            {chains.map((chain) => (
              <DropdownMenuItem
                key={chain.id}
                onClick={() => setSelectedChain(chain)}
                className="gap-2 cursor-pointer"
              >
                <img src={chain.icon} alt={chain.name} className="w-5 h-5 rounded-full" />
                {chain.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Search */}
        <div className="flex-1 mx-4 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by token, pair, or address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-9 bg-card border-border/50 focus:border-primary/50"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-1 mr-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              Home
            </Button>
          </Link>
          <Link href="/eth/0x88e6a0c2ddd26feeb64f039a2c41296fcb3f5640">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              Pairs
            </Button>
          </Link>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            New Pairs
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Gainers
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Trending
          </Button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
            <Bell className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
            <Settings className="h-4 w-4" />
          </Button>
          <Button className="h-9 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-black font-semibold">
            Connect Wallet
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
