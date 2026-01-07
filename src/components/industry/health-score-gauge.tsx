"use client";

import { TrendingDown } from "lucide-react";
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from "recharts";

type HealthScoreGaugeProps = {
  score: number;
  isDeclining?: boolean;
};

export function HealthScoreGauge({ score, isDeclining = false }: HealthScoreGaugeProps) {
  const getColor = () => {
    if (score < 40) return "hsl(var(--terminal-red))";
    if (score < 70) return "hsl(var(--alert-yellow))";
    return "hsl(var(--terminal-green))";
  };

  const color = getColor();

  return (
    <div className="relative w-48 h-48">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="80%"
          outerRadius="100%"
          barSize={10}
          data={[{ value: score }]}
          startAngle={90}
          endAngle={90 - (360 * score) / 100}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background={{ fill: 'hsl(var(--secondary))' }}
            dataKey="value"
            angleAxisId={0}
            fill={color}
            cornerRadius={0}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-bold" style={{ color }}>
          {score}
        </span>
        <span className="text-xs text-foreground/60">Health Score</span>
        {isDeclining && (
          <div className="absolute -top-1 -right-1 flex items-center justify-center h-8 w-8 bg-terminal-red text-black">
            <TrendingDown size={20} />
          </div>
        )}
      </div>
    </div>
  );
}
