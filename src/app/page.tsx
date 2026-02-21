
"use client";

import { useLanguage } from "@/components/language-context";
import { GoalWidget } from "@/components/goal-widget";
import { ProgressReport } from "@/components/progress-report";
import { TaskList } from "@/components/task-list";
import { QuickAdd } from "@/components/quick-add";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

const mockGoals = [
  { id: "1", title: "Complete Flutter Course", progress: 75, icon: "growth" as const },
  { id: "2", title: "Read 12 Books", progress: 40, icon: "focus" as const },
  { id: "3", title: "Save $5000", progress: 90, icon: "trend" as const },
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="h-6 hidden md:block" />
            <div className="flex items-center gap-2 md:hidden">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">V</span>
              </div>
              <span className="text-xl font-bold font-headline tracking-tight text-primary">VerVista</span>
            </div>
            <h1 className="text-lg font-semibold font-headline hidden md:block text-foreground">{t('dashboard')}</h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <Separator orientation="vertical" className="h-6 mx-1" />
            <Avatar className="h-9 w-9 border-2 border-primary/20">
              <AvatarImage src="https://picsum.photos/seed/user/100" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container px-4 md:px-8 py-6 md:py-10 mx-auto max-w-7xl space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold font-headline tracking-tight text-foreground md:hidden">{t('dashboard')}</h1>
          <p className="text-muted-foreground">Keep up the great work! You're making steady progress.</p>
        </div>

        {/* Goal Visualization */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold font-headline">{t('goals')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockGoals.map(goal => (
              <GoalWidget key={goal.id} goal={goal} />
            ))}
          </div>
        </section>

        {/* Progress & Tasks Section */}
        <section className="grid grid-cols-1 lg:grid-cols-7 gap-8">
          {/* Progress Report */}
          <ProgressReport />
          
          {/* Daily Tasks */}
          <TaskList />
        </section>
      </main>

      {/* Floating Action Button */}
      <QuickAdd />
    </div>
  );
}
