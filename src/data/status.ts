/**
 * Know-before-you-go facts that change by hand.
 * Quito’s temperature is not here: the status bar fetches it in the browser.
 * Update this file with each weekly issue. See docs/weekly-roundup.md.
 */

export const travelStatus = {
  advisory: {
    level: "Level 2",
    label: "Exercise increased caution",
    /** Advisories index read November 30, 2026: the Ecuador row prints Level 2, Exercise increased caution, dated 08/18/2026. The country page did not load from this network. */
    asOf: "August 18, 2026",
    href: "https://travel.state.gov/en/international-travel/travel-advisories/ecuador.html",
  },
  volcanoes: {
    /** Nov 29, 2026 IG-EPN dailies: Reventador surface moderate, internal moderate, both unchanged; Sangay surface moderate, internal low, both unchanged. Same pairing each day Nov 23–29. Cotopaxi monthly of Nov 11 still the latest on that channel: surface low and internal low, both trends ascending. Smithsonian week of Nov 19–25 did not list Ecuador. */
    label: "Reventador moderate; Sangay moderate; Cotopaxi low",
    href: "https://volcano.si.edu/reports_weekly.cfm",
  },
  longWeekend: {
    /** Re-read November 30, 2026. Next rest is still local: Monday Dec 7 in the Metropolitan District of Quito only, moved from founding day Sunday Dec 6 (El Universo, Nov 20, 2026, citing the holiday law). Saturday Dec 5 through Monday Dec 7 is the Quito long weekend. The next national rest is Christmas, Friday Dec 25 through Sunday Dec 27. */
    dates: "Dec 5–7",
    name: "Quito only",
  },
  currency: "US dollar",
} as const;
