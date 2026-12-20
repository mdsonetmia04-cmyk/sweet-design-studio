import { create } from "zustand";
import { persist, StateStorage, createJSONStorage } from "zustand/middleware";
import { get, set as idbSet, del } from "idb-keyval";

const storage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    return (await get(name)) || null;
  },
  setItem: async (name: string, value: string): Promise<void> => {
    await idbSet(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    await del(name);
  },
};

export type GenerationType = "logo" | "icon" | "infographic" | "tshirt" | "pattern" | "sticker" | "silhouette";

export interface GenerationHistory {
  id: string;
  type: GenerationType;
  prompt: string;
  imageUrl: string;
  createdAt: number;
}

interface AppState {
  theme: "light" | "dark";
  toggleTheme: () => void;
  setTheme: (theme: "light" | "dark") => void;
  history: GenerationHistory[];
  addHistory: (item: Omit<GenerationHistory, "id" | "createdAt">) => void;
  clearHistory: () => void;
  geminiApiKey: string;
  setGeminiApiKey: (key: string) => void;
  groqApiKey: string;
  setGroqApiKey: (key: string) => void;
  promptInstructions: string;
  setPromptInstructions: (instructions: string) => void;
  accentTheme: string;
  setAccentTheme: (theme: string) => void;
  imageProvider: "auto" | "pollinations" | "gemini";
  setImageProvider: (provider: "auto" | "pollinations" | "gemini") => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      theme: "light",
      toggleTheme: () => set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
      setTheme: (theme) => set({ theme }),
      history: [],
      addHistory: (item) =>
        set((state) => ({
          history: [
            {
              ...item,
              id: Math.random().toString(36).substring(2, 9),
              createdAt: Date.now(),
            },
            ...state.history,
          ],
        })),
      clearHistory: () => set({ history: [] }),
      geminiApiKey: "",
      setGeminiApiKey: (key) => set({ geminiApiKey: key }),
      groqApiKey: "",
      setGroqApiKey: (key) => set({ groqApiKey: key }),
      promptInstructions: "",
      setPromptInstructions: (instructions) => set({ promptInstructions: instructions }),
      accentTheme: "forest",
      setAccentTheme: (theme) => set({ accentTheme: theme }),
      imageProvider: "auto",
      setImageProvider: (provider) => set({ imageProvider: provider }),
    }),
    {
      name: "sweet-design-studio-storage",
      storage: createJSONStorage(() => storage),
      version: 1,
      // Natural-theme upgrade: old black-luxury accents map to natural ones
      // and everyone starts once in the new natural light theme.
      migrate: (persisted: unknown) => {
        const state = (persisted ?? {}) as Record<string, unknown>;
        const map: Record<string, string> = {
          platinum: "forest",
          emerald: "forest",
          sapphire: "ocean",
          ruby: "terracotta",
          amethyst: "berry",
        };
        const old = String(state.accentTheme ?? "");
        return {
          ...state,
          theme: "light",
          accentTheme: map[old] ?? (old || "forest"),
        } as AppState;
      },
    }
  )
);
