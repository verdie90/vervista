"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { useLanguage } from "@/components/language-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, doc } from "firebase/firestore";
import { updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { Skeleton } from "@/components/ui/skeleton";

export function TaskList() {
  const { t } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();

  const tasksQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, "users", user.uid, "tasks"),
      orderBy("creationDate", "desc")
    );
  }, [firestore, user]);

  const { data: tasks, isLoading } = useCollection(tasksQuery);

  const toggleTask = (taskId: string, currentStatus: string) => {
    if (!firestore || !user) return;
    const taskRef = doc(firestore, "users", user.uid, "tasks", taskId);
    const newStatus = currentStatus === "completed" ? "pending" : "completed";
    const completionDate = newStatus === "completed" ? new Date().toISOString() : null;
    
    updateDocumentNonBlocking(taskRef, { 
      status: newStatus,
      completionDate
    });
  };

  return (
    <Card className="col-span-full lg:col-span-3">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{t('tasks')}</CardTitle>
        <Badge variant="secondary" className="bg-primary/20 text-primary-foreground">
          {tasks?.filter(t => t.status === "completed").length || 0} / {tasks?.length || 0}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {isLoading ? (
            [1, 2, 3, 4].map(i => <Skeleton key={i} className="h-14 w-full rounded-lg" />)
          ) : tasks && tasks.length > 0 ? (
            tasks.map((task) => (
              <div 
                key={task.id} 
                className={cn(
                  "flex items-center space-x-3 p-3 rounded-lg border border-transparent hover:border-border hover:bg-muted/30 transition-all",
                  task.status === "completed" && "opacity-60"
                )}
              >
                <Checkbox 
                  id={task.id} 
                  checked={task.status === "completed"} 
                  onCheckedChange={() => toggleTask(task.id, task.status)}
                />
                <div className="flex-1 space-y-1">
                  <label 
                    htmlFor={task.id} 
                    className={cn(
                      "text-sm font-medium leading-none cursor-pointer",
                      task.status === "completed" && "line-through"
                    )}
                  >
                    {task.title}
                  </label>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{task.priority || 'Normal'}</div>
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
