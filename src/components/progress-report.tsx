
"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/components/language-context";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const data = [
  { name: "Mon", tasks: 4 },
  { name: "Tue", tasks: 7 },
  { name: "Wed", tasks: 5 },
  { name: "Thu", tasks: 8 },
  { name: "Fri", tasks: 6 },
  { name: "Sat", tasks: 9 },
  { name: "Sun", tasks: 3 },
];

export function ProgressReport() {
  const { t } = useLanguage();

  return (
    <Card className="col-span-full lg:col-span-4">
      <CardHeader>
        <CardTitle>{t('progress')}</CardTitle>
        <CardDescription>{t('summary')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] w-full">
           <ChartContainer config={{
            tasks: {
              label: "Tasks",
              color: "hsl(var(--primary))",
            },
          }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                <Tooltip 
                  content={<ChartTooltipContent />}
                  cursor={{ fill: 'rgba(139, 195, 74, 0.1)' }}
                />
                <Bar dataKey="tasks" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 5 ? "hsl(var(--primary))" : "hsl(var(--secondary))"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
