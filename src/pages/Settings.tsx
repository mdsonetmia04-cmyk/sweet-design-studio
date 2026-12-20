import { useStore } from "@/src/store/useStore";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { Key, Save, CheckCircle2, SlidersHorizontal, Palette, Sun, Moon, Image as ImageIcon } from "lucide-react";
import { NATURAL_THEMES } from "@/src/lib/themes";
import { cn } from "@/src/lib/utils";
import { useState } from "react";
import { motion } from "motion/react";


export function Settings() {
  const { geminiApiKey, setGeminiApiKey, groqApiKey, setGroqApiKey, promptInstructions, setPromptInstructions, accentTheme, setAccentTheme, theme, setTheme, imageProvider, setImageProvider } = useStore();
  
  const [geminiInput, setGeminiInput] = useState(geminiApiKey);
  const [groqInput, setGroqInput] = useState(groqApiKey);
  const [instructionsInput, setInstructionsInput] = useState(promptInstructions);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setGeminiApiKey(geminiInput);
    setGroqApiKey(groqInput);
    setPromptInstructions(instructionsInput);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">Settings</h2>
        <p className="font-medium text-zinc-600 dark:text-zinc-300">Theme, image service, API keys and prompt preferences.</p>
      </div>


      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-onyx-900 p-6 rounded-2xl border border-zinc-200 dark:border-white/10 shadow-sm space-y-6"
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-white/10 pb-4">
          <div className="p-2 bg-platinum-500/15 text-platinum-700 dark:text-platinum-300 rounded-lg">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">Appearance — Natural Theme</h3>
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Light or dark, plus a calm natural colour. Saved automatically.</p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">Mode</p>
          <div className="grid grid-cols-2 gap-2 max-w-sm" role="group" aria-label="Light or dark mode">
            {([
              { id: "light", label: "Light", icon: Sun },
              { id: "dark", label: "Dark", icon: Moon },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                onClick={() => setTheme(opt.id)}
                aria-pressed={theme === opt.id}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-2.5 text-sm font-bold transition-colors",
                  theme === opt.id
                    ? "bg-platinum-600 text-white border-platinum-600"
                    : "bg-zinc-50 dark:bg-onyx-800 text-zinc-800 dark:text-zinc-100 border-zinc-200 dark:border-white/10 hover:border-platinum-500"
                )}
              >
                <opt.icon className="h-4 w-4" /> {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">Natural colour</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {NATURAL_THEMES.map((t) => {
              const active = accentTheme === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setAccentTheme(t.id)}
                  aria-pressed={active}
                  className={cn(
                    "p-3 rounded-2xl border-2 text-left transition-all",
                    active
                      ? "border-platinum-600 shadow-md scale-[1.02]"
                      : "border-zinc-200 dark:border-white/10 hover:border-zinc-400 dark:hover:border-white/30"
                  )}
                  style={{ background: t.tint }}
                >
                  <span className="flex gap-1 mb-3">
                    <span className="block w-7 h-7 rounded-full shadow-inner" style={{ background: t.dot }} />
                    <span className="block w-7 h-7 rounded-full shadow-inner" style={{ background: t.deep }} />
                  </span>
                  <span className="block text-sm font-bold" style={{ color: t.deep }}>{t.name}</span>
                  <span className="block text-xs font-medium" style={{ color: t.deep }}>{t.hint}</span>
                  {active && (
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold" style={{ color: t.deep }}>
                      <CheckCircle2 className="w-3.5 h-3.5" /> Active
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 border-t border-zinc-200 dark:border-white/10 pt-5">
          <p className="flex items-center gap-2 text-sm font-semibold text-zinc-800 dark:text-zinc-100">
            <ImageIcon className="h-4 w-4 text-platinum-700 dark:text-platinum-300" /> Image service (Images mode)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="group" aria-label="Image service">
            {([
              { id: "auto", name: "Auto", hint: "Gemini if a key is saved, otherwise Pollinations" },
              { id: "pollinations", name: "Pollinations", hint: "Free — no API key needed" },
              { id: "gemini", name: "Gemini", hint: "Uses your Gemini API key below" },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                onClick={() => setImageProvider(opt.id)}
                aria-pressed={imageProvider === opt.id}
                className={cn(
                  "rounded-xl border-2 p-3 text-left transition-colors",
                  imageProvider === opt.id
                    ? "bg-platinum-600 text-white border-platinum-600"
                    : "bg-zinc-50 dark:bg-onyx-800 border-zinc-200 dark:border-white/10 hover:border-platinum-500"
                )}
              >
                <span className={cn("block text-sm font-bold", imageProvider === opt.id ? "text-white" : "text-zinc-900 dark:text-zinc-50")}>{opt.name}</span>
                <span className={cn("block text-xs font-medium", imageProvider === opt.id ? "text-white" : "text-zinc-600 dark:text-zinc-300")}>{opt.hint}</span>
              </button>
            ))}
          </div>
          <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
            Prompts mode, Adobe Stock metadata, History and TXT/CSV/ZIP export always work without any API.
          </p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-onyx-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6"
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <div className="p-2 bg-platinum-500/15 text-platinum-700 dark:text-platinum-300 rounded-lg">
            <Key className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">API Configuration</h3>
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Add your own API keys to bypass limits.</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Gemini API Key</label>
            <Input
              type="password"
              placeholder="AIzaSy..."
              value={geminiInput}
              onChange={(e) => setGeminiInput(e.target.value)}
            />
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
              Used for generating images (Logos, Icons, Infographics, T-Shirts). Get your key from <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="font-semibold text-platinum-700 dark:text-platinum-300 hover:underline">Google AI Studio</a>.
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Groq API Key</label>
            <Input
              type="password"
              placeholder="gsk_..."
              value={groqInput}
              onChange={(e) => setGroqInput(e.target.value)}
            />
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
              Used for fast text processing and prompt enhancement. Get your key from <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer" className="font-semibold text-platinum-700 dark:text-platinum-300 hover:underline">Groq Console</a>.
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-onyx-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6"
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <div className="p-2 bg-platinum-500/15 text-platinum-700 dark:text-platinum-300 rounded-lg">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Prompt Instructions</h3>
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Applied to every prompt generated in Prompts mode.</p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Custom instructions</label>
          <textarea
            rows={5}
            value={instructionsInput}
            onChange={(e) => setInstructionsInput(e.target.value)}
            placeholder={"e.g.\n- Always add: --ar 1:1 --v 6 --style raw\n- Avoid text and words inside the image\n- Photorealistic, studio lighting"}
            className="flex w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-platinum-600 focus-visible:ring-offset-2 dark:border-zinc-800 dark:bg-zinc-950 dark:ring-offset-zinc-950 dark:placeholder:text-zinc-400 dark:focus-visible:ring-platinum-500"
          />
          <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
            Write once, reuse everywhere — style rules, aspect-ratio flags, things to always include or avoid.
          </p>
        </div>
      </motion.div>

      <div className="flex justify-end pt-2">
        <Button onClick={handleSave} className="w-full sm:w-auto h-12 px-8 text-base">
          {isSaved ? (
            <>
              <CheckCircle2 className="w-4 h-4 mr-2" /> Saved
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" /> Save Settings
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
