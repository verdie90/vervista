
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Target, Leaf, TrendingUp } from "lucide-react";
import { useLanguage } from "@/components/language-context";

interface Goal {
  id: string;
  title: string;
  progress: number;
  icon: "growth" | "focus" | "trend";
}

export function GoalWidget({ goal }: { goal: Goal }) {
  const { t } = useLanguage();
  
  const icons = {
    growth: <Leaf className="h-5 w-5 text-primary" />,
    focus: <Target className="h-5 w-5 text-primary" />,
    trend: <TrendingUp className="h-5 w-5 text-primary" />,
  };

  return (
    <Card className="hover:shadow-md transition-all border-l-4 border-l-primary">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium">{goal.title}</CardTitle>
        {icons[goal.icon]}
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          <div className="text-2xl font-bold">{goal.progress}%</div>
          <Progress value={goal.progress} className="h-2" />
          <p className="text-xs text-muted-foreground">
            {t('completion')}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
