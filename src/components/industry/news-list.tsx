type News = {
  date: string;
  headline: string;
  body: string;
};

type NewsListProps = {
  news: readonly News[];
};

export function NewsList({ news }: NewsListProps) {
  return (
    <div className="space-y-4">
      {news.map((item, index) => (
        <div key={index} className="grid grid-cols-[150px_1fr] gap-4 items-baseline border-b border-primary/20 pb-4 last:border-b-0">
          <p className="text-sm text-foreground/60">{item.date}</p>
          <div>
            <h4 className="font-bold text-foreground">{item.headline}</h4>
            <p className="text-sm text-foreground/80 mt-1">{item.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
