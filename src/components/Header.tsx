"use client";

import { useState, useEffect, useLayoutEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import LanguageSwitcher from "./LanguageSwitcher";

const navItems = [
  { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "work", href: "#projects" },
  { key: "contacts", href: "#contact" },
] as const;

export default function Header() {
  const t = useTranslations("Header");
  const common = useTranslations("Common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isHome = pathname === "/";

  useLayoutEffect(() => {
    try {
      const theme = localStorage.getItem("portfolio-theme");
      if (theme === "light" || theme === "dark") {
        document.documentElement.classList.toggle("dark", theme === "dark");
      }
    } catch {
      // Keep the current theme when storage is unavailable.
    }
  }, [locale]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <nav className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-4 flex items-center justify-between">
        <a
          href={`/${locale}`}
          onClick={(e) => {
            e.preventDefault();
            if (isHome) {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              router.push("/");
            }
          }}
          className="text-foreground font-medium hover:text-primary transition-colors cursor-pointer"
        >
          okodo<span className="text-primary">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={isHome ? item.href : `/${locale}/${item.href}`}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t(item.key)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => {
              const isDark = document.documentElement.classList.toggle("dark");
              try {
                localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
              } catch {
                // The toggle still works when storage is disabled.
              }
            }}
          >
            <Sun aria-hidden="true" className="hidden dark:block" />
            <Moon aria-hidden="true" className="dark:hidden" />
            <span className="sr-only hidden dark:block">{t("lightTheme")}</span>
            <span className="sr-only dark:hidden">{t("darkTheme")}</span>
          </Button>
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={common(mobileMenuOpen ? "closeMenu" : "openMenu")}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border">
          <div className="px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={isHome ? item.href : `/${locale}/${item.href}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-foreground hover:text-primary transition-colors py-2"
              >
                {t(item.key)}
              </a>
            ))}
            <div className="pt-4 border-t border-border">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
