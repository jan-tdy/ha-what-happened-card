import { describe, expect, it } from "vitest";
import { MAX_SOFT_BUFFER, ingestEntries } from "../src/buffer";
import { DEFAULTS, buildTimeline, entryKey, plainSentence } from "../src/timeline";
import type { LogbookEntry, WhatHappenedConfig } from "../src/types";
import { NOW, entry, makeHass, state } from "./helpers";

const hass = makeHass([
  state("button.doorbell", "unknown", { friendly_name: "Doorbell" }),
  state("light.kitchen", "on", { friendly_name: "Kitchen light" }),
  state("automation.a", "on", { friendly_name: "Auto A" }),
]);
const cfg = (extra: Partial<WhatHappenedConfig> = {}): WhatHappenedConfig => ({
  ...DEFAULTS,
  type: "custom:what-happened-card",
  hours_to_show: 24,
  ...extra,
});

const press = entry({ ago: 60, entity_id: "button.doorbell", name: "Doorbell", state: "pressed" });
const run = entry({
  ago: 58,
  entity_id: "automation.a",
  domain: "automation",
  name: "Auto A",
  message: "triggered by state of button.doorbell",
  source: "state of button.doorbell",
});
const effect = entry({
  ago: 57,
  entity_id: "light.kitchen",
  name: "Kitchen light",
  state: "on",
  context_event_type: "automation_triggered",
  context_entity_id: "automation.a",
  context_source: "state of button.doorbell",
});

function ingest(events: LogbookEntry[], config = cfg()) {
  const main = new Map<string, LogbookEntry>();
  const soft = new Map<string, LogbookEntry>();
  ingestEntries(events, config, undefined, hass, main, soft);
  return { main, soft };
}

describe("live buffer ingest", () => {
  it("keeps a non-meaningful trigger so it can head the automation's action", () => {
    const { main, soft } = ingest([press, run, effect]);
    expect(main.has(entryKey(press))).toBe(false);
    expect(soft.has(entryKey(press))).toBe(true);
    const groups = buildTimeline(hass, [...main.values(), ...soft.values()], cfg(), NOW);
    const items = groups.flatMap((g) => g.items);
    expect(items).toHaveLength(1);
    expect(plainSentence(items[0])).toContain("Doorbell");
  });

  it("shows nothing for the same trigger when nothing was started", () => {
    const { main, soft } = ingest([press]);
    const items = buildTimeline(hass, [...main.values(), ...soft.values()], cfg(), NOW).flatMap(
      (g) => g.items,
    );
    expect(items).toHaveLength(0);
  });

  it("does not buffer soft entries with smart filtering off", () => {
    const { soft } = ingest([press, run, effect], cfg({ activity: "everything" }));
    expect(soft.size).toBe(0);
  });

  it("caps the soft buffer at the newest entries", () => {
    const many = Array.from({ length: MAX_SOFT_BUFFER + 50 }, (_, i) =>
      entry({ ago: i + 1, entity_id: "button.doorbell", name: "Doorbell", state: `p${i}` }),
    );
    const { soft } = ingest(many);
    expect(soft.size).toBe(MAX_SOFT_BUFFER);
    expect(soft.has(entryKey(many[0]))).toBe(true);
    expect(soft.has(entryKey(many[many.length - 1]))).toBe(false);
  });
});
