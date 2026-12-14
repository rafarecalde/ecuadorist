/**
 * Know-before-you-go facts that change by hand.
 * Quito’s temperature is not here: the status bar fetches it in the browser.
 * Update this file with each weekly issue. See docs/weekly-roundup.md.
 */

export const travelStatus = {
  advisory: {
    level: "Level 2",
    label: "Exercise increased caution",
    /** Unchanged December 14, 2026: Level 2, Exercise increased caution, issued August 18, 2026. */
    asOf: "August 18, 2026",
    href: "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/ecuador-travel-advisory.html",
  },
  volcanoes: {
    /** Dec 13, 2026 IG-EPN dailies: Reventador surface moderate, internal moderate; Sangay surface moderate, internal low; trends unchanged. Cotopaxi stays low from the Nov 11 monthly, the latest on that channel. */
    label: "Reventador moderate; Sangay moderate; Cotopaxi low",
    href: "https://t.me/s/sismosvolcanesigepn",
  },
  longWeekend: {
    /** El Universo, December 11, 2026: Friday Dec 25 is the last national holiday of 2026, so the break is Dec 25–27. The next national rest is Friday, January 1, 2027. Quito’s local Monday, December 7, has passed. */
    dates: "Dec 25–27",
    name: "Christmas",
  },
  currency: "US dollar",
} as const;
