"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from 'next/navigation';

type BreakingNews = {
  headline: string;
  timestamp: string;
  summary: string;
  impact: string[];
  bankImplications: {
    title: string;
    points: string[];
  };
  quote: {
    text: string;
    source: string;
  };
};

export function RealEstateAlert({ news }: { news: BreakingNews }) {
  const alertRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    // Auto-scroll if accessed from home. We can use a query param for this.
    // Let's assume a "source=home" param triggers the scroll.
    if (alertRef.current) {
        const headerOffset = 100; // Account for sticky headers
        const elementPosition = alertRef.current.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
  }, []);

  return (
    <section id="breaking-news" ref={alertRef} className="border-2 border-terminal-red p-4 animate-pulse-red">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl text-terminal-red font-bold">{news.headline}</h2>
        <span className="text-sm text-terminal-red">{news.timestamp}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-bold text-primary mb-2">SUMMARY:</h3>
          <p className="text-foreground/90">{news.summary}</p>
          <h3 className="font-bold text-primary mt-4 mb-2">IMPACT:</h3>
          <ul className="list-disc list-inside space-y-1 text-foreground/90">
            {news.impact.map((point, index) => <li key={index}>{point}</li>)}
          </ul>
        </div>
        <div className="space-y-4">
          <div className="bg-secondary p-4 border border-primary/50">
            <h3 className="font-bold text-primary mb-2">{news.bankImplications.title}</h3>
            <ul className="list-disc list-inside space-y-1 text-foreground/90">
              {news.bankImplications.points.map((point, index) => <li key={index}>{point}</li>)}
            </ul>
          </div>
          <div className="border border-dashed border-alert-yellow/50 p-4 text-alert-yellow">
            <q className="block italic">{news.quote.text}</q>
            <p className="text-right mt-2 text-sm">- {news.quote.source}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
