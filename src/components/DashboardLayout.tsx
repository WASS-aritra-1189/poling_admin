import { useMemo, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/useTheme";
import {
  Home,
  PieChart,
  Users,
  UserCheck,
  TrendingUp,
  FileText,
  MessageSquare,
  User,
  LogOut,
  Menu,
  ChevronDown,
  Building2,
  ShieldCheck,
  X,
  Vote,
  Sun,
  Moon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface NavChild {
  label: string;
  path: string;
}

interface NavItem {
  label: string;
  path?: string;
  icon: React.ReactNode;
  children?: NavChild[];
  group?: string;
}

const navItems: NavItem[] = [
  { label: "Home", path: "/dashboard", icon: <Home className="h-4 w-4" />, group: "Overview" },
  {
    label: "Booth Statistics",
    icon: <Building2 className="h-4 w-4" />,
    group: "Operations",
    children: [
      { label: "Coverage Statistics", path: "/dashboard/booth-statistics/coverage" },
      { label: "Coverage Graph", path: "/dashboard/booth-statistics/graph" },
      { label: "Preloaded Info", path: "/dashboard/booth-statistics/preloaded" },
      { label: "Polled Info", path: "/dashboard/booth-statistics/polled" },
    ],
  },
  {
    label: "Usage Statistics",
    icon: <PieChart className="h-4 w-4" />,
    group: "Operations",
    children: [
      { label: "Overview", path: "/dashboard/usage-statistics" },
      { label: "Users", path: "/dashboard/usage-statistics/users" },
    ],
  },
  { label: "Voter Information", path: "/dashboard/voter-information", icon: <Users className="h-4 w-4" />, group: "Voters" },
  { label: "Upcoming Voters", path: "/dashboard/upcoming-voters", icon: <UserCheck className="h-4 w-4" />, group: "Voters" },
  { label: "Result Analysis", path: "/dashboard/result-analysis", icon: <TrendingUp className="h-4 w-4" />, group: "Insights" },
  { label: "Voter Slip", path: "/dashboard/voter-slip", icon: <FileText className="h-4 w-4" />, group: "Insights" },
  { label: "Personalized SMS", path: "/dashboard/personalized-sms", icon: <MessageSquare className="h-4 w-4" />, group: "Insights" },
  { label: "Profile", path: "/dashboard/profile", icon: <User className="h-4 w-4" />, group: "Account" },
];

const groups = ["Overview", "Operations", "Voters", "Insights", "Account"];

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { signOut, user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>(["Booth Statistics", "Usage Statistics"]);

  const activeLabel = useMemo(() => {
    for (const item of navItems) {
      if (item.path && location.pathname === item.path) return item.label;
      const activeChild = item.children?.find((c) => c.path === location.pathname);
      if (activeChild) return activeChild.label;
    }
    return "Dashboard";
  }, [location.pathname]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const toggleExpand = (label: string) =>
    setExpandedItems((prev) =>
      prev.includes(label) ? prev.filter((i) => i !== label) : [...prev, label]
    );

  const isGroupChildActive = (item: NavItem) =>
    item.children?.some((c) => c.path === location.pathname) ?? false;

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
      isActive
        ? "bg-blue-500/20 text-blue-300"
        : "text-slate-500 dark:text-slate-400 hover:bg-white/5 hover:text-slate-300 dark:hover:text-slate-200"
    );

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center justify-between border-b border-sidebar-border/60 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground shadow-[var(--shadow-glow)]">
            <Vote className="h-4.5 w-4.5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-200 leading-tight">Voting Pool</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 tracking-wide">AC-10 Admin Console</p>
          </div>
        </div>
        <button
          className="flex h-8 w-8 items-center justify-center rounded-lg text-sidebar-foreground/40 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground md:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Nav */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-5">
          {groups.map((group) => {
            const items = navItems.filter((i) => i.group === group);
            if (!items.length) return null;
            return (
              <div key={group}>
                <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  {group}
                </p>
                <div className="space-y-0.5">
                  {items.map((item) =>
                    item.children ? (
                      <div key={item.label}>
                        <button
                          onClick={() => toggleExpand(item.label)}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
                            isGroupChildActive(item)
                              ? "text-blue-300"
                              : "text-slate-500 dark:text-slate-400 hover:bg-white/5 hover:text-slate-300 dark:hover:text-slate-200"
                          )}
                        >
                          <span className={cn(isGroupChildActive(item) ? "text-blue-300" : "text-slate-500 dark:text-slate-400")}>
                            {item.icon}
                          </span>
                          <span className="flex-1 text-left">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "h-3.5 w-3.5 text-slate-500 dark:text-slate-400 transition-transform duration-200",
                              expandedItems.includes(item.label) && "rotate-180"
                            )}
                          />
                        </button>
                        {expandedItems.includes(item.label) && (
                          <div className="ml-3 mt-0.5 space-y-0.5 border-l border-sidebar-border/50 pl-4">
                            {item.children.map((child) => (
                              <NavLink
                                key={child.path}
                                to={child.path}
                                className={linkClass}
                                onClick={() => setSidebarOpen(false)}
                              >
                                {({ isActive }) => (
                                  <>
                                    {isActive && (
                                      <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-blue-400" />
                                    )}
                                    <span className="text-[13px]">{child.label}</span>
                                  </>
                                )}
                              </NavLink>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <NavLink
                        key={item.path}
                        to={item.path!}
                        end={item.path === "/dashboard"}
                        className={linkClass}
                        onClick={() => setSidebarOpen(false)}
                      >
                        {({ isActive }) => (
                          <>
                            {isActive && (
                              <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-blue-400" />
                            )}
                            <span className={cn("transition-colors", isActive ? "text-blue-300" : "text-slate-500 dark:text-slate-400")}>
                              {item.icon}
                            </span>
                            <span>{item.label}</span>
                          </>
                        )}
                      </NavLink>
                    )
                  )}
                </div>
              </div>
            );
          })}
        </nav>
      </ScrollArea>

      {/* User footer */}
      <div className="border-t border-sidebar-border/60 p-3 space-y-1">
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-xs font-bold text-blue-300">
            {user?.email?.charAt(0).toUpperCase() ?? "A"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold text-slate-200 leading-tight">{user?.email}</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 mt-0.5">Administrator</p>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 dark:text-slate-400 transition-colors hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 border-r border-sidebar-border/60 bg-sidebar-background transition-transform duration-300 md:sticky md:top-0 md:h-screen md:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <SidebarContent />
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-xl">
          <div className="flex items-center gap-4 px-4 py-3 md:px-6">
            <button
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-card text-muted-foreground hover:text-foreground md:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary hidden sm:block" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary leading-none">Control Room</p>
                <h1 className="text-base font-semibold text-foreground leading-tight mt-0.5">{activeLabel}</h1>
              </div>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-card text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-5 md:px-6 md:py-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
