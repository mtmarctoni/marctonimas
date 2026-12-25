import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";
import { isDarkTheme, readThemePreference, THEME_STORAGE_KEY } from "@/utils/theme";

describe("readThemePreference", () => {
  it("defaults to system when nothing is stored", () => {
    expect(readThemePreference(null)).toBe("system");
  });

  it("defaults to system when the stored value is not a known preference", () => {
    expect(readThemePreference("purple")).toBe("system");
  });

  it("keeps an explicitly stored preference", () => {
    expect(readThemePreference("light")).toBe("light");
    expect(readThemePreference("dark")).toBe("dark");
    expect(readThemePreference("system")).toBe("system");
  });
});

describe("isDarkTheme", () => {
  it("follows the system signal when the preference is system", () => {
    expect(isDarkTheme("system", true)).toBe(true);
    expect(isDarkTheme("system", false)).toBe(false);
  });

  it("ignores the system signal when the preference is explicit", () => {
    expect(isDarkTheme("dark", false)).toBe(true);
    expect(isDarkTheme("light", true)).toBe(false);
  });
});

// The layout sets the theme before first paint with its own copy of the logic in theme.ts.
describe("inline theme script in Layout.astro", () => {
  const layout = readFileSync(new URL("../layouts/Layout.astro", import.meta.url), "utf8");
  const script = [...layout.matchAll(/<script is:inline>([\s\S]*?)<\/script>/g)]
    .map(([, code]) => code ?? "")
    .find((code) => code.includes("prefers-color-scheme"));

  function runScript(getItem: (key: string) => string | null, systemPrefersDark: boolean) {
    if (!script) throw new Error("Layout.astro has no inline theme script");
    const classes = new Map<string, boolean>();
    runInNewContext(script, {
      localStorage: { getItem },
      window: {
        matchMedia: (query: string) => ({
          matches: query === "(prefers-color-scheme: dark)" && systemPrefersDark,
        }),
      },
      document: {
        documentElement: {
          classList: { toggle: (name: string, on: boolean) => classes.set(name, on) },
        },
      },
    });
    return classes.get("dark");
  }

  for (const systemPrefersDark of [true, false]) {
    const system = systemPrefersDark ? "dark" : "light";

    it.each([null, "light", "dark", "system", "purple"])(
      `agrees with theme.ts when %s is stored and the system is ${system}`,
      (stored) => {
        const getItem = (key: string) => (key === THEME_STORAGE_KEY ? stored : null);

        expect(runScript(getItem, systemPrefersDark)).toBe(
          isDarkTheme(readThemePreference(stored), systemPrefersDark),
        );
      },
    );

    it(`follows the system when storage is unavailable and the system is ${system}`, () => {
      const getItem = () => {
        throw new Error("storage is unavailable");
      };

      expect(runScript(getItem, systemPrefersDark)).toBe(systemPrefersDark);
    });
  }
});
