import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { industryData } from '@/lib/data';
import { INDUSTRIES, IndustrySlug } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { HealthScoreGauge } from '@/components/industry/health-score-gauge';
import { KeyMetricsGrid } from '@/components/industry/key-metrics-grid';
import { NewsList } from '@/components/industry/news-list';
import { RealEstateAlert } from '@/components/industry/real-estate-alert';
import { KeyPlayers } from '@/components/industry/key-players';
import { MarketData } from '@/components/industry/market-data';
import { ExternalLinks } from '@/components/industry/external-links';
import { IndustryNav } from '@/components/industry/industry-nav';

export async function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({
    slug: industry.slug,
  }));
}

type IndustryPageProps = {
  params: { slug: IndustrySlug };
};

export default function IndustryPage({ params }: IndustryPageProps) {
  const { slug } = params;
  const data = industryData[slug];
  const isRealEstate = slug === 'real-estate';

  if (!data) {
    notFound();
  }

  return (
    <div className="container mx-auto p-4 space-y-4">
      <header className="flex items-center justify-between">
        <Link href="/home" className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors">
          <ChevronLeft size={18} />
          BACK TO HOME
        </Link>
        <h1 className="text-3xl font-bold text-primary flex items-center gap-3">
          {data.name}
          {isRealEstate && <span className="text-xs bg-terminal-red text-black p-1">URGENT</span>}
        </h1>
        <div className="w-32"></div> {/* Spacer */}
      </header>

      <IndustryNav />

      <div className="space-y-8 pt-4">
        <section id="overview" className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-1 flex justify-center">
             <HealthScoreGauge score={data.score} isDeclining={!!data.isDeclining} />
          </div>
          <div className="md:col-span-2">
            <KeyMetricsGrid metrics={data.metrics} />
          </div>
        </section>

        {isRealEstate && 'breakingNews' in data && <RealEstateAlert news={data.breakingNews} />}

        <section id="news">
          <h2 className="text-xl text-primary font-bold mb-4 border-b border-primary/20 pb-2">NEWS</h2>
          <NewsList news={data.news} />
        </section>
        
        {slug === 'real-estate' && 'marketData' in data && data.marketData && (
          <section id="market-data">
             <h2 className="text-xl text-primary font-bold mb-4 border-b border-primary/20 pb-2">MARKET DATA</h2>
            <MarketData charts={data.marketData.charts} />
          </section>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section id="key-players">
                <h2 className="text-xl text-primary font-bold mb-4 border-b border-primary/20 pb-2">KEY PLAYERS</h2>
                <KeyPlayers players={data.keyPlayers} />
            </section>
            <section id="external-links">
                <h2 className="text-xl text-primary font-bold mb-4 border-b border-primary/20 pb-2">EXTERNAL LINKS</h2>
                <ExternalLinks links={data.externalLinks} />
            </section>
        </div>
      </div>
    </div>
  );
}
