import { firstEntityId, resolveCause, runTrigger } from "./context";
import { ACTOR_ICONS, fallbackIcon, stateColor } from "./appearance";
import { convertRuns } from "./runs";
import type { ActionEvent } from "./trace";
import { REPLACED_STATES, REPLACE_WINDOW_MS } from "./vacuum";
import {
  RESTART_EXEMPT_DOMAINS,
  hasKnownCause,
  isDeviceHidden,
  isMeaningful,
  isRunEntry,
  pickedEntities,
} from "./relevance";
import { groupBursts, hideGroupMembers, summarizeChatty } from "./noise";
import { applyColors } from "./colors";
import { groupEffects } from "./effects";
import { t } from "./strings";
import { foldTrackers, smartFilteringOn } from "./people";
import { dayKey, formatDayLabel } from "./format";
import { describeState } from "./state-message";
import type {
  DayGroup,
  HomeAssistant,
  LogbookEntry,
  TimelineItem,
  WhatHappenedConfig,
} from "./types";

export const DEFAULTS = {
  hours_to_show: 24,
  max_entries: 50,
  order: "newest_first",
  show_cause: true,
  show_avatars: true,
  show_day_headers: true,
  state_color: true,
  compact: false,
  time_display: "both",
  tap_action: "more-info",
  vacuum_details: true,
  hide_unavailable: true,
  activity: "meaningful",
  automation_runs: "actions",
  show_actions: true,
  chatty: "summarize",
  chatty_min_events: 10,
  // As long as the pace of one per hour or faster that qualifies a burst as chatty in the first
  // place: a quiet stretch shorter than that is just the entity's normal rhythm, not a break.
  chatty_gap_minutes: 60,
  show_diagnostic: false,
  collapse_repeats: true,
  group_device_actions: true,
  group_window_minutes: 3,
} as const;

export const LIMITS = {
  hours: [1, 720],
  entries: [1, 500],
  groupWindow: [1, 60],
  chattyMinEvents: [2, 100],
  chattyGap: [1, 180],
} as const;

const CHAIN_WINDOW_MS = 60 * 1000;
const COLLAPSE_WINDOW_MS = 10 * 60 * 1000;
const FUTURE_TOLERANCE_MS = 5 * 60 * 1000;

export function entryKey(entry: LogbookEntry): string {
  return [entry.when, entry.entity_id ?? entry.name, entry.state ?? entry.message, entry.context_id]
    .map((v) => v ?? "")
    .join("|");
}

function clamp(value: unknown, [min, max]: readonly [number, number], fallback: number): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}

export function effectiveHours(config: WhatHappenedConfig): number {
  return clamp(config.hours_to_show, LIMITS.hours, DEFAULTS.hours_to_show);
}

export function effectiveMaxEntries(config: WhatHappenedConfig): number {
  return clamp(config.max_entries, LIMITS.entries, DEFAULTS.max_entries);
}

export function effectiveGroupWindowMinutes(config: WhatHappenedConfig): number {
  return clamp(config.group_window_minutes, LIMITS.groupWindow, DEFAULTS.group_window_minutes);
}

export function effectiveChattyMinEvents(config: WhatHappenedConfig): number {
  return clamp(config.chatty_min_events, LIMITS.chattyMinEvents, DEFAULTS.chatty_min_events);
}

export function effectiveChattyGapMinutes(config: WhatHappenedConfig): number {
  return clamp(config.chatty_gap_minutes, LIMITS.chattyGap, DEFAULTS.chatty_gap_minutes);
}

function domainOf(entry: LogbookEntry): string {
  return entry.domain ?? entry.entity_id?.split(".")[0] ?? "homeassistant";
}

const GAP_STATES = new Set(["unavailable", "unknown"]);

