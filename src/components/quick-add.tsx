"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-context";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser, useFirestore } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import { addDocumentNonBlocking, setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";

export function QuickAdd() {
  const { t } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("task");
  const [title, setTitle] = useState("");

  const handleAdd = () => {
    if (!title.trim() || !user || !firestore) return;

    if (activeTab === "task") {
      const tasksRef = collection(firestore, "users", user.uid, "tasks");
      addDocumentNonBlocking(tasksRef, {
        userId: user.uid,
        title: title,
        status: "pending",
        isDailyTask: true,
        priority: "medium",
        creationDate: new Date().toISOString(),
        dueDate: new Date().toISOString()
      });
    } else {
      const goalsRef = collection(firestore, "users", user.uid, "goals");
      addDocumentNonBlocking(goalsRef, {
        userId: user.uid,
        title: title,
        description: "",
        targetDate: new Date().toISOString(),
        creationDate: new Date().toISOString(),
        status: "active",
        progressPercentage: 0,
        category: "Personal Growth"
      });
    }

    toast({
      title: "Success",
      description: `${activeTab === 'task' ? 'Task' : 'Goal'} added successfully.`,
    });

    setTitle("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="icon" className="h-12 w-12 rounded-full shadow-lg fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50">
          <Plus className="h-6 w-6" />
          <span className="sr-only">{t('quickAdd')}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t('quickAdd')}</DialogTitle>
          <DialogDescription>
            Enter details to add a new task or goal.
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="task" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="task">{t('addTask')}</TabsTrigger>
            <TabsTrigger value="goal">{t('addGoal')}</TabsTrigger>
          </TabsList>
          <TabsContent value="task" className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="task-name">{t('tasks')}</Label>
              <Input 
                id="task-name" 
                placeholder="What needs to be done?" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              />
            </div>
          </TabsContent>
          <TabsContent value="goal" className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="goal-name">{t('goals')}</Label>
              <Input 
                id="goal-name" 
                placeholder="Name your big goal..." 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              />
            </div>
          </TabsContent>
        </Tabs>
        <DialogFooter>
          <Button onClick={handleAdd} className="w-full">
            {activeTab === 'task' ? t('addTask') : t('addGoal')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
