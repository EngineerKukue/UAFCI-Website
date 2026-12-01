/* ==========================================================================
   UAFCI website content  -  EDIT THIS FILE to update names, addresses, times.
   Everything marked [ ... ] is a placeholder waiting for your real details.
   After saving, refresh the page. No other file needs to change.
   ========================================================================== */

const SITE = {
  name: "United Apostolic Faith Church International",
  short: "UAFCI",
  email: "info@example.org",              // <- your church email
  phone: "+263 7X XXX XXXX",              // <- main phone
  whatsapp: "263700000000",               // <- WhatsApp number, digits only, with country code
  headOffice: "[Head office street address], Harare, Zimbabwe",
  officeHours: "Monday to Friday, 8:00 AM to 4:30 PM",
  social: {
    facebook: "#",   // <- paste your Facebook page link
    youtube: "#",    // <- paste your YouTube channel link
    whatsapp: "#"
  }
};

/* Default service times. Each assembly can override them below. */
const DEFAULT_TIMES = {
  sunday: "Sunday, 9:00 AM to 12:00 PM",
  midweek: "Wednesday, 5:30 PM to 7:30 PM"
};

/* --------------------------------------------------------------------------
   ASSEMBLIES
   name      : shown on the card
   area      : town / city shown under the name
   pastor    : pastor in charge
   address   : street address or landmark
   phone     : assembly contact number
   map       : what Google Maps searches for. Use the street address or the
               name of the area. For an exact pin, put the full address here.
   sunday / midweek : optional, only to override DEFAULT_TIMES
   -------------------------------------------------------------------------- */
const ASSEMBLIES = [
  { name: "Glenview",            area: "Harare",                 map: "Glenview, Harare, Zimbabwe" },
  { name: "Oasis",               area: "Seke Unit M, Chitungwiza", map: "Seke Unit M, Chitungwiza, Zimbabwe" },
  { name: "Sakubva",             area: "Mutare",                 map: "Sakubva, Mutare, Zimbabwe" },
  { name: "Ebenezer",            area: "ZIKO, Chitungwiza",      map: "Ziko, Chitungwiza, Zimbabwe" },
  { name: "Mufakose",            area: "Harare",                 map: "Mufakose, Harare, Zimbabwe" },
  { name: "Nyanga",              area: "Nyanga",                 map: "Nyanga, Zimbabwe" },
  { name: "Kadoma",              area: "Kadoma",                 map: "Kadoma, Zimbabwe" },
  { name: "Seke South",          area: "Chitungwiza",            map: "B&P Study Centre, Seke South, Chitungwiza, Zimbabwe",
    address: "Near B&P Study Centre, after Jambanja, Seke South, Chitungwiza" },
  { name: "Harare South",        area: "Harare",                 map: "Harare South, Zimbabwe" },
  { name: "Norton",              area: "Norton",                 map: "Norton, Zimbabwe" },
  { name: "Chihota",             area: "Mazarura Village, Chihota", map: "Mazarura Village, Chihota, Zimbabwe",
    address: "Mazarura Village, Chihota (near Mahusekwa)" },
  { name: "Dangamvura",          area: "Mutare",                 map: "Dangamvura, Mutare, Zimbabwe",
    address: "Dangamvura, Mutare" },
  { name: "Mapinga",             area: "Mapinga",                map: "Mapinga, Zimbabwe" },
  { name: "Chegutu",             area: "Chegutu",                map: "Chegutu, Zimbabwe" },
  { name: "Zvimba",              area: "Zvimba",                 map: "Zvimba, Zimbabwe" },
  { name: "Doramutukwa",         area: "Doramutukwa",            map: "Doramutukwa, Zimbabwe" },
  { name: "Murehwa",             area: "Murehwa",                map: "Murehwa, Zimbabwe" },
  { name: "Nyatsime",            area: "Nyatsime, Harare",       map: "Nyatsime, Zengeza, Chitungwiza, Zimbabwe",
    address: "Nyatsime, after the Zengeza 5 turn-off, across the river" }
].map(a => ({
  pastor: "Pastor [Name Surname]",
  address: "[Street address / landmark], " + a.area,
  phone: "+263 7X XXX XXXX",
  sunday: DEFAULT_TIMES.sunday,
  midweek: DEFAULT_TIMES.midweek,
  ...a
}));

/* --------------------------------------------------------------------------
   LEADERSHIP  (shown on the About page)
   Replace each "[Name Surname]" with the real name. Add or remove lines
   inside any list to match your church.
   -------------------------------------------------------------------------- */
const LEADERSHIP = {
  overseer:          { title: "Overseer",           name: "[Name Surname]", note: "Presiding head of the church" },
  generalSecretary:  { title: "General Secretary",  name: "[Name Surname]", note: "Administration and records" },
  nationalTreasurer: { title: "National Treasurer", name: "[Name Surname]", note: "Church finances and stewardship" },
  pastors: [
    { name: "Pastor [Name Surname]", note: "Glenview" },
    { name: "Pastor [Name Surname]", note: "Mufakose" },
    { name: "Pastor [Name Surname]", note: "Sakubva" },
    { name: "Pastor [Name Surname]", note: "Kadoma" },
    { name: "Pastor [Name Surname]", note: "Norton" },
    { name: "Pastor [Name Surname]", note: "Murehwa" }
  ],
  evangelists: [
    { name: "Evangelist [Name Surname]" },
    { name: "Evangelist [Name Surname]" },
    { name: "Evangelist [Name Surname]" },
    { name: "Evangelist [Name Surname]" }
  ],
  elders: [
    { name: "Elder [Name Surname]" },
    { name: "Elder [Name Surname]" },
    { name: "Elder [Name Surname]" },
    { name: "Elder [Name Surname]" }
  ],
  deacons: [
    { name: "Deacon [Name Surname]" },
    { name: "Deacon [Name Surname]" },
    { name: "Deacon [Name Surname]" },
    { name: "Deacon [Name Surname]" }
  ]
};

/* --------------------------------------------------------------------------
   LATEST SERMON  (shown on the home page)
   youtubeId : the part after "v=" in a YouTube link, e.g. for
               https://www.youtube.com/watch?v=AbC123xyz  use  "AbC123xyz".
               Leave it "" until you have the video; a picture is shown instead.
   -------------------------------------------------------------------------- */
const SERMON = {
  title: "[Sermon title]",
  preacher: "[Preacher name]",
  date: "[Date of sermon]",
  scripture: "[Book chapter:verse]",
  summary: "[One or two sentences about what this message is about.]",
  youtubeId: ""
};

/* --------------------------------------------------------------------------
   PROVINCES  (the Provinces menu and the Provinces section on the About page)
   The grouping below is a first guess. Move assembly names between provinces
   or rename a province to match how the church is organised.
   -------------------------------------------------------------------------- */
const PROVINCES = [
  { name: "Harare Metropolitan", assemblies: ["Glenview", "Mufakose", "Harare South", "Nyatsime", "Oasis", "Ebenezer", "Seke South"] },
  { name: "Manicaland",          assemblies: ["Sakubva", "Dangamvura", "Nyanga", "Doramutukwa"] },
  { name: "Mashonaland West",    assemblies: ["Kadoma", "Norton", "Chegutu", "Zvimba", "Mapinga"] },
  { name: "Mashonaland East",    assemblies: ["Chihota", "Murehwa"] }
];
