"use client";

import { ResponsiveContainer, LineChart, Line } from "recharts";
import { cn } from "@/lib/utils";

type Metric = {
  name: string;
  value: string;
  change: string;
  positive: boolean;
  data: number[];
};

type KeyMetricsGridProps = {
  metrics: readonly Metric[];
};

export function KeyMetricsGrid({ metrics }: KeyMetricsGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-primary">
      {metrics.map((metric) => (
        <div key={metric.name} className="bg-black p-4">
          <p className="text-sm text-foreground/70">{metric.name}</p>
          <p className="text-2xl font-semibold my-1">{metric.value}</p>
          <div className="flex justify-between items-end">
             <p className={cn("text-lg", metric.positive ? "text-terminal-green" : "text-terminal-red")}>
              {metric.change}
            </p>
            <div className="w-16 h-8">
              <ResponsiveContainer>
                <LineChart data={metric.data.map(value => ({ value }))}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke={metric.positive ? "hsl(var(--terminal-green))" : "hsl(var(--terminal-red))"}
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
