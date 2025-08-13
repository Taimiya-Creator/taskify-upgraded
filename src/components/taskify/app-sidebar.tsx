// @/components/taskify/app-sidebar.tsx
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Home,
  FileText,
  Info,
  CheckSquare,
} from "lucide-react";

export function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <LayoutDashboard className="w-8 h-8 text-primary" />
           {state === 'expanded' && <span className="text-xl font-bold">Taskify</span>}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/")}
              tooltip={{ children: "Home" }}
            >
              <Link href="/">
                <Home />
                <span>Home</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/tasks")}
              tooltip={{ children: "My Tasks" }}
            >
              <Link href="/tasks">
                <CheckSquare />
                <span>My Tasks</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/features")}
              tooltip={{ children: "Features" }}
            >
              <Link href="/features">
                <FileText />
                <span>Features</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/about")}
              tooltip={{ children: "About" }}
            >
              <Link href="/about">
                <Info />
                <span>About</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         {state === 'expanded' && (
            <div className="text-center text-xs text-muted-foreground p-4">
                Designed by Zenova (Taimiya Amjad)
            </div>
         )}
      </SidebarFooter>
    </Sidebar>
  );
}
