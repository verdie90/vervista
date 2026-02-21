
"use client";

import * as React from "react";
import {
  LayoutDashboard,
  Target,
  CheckSquare,
  Settings,
  TrendingUp,
  Leaf,
  ChevronRight,
  Cpu,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useLanguage } from "@/components/language-context";
import { AiSettingsDialog } from "@/components/ai-settings-dialog";

export function AppSidebar() {
  const { t } = useLanguage();
  const [isAiSettingsOpen, setIsAiSettingsOpen] = React.useState(false);

  const menuItems = [
    {
      title: t('dashboard'),
      icon: LayoutDashboard,
      url: "#",
      isActive: true,
    },
    {
      title: t('goals'),
      icon: Target,
      url: "#",
    },
    {
      title: t('tasks'),
      icon: CheckSquare,
      url: "#",
    },
  ];

  const insightItems = [
    {
      title: t('progress'),
      icon: TrendingUp,
      url: "#",
    },
    {
      title: t('growth'),
      icon: Leaf,
      url: "#",
    },
  ];

  return (
    <>
      <Sidebar collapsible="icon">
        <SidebarHeader className="h-16 flex items-center px-4 border-b">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
              <span className="text-primary-foreground font-bold text-lg">V</span>
            </div>
            <span className="text-xl font-bold font-headline tracking-tight text-primary group-data-[collapsible=icon]:hidden">
              VerVista
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>{t('summary')}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {menuItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={item.isActive} tooltip={item.title}>
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>{t('progress')}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {insightItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild tooltip={item.title}>
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="border-t p-2">
          <SidebarMenu>
            <Collapsible asChild className="group/collapsible">
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton tooltip={t('settings')}>
                    <Settings />
                    <span>{t('settings')}</span>
                    <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton onClick={() => setIsAiSettingsOpen(true)}>
                        <Cpu className="h-4 w-4" />
                        <span>{t('aiPlatform')}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <AiSettingsDialog 
        open={isAiSettingsOpen} 
        onOpenChange={setIsAiSettingsOpen} 
      />
    </>
  );
}
