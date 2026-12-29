import { smartFilteringOn } from "./people";
import { entryKey, passesFilters } from "./timeline";
import type { HomeAssistant, LogbookEntry, WhatHappenedConfig } from "./types";

export const MAX_BUFFER = 3000;
/** Candidate trigger entries are kept apart so their noise can never evict real entries. */
export const MAX_SOFT_BUFFER = 500;

/**
 * Live buffer ingest. Entries that pass the filters go to `main`. With smart filtering on, an
 * entry that is not meaningful on its own may still head an automation it started, so those
 * go to the small capped `soft` map and `buildTimeline` decides (via `startsSomething`)
 * whether they are shown.
 */
export function ingestEntries(
  events: Iterable<LogbookEntry>,
  config: WhatHappenedConfig,
  allowed: Set<string> | undefined,
  hass: HomeAssistant | undefined,
  main: Map<string, LogbookEntry>,
  soft: Map<string, LogbookEntry>,
): void {
  for (const event of events) {
    const key = entryKey(event);
    if (passesFilters(event, config, allowed, hass, false, true)) {
      soft.delete(key);
      main.set(key, event);
    } else if (
      smartFilteringOn(config) &&
      !main.has(key) &&
      passesFilters(event, config, allowed, hass, true, true)
    ) {
      soft.set(key, event);
    }
  }
  if (soft.size > MAX_SOFT_BUFFER) trimNewest(soft, MAX_SOFT_BUFFER);
}

/** Keep the newest `max` entries of `map`, in place. */
export function trimNewest(map: Map<string, LogbookEntry>, max: number): void {
  if (map.size <= max) return;
  const keep = new Set(
    [...map.entries()]
      .sort((a, b) => b[1].when - a[1].when)
      .slice(0, max)
      .map(([k]) => k),
  );
  for (const k of [...map.keys()]) if (!keep.has(k)) map.delete(k);
}
