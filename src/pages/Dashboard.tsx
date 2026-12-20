import { Link } from "react-router-dom";
import {
  Image as ImageIcon,
  Shapes,
  BarChart,
  ArrowUpRight,
  Shirt,
  LayoutGrid,
  Sticker,
  PersonStanding,
  Type,
  BadgePercent,
  Leaf,
} from "lucide-react";
import { motion } from "motion/react";

/* Minimalist home: one question, nine tools, nothing else.
 * Identity comes from the leaf mark, the serif heading and the
 * numbered hairline rows — not from badges or decoration. */

interface Tool {
  name: string;
  icon: typeof ImageIcon;
  href: string;
}

const tools: Tool[] = [
  { name: "Logo", icon: ImageIcon, href: "/logo" },
  { name: "Icon Pack", icon: Shapes, href: "/icon" },
  { name: "T-Shirt", icon: Shirt, href: "/tshirt" },
  { name: "Patterns", icon: LayoutGrid, href: "/pattern" },
  { name: "Stickers", icon: Sticker, href: "/sticker" },
  { name: "Silhouettes", icon: PersonStanding, href: "/silhouette" },
  { name: "Infographics", icon: BarChart, href: "/infographic" },
  { name: "Typography", icon: Type, href: "/typography" },
  { name: "Sale & Discount", icon: BadgePercent, href: "/sale" },
];

export function Dashboard() {
  return (
    <div className="mx-auto max-w-3xl pt-6 sm:pt-14">
      <p className="flex items-center gap-2 text-sm font-medium text-platinum-700 dark:text-platinum-300">
        <Leaf className="h-4 w-4" />
        Sweet Design Studio
      </p>
      <h1 className="font-display mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
        What will you
        <br />
        design today?
      </h1>
      <p className="mt-4 max-w-md text-base text-zinc-600 dark:text-zinc-300">
        Prompts, images and Adobe Stock metadata — in bulk, ready to upload.
      </p>

      <nav aria-label="Design tools" className="mt-12 sm:mt-16">
        {tools.map((tool, i) => (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Link
              to={tool.href}
              className="group flex items-center gap-4 border-t border-zinc-200 dark:border-white/10 py-4 sm:py-5 last:border-b"
            >
              <span className="w-7 shrink-0 text-xs font-semibold tabular-nums text-zinc-500 dark:text-zinc-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <tool.icon className="h-5 w-5 shrink-0 text-platinum-700 dark:text-platinum-300" />
              <span className="flex-1 font-display text-xl sm:text-2xl font-medium text-zinc-950 dark:text-zinc-50 transition-transform group-hover:translate-x-1">
                {tool.name}
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-400 transition-all group-hover:text-platinum-700 dark:group-hover:text-platinum-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        ))}
      </nav>
    </div>
  );
}
