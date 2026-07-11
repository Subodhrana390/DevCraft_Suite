"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Layers,
  FileText,
  MessageSquare,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  User as UserIcon,
  Sun,
  Moon
} from "lucide-react";
import { useAuthStore } from "../../store/authStore";

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout, isAuthenticated, isLoading } = useAuthStore();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    if (isLoading) return; // Wait for NextAuth to finish loading

    if (!isAuthenticated || !user) {
      router.push("/login");
    } else if (user.role === "developer") {
      // Redirect developers to the standalone developer panel
      window.location.href = `${process.env.NEXT_PUBLIC_DEVELOPER_URL || "http://localhost:3002"}/dashboard`;
    } else if (user.role === "admin") {
      // Redirect admins to the standalone admin panel
      window.location.href = `${process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001"}/admin`;
    } else if (user.role !== "client") {
      router.push("/unauthorized");
    }
  }, [isAuthenticated, user, router, isLoading]);

  // Sync theme
  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("light")) {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.remove("dark");
      root.classList.add("light");
      setTheme("light");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
      setTheme("dark");
    }
  };

  if (!isAuthenticated || !user || user.role !== "client") {
    return (
      <div className="flex h-screen items-center justify-center bg-ink text-primary-dev">
        Checking authentication...
      </div>
    );
  }

  const menuItems = [
    { label: "Overview", icon: <LayoutDashboard size={18} />, href: "/dashboard" },
    { label: "Projects", icon: <Layers size={18} />, href: "/dashboard/projects" },
    { label: "Invoices", icon: <FileText size={18} />, href: "/dashboard/invoices" },
    { label: "Messages", icon: <MessageSquare size={18} />, href: "/dashboard/messages" },
    { label: "Settings", icon: <Settings size={18} />, href: "/dashboard/settings" }
  ];

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-ink text-body-dev">
      {/* Sidebar Panel - Desktop/Tablet */}
      <aside
        className={`hidden sm:flex flex-col border-r border-border-dev bg-surface transition-all duration-200 ${isSidebarCollapsed ? "w-16" : "w-60"
          }`}
      >
        {/* Branding header */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-border-dev">
          {!isSidebarCollapsed && (
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="DevCraft Logo"
                width={140}
                height={50}
                className="h-8 w-auto object-contain"
              />
            </Link>
          )}
          {isSidebarCollapsed && (
            <span className="mx-auto font-mono text-[18px] font-bold text-accent-dev">◈</span>
          )}
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="rounded p-1 text-muted-dev hover:bg-border-dev/30 hover:text-primary-dev"
          >
            {isSidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 space-y-1 p-3">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-[6px] px-3 py-2.5 font-sans text-[14px] font-medium leading-[20px] transition-colors ${isActive
                    ? "bg-accent-dim/15 border-l-2 border-accent-dev text-primary-dev font-semibold"
                    : "text-body-dev hover:bg-border-dev/20 hover:text-primary-dev"
                  }`}
              >
                <span className={isActive ? "text-accent-dev" : "text-muted-dev"}>{item.icon}</span>
                {!isSidebarCollapsed && <span>{item.label}</span>}
                {item.label === "Messages" && !isSidebarCollapsed && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-accent-dev new-badge-sonar" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer controls */}
        <div className="border-t border-border-dev p-3 flex flex-col gap-2">
          {!isSidebarCollapsed && (
            <div className="flex items-center gap-3 px-3 py-2 bg-ink/30 border border-border-dev/60 rounded-[6px]">
              <div className="h-8 w-8 rounded-full overflow-hidden border border-border-dev bg-surface relative flex items-center justify-center">
                {user.avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={user.avatar} alt={user.name} className="object-cover h-full w-full" />
                ) : (
                  <UserIcon size={16} className="text-muted-dev" />
                )}
              </div>
              <div className="overflow-hidden">
                <div className="truncate font-sans text-[13px] font-semibold text-primary-dev">
                  {user.name}
                </div>
                <div className="truncate font-mono text-[10px] text-muted-dev uppercase tracking-wide">
                  {user.role}
                </div>
              </div>
            </div>
          )}

          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 rounded-[6px] px-3 py-2 text-warning-dev hover:bg-warning-dev/10 transition-colors w-full font-sans text-[14px] font-semibold`}
          >
            <LogOut size={16} />
            {!isSidebarCollapsed && <span>Log Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Panel Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header bar */}
        <header className="flex h-16 items-center justify-between border-b border-border-dev bg-surface px-6">
          {/* Mobile menu trigger */}
          <div className="flex items-center gap-4 sm:hidden">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="text-muted-dev hover:text-primary-dev"
            >
              <Menu size={20} />
            </button>
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="DevCraft Logo"
                width={120}
                height={40}
                className="h-6 w-auto object-contain"
              />
            </Link>
          </div>

          <div className="hidden sm:block">
            <h1 className="font-display text-[18px] font-bold text-primary-dev">
              Client Portal
            </h1>
          </div>

          {/* Top Bar Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="rounded-[6px] border border-border-dev p-2 text-body-dev hover:bg-ink/50 hover:text-primary-dev transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <div className="font-mono text-[11px] text-muted-dev border border-border-dev/60 bg-ink px-2.5 py-1 rounded">
              ROLE: <span className="text-primary-dev font-bold uppercase">{user.role}</span>
            </div>
          </div>
        </header>

        {/* Scrollable contents panel */}
        <main className="flex-1 overflow-y-auto bg-ink p-6 custom-scrollbar">
          <div className="mx-auto max-w-[1280px] w-full">{children}</div>
        </main>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex sm:hidden">
          {/* Backdrop */}
          <div
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 bg-[#000000]/60 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <div className="relative w-64 bg-surface border-r border-border-dev flex flex-col h-full z-10 animate-slide-right">
            <div className="flex h-16 items-center justify-between px-4 border-b border-border-dev">
              <Link href="/" className="flex items-center">
                <Image
                  src="/logo.png"
                  alt="DevCraft Logo"
                  width={140}
                  height={50}
                  className="h-8 w-auto object-contain"
                />
              </Link>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="text-muted-dev hover:text-primary-dev"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="flex-1 space-y-1 p-3">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-[6px] px-3 py-2.5 font-sans text-[14px] font-medium leading-[20px] transition-colors ${isActive
                        ? "bg-accent-dim/15 text-primary-dev font-semibold"
                        : "text-body-dev hover:bg-border-dev/20 hover:text-primary-dev"
                      }`}
                  >
                    <span className={isActive ? "text-accent-dev" : "text-muted-dev"}>{item.icon}</span>
                    <span>{item.label}</span>
                    {item.label === "Messages" && (
                      <span className="ml-auto h-2 w-2 rounded-full bg-accent-dev new-badge-sonar" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-border-dev p-3 flex flex-col gap-2">
              <button
                onClick={() => {
                  setIsMobileOpen(false);
                  handleLogout();
                }}
                className="flex items-center gap-3 rounded-[6px] px-3 py-2 text-warning-dev hover:bg-warning-dev/10 transition-colors w-full font-sans text-[14px] font-semibold"
              >
                <LogOut size={16} />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
