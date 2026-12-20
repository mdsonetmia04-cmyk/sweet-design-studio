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
  return (
    <div className={cn("space-y-3", compact && "flex items-center gap-3 space-y-0")}>
      {/* Light / Dark segmented switch */}
      <div
        className="flex rounded-full border border-zinc-300 dark:border-white/15 bg-zinc-100 dark:bg-onyx-800 p-1"
        role="group"
        aria-label="Light or dark theme"
      >
        {(
          [
            { id: "light", label: "Light", icon: Sun },
            { id: "dark", label: "Dark", icon: Moon },
          ] as const
        ).map((opt) => (
          <button
            key={opt.id}
            onClick={() => setTheme(opt.id)}
            aria-pressed={theme === opt.id}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors",
              theme === opt.id
                ? "bg-platinum-600 text-white shadow-sm"
                : "text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
            )}
          >
            <opt.icon className="h-4 w-4" />
            {opt.label}
          </button>
        ))}
      </div>
      {/* Natural colour dots — one tap recolors the whole site */}
      <div className="flex items-center gap-2 px-1" role="group" aria-label="Natural colour theme">
        {NATURAL_THEMES.map((t) => (
          <button
            key={t.id}
            title={`${t.name} — ${t.hint}`}
            aria-label={`${t.name} theme`}
            aria-pressed={accentTheme === t.id}
            onClick={() => setAccentTheme(t.id)}
            className={cn(
              "h-6 w-6 rounded-full border-2 transition-transform hover:scale-110",
              accentTheme === t.id
                ? "border-zinc-900 dark:border-white scale-110"
                : "border-white dark:border-white/30 shadow-sm"
            )}
            style={{ background: t.dot }}
          />
        ))}
        <span className="ml-1 text-xs font-medium text-zinc-600 dark:text-zinc-300">
          {NATURAL_THEMES.find((t) => t.id === accentTheme)?.name ?? "Forest"}
        </span>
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
      <aside className="hidden md:flex w-64 shrink-0 border-r border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-onyx-900 flex-col">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-zinc-200 dark:border-white/10">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-platinum-600 text-white shadow-sm">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
              Sweet Design Studio
            </span>
            <span className="block text-xs font-medium text-zinc-600 dark:text-zinc-300">
              Adobe-ready design tools
            </span>
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-5">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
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
                        "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors",
                        isActive
                          ? "bg-platinum-100 text-platinum-800 dark:bg-platinum-500/25 dark:text-platinum-100 font-semibold"
                          : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-white"
                      )}
                    >
                      <item.icon className="w-5 h-5 shrink-0" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-200 dark:border-white/10">
          <p className="px-1 pb-2 text-[11px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Theme
          </p>
          <ThemeSwitch />
        </div>
      </aside>

      {/* Main column */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* Mobile top bar */}
        <header className="md:hidden border-b border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-onyx-900 px-4 py-3 space-y-3">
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
                      ? "bg-platinum-600 text-white"
                      : "bg-zinc-100 text-zinc-700 dark:bg-onyx-800 dark:text-zinc-200"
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

        <footer className="py-6 text-center text-sm font-medium text-zinc-600 dark:text-zinc-300 border-t border-zinc-200 dark:border-white/10">
          <p>All Rights Reserved by Md Sonet Mia (01797953059)</p>
        </footer>
      </div>
    </div>
  );
}
