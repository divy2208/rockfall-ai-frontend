import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { 
  BarChart3,
  BrainCog, 
  TrendingUp, 
  AlertTriangle, 
  Users, 
  Mountain,
  FileText,
  MountainSnow,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const navigationItems = [
  { title: "Dashboard", url: "/", icon: BarChart3 },
  { title: "Predict Rockfall", url: "/rockfall-predictor", icon: BrainCog },
  { title: "Forecasts", url: "/forecasts", icon: TrendingUp },
  { title: "Alerts", url: "/alerts", icon: AlertTriangle },
  { title: "Recent Rockfall", url: "/recent-rockfall", icon: FileText },
  { title: "Recent Landslide", url: "/recent-landslide", icon: MountainSnow },
  { title: "Team", url: "/team", icon: Users },
  { title: "Risk Analysis", url: "/risk-analysis", icon: TrendingUp },
];

export function AppSidebar() {
  const location = useLocation();
  const currentPath = location.pathname;
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const isActive = (path: string) => {
    if (path === "/") return currentPath === "/";
    return currentPath.startsWith(path);
  };

  const getNavClass = (path: string) => {
    const active = isActive(path);
    return active 
      ? "bg-primary/10 text-primary border-r-2 border-primary glow-primary" 
      : "hover:bg-accent/50 hover:text-primary transition-all duration-200";
  };

  return (
    <Sidebar
      className="w-72 border-r border-border/50"
    >
      <SidebarContent className="bg-sidebar-background/95 backdrop-blur-sm flex flex-col">
        <div className="p-6 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Mountain className="h-6 w-6 text-primary flex-shrink-0" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                RawkEye
              </h2>
              <p className="text-sm text-muted-foreground">
                AI Based Monitoring
              </p>
            </div>
          </div>
        </div>

        <SidebarGroup className="flex-1 overflow-y-auto">
          <SidebarGroupLabel className="text-muted-foreground uppercase text-xs font-medium tracking-wider px-6 py-4">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2 px-3">
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="h-12">
                    <NavLink 
                      to={item.url} 
                      end={item.url === "/"}
                      className={`${getNavClass(item.url)} rounded-lg px-4 py-3 flex items-center gap-3 text-sm font-medium`}
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="p-6 border-t border-border/50">
          <div className="text-xs text-muted-foreground space-y-2 flex flex-col items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
              <span>System Online</span>
            </div>
            <div>
              <span className="font-semibold text-foreground">
                {currentTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
              </span>
            </div>
            <div>
              <span>
                {currentTime.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
              </span>
            </div>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}