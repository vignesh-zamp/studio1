"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, LogOut, User, X } from "lucide-react";
import { BloombergLogo } from "./bloomberg-logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { INDUSTRIES } from "@/lib/constants";
import { Popover, PopoverContent, PopoverTrigger, PopoverAnchor } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export function AppHeader() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const filteredIndustries = INDUSTRIES.filter((industry) =>
    industry.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLogout = () => {
    router.push("/");
  };
  
  const handleSelectIndustry = (slug: string) => {
    router.push(`/industry/${slug}`);
    setSearchQuery('');
    setIsSearchFocused(false);
  }

  return (
    <header className="sticky top-0 z-50 flex h-14 items-center justify-between gap-4 border-b-2 border-primary bg-black px-4">
      <Link href="/home">
        <BloombergLogo className="h-8 w-auto px-2" />
      </Link>

      <div className="flex-1 max-w-2xl">
        <Popover open={isSearchFocused && searchQuery.length > 0} onOpenChange={setIsSearchFocused}>
          <PopoverAnchor asChild>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/50" />
              <Input
                type="text"
                placeholder="Search industries, companies, functions... (e.g., 'Real Estate')"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 150)}
                className="w-full bg-black border-primary/50 text-foreground pl-9 focus:border-primary placeholder:text-foreground/40"
              />
              {searchQuery && (
                 <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-foreground/50 hover:text-foreground"
                    onClick={() => setSearchQuery('')}
                  >
                    <X size={16}/>
                </Button>
              )}
            </div>
          </PopoverAnchor>
          <PopoverContent 
            className="w-[var(--radix-popover-trigger-width)] p-0 border-primary bg-black text-foreground"
            onOpenAutoFocus={(e) => e.preventDefault()}
          >
            <ul className="space-y-1 p-2">
              {filteredIndustries.length > 0 ? (
                filteredIndustries.map((industry) => (
                  <li
                    key={industry.slug}
                    onClick={() => handleSelectIndustry(industry.slug)}
                    className="px-3 py-1.5 text-sm hover:bg-accent cursor-pointer"
                  >
                    {industry.name}
                  </li>
                ))
              ) : (
                <li className="px-3 py-1.5 text-sm text-foreground/60">No results found.</li>
              )}
            </ul>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-primary" />
          <span className="text-foreground/80">vignesh@boa.com</span>
        </div>
        <div className="h-6 w-px bg-primary/50"></div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className="flex items-center gap-2 text-foreground/80 hover:text-primary hover:bg-black"
        >
          <LogOut className="h-4 w-4" />
          <span>LOGOUT</span>
        </Button>
      </div>
    </header>
  );
}
