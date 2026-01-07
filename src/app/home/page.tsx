import Link from "next/link";
import { ArrowUpRight, ArrowDownRight, Calendar, DollarSign, BarChart2, Newspaper } from "lucide-react";
import { Widget } from "@/components/dashboard/widget";
import { dashboardData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { INDUSTRIES } from "@/lib/constants";
import NewsTicker from "@/components/dashboard/news-ticker";

const ICONS: Record<string, React.ElementType> = {
  'Market Overview': BarChart2,
  'Top Movers': ArrowUpRight,
  'Economic Calendar': Calendar,
  'Currency Rates': DollarSign,
  'Commodities': BarChart2,
  'Breaking News': Newspaper
};

export default function HomePage() {
  return (
    <div className="container mx-auto p-4 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Widget title="Market Overview" icon={ICONS['Market Overview']}>
          <ul className="space-y-2">
            {dashboardData.marketOverview.map((item) => {
              const isPositive = !item.change.startsWith('-');
              return (
                <li key={item.name} className="flex justify-between items-baseline">
                  <span className="text-foreground/80">{item.name}</span>
                  <div className="flex items-baseline space-x-2">
                    <span className="font-semibold">{item.value}</span>
                    <span className={cn(
                      'text-sm',
                      isPositive ? 'text-terminal-green' : 'text-terminal-red'
                    )}>
                      {item.change} ({item.changePercent})
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </Widget>
        <Widget title="Top Movers" icon={ICONS['Top Movers']}>
          <ul className="space-y-2">
            {dashboardData.topMovers.map((item) => {
              const isPositive = !item.change.startsWith('-');
              return (
                <li key={item.ticker} className="flex justify-between items-baseline">
                  <span className="text-foreground/80">{item.ticker}</span>
                  <div className="flex items-baseline space-x-2">
                    <span className="font-semibold">{item.price}</span>
                    <span className={cn(
                      'text-sm',
                      isPositive ? 'text-terminal-green' : 'text-terminal-red'
                    )}>
                      {item.change} ({item.changePercent})
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </Widget>
        <Widget title="Economic Calendar" icon={ICONS['Economic Calendar']}>
          <ul className="space-y-2">
            {dashboardData.economicCalendar.map((item) => (
              <li key={item.event} className="flex justify-between items-baseline text-sm">
                <span className="text-foreground/60">{item.time}</span>
                <span className="text-right">{item.event}</span>
              </li>
            ))}
          </ul>
        </Widget>
        <Widget title="Currency Rates" icon={ICONS['Currency Rates']}>
          <ul className="space-y-2">
            {dashboardData.currencyRates.map((item) => (
               <li key={item.pair} className="flex justify-between items-baseline">
                <span className="text-foreground/80">{item.pair}</span>
                <div className="flex items-baseline space-x-2">
                  <span className="font-semibold">{item.rate}</span>
                  <span className={cn(
                      'text-sm',
                      !item.change.startsWith('-') ? 'text-terminal-green' : 'text-terminal-red'
                    )}>
                      {item.change}
                    </span>
                </div>
              </li>
            ))}
          </ul>
        </Widget>
        <Widget title="Commodities" icon={ICONS['Commodities']}>
          <ul className="space-y-2">
            {dashboardData.commodities.map((item) => (
              <li key={item.name} className="flex justify-between items-baseline">
                <span className="text-foreground/80 w-1/2 truncate">{item.name}</span>
                <div className="flex items-baseline space-x-2">
                  <span className="font-semibold">{item.price}</span>
                   <span className={cn(
                      'text-sm',
                      !item.change.startsWith('-') ? 'text-terminal-green' : 'text-terminal-red'
                    )}>
                      {item.change}
                    </span>
                </div>
              </li>
            ))}
          </ul>
        </Widget>
        <div className="lg:col-span-3 col-span-1">
         <NewsTicker news={dashboardData.breakingNews} />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {INDUSTRIES.map((industry) => {
          const isRealEstate = industry.slug === 'real-estate';
          return (
            <Link key={industry.slug} href={`/industry/${industry.slug}`} passHref>
              <button
                className={cn(
                  'w-full p-4 h-24 text-lg font-bold bg-primary text-primary-foreground transition-all hover:brightness-125 focus:brightness-125 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-black',
                  isRealEstate && 'animate-pulse-orange'
                )}
              >
                {industry.name}
              </button>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