/** Config filters shared by the live buffer (ingest) and the timeline builder. */
export function passesFilters(
  entry: LogbookEntry,
  config: WhatHappenedConfig,
  allowed: Set<string> | undefined,
  hass?: HomeAssistant,
  /** Skip the "is it worth showing" checks (an entry that started an automation). */
  forceMeaningful = false,
  /**
   * Let `unavailable` / `unknown` through even with `hide_unavailable`. The live buffer keeps
   * them so `recoveryKeys` can tell a return to the previous state; the timeline still hides them.
   */
  keepGaps = false,
): boolean {
  const domain = domainOf(entry);
  if (
    !forceMeaningful &&
    hass &&
    entry.entity_id &&
    !(config.show_diagnostic ?? DEFAULTS.show_diagnostic)
  ) {
    const reg = hass.entities?.[entry.entity_id];
    const picked = pickedEntities(config, hass).has(entry.entity_id);
    // Diagnostic, config and hidden entities are noise unless the user asked for them by name.
    if (reg && (reg.entity_category || reg.hidden) && !picked) return false;
  }
  if (allowed && (!entry.entity_id || !allowed.has(entry.entity_id))) return false;
  if (entry.entity_id && config.exclude_entities?.includes(entry.entity_id)) return false;
  if (config.include_domains?.length && !config.include_domains.includes(domain)) return false;
  if (config.exclude_domains?.includes(domain)) return false;
  if (entry.entity_id && isDeviceHidden(config, hass, entry.entity_id)) return false;
  if (
    !forceMeaningful &&
    (config.activity ?? DEFAULTS.activity) === "meaningful" &&
    !isMeaningful(entry, config, hass)
  ) {
    return false;
  }
  const hideUnavailable = config.hide_unavailable ?? DEFAULTS.hide_unavailable;
  if (hideUnavailable && !keepGaps && GAP_STATES.has(entry.state ?? "")) return false;
  return true;
}

/**
 * Keys of entries that only report an entity coming back after `unavailable` or `unknown` in
 * the state it had before the gap (a cloud integration reconnecting, a device rebooting).
 * Nothing changed, so with `hide_unavailable` such a line would read as an event that never
 * happened, like "problem resolved" for a problem that was never there. A return that a person
 * or an action caused is kept, and so is the first return in the window when the state before
 * it is unknown. A return that only follows another entity (a template sensor coming back with
 * its source) is still no change.
 */
function causedByAction(e: LogbookEntry): boolean {
  return Boolean(e.context_user_id || e.context_service || e.context_event_type);
}

export function recoveryKeys(entries: Iterable<LogbookEntry>): Set<string> {
  const byEntity = new Map<string, LogbookEntry[]>();
  for (const e of entries) {
    if (!e.entity_id || e.state === undefined || e.message !== undefined) continue;
    const list = byEntity.get(e.entity_id);
    if (list) list.push(e);
    else byEntity.set(e.entity_id, [e]);
  }
  const keys = new Set<string>();
  for (const list of byEntity.values()) {
    list.sort((a, b) => a.when - b.when);
    let before: string | undefined;
    let inGap = false;
    for (const e of list) {
      if (GAP_STATES.has(e.state!)) {
        inGap = true;
        continue;
      }
      if (inGap && before === e.state && !causedByAction(e)) keys.add(entryKey(e));
      before = e.state;
      inGap = false;
    }
  }
  return keys;
}

