/** Release identity baked into every copy of the script. Keep VERSION in sync with package.json (a test enforces it). */
export const VERSION = '3.1.0';
/** Release date (UTC). Copies older than STALE_AFTER_DAYS suggest getting the latest version. */
export const RELEASED = '2026-11-18';
export const STALE_AFTER_DAYS = 45;
export const WEBSITE_URL = 'https://marquezinii.github.io/follow-audit/';

/**
 * How this copy was installed. The userscript and the store extensions set this global right before the bundle runs;
 * a copy pasted into the console leaves it unset. See scripts/build-distributions.cjs.
 */
export const CHANNEL_GLOBAL = '__followAuditChannel';
export type Channel = 'console' | 'userscript' | 'store' | 'unpacked';
const CHANNELS: readonly Channel[] = ['console', 'userscript', 'store', 'unpacked'];

/** Reads and clears the channel marker, so a later console copy in the same tab is not mistaken for an installed one. */
export function takeChannel(scope: Record<string, unknown> = globalThis): Channel {
  const value = scope[CHANNEL_GLOBAL];
  delete scope[CHANNEL_GLOBAL];
  return CHANNELS.includes(value as Channel) ? value as Channel : 'console';
}

/** Store extensions and the userscript update themselves, so an old release date says nothing about them. */
export function updatesItself(channel: Channel): boolean {
  return channel === 'store' || channel === 'userscript';
}

export function isStale(now: Date, released = RELEASED): boolean {
  return now.getTime() - Date.parse(`${released}T00:00:00Z`) > STALE_AFTER_DAYS * 86_400_000;
}
