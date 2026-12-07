export type Festival = {
  id: string;
  title: string;
  kicker: string;
  dek: string;
  hero: string;
  /** ISO date used to sort “Coming up”. */
  nextStart: string;
  when: string;
  dateNote: string;
  what: string;
  where: string;
  tips: string[];
  partners: string[];
  guides: { href: string; label: string }[];
};

export const festivals: Festival[] = [
  {
    id: "dia-de-los-difuntos",
    title: "Día de los Difuntos",
    kicker: "November 2",
    dek: "Cemeteries in the morning, guaguas de pan on the table.",
    hero: "guaguas",
    nextStart: "2027-11-02",
    when: "Tuesday, November 2, 2027",
    dateNote:
      "In 2027 the day falls on a Tuesday, and Cuenca’s independence is Wednesday, November 3. The date is fixed; this page is updated each year.",
    what: "Families go to the cemeteries and eat guaguas de pan with colada morada, a purple drink of fruits and spices. It is a home holiday as much as a street one.",
    where: "Cemeteries in Quito and Cuenca, and kitchen tables everywhere.",
    tips: [
      "The cemeteries are fullest late morning. Go early if you want room to walk.",
      "Cuenca is busy with independence the next day. Rooms go before that week.",
    ],
    partners: ["gyg-quito", "gyg-cuenca"],
    guides: [
      { href: "/visit/quito/", label: "Quito" },
      { href: "/visit/cuenca/", label: "Cuenca" },
    ],
  },
  {
    id: "fiestas-de-cuenca",
    title: "Fiestas de Cuenca",
    kicker: "November 3",
    dek: "Independence day in the marble city.",
    hero: "cuenca",
    nextStart: "2027-11-03",
    when: "Wednesday, November 3, 2027",
    dateNote:
      "Cuenca marks independence on November 3. In 2027 that is a Wednesday, the day after Día de los Difuntos. Updated each year.",
    what: "The city remembers November 3, 1820, with civic ceremonies and a fuller historic center than an ordinary weekday. It is the southern answer to Quito’s December founding day.",
    where: "Parque Calderón, the cathedral square, and the streets along the Tomebamba.",
    tips: [
      "In 2027 it is a Wednesday, the day after Día de los Difuntos. Book the center if you want both nights.",
      "El Cajas is close if the center feels crowded.",
    ],
    partners: ["gyg-cuenca", "viator-cuenca"],
    guides: [
      { href: "/visit/cuenca/", label: "Cuenca" },
      { href: "/do/hiking/", label: "Hiking" },
    ],
  },
  {
    id: "fiestas-de-quito",
    title: "Fiestas de Quito",
    kicker: "December 6",
    dek: "The founding of the city, in the old town.",
    hero: "quito-night",
    nextStart: "2027-12-06",
    when: "Monday, December 6, 2027",
    dateNote:
      "Quito was founded on December 6, 1534. In 2026 the civic date was a Sunday, and the local rest day moved to Monday, December 7. In 2027 December 6 is a Monday. The parties usually build through the previous week. Updated each year.",
    what: "The city celebrates its founding with concerts, neighborhood events, and a crowded historic center. December 6 is the day. The week before is when the calendar fills.",
    where: "Plaza Grande, Plaza de San Francisco, and the avenues that feed the old town.",
    tips: [
      "In 2027 the day itself is a Monday. The weekend before is the one to book if you want the old town at night.",
      "Altitude is unchanged by a party. The first night is still a slow one.",
    ],
    partners: ["gyg-quito", "viator-quito"],
    guides: [{ href: "/visit/quito/", label: "Quito" }],
  },
  {
    id: "pase-del-nino",
    title: "Pase del Niño Viajero",
    kicker: "December 24",
    dek: "Cuenca’s Christmas Eve procession, from the cathedral to the Carmen.",
    hero: "cuenca-cathedral-domes",
    nextStart: "2026-12-24",
    when: "Thursday, December 24, 2026",
    dateNote:
      "The pase is December 24. In 2026 that is a Thursday, and it is not a national day off. El Mercurio published the day’s order on November 20, 2026. Updated each year.",
    what: "The image leaves after an 8:30 Mass at the Cathedral of the Immaculate Conception, moves to the altar at San Sebastián at 9:30, and the procession starts at 10:00. It returns to the monastery of Carmen de la Asunción. El Mercurio says the apostolic nuncio, Dagoberto Campos Salas, is to preside at the 8:30 Mass, and the chancellor, Óscar Narváez, has spoken of 80,000 to 100,000 people.",
    where: "The historic center of Cuenca: the cathedral, San Sebastián, and the monastery of Carmen de la Asunción.",
    tips: [
      "December 24 is a work day. The streets around the cathedral will not feel like one.",
      "The children’s proclamation is December 11 from 10:00, and the change of sponsors is December 23 at 18:00. El Mercurio does not name the square for the proclamation.",
    ],
    partners: ["gyg-cuenca", "viator-cuenca"],
    guides: [{ href: "/visit/cuenca/", label: "Cuenca" }],
  },
  {
    id: "navidad",
    title: "Navidad",
    kicker: "December 25",
    dek: "The national Christmas holiday, on a Friday this year.",
    hero: "cuenca-cathedral",
    nextStart: "2026-12-25",
    when: "Friday, December 25, 2026",
    dateNote:
      "Christmas is a fixed national rest day, and the labor code does not move it. In 2026 it is a Friday, so the break runs through Sunday, December 27. December 24 is not a mandatory rest day. Updated each year.",
    what: "December 25 is the last national holiday of 2026. The day before is a work day, including in Cuenca, where the Pase del Niño occupies the morning.",
    where: "Homes and churches across the country. Cuenca’s public procession is December 24, not Christmas Day.",
    tips: [
      "The long weekend is Friday to Sunday. Thursday the 24th is not the day off.",
      "Intercity buses fill for a Friday holiday. Book the seat before that week.",
    ],
    partners: ["gyg-quito", "gyg-cuenca"],
    guides: [
      { href: "/visit/quito/", label: "Quito" },
      { href: "/visit/cuenca/", label: "Cuenca" },
    ],
  },
  {
    id: "ano-viejo",
    title: "Año Viejo",
    kicker: "December 31",
    dek: "The old year, burned at midnight in the street.",
    hero: "malecon",
    nextStart: "2026-12-31",
    when: "Thursday, December 31, 2026",
    dateNote:
      "December 31, 2026, is a Thursday and not a mandatory rest day. The national holiday is Friday, January 1, 2027, which the labor code does not move, so that weekend runs through Sunday, January 3. The midnight custom is the 31st. Updated each year.",
    what: "Households build a muñeco, the año viejo, and burn it at midnight. Fireworks are often stuffed inside the figure. The custom is nationwide, and a city’s contest hour is local. This page does not guess one.",
    where: "The street in front of the house. Larger figures turn up where a city decides to show them.",
    tips: [
      "December 31 is a work day. The fires are at midnight, and January 1 is the day off.",
      "Give the fire room. The dolls are not only cloth.",
    ],
    partners: ["gyg-quito", "viator-quito"],
    guides: [{ href: "/visit/quito/", label: "Quito" }],
  },
  {
    id: "carnaval",
    title: "Carnaval",
    kicker: "February",
    dek: "Water, foam, and a parade in Ambato.",
    hero: "carnaval",
    nextStart: "2027-02-08",
    when: "Monday and Tuesday, February 8–9, 2027",
    dateNote:
      "Easter Sunday 2027 is March 28, so Ash Wednesday is February 10. Carnaval is the Monday and Tuesday before it. The dates move every year.",
    what: "The holiday is the two days before Lent. Ambato holds a parade. Guaranda is famous for water and foam in the streets. Quito is milder, and still wet if you wander into it.",
    where: "Ambato for the parade. Guaranda for the street party. The rest of the sierra keeps a lighter version.",
    tips: [
      "Anything you mind getting wet should stay at the hotel.",
      "Intercity buses fill on the Sunday before.",
    ],
    partners: ["klook", "car"],
    guides: [{ href: "/visit/banos/", label: "Baños" }],
  },
  {
    id: "semana-santa",
    title: "Semana Santa",
    kicker: "Good Friday",
    dek: "Quito’s procession, and a quiet old town.",
    hero: "viernes-santo",
    nextStart: "2027-03-26",
    when: "Good Friday, March 26, 2027",
    dateNote:
      "Easter Sunday 2027 is March 28, so Good Friday is March 26. Holy Week moves with Easter. This page is updated each year.",
    what: "The best-known procession is the Good Friday walk through Quito’s historic center, with the cucuruchos in purple. Churches stay open, and the old town is slower than a normal Friday.",
    where: "The historic center of Quito, especially the streets around San Francisco and Santo Domingo. The photograph is from Calderón, in the same metropolitan district.",
    tips: [
      "Stand on a side street if you want to see the procession without being in it.",
      "Many kitchens close or shorten the day. Eat earlier than you would in an ordinary week.",
    ],
    partners: ["gyg-quito", "viator-quito"],
    guides: [{ href: "/visit/quito/", label: "Quito" }],
  },
  {
    id: "inti-raymi",
    title: "Inti Raymi",
    kicker: "June solstice",
    dek: "The sun festival, above all in Otavalo.",
    hero: "inti-raymi",
    nextStart: "2027-06-21",
    when: "June 21, 2027",
    dateNote:
      "The solstice falls on June 21. Otavalo and other Kichwa communities mark the days around it, and the local program is set each year. This page names the solstice, not a guessed parade hour.",
    what: "Inti Raymi is the Andean sun festival. In Imbabura it is music, dance, and processions through Otavalo and the nearby communities, not a ticketed show.",
    where: "Otavalo and the towns around Imbabura. Peguche is part of the same week.",
    tips: [
      "Ask before you photograph a dancer up close.",
      "Saturday in Otavalo is the market. Inti Raymi is a different reason to be there.",
    ],
    partners: ["gyg-otavalo", "klook-otavalo"],
    guides: [{ href: "/visit/otavalo/", label: "Otavalo" }],
  },
];

export function festivalById(id: string): Festival | undefined {
  return festivals.find((festival) => festival.id === id);
}

/** Next festivals from a given ISO date, earliest first. */
export function upcomingFestivals(fromIso: string, count: number): Festival[] {
  return festivals
    .filter((festival) => festival.nextStart >= fromIso)
    .sort((a, b) => a.nextStart.localeCompare(b.nextStart))
    .slice(0, count);
}
