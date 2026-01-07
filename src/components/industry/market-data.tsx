"use client";

import { ResponsiveContainer, LineChart, BarChart, XAxis, YAxis, Tooltip, Legend, Line, Bar, CartesianGrid } from 'recharts';
import { ChartTooltipContent } from '@/components/ui/chart';

type ChartData = {
  [key: string]: string | number;
};

type ChartConfig = {
  title: string;
  dataKey: string | string[];
  data: ChartData[];
};

export function MarketData({ charts }: { charts: readonly ChartConfig[] }) {
  const ChartTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black border border-primary p-2 text-sm">
          <p className="label text-primary">{`${label}`}</p>
          {payload.map((p: any, index: number) => (
            <p key={index} style={{ color: p.color }}>{`${p.name}: ${p.value}`}</p>
          ))}
        </div>
      );
    }
    return null;
  };
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-primary">
      {charts.map((chart, index) => (
        <div key={index} className="bg-black p-4">
          <h3 className="text-sm text-primary mb-4">{chart.title}</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              {chart.title.includes('Transaction Volume') ? (
                <BarChart data={chart.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--primary) / 0.2)" />
                  <XAxis dataKey="quarter" stroke="hsl(var(--foreground) / 0.5)" fontSize={10} />
                  <YAxis stroke="hsl(var(--foreground) / 0.5)" fontSize={10} />
                  <Tooltip content={<ChartTooltip />} cursor={{ fill: 'hsl(var(--accent) / 0.5)' }} />
                  <Bar dataKey="volume" fill="hsl(var(--primary))" />
                </BarChart>
              ) : (
                <LineChart data={chart.data}>
                   <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--primary) / 0.2)" />
                   <XAxis dataKey={chart.data[0]?.year ? 'year' : 'month'} stroke="hsl(var(--foreground) / 0.5)" fontSize={10} />
                   <YAxis stroke="hsl(var(--foreground) / 0.5)" fontSize={10} />
                   <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1 }} />
                   <Legend wrapperStyle={{fontSize: "10px"}} />
                  {Array.isArray(chart.dataKey) ? (
                    <>
                      <Line type="monotone" dataKey={chart.dataKey[0]} stroke="hsl(var(--terminal-red))" name="REIT Index" />
                      <Line type="monotone" dataKey={chart.dataKey[1]} stroke="hsl(var(--terminal-green))" name="S&P 500" />
                    </>
                  ) : (
                    <Line type="monotone" dataKey={chart.dataKey as string} stroke="hsl(var(--primary))" />
                  )}
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      ))}
    </div>
  );
}
