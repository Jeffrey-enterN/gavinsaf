'use client';

import type { Poll } from '@/lib/types';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';

interface ResultsChartProps {
  poll: Poll;
}

export default function ResultsChart({ poll }: ResultsChartProps) {
  const chartData = poll.options.map(option => ({
    name: option.text,
    votes: option.votes,
  }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ChartContainer config={{}} className="h-full w-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{ left: 10, right: 10 }}
          >
            <YAxis
              dataKey="name"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              className="fill-muted-foreground text-sm"
              width={100}
              tickFormatter={(value) => value.length > 12 ? `${value.substring(0, 12)}...` : value}
            />
            <XAxis dataKey="votes" type="number" hide />
            <Tooltip
              cursor={{ fill: 'hsl(var(--accent) / 0.2)' }}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar
              dataKey="votes"
              radius={5}
              fill="hsl(var(--primary))"
              barSize={32}
              animationDuration={500}
            >
            </Bar>
          </BarChart>
        </ChartContainer>
      </ResponsiveContainer>
    </div>
  );
}
