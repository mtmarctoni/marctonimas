import { describe, expect, it } from "vitest";
import { translations } from "@/i18n/utils";

describe("translations", () => {
  // A missing text is not an error at build time: the page shows its key, such as "site.description".
  it("have every text in both languages", () => {
    expect(Object.keys(translations.es).sort()).toEqual(Object.keys(translations.en).sort());
  });
});
