/**
 * Know-before-you-go facts that change by hand.
 * Quito’s temperature is not here: the status bar fetches it in the browser.
 * Update this file with each weekly issue. See docs/weekly-roundup.md.
 */

export const travelStatus = {
  advisory: {
    level: "Level 2",
    label: "Exercise increased caution",
    /** Checked December 28, 2026. The advisories index still prints Ecuador as Level 2, Exercise increased caution, dated 08/18/2026. The U.S. Embassy homepage still shows the same Level 2 line. The December 16 Weather Alert on El Niño remains the latest embassy weather notice found. No new security-level change. */
    asOf: "August 18, 2026",
    href: "https://travel.state.gov/en/international-travel/travel-advisories/ecuador.html",
  },
  volcanoes: {
    /** Smithsonian GVP weekly report for December 17–23, 2026 listed 14 volcanoes and did not include Reventador, Sangay, or Cotopaxi. The last GVP narratives remain the week of December 10–16: Reventador continuing eruptive activity, alert Orange; Sangay moderate activity, alert Yellow. IG-EPN daily reports through December 27: Reventador surface moderate, internal moderate; Sangay surface moderate, internal low; trends unchanged. Cotopaxi stays low. */
    label: "Reventador moderate; Sangay moderate; Cotopaxi low",
    href: "https://volcano.si.edu/reports_weekly.cfm",
  },
  longWeekend: {
    /** El Universo, December 23, 2026, citing the Viceministerio de Turismo calendar: New Year is Friday, January 1, 2027, and the date does not move. December 31 is not a mandatory rest day, so the break is Friday through Sunday, January 1–3. The next national rest after that is Carnaval, Monday and Tuesday, February 8–9. */
    dates: "Jan 1–3",
    name: "New Year",
  },
  currency: "US dollar",
} as const;
