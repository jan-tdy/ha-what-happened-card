import { describe, expect, it } from "vitest";
import { en, es, pluralVerb, registerStrings, t } from "../src/strings";

describe("t", () => {
  it("reads English by default and substitutes {vars}", () => {
    expect(t("changed to {value}", undefined, { value: "23 °C" })).toBe("changed to 23 °C");
    expect(t("was opened", "en-US")).toBe("was opened");
  });

  it("falls back to English for an unregistered language", () => {
    expect(t("returned to its dock", "sk")).toBe("returned to its dock");
    expect(t("changed {n} times", "nl", { n: 3 })).toBe("changed 3 times");
  });

  it("falls back key by key when a registered dictionary is missing one", () => {
    registerStrings("xx", { "was opened": "xx-opened" });
    expect(t("was opened", "xx")).toBe("xx-opened");
    // Not translated for "xx": falls back to English, not to the key's raw text by accident.
    expect(t("was closed", "xx")).toBe(en["was closed"]);
  });

  it("is unaffected by region subtags (sk-SK behaves like sk)", () => {
    registerStrings("sk", { "was opened": "bolo otvorené" });
    expect(t("was opened", "sk-SK")).toBe("bolo otvorené");
  });

  it("covers every key and keeps every placeholder in Spanish", () => {
    const vars = (text: string) => [...text.matchAll(/\{\w+\}/g)].map((m) => m[0]).sort();
    expect(Object.keys(es).sort()).toEqual(Object.keys(en).sort());
    for (const [key, text] of Object.entries(es)) expect(vars(text), key).toEqual(vars(key));
    expect(t("was turned on", "es-419")).toBe("se encendió");
  });
});

describe("pluralVerb", () => {
  it("has a Spanish plural for every state sentence", () => {
    const keys = Object.keys(en) as (keyof typeof en)[];
    for (const key of keys.slice(0, keys.indexOf("was triggered {n} times"))) {
      expect(pluralVerb(es[key]!, "es"), key).not.toBe(es[key]);
    }
  });

  it("changes only the leading verb", () => {
    expect(pluralVerb("se encendió", "es-419")).toBe("se encendieron");
    expect(pluralVerb("ya no informa problemas", "es")).toBe("ya no informan problemas");
    expect(pluralVerb("cambió a se cerró", "es")).toBe("cambiaron a se cerró");
    expect(pluralVerb("texto libre", "es")).toBe("texto libre");
  });

  it("keeps the English rule", () => {
    expect(pluralVerb("was turned on", "en")).toBe("were turned on");
    expect(pluralVerb("is idle", undefined)).toBe("are idle");
  });
});
