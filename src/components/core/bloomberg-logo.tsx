import { cn } from "@/lib/utils";

export function BloombergLogo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center bg-primary text-primary-foreground p-2",
        className
      )}
    >
      <span className="font-bold text-sm tracking-tighter">MarketPulse</span>
    </div>
  );
}
