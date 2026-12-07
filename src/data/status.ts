/**
 * Know-before-you-go facts that change by hand.
 * Quito’s temperature is not here: the status bar fetches it in the browser.
 * Update this file with each weekly issue. See docs/weekly-roundup.md.
 */

export const travelStatus = {
  advisory: {
    level: "Level 2",
    label: "Exercise increased caution",
    /** Advisories index read December 7, 2026: the Ecuador row prints Level 2, Exercise increased caution, dated 08/18/2026. The country page did not load from this network. Embassy alerts archive the same day: the latest item is still the November 25 Galápagos weather note. No new security alert. */
    asOf: "August 18, 2026",
    href: "https://travel.state.gov/en/international-travel/travel-advisories/ecuador.html",
  },
  volcanoes: {
    /** Dec 6, 2026 IG-EPN dailies: Reventador surface moderate, internal moderate, both unchanged; Sangay surface moderate, internal low, both unchanged. Same pairing on the Dec 4 and Dec 5 dailies. Cotopaxi monthly of Nov 11 is still the latest on that channel: surface low and internal low, both trends ascending. Smithsonian week of Nov 26–Dec 2 lists Reventador (orange; pyroclastic flows Nov 28 and Dec 1) and Sangay (yellow). */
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
