import { Link } from "react-router-dom";
import {
  Image as ImageIcon,
  Shapes,
  BarChart,
  ArrowRight,
  Shirt,
  LayoutGrid,
  Sticker,
  PersonStanding,
  Type,
  BadgePercent,
  Leaf,
  Sparkles,
  FileSpreadsheet,
} from "lucide-react";
import { motion } from "motion/react";

interface Tool {
  name: string;
  description: string;
  icon: typeof ImageIcon;
  href: string;
  badge: string;
}

const groups: { label: string; hint: string; tools: Tool[] }[] = [
  {
    label: "Create Designs",
    hint: "Bulk prompts free — or generate images with Pollinations (free) or Gemini.",
    tools: [
      {
        name: "AI Logo Generator",
        description: "Detailed logo prompts in bulk, or generate the logos directly.",
        icon: ImageIcon,
        href: "/logo",
        badge: "Prompts + Images",
      },
      {
        name: "Vector Icon Pack",
        description: "Icon-set prompts with your Settings instructions baked in.",
        icon: Shapes,
        href: "/icon",
        badge: "Prompts + Images",
      },
      {
        name: "T-Shirt Design",
        description: "T-shirt prompt packs in bulk — or render the designs directly.",
        icon: Shirt,
        href: "/tshirt",
        badge: "Prompts + Images",
      },
      {
        name: "Seamless Patterns",
        description: "Repeatable pattern prompts for fabric, wrapping and backgrounds.",
        icon: LayoutGrid,
        href: "/pattern",
        badge: "Prompts + Images",
      },
      {
        name: "Sticker Generator",
        description: "Sticker prompt packs in bulk, ready for print-on-demand.",
        icon: Sticker,
        href: "/sticker",
        badge: "Prompts + Images",
      },
      {
        name: "Silhouette Generator",
        description: "Clean black silhouette prompt packs for stock uploads.",
        icon: PersonStanding,
        href: "/silhouette",
        badge: "Prompts + Images",
      },
      {
        name: "AI Infographics",
        description: "Readable infographic prompts in bulk, copy-ready.",
        icon: BarChart,
        href: "/infographic",
        badge: "Prompts + Images",
      },
    ],
  },
  {
    label: "Studio Tools",
    hint: "Specialist tools — these work fully without any API key.",
    tools: [
      {
        name: "Typography Studio",
        description: "Exact-text T-shirt typography with live mockup and vector exports.",
        icon: Type,
        href: "/typography",
        badge: "No API needed",
      },
      {
        name: "Sale & Discount Graphics",
        description: "Commercial promo prompts — tags, badges and seasonal sets.",
        icon: BadgePercent,
        href: "/sale",
        badge: "No API needed",
      },
    ],
  },
];

export function Dashboard() {
  return (
    <div className="max-w-5xl mx-auto space-y-10">
      {/* Hero */}
      <div className="rounded-3xl border border-platinum-200 dark:border-white/10 bg-platinum-100/70 dark:bg-onyx-900 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-platinum-600 text-white shadow-sm">
            <Leaf className="h-6 w-6" />
          </span>
          <div className="space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              Welcome to Sweet Design Studio
            </h1>
            <p className="text-base sm:text-lg font-medium text-zinc-700 dark:text-zinc-200">
              Pick a tool, generate in bulk, and upload to Adobe Stock with
              ready-made titles, keywords and CSV export.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-onyx-800 border border-zinc-200 dark:border-white/10 px-3 py-1 text-xs font-semibold text-zinc-800 dark:text-zinc-100">
                <Sparkles className="h-3.5 w-3.5 text-platinum-600 dark:text-platinum-300" />
                9 design tools
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-onyx-800 border border-zinc-200 dark:border-white/10 px-3 py-1 text-xs font-semibold text-zinc-800 dark:text-zinc-100">
                <FileSpreadsheet className="h-3.5 w-3.5 text-platinum-600 dark:text-platinum-300" />
                Adobe Stock metadata + CSV
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-onyx-800 border border-zinc-200 dark:border-white/10 px-3 py-1 text-xs font-semibold text-zinc-800 dark:text-zinc-100">
                <Leaf className="h-3.5 w-3.5 text-platinum-600 dark:text-platinum-300" />
                Prompts work without API
              </span>
            </div>
          </div>
        </div>
      </div>

      {groups.map((group) => (
        <section key={group.label} className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
              {group.label}
            </h2>
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
              {group.hint}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {group.tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  to={tool.href}
                  className="group block h-full p-6 bg-white dark:bg-onyx-900 rounded-2xl border border-zinc-200 dark:border-white/10 hover:border-platinum-500 dark:hover:border-platinum-400 transition-all shadow-sm hover:shadow-md"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="w-12 h-12 rounded-xl flex items-center justify-center bg-platinum-500/15 text-platinum-700 dark:text-platinum-300">
                      <tool.icon className="w-6 h-6" />
                    </span>
                    <span className="rounded-full bg-platinum-100 dark:bg-platinum-500/20 px-2.5 py-1 text-[11px] font-bold text-platinum-800 dark:text-platinum-100">
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50 mb-2">
                    {tool.name}
                  </h3>
                  <p className="font-medium text-zinc-600 dark:text-zinc-300 mb-5">
                    {tool.description}
                  </p>
                  <span className="flex items-center text-sm font-bold text-platinum-700 dark:text-platinum-300 group-hover:translate-x-1 transition-transform">
                    Open tool <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