function toItem(
  hass: HomeAssistant,
  entry: LogbookEntry,
  config: WhatHappenedConfig,
): TimelineItem {
  const domain = domainOf(entry);
  const stateObj = entry.entity_id ? hass.states[entry.entity_id] : undefined;
  const name =
    entry.name ?? stateObj?.attributes.friendly_name ?? entry.entity_id ?? "Home Assistant";

  let verb: string;
  let tone: TimelineItem["tone"] = "neutral";
  let cause = resolveCause(hass, entry);

  if (entry.state !== undefined && entry.message === undefined) {
    ({ verb, tone } = describeState(
      hass,
      domain,
      entry.entity_id,
      entry.state,
      entry.attributes?.event_type,
    ));
  } else {
    const message = entry.message ?? "did something";
    const triggered = message.match(/^triggered(?: by (.+))?$/);
    if (triggered) {
      verb = t("was triggered", hass.locale?.language);
      tone = "active";
      const trigger = runTrigger(hass, entry);
      if (trigger) {
        const raw = entry.source ?? message.replace(/^triggered by /, "");
        cause = { ...cause, trigger, triggerEntityId: firstEntityId(raw) };
      }
    } else {
      verb = message;
      tone = /(error|fail)/i.test(message) ? "alert" : "neutral";
    }
  }

  const actor = cause?.actor;
  if (actor && !actor.icon) actor.icon = ACTOR_ICONS[actor.kind];

  const isPerson = domain === "person";
  const picture = isPerson ? stateObj?.attributes.entity_picture : undefined;
  const useColor = config.state_color ?? DEFAULTS.state_color;

  return {
    key: entryKey(entry),
    when: entry.when * 1000,
    entityId: entry.entity_id,
    domain,
    name,
    verb,
    tone,
    icon: fallbackIcon(domain, entry.icon),
    stateValue: entry.state,
    picture,
    isPerson,
    isRun: isRunEntry(entry),
    cause,
    count: 1,
    accent: stateColor(domain, stateObj?.attributes.device_class, entry.state, tone, useColor),
  };
}

function causeSignature(item: TimelineItem): string {
  const c = item.cause;
  return `${c?.actor?.kind ?? ""}:${c?.actor?.name ?? ""}:${c?.trigger ?? ""}`;
}

/** A vacuum's plain "cleaning"/"docked" line is dropped when the integration has its own entry for it. */
function isStandIn(
  entry: LogbookEntry,
  extra: { items: TimelineItem[]; vacuums: Set<string> } | undefined,
): boolean {
  if (!extra || !entry.entity_id || !extra.vacuums.has(entry.entity_id)) return false;
  const phase = REPLACED_STATES[entry.state ?? ""];
  if (!phase) return false;
  return extra.items.some(
    (i) =>
      i.entityId === entry.entity_id &&
      i.phase === phase &&
      Math.abs(i.when - entry.when * 1000) <= REPLACE_WINDOW_MS,
  );
}

/**
 * One thing that happened should be one entry: when a sensor triggered an
 * automation that switched a device, only the device entry is kept. It explains
 * the whole chain, so the automation run and the triggering state change are folded in.
 */
function mergeChains(
  items: TimelineItem[],
  hideExplainedRuns = true,
  keepRuns: ReadonlySet<string> = new Set(),
): TimelineItem[] {
  const hidden = new Set<TimelineItem>();
  for (const effect of items) {
    const actor = effect.cause?.actor;
    if (!actor?.entityId || (actor.kind !== "automation" && actor.kind !== "script")) continue;

    for (const run of items) {
      if (
        hideExplainedRuns &&
        run.isRun &&
        !(run.entityId && keepRuns.has(run.entityId)) &&
        run.entityId === actor.entityId &&
        Math.abs(run.when - effect.when) <= CHAIN_WINDOW_MS
      ) {
        hidden.add(run);
      }
    }
    const sourceId = effect.cause?.triggerEntityId;
    if (!sourceId) continue;
    const source = items.find(
      (i) =>
        i !== effect &&
        !i.isRun &&
        i.entityId === sourceId &&
        i.when <= effect.when + 5_000 &&
        effect.when - i.when <= CHAIN_WINDOW_MS,
    );
    if (source) {
      hidden.add(source);
      effect.cause = { ...effect.cause, trigger: `${source.name} ${source.verb}`, source };
    }
  }
  return items.filter((i) => !hidden.has(i));
}

function dedupe(
  hass: HomeAssistant,
  items: TimelineItem[],
  config: WhatHappenedConfig,
): TimelineItem[] {
  if (!smartFilteringOn(config)) return items;
  return hideGroupMembers(hass, items, pickedEntities(config, hass));
}

/** `binary_sensor` device classes that mean "presence/occupancy sensor". */
const PRESENCE_DEVICE_CLASSES = new Set(["motion", "occupancy", "presence", "moving"]);

