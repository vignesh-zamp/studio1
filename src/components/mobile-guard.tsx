"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { useEffect, useState } from "react";

export function MobileGuard({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null; // Render nothing on the server
  }

  if (isMobile) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-black font-body text-foreground">
        <div className="m-4 border border-primary p-8 text-center">
          <h1 className="text-lg text-primary">ACCESS DENIED</h1>
          <p className="mt-4 text-sm">
            MarketPulse Terminal requires a desktop browser with a minimum width of 1280px.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
