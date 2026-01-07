"use client";

import { Newspaper } from "lucide-react";

interface NewsTickerProps {
  news: string[];
}

const NewsTicker: React.FC<NewsTickerProps> = ({ news }) => {
  // Duplicate the news array to create a seamless loop
  const extendedNews = [...news, ...news];

  return (
    <div className="relative flex items-center h-full w-full overflow-hidden border border-primary bg-black p-2">
      <div className="flex-shrink-0 pr-4 flex items-center gap-2">
        <Newspaper className="h-5 w-5 text-primary" />
        <span className="font-bold text-primary">BREAKING:</span>
      </div>
      <div className="flex-grow h-full overflow-hidden">
        <div className="flex animate-news-scroll hover:animation-pause">
          {extendedNews.map((item, index) => (
            <div key={index} className="flex-shrink-0 flex items-center mx-4 whitespace-nowrap">
              <span className="text-sm text-foreground/90">{item}</span>
              <span className="text-primary mx-4">//</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsTicker;
