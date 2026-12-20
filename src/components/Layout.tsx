import { Outlet, Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useStore } from "@/src/store/useStore";
import { NATURAL_THEMES, DEFAULT_ACCENT } from "@/src/lib/themes";
import {
  LayoutDashboard,
  Image as ImageIcon,
  Shapes,
  BarChart,
  History,
  Moon,
  Sun,
  Shirt,
  Settings,
  LayoutGrid,
  Sticker,
  PersonStanding,
  Type,
  BadgePercent,
  Leaf,
} from "lucide-react";
import { cn } from "@/src/lib/utils";

/** Grouped by how people actually work: make designs, polish them, then
 *  find them again. Most-used tools first. */
const navGroups = [
  {
    label: "Start",
    items: [{ name: "Dashboard", href: "/", icon: LayoutDashboard }],
  },
  {
    label: "Create Designs",
    items: [
      { name: "Logo Generator", href: "/logo", icon: ImageIcon },
      { name: "Icon Pack", href: "/icon", icon: Shapes },
      { name: "T-Shirt Design", href: "/tshirt", icon: Shirt },
      { name: "Seamless Patterns", href: "/pattern", icon: LayoutGrid },
      { name: "Stickers", href: "/sticker", icon: Sticker },
      { name: "Silhouettes", href: "/silhouette", icon: PersonStanding },
      { name: "Infographics", href: "/infographic", icon: BarChart },
    ],
  },
  {
    label: "Studio Tools",
    items: [
      { name: "Typography Studio", href: "/typography", icon: Type },
      { name: "Sale & Discount", href: "/sale", icon: BadgePercent },
    ],
  },
  {
    label: "Library",
    items: [
      { name: "History", href: "/history", icon: History },
      { name: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

const allItems = navGroups.flatMap((g) => g.items);

function ThemeSwitch({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme, accentTheme, setAccentTheme } = useStore();
  const dark = theme === "dark";
  return (
    <div className={cn("flex items-center gap-3", !compact && "flex-col items-start gap-3")}>
      <button
        onClick={() => setTheme(dark ? "light" : "dark")}
        aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        aria-pressed={dark}
        className="flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white transition-colors"
      >
        {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        {dark ? "Light" : "Dark"}
      </button>
      <div className="flex items-center gap-1.5" role="group" aria-label="Natural colour theme">
        {NATURAL_THEMES.map((t) => (
          <button
            key={t.id}
            title={`${t.name} — ${t.hint}`}
            aria-label={`${t.name} theme`}
            aria-pressed={accentTheme === t.id}
            onClick={() => setAccentTheme(t.id)}
            className={cn(
              "h-4 w-4 rounded-full transition-transform hover:scale-125",
              accentTheme === t.id && "ring-2 ring-offset-2 ring-zinc-700 dark:ring-white ring-offset-platinum-50 dark:ring-offset-onyx-950 scale-110"
            )}
            style={{ background: t.dot }}
          />
        ))}
      </div>
    </div>
  );
}

export function Layout() {
  const { theme, accentTheme } = useStore();
  const location = useLocation();

  useEffect(() => {
    const known = NATURAL_THEMES.some((t) => t.id === accentTheme);
    document.documentElement.dataset.accent = known ? accentTheme : DEFAULT_ACCENT;
  }, [accentTheme]);

  return (
    <div
      className={cn(
        "min-h-screen flex",
        theme === "dark" ? "dark bg-onyx-950 text-zinc-50" : "bg-platinum-50 text-zinc-900"
      )}
    >
      {/* Sidebar (desktop) */}
      <aside className="hidden md:flex w-56 shrink-0 bg-transparent flex-col">
        <div className="flex items-center gap-2.5 px-6 pt-7 pb-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-platinum-600 text-white">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold leading-tight text-zinc-950 dark:text-zinc-50">
            Sweet Design
            <br />
            Studio
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 px-3 py-1.5 rounded-lg text-sm transition-colors",
                        isActive
                          ? "text-platinum-800 dark:text-platinum-100 font-semibold"
                          : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                      )}
                    >
                      <item.icon className="w-4 h-4 shrink-0" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="px-6 pb-6">
          <ThemeSwitch />
        </div>
      </aside>

      {/* Main column */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* Mobile top bar */}
        <header className="md:hidden px-4 py-3 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-platinum-600 text-white">
                <Leaf className="h-4 w-4" />
              </span>
              <span className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                Sweet Design Studio
              </span>
            </span>
          </div>
          <ThemeSwitch compact />
          <nav className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
            {allItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium",
                    isActive
                      ? "bg-platinum-100 text-platinum-800 dark:bg-platinum-500/25 dark:text-platinum-100 font-semibold"
                      : "text-zinc-600 dark:text-zinc-300"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="p-5 sm:p-8">
            <Outlet />
          </div>
        </main>

        <footer className="py-5 text-center text-xs text-zinc-500 dark:text-zinc-400">
          <p>All Rights Reserved by Md Sonet Mia (01797953059)</p>
        </footer>
      </div>
    </div>
  );
}
