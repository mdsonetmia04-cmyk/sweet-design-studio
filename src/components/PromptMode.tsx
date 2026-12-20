import { useState, type ReactNode } from "react";
import { Copy, Check, FileText, FileText as PromptIcon, Table } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { downloadPromptsTxt, downloadPromptsCsv } from "@/src/lib/bulkExport";
import { cn } from "@/src/lib/utils";
import { useStore } from "@/src/store/useStore";

export type GeneratorMode = "prompts" | "images";

/** Segmented Images/Prompts switch shown at the top of every generator form. */
export function ModeToggle({
  mode,
  onChange,
}: {
  mode: GeneratorMode;
  onChange: (mode: GeneratorMode) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-onyx-800 border border-zinc-200 dark:border-white/10">
        {(["prompts", "images"] as GeneratorMode[]).map((m) => (
          <button
            key={m}
            onClick={() => onChange(m)}
            className={cn(
              "px-3 py-2 rounded-lg text-sm font-semibold transition-colors",
              mode === m
                ? "bg-platinum-600 text-white shadow-sm"
                : "text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
            )}
          >
            {m === "prompts" ? "Generate Prompts" : "Generate Images"}
          </button>
        ))}
      </div>
      {mode === "images" && <ImageProviderPicker />}
      {mode === "prompts" && (
        <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
          Prompts mode works fully without any API key.
        </p>
      )}
    </div>
  );
}

const PROVIDERS = [
  { id: "auto", name: "Auto", hint: "Gemini if key saved, else Pollinations" },
  { id: "pollinations", name: "Pollinations", hint: "Free — no API key needed" },
  { id: "gemini", name: "Gemini", hint: "Uses your Gemini API key" },
] as const;

/** Image service picker shown in Images mode on every generator. */
export function ImageProviderPicker() {
  const { imageProvider, setImageProvider, geminiApiKey } = useStore();
  return (
    <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-onyx-800 p-3 space-y-2">
      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
        Image service
      </p>
      <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Image service">
        {PROVIDERS.map((p) => (
          <button
            key={p.id}
            onClick={() => setImageProvider(p.id)}
            aria-pressed={imageProvider === p.id}
            className={cn(
              "rounded-lg px-2 py-2 text-sm font-semibold transition-colors border",
              imageProvider === p.id
                ? "bg-platinum-600 text-white border-platinum-600"
                : "bg-zinc-50 dark:bg-onyx-900 text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-white/10 hover:border-platinum-500"
            )}
          >
            {p.name}
          </button>
        ))}
      </div>
      <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
        {PROVIDERS.find((p) => p.id === imageProvider)?.hint}
        {imageProvider === "gemini" && !geminiApiKey
          ? " — no key saved yet, add one in Settings."
          : ""}
      </p>
    </div>
  );
}

/** Collapsible "More options" section for secondary generator controls.
 *  Keeps the form short: essentials stay visible, extras are one click away. */
export function MoreOptions({
  label = "More options",
  children,
  defaultOpen = false,
}: {
  label?: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="space-y-3 pt-1">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="text-sm font-medium text-platinum-600 dark:text-platinum-400 hover:underline"
      >
        {open ? "▾" : "▸"} {label}
      </button>
      {open && <div className="space-y-4">{children}</div>}
    </div>
  );
}

/** Readable, copy-friendly rendering of a batch of generated prompts. */
export function PromptResults({
  prompts,
  filePrefix,
  titles,
}: {
  prompts: string[];
  filePrefix: string;
  titles?: string[];
}) {
  const [copiedIndex, setCopiedIndex] = useState<number | "all" | null>(null);

  if (prompts.length === 0) return null;

  const copyText = async (text: string, index: number | "all") => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const copyOne = (i: number) => copyText(titles ? `${titles[i]}\n\n${prompts[i]}` : prompts[i], i);
  const copyAll = () =>
    copyText(
      prompts.map((p, i) => `[${i + 1}]${titles ? ` ${titles[i]}` : ""}\n${p}`).join("\n\n"),
      "all"
    );

  return (
    <div className="space-y-5 w-full">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-platinum-100 flex items-center gap-2">
          <PromptIcon className="w-5 h-5 text-platinum-400" />
          Generated Prompts ({prompts.length})
        </h3>
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={copyAll}>
            {copiedIndex === "all" ? (
              <Check className="w-4 h-4 mr-2" />
            ) : (
              <Copy className="w-4 h-4 mr-2" />
            )}
            {copiedIndex === "all" ? "Copied" : "Copy All"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadPromptsTxt(`${filePrefix}_prompts.txt`, prompts)}
          >
            <FileText className="w-4 h-4 mr-2" /> Download TXT
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadPromptsCsv(`${filePrefix}_prompts.csv`, prompts, titles)}
          >
            <Table className="w-4 h-4 mr-2" /> CSV
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {prompts.map((prompt, i) => (
          <div
            key={i}
            className="bg-white dark:bg-onyx-800 rounded-2xl border border-zinc-200 dark:border-white/10 p-5 shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-platinum-200 text-zinc-950 text-xs font-bold">
                {i + 1}
              </span>
              <Button variant="ghost" size="sm" onClick={() => copyOne(i)}>
                {copiedIndex === i ? (
                  <Check className="w-4 h-4 mr-1" />
                ) : (
                  <Copy className="w-4 h-4 mr-1" />
                )}
                {copiedIndex === i ? "Copied" : "Copy"}
              </Button>
            </div>
            {titles?.[i] && (
              <h4 className="font-display text-base font-semibold text-zinc-900 dark:text-platinum-100 mb-2">
                {titles[i]}
              </h4>
            )}
            <p className="text-[15px] leading-relaxed text-zinc-800 dark:text-zinc-100 whitespace-pre-wrap">
              {prompt}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
