
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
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
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2 } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const { t } = useLanguage();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  const goalsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, "users", user.uid, "goals"),
      orderBy("creationDate", "desc")
    );
  }, [firestore, user]);

  const { data: goals, isLoading: isGoalsLoading } = useCollection(goalsQuery);

  if (isUserLoading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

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
              <AvatarImage src={user?.photoURL || `https://picsum.photos/seed/${user?.uid || '1'}/100`} />
              <AvatarFallback>{user?.displayName?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container px-4 md:px-8 py-6 md:py-10 mx-auto max-w-7xl space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold font-headline tracking-tight text-foreground md:hidden">{t('dashboard')}</h1>
          <p className="text-muted-foreground">
            {user ? `Hello, ${user.displayName || 'Friend'}! Keep up the great work!` : `Welcome back!`}
          </p>
        </div>

        {/* Goal Visualization */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold font-headline">{t('goals')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isGoalsLoading ? (
              [1, 2, 3].map(i => <Skeleton key={i} className="h-[140px] w-full rounded-xl" />)
            ) : goals && goals.length > 0 ? (
              goals.map(goal => (
                <GoalWidget key={goal.id} goal={{
                  id: goal.id,
                  title: goal.title,
                  progress: goal.progressPercentage,
                  icon: (goal.category?.toLowerCase() === 'fitness' ? 'growth' : 
                         goal.category?.toLowerCase() === 'career' ? 'focus' : 'trend') as any
                }} />
              ))
            ) : (
              <p className="text-muted-foreground italic col-span-full py-4 text-center border-2 border-dashed rounded-xl">
                No goals yet. Add one to start tracking!
              </p>
            )}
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