/**
 * Lights and presence sensors toggle on their own as a normal, meaningful part of using them
 * (a light going on then off, a room becoming occupied then clear): folding 2-3 of those into a
 * group hides exactly the thing someone opened the timeline to see. Everything else keeps the
 * original threshold of 2, since those are the genuinely chatty, low-signal entities (CPU/battery
 * sensors, a laptop's many sub-sensors) the feature was built for.
 */
function minGroupSize(item: TimelineItem, hass: HomeAssistant): number {
  if (item.domain === "light") return 4;
  if (item.domain === "binary_sensor") {
    const deviceClass = item.entityId && hass.states[item.entityId]?.attributes.device_class;
    if (deviceClass && PRESENCE_DEVICE_CLASSES.has(deviceClass)) return 4;
  }
  return 2;
}

/**
 * A chatty device (a laptop, a presence sensor with a dozen sub-sensors) still floods the
 * timeline with one row per sensor even once `collapse_repeats` has merged each sensor's own
 * identical repeats. This folds several *different* actions of entities on the same device (or
 * the same entity, when it has no device) within `group_window_minutes` of each other into one
 * expandable entry: the entry shown is the latest action, with the earlier ones kept under
 * `group` (oldest first) for the card to reveal on request.
 *
 * `items` is newest first, already past `collapse_repeats`.
 */
export function groupDeviceActions(
  hass: HomeAssistant,
  items: TimelineItem[],
  config: WhatHappenedConfig,
): TimelineItem[] {
  if (!(config.group_device_actions ?? DEFAULTS.group_device_actions)) return items;
  const windowMs = effectiveGroupWindowMinutes(config) * 60_000;
  const picked = pickedEntities(config, hass);

  function keyOf(item: TimelineItem): string | undefined {
    if (item.rich || !item.entityId || picked.has(item.entityId)) return undefined;
    const reg = hass.entities?.[item.entityId];
    if (!reg) return undefined;
    if (reg.device_id) return `device|${reg.device_id}`;
    // `device_id` is `null` on a real registry entry that was looked up and confirmed to have
    // no device; `undefined` only means no registry data was supplied at all (as most of this
    // card's own tests do). Only the confirmed case groups by entity_id on its own: otherwise a
    // sensor's own ordinary run of different states (a vacuum going error → returning →
    // cleaning) would read as noise collapsed under a count instead of what it is.
    return reg.device_id === null ? `entity|${item.entityId}` : undefined;
  }

  interface Cluster {
    members: TimelineItem[];
    oldest: number;
  }
  const open = new Map<string, Cluster>();
  const clusters: Cluster[] = [];
  for (const item of items) {
    const key = keyOf(item);
    if (!key) continue;
    const cluster = open.get(key);
    if (cluster && cluster.oldest - item.when <= windowMs) {
      cluster.members.push(item);
      cluster.oldest = item.when;
    } else {
      const fresh = { members: [item], oldest: item.when };
      open.set(key, fresh);
      clusters.push(fresh);
    }
  }

  const replaced = new Map<TimelineItem, TimelineItem | null>();
  for (const { members } of clusters) {
    const threshold = Math.max(...members.map((m) => minGroupSize(m, hass)));
    if (members.length < threshold) continue;
    const [head, ...rest] = members; // newest first, since `items` is newest first
    replaced.set(head, {
      ...head,
      key: `devgroup|${head.key}`,
      group: [...rest].reverse(), // oldest first
      groupCount: members.length,
    });
    for (const member of rest) replaced.set(member, null);
  }
  if (replaced.size === 0) return items;
  return items.flatMap((item) => {
    if (!replaced.has(item)) return [item];
    const swap = replaced.get(item);
    return swap ? [swap] : [];
  });
}

/**
 * Turn raw logbook entries into the grouped, filtered and limited structure the
 * card renders. Pure function so it can be unit-tested.
 */
