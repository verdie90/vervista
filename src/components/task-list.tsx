
"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { useLanguage } from "@/components/language-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface Task {
  id: string;
  title: string;
  completed: boolean;
  tag: string;
}

const initialTasks: Task[] = [
  { id: "1", title: "Morning meditation (10 min)", completed: true, tag: "Wellness" },
  { id: "2", title: "Review quarterly goals", completed: false, tag: "Work" },
  { id: "3", title: "Plan upcoming project launch", completed: false, tag: "Focus" },
  { id: "4", title: "Read 20 pages of business book", completed: true, tag: "Learning" },
];

export function TaskList() {
  const { t } = useLanguage();
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <Card className="col-span-full lg:col-span-3">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{t('tasks')}</CardTitle>
        <Badge variant="secondary" className="bg-primary/20 text-primary-foreground">
          {tasks.filter(t => t.completed).length} / {tasks.length}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <div 
                key={task.id} 
                className={cn(
                  "flex items-center space-x-3 p-3 rounded-lg border border-transparent hover:border-border hover:bg-muted/30 transition-all",
                  task.completed && "opacity-60"
                )}
              >
                <Checkbox 
                  id={task.id} 
                  checked={task.completed} 
                  onCheckedChange={() => toggleTask(task.id)}
                />
                <div className="flex-1 space-y-1">
                  <label 
                    htmlFor={task.id} 
                    className={cn(
                      "text-sm font-medium leading-none cursor-pointer",
                      task.completed && "line-through"
                    )}
                  >
                    {task.title}
                  </label>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{task.tag}</div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">{t('noTasks')}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
