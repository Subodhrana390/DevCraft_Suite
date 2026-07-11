"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Sun, Moon, ArrowRight, Menu, X, Monitor } from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import Button from "../ui/Button";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const { user, isAuthenticated } = useAuthStore();



  // Handle scroll detection for blur effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Initialize theme from document class
  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("light")) {
      setTheme("light");
    } else {
      root.classList.add("dark");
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

  const navLinks = [
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" }
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-all duration-200 ${
        isScrolled
          ? "border-border-dev bg-ink/70 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image 
            src="/logo.png" 
            alt="DevCraft Logo" 
            width={160} 
            height={60} 
            className="h-10 w-auto object-contain" 
            priority
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-sans text-[14px] font-medium leading-[22px] nav-hover-item hover:text-primary-dev ${
                  isActive ? "text-primary-dev" : "text-body-dev"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions (Auth & Theme & Mobile Menu Button) */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="rounded-[6px] border border-border-dev p-2 text-body-dev hover:bg-surface hover:text-primary-dev transition-all duration-120"
            aria-label="Toggle dark/light theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {isAuthenticated && user ? (
            <Link href={user.role === "admin" ? `${process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001"}/admin` : (user.role === "developer" ? `${process.env.NEXT_PUBLIC_DEVELOPER_URL || "http://localhost:3002"}/dashboard` : "/dashboard")}>
              <Button size="sm" variant="secondary">
                {user.role === "admin" ? "Admin Portal" : (user.role === "developer" ? "Developer Panel" : "Dashboard")}{" "}
                <ArrowRight size={14} className="ml-1.5" />
              </Button>
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button size="sm" variant="ghost">
                  Login
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="sm" variant="primary">
                  Book a Call <ArrowRight size={14} className="ml-1.5" />
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Navigation controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="rounded-[6px] border border-border-dev p-2 text-body-dev hover:bg-surface hover:text-primary-dev transition-all duration-120"
            aria-label="Toggle dark/light theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-[6px] border border-border-dev p-2 text-body-dev hover:bg-surface hover:text-primary-dev transition-all duration-120"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <nav className="absolute top-16 left-0 right-0 border-b border-border-dev bg-surface p-6 shadow-xl flex flex-col gap-4 md:hidden animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-sans text-[16px] font-medium text-body-dev hover:text-primary-dev transition-colors py-1"
            >
              {link.label}
            </Link>
          ))}
          <div className="border-t border-border-dev pt-4 mt-2 flex flex-col gap-3">
            {isAuthenticated && user ? (
              <Link
                href={user.role === "admin" ? `${process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001"}/admin` : (user.role === "developer" ? `${process.env.NEXT_PUBLIC_DEVELOPER_URL || "http://localhost:3002"}/dashboard` : "/dashboard")}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Button size="md" variant="primary" fullWidth>
                  Go to {user.role === "admin" ? "Admin Portal" : (user.role === "developer" ? "Developer Panel" : "Dashboard")}
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button size="md" variant="secondary" fullWidth>
                    Login
                  </Button>
                </Link>
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button size="md" variant="primary" fullWidth>
                    Book a Call
                  </Button>
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};
export default Navbar;