export function buildTimeline(
  hass: HomeAssistant,
  entries: Iterable<LogbookEntry>,
  config: WhatHappenedConfig,
  now: number,
  allowed?: Set<string>,
  /** Integration-built items, and the vacuums whose plain logbook state changes they replace. */
  extra?: { items: TimelineItem[]; vacuums: Set<string> },
  /** What a run said or sent (from its trace); undefined while that is still loading. */
  resolveRun?: (run: TimelineItem) => ActionEvent[] | undefined,
): DayGroup[] {
  const since = now - effectiveHours(config) * 3_600_000;
  const maxEntries = effectiveMaxEntries(config);
  const collapse = config.collapse_repeats ?? DEFAULTS.collapse_repeats;
  const lang = hass.locale?.language;

  // Integration items outside the window are dropped first, so they can never suppress a
  // logbook line that is still inside it.
  const richItems = (extra?.items ?? []).filter(
    (i) => i.when >= since && i.when <= now + FUTURE_TOLERANCE_MS,
  );
  const standIns = extra ? { items: richItems, vacuums: extra.vacuums } : undefined;

  const list = [...entries];
  const restarts = list
    .filter((e) => e.domain === "homeassistant" && e.message === "started")
    .map((e) => e.when);
  const picked = pickedEntities(config, hass);
  const recovered =
    (config.hide_unavailable ?? DEFAULTS.hide_unavailable) ? recoveryKeys(list) : new Set<string>();

  // Entries that started an automation or script a moment later, for example the press of a
  // button that is not worth a line on its own. They are kept so the action can be headed by
  // them, and dropped again if nothing ends up folded under them.
  const triggerTimes = new Map<string, number[]>();
  for (const e of list) {
    const raw = isRunEntry(e)
      ? (e.source ?? e.message?.replace(/^triggered by /, ""))
      : e.context_event_type === "automation_triggered" || e.context_event_type === "script_started"
        ? (e.context_source ?? e.context_message?.replace(/^triggered by /, ""))
        : undefined;
    const id = firstEntityId(raw);
    if (id) triggerTimes.set(id, [...(triggerTimes.get(id) ?? []), e.when]);
  }
  const startsSomething = (e: LogbookEntry): boolean =>
    !!e.entity_id &&
    (triggerTimes.get(e.entity_id) ?? []).some((at) => e.when <= at + 5 && at - e.when <= 60);
  const softKeys = new Set<string>();
  const restartNoise = (e: LogbookEntry): boolean => {
    if ((config.activity ?? DEFAULTS.activity) !== "meaningful") return false;
    if (e.domain === "homeassistant") {
      // "stopped" is only the first half of "restarted".
      return e.message === "stopped" && restarts.some((t) => t >= e.when && t - e.when <= 900);
    }
    if (
      hasKnownCause(e) ||
      startsSomething(e) ||
      (e.entity_id && picked.has(e.entity_id)) ||
      RESTART_EXEMPT_DOMAINS.has(e.domain ?? e.entity_id?.split(".")[0] ?? "")
    ) {
      return false;
    }
    // Right after Home Assistant starts, dozens of entities restore their state with no cause.
    return restarts.some((t) => e.when >= t - 30 && e.when <= t + 180);
  };

  // An event entity's state is the moment it fired, so the same state twice is one event
  // reported more than once (some integrations write it for every attribute update). The
  // earliest copy is kept, whatever order the buffer is in.
  const repeatedEvents = new Set<LogbookEntry>();
  const firstEvent = new Map<string, LogbookEntry>();
  for (const e of list) {
    if (
      domainOf(e) !== "event" ||
      !e.entity_id ||
      e.state === undefined ||
      e.state === "unavailable" ||
      e.state === "unknown"
    ) {
      continue;
    }
    const key = `${e.entity_id}|${e.state}`;
    const first = firstEvent.get(key);
    if (!first) firstEvent.set(key, e);
    else if (e.when < first.when) {
      repeatedEvents.add(first);
      firstEvent.set(key, e);
    } else repeatedEvents.add(e);
  }
  const sorted = list
    .filter((e) => !repeatedEvents.has(e))
    .filter((e) => {
      const ms = e.when * 1000;
      return ms >= since && ms <= now + FUTURE_TOLERANCE_MS;
    })
    .filter((e) => {
      if (passesFilters(e, config, allowed, hass)) return true;
      if (
        smartFilteringOn(config) &&
        startsSomething(e) &&
        passesFilters(e, config, allowed, hass, true)
      ) {
        softKeys.add(entryKey(e));
        return true;
      }
      return false;
    })
    .filter((e) => !recovered.has(entryKey(e)))
    .filter((e) => !restartNoise(e))
    .filter((e) => !isStandIn(e, standIns))
    .sort((a, b) => b.when - a.when);

  const runs = config.automation_runs ?? DEFAULTS.automation_runs;
  const converted = convertRuns(
    hass,
    [
      ...sorted.map((entry) => {
        const item = toItem(hass, entry, config);
        if (softKeys.has(item.key)) item.soft = true;
        return item;
      }),
      ...richItems,
    ],
    runs,
    config.state_color ?? DEFAULTS.state_color,
    config.show_actions === false ? undefined : resolveRun,
    picked,
  ).sort((a, b) => b.when - a.when);
  // With automation_runs: all, runs stay visible next to what they did.
  const chained = mergeChains(converted, runs !== "all", picked).filter((i) => !i.soft);
  const bursts = groupBursts(
    summarizeChatty(
      dedupe(hass, foldTrackers(hass, chained, config), config),
      config.chatty ?? DEFAULTS.chatty,
      picked,
      lang,
      effectiveChattyGapMinutes(config),
      effectiveChattyMinEvents(config),
    ),
    lang,
  );
  // One action, one entry: what an automation caused moves under the entry that started it.
  const merged = applyColors(
    (smartFilteringOn(config) ? groupEffects(hass, bursts) : bursts).sort(
      (a, b) => b.when - a.when,
    ),
    config,
  );

  const items: TimelineItem[] = [];
  let oldestOfLast = 0;
  for (const item of merged) {
    const last = items[items.length - 1];
    if (
      collapse &&
      last &&
      !item.rich &&
      !last.rich &&
      item.entityId &&
      last.entityId === item.entityId &&
      last.verb === item.verb &&
      causeSignature(last) === causeSignature(item) &&
      oldestOfLast - item.when <= COLLAPSE_WINDOW_MS
    ) {
      last.count += 1;
      oldestOfLast = item.when;
      continue;
    }
    items.push(item);
    oldestOfLast = item.when;
  }

  // The cap applies to what is rendered, so it is only cut after device actions are folded:
  // stopping the collection early would leave a chatty device's rows to shrink to far fewer
  // entries than `max_entries`, and could fold a cluster that straddles the cut only partly.
  const grouped = groupDeviceActions(hass, items, config);
  const limited = grouped.slice(0, maxEntries);
  if ((config.order ?? DEFAULTS.order) === "oldest_first") limited.reverse();

  const groups: DayGroup[] = [];
  for (const item of limited) {
    const key = dayKey(item.when);
    let group = groups[groups.length - 1];
    if (!group || group.key !== key) {
      group = { key, label: formatDayLabel(item.when, now, hass), items: [] };
      groups.push(group);
    }
    group.items.push(item);
  }
  return groups;
}

export function plainSentence(item: TimelineItem, lang?: string): string {
  let text = item.text ?? `${item.name} ${item.verb}`;
  if (item.count > 1) text += ` ${t("{count} times", lang, { count: item.count })}`;
  const cause = item.cause;
  if (cause?.actor) text += ` ${t("by", lang)} ${cause.actor.name}`;
  if (cause?.trigger) text += `, ${t("triggered by", lang)} ${cause.trigger}`;
  if (item.details?.length) text += ` (${item.details.join(", ")})`;
  if (item.effects?.length)
    text += `. ${item.effects.map((e) => `${e.name} ${e.verb}`).join(". ")}`;
  return text;
}
