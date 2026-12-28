import { viatorUrl } from "../config/affiliates";

export type WeekendItem = {
  headline: string;
  when: string;
  place: string;
  line: string;
  photo: string;
  /** Affiliate id from src/config/affiliates.ts */
  partner?: string;
  /** A tracked URL built with viatorUrl or getYourGuideUrl when no id exists yet. */
  partnerHref?: string;
  partnerLabel?: string;
  sourceName: string;
  sourceUrl: string;
};

export type Weekend = {
  id: string;
  range: string;
  name: string;
  items: WeekendItem[];
};

/**
 * One record per weekly issue. The homepage shows `currentWeekendId`.
 * Add a new key each week; do not rewrite an old one.
 */
export const weekends = {
  "2026-10-12": {
    id: "2026-10-12",
    range: "Oct 9–11",
    name: "Guayaquil Independence",
    items: [
      {
        headline: "The student parade",
        when: "Fri, Oct 9 · 8:30 a.m.",
        place: "Guayaquil",
        line: "From Parque La Victoria to the Malecón, for the city’s 206th year.",
        photo: "malecon",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "Expreso",
        sourceUrl:
          "https://www.expreso.ec/guayaquil/fiestas-guayaquil-son-eventos-gratuitos-5-11-octubre-298130.html",
      },
      {
        headline: "Capilla del Rosario reopens",
        when: "Sat, Oct 10",
        place: "Santo Domingo, Quito",
        line: "The murals are back after three months of work.",
        photo: "santo-domingo",
        partner: "gyg-quito",
        sourceName: "Expreso",
        sourceUrl:
          "https://www.expreso.ec/quito/capilla-rosario-quito-reabre-puertas-restaurar-murales-patrimoniales-298568.html",
      },
      {
        headline: "Rotofest",
        when: "Sat, Oct 10 · 1 p.m.–midnight",
        place: "Puente Roto, Cuenca",
        line: "Free, on the broken bridge above the Tomebamba.",
        photo: "puente-roto",
        partner: "gyg-cuenca",
        sourceName: "Rio Times",
        sourceUrl: "https://www.riotimesonline.com/what-to-do-in-cuenca-in-october-2026/",
      },
      {
        headline: "Escenarios del Mundo",
        when: "Fri–Sun evenings · through Oct 14",
        place: "Teatro Pumapungo, Cuenca",
        line: "The theatre festival is in its last days.",
        photo: "cuenca",
        partner: "viator-cuenca",
        sourceName: "Rio Times",
        sourceUrl: "https://www.riotimesonline.com/what-to-do-in-cuenca-in-october-2026/",
      },
      {
        headline: "Cotopaxi for the day",
        when: "Sat or Sun · a full day",
        place: "From Quito",
        line: "Laguna Limpiopungo when the cloud lifts. Not a summit.",
        photo: "cotopaxi",
        partner: "gyg-cotopaxi",
        sourceName: "Ecuadorist",
        sourceUrl: "/visit/cotopaxi/",
      },
    ],
  },
  "2026-10-17": {
    id: "2026-10-17",
    range: "Oct 17–18",
    name: "Concert weekend",
    items: [
      {
        headline: "Los Mirlos",
        when: "Sat, Oct 17 · 8:00 p.m.",
        place: "BASE Distrito Creativo, Quito",
        line: "Amazonian cumbia, tickets from about $45.",
        photo: "amazonas-mariscal",
        partner: "gyg-quito",
        sourceName: "Buen Plan",
        sourceUrl: "https://www.buenplan.com.ec/event/los-mirlos-2026-quito",
      },
      {
        headline: "Una Noche de Leyendas",
        when: "Sat, Oct 17 · 7:00 p.m.",
        place: "Teatro Scala, Quito",
        line: "Martín Torres and Larry Salgado’s big band play Sinatra-era standards from $30, and again Sunday at 6:00 p.m.",
        photo: "quito-night",
        partner: "gyg-quito",
        sourceName: "El Teatro",
        sourceUrl:
          "https://tickets.elteatro.com.ec/event/una-noche-de-leyendas-sabado-17-octubre-19-00-smiw5d",
      },
      {
        headline: "Sucre Viajero",
        when: "Sun, Oct 18 · from 5:00 p.m.",
        place: "Plaza Foch, Quito",
        line: "Free outdoor music and theatre from Fundación Teatro Nacional Sucre.",
        photo: "plaza-foch",
        partner: "gyg-quito",
        sourceName: "Clapzy",
        sourceUrl: "https://www.clapzy.app/event/sucre-viajero-2026-plaza-foch",
      },
      {
        headline: "Pasillo Sinfónico",
        when: "Sun, Oct 18 · 5:00 p.m.",
        place: "Teatro San Gabriel, Quito",
        line: "Filarmónica Ecuador Sinfónico plays pasillo, tickets about $25–35.",
        photo: "quito-basilica",
        partner: "gyg-quito",
        sourceName: "Teatro San Gabriel",
        sourceUrl:
          "https://tickets.teatrosangabriel.com/tc-events/pasillo-sinfonico-18-de-octubre-17h00",
      },
      {
        headline: "ROCKLATAM",
        when: "Sat, Oct 17 · 8:00 p.m.",
        place: "Estadio Modelo, Guayaquil",
        line: "Los Auténticos Decadentes, Vilma Palma e Vampiros, and Los Prisioneros with Miguel Tapia.",
        photo: "guayaquil-skyline",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "Buen Plan",
        sourceUrl: "https://www.buenplan.com.ec/event/rocklatam2026gye",
      },
    ],
  },
  "2026-10-19": {
    id: "2026-10-19",
    range: "Oct 23–25",
    name: "Design weekend",
    items: [
      {
        headline: "Distrito Quito Design Week",
        when: "Fri–Sun, Oct 23–25 · 9:00 a.m.–6:00 p.m.",
        place: "Palacio de Cristal, Itchimbía, Quito",
        line: "Free with registration: a market of furniture, objects, textiles, and fashion.",
        photo: "quito-hill",
        partner: "gyg-quito",
        sourceName: "Luma",
        sourceUrl: "https://luma.com/f22ypqgo",
      },
      {
        headline: "De verde a maduro",
        when: "Sat, Oct 24 · from 10:00 a.m.",
        place: "Plaza El Quinde, La Mariscal, Quito",
        line: "Free, with twenty restaurants, a bolón contest, and live music through Salsa en el Solar.",
        photo: "plaza-foch",
        partner: "gyg-quito",
        sourceName: "Quito Informa",
        sourceUrl:
          "https://quitoinforma.quito.gob.ec/2026/10/08/la-musica-en-vivo-sera-parte-del-festival-de-verde-a-maduro-en-la-mariscal/",
      },
      {
        headline: "Gypsy jazz",
        when: "Sat, Oct 24 · 6:30 p.m.",
        place: "Teatro Centro de Arte, Guayaquil",
        line: "Die Drahtzieher with Sepia Jazz Band, $15 or two for $25.",
        photo: "guayaquil-skyline",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "Teatro Centro de Arte",
        sourceUrl: "https://www.teatrocentrodearte.org/evento/1586-gypsy-jazz-concert-die-drahtzieher",
      },
      {
        headline: "Driving Miss Daisy",
        when: "Fri–Sun, Oct 23–25 · 3:00 p.m.",
        place: "Antonio Vega Muñoz 14-46, Cuenca",
        line: "In English, and the run continues through November 1.",
        photo: "cuenca",
        partner: "gyg-cuenca",
        sourceName: "CuencaHighLife",
        sourceUrl: "https://cuencahighlife.com/veteran-cast-brings-acts-driving-miss-daisy-to-life/",
      },
      {
        headline: "Otavalo’s Saturday market",
        when: "Sat, Oct 24 · morning",
        place: "From Quito",
        line: "Plaza de los Ponchos, the textile market, fills on Saturday.",
        photo: "otavalo",
        partner: "gyg-otavalo",
        sourceName: "Ecuadorist",
        sourceUrl: "/visit/otavalo/",
      },
    ],
  },
  "2026-10-26": {
    id: "2026-10-26",
    range: "Oct 30–Nov 3",
    name: "Day of the Dead",
    items: [
      {
        headline: "The independence pregón",
        when: "Fri, Oct 30 · 6:00 p.m.",
        place: "Parque Curiquingue, Cuenca",
        line: "Los Búfalos and Banda Rumbae open the independence festivities.",
        photo: "cuenca",
        partner: "gyg-cuenca",
        sourceName: "El Universo",
        sourceUrl:
          "https://www.eluniverso.com/comunidad/ecuador/fiestas-de-cuenca-2026-agenda-de-eventos-y-conciertos-nota/",
      },
      {
        headline: "San Diego after dark",
        when: "Sat–Mon, Oct 31–Nov 2 · 7:00 p.m.",
        place: "Cementerio de San Diego, Quito",
        line: "A two-hour theatrical walk with Quito Eterno, adults $15 or $20 with colada morada and a guagua de pan.",
        photo: "quito-night",
        partner: "gyg-quito",
        sourceName: "RedTickets",
        sourceUrl:
          "https://redtickets.ec/evento/CEMENTERIO-DE-SAN-DIEGO-LA-CIUDAD-DE-LA-MUERTE-Higienismo-y-urbanidad/1818/",
      },
      {
        headline: "Film scores, live",
        when: "Fri, Oct 30 · 7:00 p.m.",
        place: "Teatro Centro de Arte, Guayaquil",
        line: "More than 70 musicians play film and anime scores on the vía a la Costa, from $25.",
        photo: "guayaquil-skyline",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "Teatro Centro de Arte",
        sourceUrl: "https://www.teatrocentrodearte.org/evento/1594-kinema-sinfnico-horror-family-night",
      },
      {
        headline: "Colada in Conocoto",
        when: "Fri, Oct 30 · 9:00 a.m.",
        place: "Mercado de Conocoto, Los Chillos",
        line: "Market vendors serve colada morada and local food, a short ride south of Quito.",
        photo: "guaguas",
        sourceName: "Quito Informa",
        sourceUrl:
          "https://quitoinforma.quito.gob.ec/2026/10/23/los-chillos-se-llena-de-sabor-tradicion-y-cultura-antes-del-dia-de-los-difuntos/",
      },
      {
        headline: "Lanterns at dusk",
        when: "Sun, Nov 1 · 6:30 p.m.",
        place: "Cementerio Patrimonial, Cuenca",
        line: "A Mass at 7:30, a serenade at 8:30, and a projection at 9:30 follow the lanterns.",
        photo: "cuenca-cathedral",
        partner: "viator-cuenca",
        sourceName: "El Mercurio",
        sourceUrl:
          "https://elmercurio.com.ec/ultimas-noticias/2026/10/13/agenda-actividad-dia-difuntos-2026-cementerio-cuenca/",
      },
    ],
  },
  "2026-11-02": {
    id: "2026-11-02",
    range: "Nov 6–8",
    name: "Friday and Saturday nights",
    items: [
      {
        headline: "Cultura Profética and Gondwana",
        when: "Fri, Nov 6 · 5:00 or 7:00 p.m.",
        place: "Plaza de Toros, Quito",
        line: "The header says 5:00 p.m. and the description says 7:00 p.m., and neither says which is doors, for Cultura Profética, Gondwana, and Quique Neira, ages 12 and up, tickets $30, $55 plus tax, or $90 plus tax.",
        photo: "quito-night",
        partner: "gyg-quito",
        sourceName: "Buen Plan",
        sourceUrl: "https://www.buenplan.com.ec/event/gondwana-y-cultura-profetica-2026",
      },
      {
        headline: "Alex Alvear, Antología",
        when: "Sat, Nov 7 · 7:30 p.m.",
        place: "Teatro Prometeo, Quito",
        line: "Songs from his whole career, including Promesas Temporales, Mango Blue, and Wañukta Tonic, across from the Ejido metro stop, $15 general, half off for seniors and people with disabilities.",
        photo: "quito-basilica",
        partner: "gyg-quito",
        sourceName: "Buen Plan",
        sourceUrl: "https://www.buenplan.com.ec/event/AlexAlvearAntologia",
      },
      {
        headline: "Noche Retro",
        when: "Fri, Nov 6 · 7:30 p.m.",
        place: "Parque del Ferrocarril, Cuenca",
        line: "A free night of music from cassette to MP3, still inside the independence program.",
        photo: "puente-roto",
        partner: "gyg-cuenca",
        sourceName: "Fiestas de Cuenca agenda",
        sourceUrl:
          "https://elmercurio.com.ec/wp-content/uploads/2026/10/agenda_fiestas_Cuenca_2026.pdf",
      },
      {
        headline: "Retreta on Calle Larga",
        when: "Fri, Nov 6 · 7:15 p.m.",
        place: "Plazoleta de La Merced, Cuenca",
        line: "The Guardia Ciudadana band plays a small plaza where Calle Larga meets Presidente Borrero.",
        photo: "calle-larga",
        partner: "viator-cuenca",
        sourceName: "Fiestas de Cuenca agenda",
        sourceUrl:
          "https://elmercurio.com.ec/wp-content/uploads/2026/10/agenda_fiestas_Cuenca_2026.pdf",
      },
      {
        headline: "Ruta de Fantasmas",
        when: "Sat, Nov 7 · 7:00 p.m.",
        place: "Museo de las Madres Conceptas, Cuenca",
        line: "An evening route of legends at the convent museum on Hermano Miguel, and the agenda gives no price.",
        photo: "cuenca-cathedral",
        partner: "gyg-cuenca",
        sourceName: "Fiestas de Cuenca agenda",
        sourceUrl:
          "https://elmercurio.com.ec/wp-content/uploads/2026/10/agenda_fiestas_Cuenca_2026.pdf",
      },
    ],
  },
  "2026-11-09": {
    id: "2026-11-09",
    range: "Nov 14–15",
    name: "Saturday night",
    items: [
      {
        headline: "Martin Garrix",
        when: "Sat, Nov 14 · 8:00 p.m.",
        place: "Estadio Alejandro Serrano Aguilar, Cuenca",
        line: "The Américas Tour. Tickets from $69 and $99, plus tax and a service fee.",
        photo: "cuenca",
        partner: "gyg-cuenca",
        sourceName: "Primicias",
        sourceUrl:
          "https://www.primicias.ec/entretenimiento/musica/conciertos-luna-martin-garrix-ruben-blades-strokes-quito-guayaquil-cuenca-ecuador-noviembre2026-136019/",
      },
      {
        headline: "Rubén Blades",
        when: "Sat, Nov 14 · 8:00 p.m.",
        place: "Coliseo Voltaire Paladines Polo, Guayaquil",
        line: "Fotografías Tour with Roberto Delgado’s big band. General admission is $45 before a $4.50 fee and tax.",
        photo: "guayaquil-skyline",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "TicketShow",
        sourceUrl:
          "https://www.ticketshow.com.ec/evento/RUBEN-BLADES-FOTOGRAFIAS-TOUR-GUAYAQUIL--2026",
      },
      {
        headline: "Quiteñadas",
        when: "Sat, Nov 14 · 7:30 p.m.",
        place: "Casa de la Música, Quito",
        line: "A Quito tribute with 25 orchestra musicians, student singers, and dancers. Low seats $40, high seats $30, plus a $1.75 fee, with a senior discount.",
        photo: "quito-basilica",
        partner: "gyg-quito",
        sourceName: "Casa de la Música",
        sourceUrl: "https://www.casadelamusica.ec/programacion/segunda-funcin-quitenadas",
      },
      {
        headline: "Soy Luna",
        when: "Sat, Nov 14 · 8:00 p.m.",
        place: "Coliseo General Rumiñahui, Quito",
        line: "The last tour. Tickets from $45 to $190, plus tax and fees.",
        photo: "quito-night",
        partner: "gyg-quito",
        sourceName: "Primicias",
        sourceUrl:
          "https://www.primicias.ec/entretenimiento/musica/conciertos-luna-martin-garrix-ruben-blades-strokes-quito-guayaquil-cuenca-ecuador-noviembre2026-136019/",
      },
      {
        headline: "Caracol y colibrí",
        when: "Sun, Nov 15 · 11:00 a.m. and 4:00 p.m.",
        place: "Sala Zaruma, Samborondón",
        line: "A children’s play at Teatro Sánchez Aguilar. Children $8, adults $15.",
        photo: "santa-ana",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "Primicias",
        sourceUrl:
          "https://www.primicias.ec/entretenimiento/musica/conciertos-luna-martin-garrix-ruben-blades-strokes-quito-guayaquil-cuenca-ecuador-noviembre2026-136019/",
      },
    ],
  },
  "2026-11-16": {
    id: "2026-11-16",
    range: "Nov 20–22",
    name: "Loja bridge",
    items: [
      {
        headline: "Fito Páez Sinfónico",
        when: "Fri–Sat, Nov 20–21 · 8:00 p.m.",
        place: "Teatro Carlos Cueva Tamariz, Cuenca",
        line: "The university orchestra and choir. General admission is $12, and university students pay $6.",
        photo: "cuenca",
        partner: "gyg-cuenca",
        sourceName: "El Mercurio",
        sourceUrl:
          "https://elmercurio.com.ec/ultimas-noticias/2026/11/10/fito-paez-sinfonico-en-cuenca-definidas-las-dos-fechas-de-tributos/",
      },
      {
        headline: "Hot Chip",
        when: "Fri, Nov 20 · 8:00 p.m.",
        place: "SoundGarden, Quito",
        line: "Adults only. General admission is listed at $37.50.",
        photo: "quito-night",
        partner: "gyg-quito",
        sourceName: "Buen Plan",
        sourceUrl: "https://www.buenplan.com.ec/event/hot-chip-2026-quito",
      },
      {
        headline: "Elefante",
        when: "Fri, Nov 20 · 8:00 p.m. · Sat, Nov 21 · 8:00 p.m.",
        place: "Quito, then Guayaquil",
        line: "Friday at the Medio Coliseo Rumiñahui in Quito, Saturday at Sports Garden in Guayaquil. Tickets are listed from $36.50 to $121.50.",
        photo: "guayaquil-skyline",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "PP El Verdadero",
        sourceUrl:
          "https://www.ppelverdadero.com.ec/2026/11/conciertos-ecuador-noviembre-2026-artistas-fechas-precios.html",
      },
      {
        headline: "Galy Galiano",
        when: "Sat, Nov 21 · 8:00 p.m.",
        place: "Coliseo Voltaire Paladines Polo, Guayaquil",
        line: "La última y nos vamos, with Dayanara. Tickets are listed from $35.88 to $181.50.",
        photo: "santa-ana",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "PP El Verdadero",
        sourceUrl:
          "https://www.ppelverdadero.com.ec/2026/11/conciertos-ecuador-noviembre-2026-artistas-fechas-precios.html",
      },
      {
        headline: "Cotopaxi for the day",
        when: "Sat or Sun · a full day",
        place: "From Quito",
        line: "Laguna Limpiopungo when the cloud lifts. The Friday bridge makes it three days, not a summit.",
        photo: "cotopaxi",
        partner: "gyg-cotopaxi",
        sourceName: "Ecuadorist",
        sourceUrl: "/book/cotopaxi-tours-from-quito/",
      },
    ],
  },
  "2026-11-23": {
    id: "2026-11-23",
    range: "Nov 27–29",
    name: "Election weekend",
    items: [
      {
        headline: "Kapo, Afro Rosa",
        when: "Sat, Nov 28 · 8:00 p.m.",
        place: "Coliseo General Rumiñahui, Quito",
        line: "Tickets are listed from $35 to $130, plus VAT and fees. The dry law is already in force.",
        photo: "quito-night",
        partner: "gyg-quito",
        sourceName: "El Universo",
        sourceUrl:
          "https://www.eluniverso.com/entretenimiento/musica/que-hacer-en-ecuador-eventos-del-martes-24-de-noviembre-al-domingo-29-de-noviembre-de-2026-nota/",
      },
      {
        headline: "Beethoven’s Ninth",
        when: "Fri, Nov 27 · 8:00 p.m.",
        place: "Teatro Sánchez Aguilar, Samborondón",
        line: "The Guayaquil symphony orchestra. Tickets are $10.",
        photo: "santa-ana",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "Primicias",
        sourceUrl:
          "https://www.primicias.ec/entretenimiento/musica/conciertos-luna-martin-garrix-ruben-blades-strokes-quito-guayaquil-cuenca-ecuador-noviembre2026-136019/",
      },
      {
        headline: "Lights On",
        when: "Fri–Sun, Nov 27–29 · 10:00 a.m.–8:00 p.m.",
        place: "Paseo San Francisco, Cumbayá",
        line: "A free Christmas market of 90 Ecuadorian stalls.",
        photo: "quito-plaza",
        partner: "gyg-quito",
        sourceName: "Primicias",
        sourceUrl:
          "https://www.primicias.ec/entretenimiento/musica/conciertos-luna-martin-garrix-ruben-blades-strokes-quito-guayaquil-cuenca-ecuador-noviembre2026-136019/",
      },
      {
        headline: "Mañana Flor",
        when: "Fri–Sat, Nov 27–28 · 7:00 p.m. · Sun, Nov 29 · 6:00 p.m.",
        place: "Teatro Casa Malayerba, Quito",
        line: "Tickets are $12, or $10 in the advance sale at the theater.",
        photo: "quito-basilica",
        partner: "gyg-quito",
        sourceName: "El Universo",
        sourceUrl:
          "https://www.eluniverso.com/entretenimiento/musica/que-hacer-en-ecuador-eventos-del-martes-24-de-noviembre-al-domingo-29-de-noviembre-de-2026-nota/",
      },
      {
        headline: "Quilotoa for the day",
        when: "Sat, Nov 28 · a full day",
        place: "From Quito",
        line: "The crater lake when the cloud lifts. Sunday is election day.",
        photo: "quilotoa",
        partner: "gyg-quilotoa",
        sourceName: "Ecuadorist",
        sourceUrl: "/book/quilotoa-tours-from-quito/",
      },
    ],
  },
  "2026-11-30": {
    id: "2026-11-30",
    range: "Dec 4–6",
    name: "Fiestas de Quito",
    items: [
      {
        headline: "Quitofest Rock",
        when: "Fri, Dec 4 · from 4:00 p.m.",
        place: "Ágora, Casa de la Cultura, Quito",
        line: "Quito Informa lists the rock day from 4:00 p.m. and does not give a price.",
        photo: "quito-night",
        partner: "gyg-quito",
        sourceName: "Quito Informa",
        sourceUrl:
          "https://quitoinforma.quito.gob.ec/2026/11/25/quito-vive-sus-fiestas-la-alegria-la-cultura-y-la-tradicion-se-toman-la-ciudad/",
      },
      {
        headline: "The southern parade",
        when: "Sat, Dec 5 · from 10:00 a.m.",
        place: "Av. Teniente Hugo Ortiz, Quito",
        line: "The Confraternidad Sur parade, on the avenue through the south.",
        photo: "quito-hill",
        partner: "gyg-quito",
        sourceName: "Quito Informa",
        sourceUrl:
          "https://quitoinforma.quito.gob.ec/2026/11/25/quito-vive-sus-fiestas-la-alegria-la-cultura-y-la-tradicion-se-toman-la-ciudad/",
      },
      {
        headline: "Founding day on Amazonas",
        when: "Sun, Dec 6 · from 10:00 a.m.",
        place: "Av. Amazonas, Quito",
        line: "The Confraternidad Norte parade, on the day the city counts as its founding.",
        photo: "amazonas-mariscal",
        partner: "gyg-quito",
        sourceName: "Quito Informa",
        sourceUrl:
          "https://quitoinforma.quito.gob.ec/2026/11/25/quito-vive-sus-fiestas-la-alegria-la-cultura-y-la-tradicion-se-toman-la-ciudad/",
      },
      {
        headline: "Kay Pacha",
        when: "Fri, Dec 4 · 5:30 p.m.",
        place: "Sala Alfonso Carrasco, Cuenca",
        line: "Six dance groups at the Casa de la Cultura, and the house asks $5.",
        photo: "calle-larga",
        partner: "gyg-cuenca",
        sourceName: "Casa de la Cultura, Azuay",
        sourceUrl: "https://www.cceazuay.gob.ec/event/festival-kay-pacha-danza-cuenca/",
      },
      {
        headline: "Brilla la Navidad",
        when: "Fri, Dec 4 · 7:00 p.m.",
        place: "Teatro Centro de Arte, Guayaquil",
        line: "The Guayaquil symphony’s Christmas concert, upper seats $10 and lower seats $15.",
        photo: "santa-ana",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "Teatro Centro de Arte",
        sourceUrl: "https://www.teatrocentrodearte.org/evento/1607-osg-brilla-la-navidad",
      },
    ],
  },
  "2026-12-07": {
    id: "2026-12-07",
    range: "Dec 11–13",
    name: "Christmas week",
    items: [
      {
        headline: "The children’s proclamation",
        when: "Fri, Dec 11 · from 10:00 a.m.",
        place: "Cuenca",
        line: "The pregón before the Niño Viajero on December 24. El Mercurio gives the hour and does not name the square.",
        photo: "plaza-flores",
        partner: "gyg-cuenca",
        sourceName: "El Mercurio",
        sourceUrl:
          "https://elmercurio.com.ec/cuenca/2026/11/20/pase-nino-viajero-2026-cuenca-traje-agenda/",
      },
      {
        headline: "La Sonora Dinamita",
        when: "Fri, Dec 11 · 8:00 p.m.",
        place: "Casa de la Música, Quito",
        line: "Noche de las Velitas, with a Colombian jam. Tickets are $35 plus a $1.75 fee.",
        photo: "quito-night",
        partner: "gyg-quito",
        sourceName: "Casa de la Música",
        sourceUrl:
          "https://www.casadelamusica.ec/programacion/noche-de-velitas-la-sonora-dinamita-2026",
      },
      {
        headline: "Concierto de Navidad",
        when: "Sat, Dec 12 · 7:00 p.m.",
        place: "Casa de la Música, Quito",
        line: "Los Pibes Trujillo and a bill of villancicos. Low seats are $40, high seats $30, plus a $1.75 fee.",
        photo: "quito-basilica",
        partner: "gyg-quito",
        sourceName: "Casa de la Música",
        sourceUrl: "https://www.casadelamusica.ec/programacion/concierto-de-navidad-2026",
      },
      {
        headline: "A Christmas parade in the Guasmo",
        when: "Sat, Dec 12 · 5:00 p.m.",
        place: "Abdón Calderón and Cacique Tomalá, Guayaquil",
        line: "Guayaquil Magia Navideña, a free community parade.",
        photo: "santa-ana",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "Alcaldía de Guayaquil",
        sourceUrl:
          "https://guayaquil.gob.ec/guayaquil-agenda-navidena-gratuita-desfiles-conciertos-ferias/",
      },
      {
        headline: "Trees go on in the Guasmo",
        when: "Sun, Dec 13 · 6:00 p.m.",
        place: "Calles 38 and la G, Guayaquil",
        line: "A free lighting, at the same hour at the Playita del Guasmo.",
        photo: "las-penas",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "Alcaldía de Guayaquil",
        sourceUrl:
          "https://guayaquil.gob.ec/guayaquil-agenda-navidena-gratuita-desfiles-conciertos-ferias/",
      },
    ],
  },
  "2026-12-14": {
    id: "2026-12-14",
    range: "Dec 18–20",
    name: "Christmas music",
    items: [
      {
        headline: "The Nutcracker",
        when: "Fri, Dec 18 · 7:30 p.m. · Sat, Dec 19 · 6:30 p.m.",
        place: "Casa de la Música, Quito",
        line: "The national symphony with Quito Ballet & Dance Company, conducted by Davit Harutyunyan. Tickets are $35 plus a $1.75 fee.",
        photo: "quito-night",
        partner: "gyg-quito",
        sourceName: "Casa de la Música",
        sourceUrl: "https://www.casadelamusica.ec/programacion/3funcionelcascanueces2026",
      },
      {
        headline: "Handel’s Messiah",
        when: "Fri–Sat, Dec 18–19 · 8:00 p.m.",
        place: "Teatro Carlos Cueva Tamariz, Cuenca",
        line: "The university orchestra, 40 singers, six dancers, and four guest soloists. No ticket price was published.",
        photo: "cuenca-cathedral",
        partner: "gyg-cuenca",
        sourceName: "CuencaHighLife",
        sourceUrl:
          "https://cuencahighlife.com/cuencas-nino-viajero-prepares-for-christmas-events-the-messiah-plays-at-teatro-carlos-cueva-soldiers-dismantle-illegal-cameras-donate-to-el-nino-victims/",
      },
      {
        headline: "A Christmas sale on Tarqui",
        when: "Fri–Sat, Dec 18–19 · 9:00 a.m. and 2:00 p.m.",
        place: "EquinoX Galería, Tarqui 9-61, Cuenca",
        line: "Open until 12:30 and again until 5:00. Eleven artists, free refreshments. The sale runs December 15 through 19.",
        photo: "calle-larga",
        partner: "gyg-cuenca",
        sourceName: "CuencaHighLife",
        sourceUrl: "https://cuencahighlife.com/share-the-christmas-joy-at-equinox-galeria/",
      },
      {
        headline: "Makers on Guipúzcoa",
        when: "Sat–Sun, Dec 19–20 · 10:00 a.m.–6:00 p.m.",
        place: "Calle Guipúzcoa, La Floresta, Quito",
        line: "A free Christmas fair of artisans and makers.",
        photo: "plaza-foch",
        partner: "gyg-quito",
        sourceName: "Primicias",
        sourceUrl:
          "https://www.primicias.ec/entretenimiento/cultura/conciertos-ferias-fiestas-diciembre2026-agenda-quito-ecuador-guayaquil-cuenca-138397/",
      },
      {
        headline: "A Christmas parade on the Malecón",
        when: "Sun, Dec 20 · 4:00 p.m.",
        place: "Av. Loja y Malecón, Guayaquil",
        line: "Guayaquil Magia Navideña, free, toward calle República de Guayaquil. Outdoor plans can move with the rain.",
        photo: "guayaquil-skyline",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "Alcaldía de Guayaquil",
        sourceUrl: "https://guayaquil.gob.ec/guayaquil-agenda-navidena-gratuita-desfiles-conciertos-ferias/",
      },
    ],
  },
  "2026-12-21": {
    id: "2026-12-21",
    range: "Dec 24–27",
    name: "Christmas Weekend",
    items: [
      {
        headline: "Pase del Niño Viajero",
        when: "Thu, Dec 24 · Morning",
        place: "Cuenca",
        line: "Cuenca’s Christmas Eve procession from Parque de San Blas along Calle Bolívar to the Monasterio del Carmen de la Asunción marks 40 years since the image arrived at El Carmen, with costumed children, brass bands, and roughly 100,000 participants.",
        photo: "cuenca-cathedral-domes",
        partner: "gyg-cuenca",
        sourceName: "El Universo",
        sourceUrl:
          "https://www.eluniverso.com/comunidad/ecuador/con-villancicos-y-una-procesion-cuenca-abre-las-actividades-del-pase-del-nino-viajero-nota/",
      },
      {
        headline: "Nativity exhibition at La Compañía de Jesús",
        when: "Fri, Dec 25 · 10:00 a.m.–4:00 p.m.",
        place: "Quito",
        line: "The Compañía de Jesús stays open on Christmas Day with an Italian-tradition nativity and a Quito School scene, $3 general, and the exhibition continues through January 6.",
        photo: "santo-domingo",
        partner: "gyg-quito",
        sourceName: "Ecuador Chequea",
        sourceUrl:
          "https://ecuadorchequea.com/navidad-en-quito-lectura-pesebres-aves-y-humor-en-la-agenda-cultural-del-20-al-26-de-diciembre/",
      },
      {
        headline: "Carrera de Viudas en Tacones",
        when: "Sat, Dec 26 · 8:00 a.m.–12:00 p.m.",
        place: "Quito",
        line: "Parque Urbano Cumandá hosts a costumed dance warm-up and Quito’s third annual year-end Widows in Heels race.",
        photo: "quito-night",
        partner: "gyg-quito",
        sourceName: "Ecuador Chequea",
        sourceUrl:
          "https://ecuadorchequea.com/navidad-en-quito-lectura-pesebres-aves-y-humor-en-la-agenda-cultural-del-20-al-26-de-diciembre/",
      },
      {
        headline: "Ruta de los Monigotes Gigantes",
        when: "Thu–Sun, Dec 24–27 · All day",
        place: "Guayaquil",
        line: "Nineteen papier-mâché figures over 5.5 meters tall line southwest Guayaquil corners, including Ayacucho and la 16, La 15 and Alcedo, and Capitán Nájera and la 16, with street food and photo stops.",
        photo: "malecon",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "Primicias",
        sourceUrl:
          "https://www.primicias.ec/guayaquil/ruta-monigotes-gigantes-ano-viejo-tradicion-turismo-artesanos-139214/",
      },
      {
        headline: "Christmas lights after dusk",
        when: "Thu–Sun, Dec 24–27 · From 6:30 p.m.",
        place: "Quito, Cuenca & Guayaquil",
        line: "Walk El Panecillo’s 38-meter nativity in Quito from 6:30 p.m., Cuenca’s solar-powered 35.5-meter tree in Plaza de San Francisco from 6:45 p.m. to 12:45 a.m., or Guayaquil’s 23-meter tree at La Rotonda on Malecón 2000.",
        photo: "quito-panecillo",
        partner: "gyg-quito",
        sourceName: "Primicias",
        sourceUrl:
          "https://www.primicias.ec/sociedad/iluminaciones-navidenas-adornos-circuitos-2026-paseos-quito-guayaquil-cuenca-139877/",
      },
    ],
  },
  "2026-12-28": {
    id: "2026-12-28",
    range: "Dec 31–Jan 3",
    name: "New Year weekend",
    items: [
      {
        headline: "Viudas in heels, Quito",
        when: "Thu, Dec 31 · 10:00 a.m.",
        place: "Parque Bicentenario, Quito",
        line: "A one-kilometer widows’ race in heels, $1 to enter, with prizes up to $500. Heels of at least five centimeters, a wig, and widow’s dress are required.",
        photo: "quito-night",
        partner: "gyg-quito",
        sourceName: "El Telégrafo",
        sourceUrl:
          "https://www.eltelegrafo.com.ec/noticias/nacionales/210/carrera-de-viudas-2026-en-quito-guayaquil-y-cuenca-tendra-premios-de-hasta-500-dolares",
      },
      {
        headline: "Viudas Run on Avenida Loja",
        when: "Thu, Dec 31 · From 1:00 p.m.",
        place: "Avenida Loja, Cuenca",
        line: "Cuenca’s second Viudas Run, 500 meters, free to enter, with prizes for the first five finishers.",
        photo: "calle-larga",
        partner: "gyg-cuenca",
        sourceName: "El Telégrafo",
        sourceUrl:
          "https://www.eltelegrafo.com.ec/noticias/nacionales/210/carrera-de-viudas-2026-en-quito-guayaquil-y-cuenca-tendra-premios-de-hasta-500-dolares",
      },
      {
        headline: "Giant monigotes in the southwest",
        when: "Daily through Sat, Jan 16 · Daytime",
        place: "Southwest Guayaquil",
        line: "The city’s Ruta de los Monigotes Gigantes fills 20 points, including a five-meter encebollado figure at Décima and Ayacucho, and stays up through January 16.",
        photo: "malecon",
        partnerHref: viatorUrl("searchResults/all", { text: "Guayaquil" }),
        partnerLabel: "Guayaquil on Viator",
        sourceName: "Alcaldía de Guayaquil",
        sourceUrl:
          "https://guayaquil.gob.ec/figuras-cine-television-galeria-arte-popular-suroeste-guayaquil/",
      },
      {
        headline: "The Panecillo nativity after dusk",
        when: "Nightly through Wed, Jan 6 · 6:30–10:30 p.m.",
        place: "El Panecillo, Quito",
        line: "The giant nativity, with figures up to 38 meters, stays lit from 6:30 to 10:30 p.m. through January 6.",
        photo: "quito-panecillo",
        partner: "gyg-quito",
        sourceName: "El Hoy",
        sourceUrl:
          "https://www.elhoy.com/sociedad/el-pesebre-el-panecillo-ilumina-quito-navidad-y-mantiene-viva-una-tradicion-21-anos-n5330297",
      },
      {
        headline: "Cuenca’s tree, without fireworks",
        when: "Nightly through Wed, Jan 6 · 6:45 p.m.–12:45 a.m.",
        place: "Plaza de San Francisco, Cuenca",
        line: "The 35.3-meter tree is lit from 6:45 p.m. to 12:45 a.m. through January 6, and sparklers and fireworks are banned in the historic center.",
        photo: "cuenca-cathedral-domes",
        partner: "gyg-cuenca",
        sourceName: "El Comercio",
        sourceUrl:
          "https://www.elcomercio.com/actualidad/ecuador/cuenca-anuncia-prohibicion-pirotecnia-conato-incendio-arbol-navidad/",
      },
    ],
  },
} as const satisfies Record<string, Weekend>;

export const currentWeekendId = "2026-12-28";

export function weekendFor(id: string): Weekend | undefined {
  return weekends[id as keyof typeof weekends];
}

export function currentWeekend(): Weekend {
  const weekend = weekendFor(currentWeekendId);
  if (!weekend) throw new Error(`Missing weekend ${currentWeekendId}`);
  return weekend;
}
