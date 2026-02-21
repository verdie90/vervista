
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
  LogOut,
  User as UserIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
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
import { ProfileSettingsDialog } from "@/components/profile-settings-dialog";
import { useAuth, useUser } from "@/firebase";
import { signOut } from "@/firebase/auth-service";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AppSidebar() {
  const { t } = useLanguage();
  const router = useRouter();
  const auth = useAuth();
  const { user } = useUser();
  const [isAiSettingsOpen, setIsAiSettingsOpen] = React.useState(false);
  const [isProfileSettingsOpen, setIsProfileSettingsOpen] = React.useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const menuItems = [
    {
      title: t('dashboard'),
      icon: LayoutDashboard,
      url: "/",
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
          {user && (
            <SidebarGroup className="group-data-[collapsible=icon]:hidden">
              <div className="flex items-center gap-3 px-2 py-2 mb-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.photoURL || `https://picsum.photos/seed/${user.uid}/100`} />
                  <AvatarFallback>{user.displayName?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-sm font-medium truncate">{user.displayName || 'User'}</span>
                  <span className="text-xs text-muted-foreground truncate">{user.email}</span>
                </div>
              </div>
            </SidebarGroup>
          )}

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
                      <SidebarMenuSubButton onClick={() => setIsProfileSettingsOpen(true)}>
                        <UserIcon className="h-4 w-4" />
                        <span>{t('profileSettings')}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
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
            
            <SidebarMenuItem>
              <SidebarMenuButton 
                onClick={handleLogout} 
                tooltip="Logout"
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                <LogOut />
                <span>Logout</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <AiSettingsDialog 
        open={isAiSettingsOpen} 
        onOpenChange={setIsAiSettingsOpen} 
      />
      <ProfileSettingsDialog
        open={isProfileSettingsOpen}
        onOpenChange={setIsProfileSettingsOpen}
      />
    </>
  );
}
