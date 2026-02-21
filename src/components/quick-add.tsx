
"use client";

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

export function QuickAdd() {
  const { t } = useLanguage();

  return (
    <Dialog>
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
        <Tabs defaultValue="task" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="task">{t('addTask')}</TabsTrigger>
            <TabsTrigger value="goal">{t('addGoal')}</TabsTrigger>
          </TabsList>
          <TabsContent value="task" className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="task-name">{t('tasks')}</Label>
              <Input id="task-name" placeholder="What needs to be done?" />
            </div>
          </TabsContent>
          <TabsContent value="goal" className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="goal-name">{t('goals')}</Label>
              <Input id="goal-name" placeholder="Name your big goal..." />
            </div>
          </TabsContent>
        </Tabs>
        <DialogFooter>
          <Button type="submit" className="w-full">{t('addTask')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
