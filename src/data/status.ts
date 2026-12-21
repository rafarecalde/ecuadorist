/**
 * Know-before-you-go facts that change by hand.
 * Quito’s temperature is not here: the status bar fetches it in the browser.
 * Update this file with each weekly issue. See docs/weekly-roundup.md.
 */

export const travelStatus = {
  advisory: {
    level: "Level 2",
    label: "Exercise increased caution",
    /** Checked December 21, 2026. Advisories index still prints Ecuador as Level 2, Exercise increased caution, dated 08/18/2026. The country page did not load from this network. The U.S. Embassy issued a December 16 Weather Alert on continuing El Niño impacts, citing Ecuador’s December 13 90-day national emergency. No new security-level change. */
    asOf: "August 18, 2026",
    href: "https://travel.state.gov/en/international-travel/travel-advisories/ecuador.html",
  },
  volcanoes: {
    /** Smithsonian GVP week of December 10–16, 2026: Reventador continued eruptive activity with 61–103 daily explosions, ash-and-gas plumes, and pyroclastic flows, alert Orange; Sangay continued moderate activity with 5–20 daily explosions, alert Yellow. Cotopaxi is not on that weekly list and stays low. */
    label: "Reventador moderate; Sangay moderate; Cotopaxi low",
    href: "https://volcano.si.edu/reports_weekly.cfm",
  },
  longWeekend: {
    /** Re-read December 7, 2026. Quito’s local Monday is today, moved from founding day Sunday Dec 6, and it is not national (Primicias, Dec 1; El Diario, Dec 2). The next national rest is Christmas, Friday Dec 25 through Sunday Dec 27. Dec 24 and Dec 31 are not mandatory rest days. The next national rest after Christmas is New Year, Friday Jan 1, 2027, which the labor code does not move. */
    dates: "Dec 25–27",
    name: "Christmas",
  },
  currency: "US dollar",
} as const;
