import type { Festival, Period, Story } from "../types/content";
export const developerContact = {
  name: "Geethesh",
  url: "https://geethesh-kulal.web.app/",
};
export const temple = {
  name: "Sri Divya Kshetra Temple",
  shortName: "Sri Divya Kshetra",
  timezone: "Asia/Kolkata",
  region: "South India",
  address: "Address awaiting confirmation",
  contact: "Contact details awaiting confirmation",
  mapUrl: "",
  social: [] as { name: string; url: string }[],
  travel: "Travel routes will be added once the location is confirmed.",
  dress:
    "Choose comfortable, modest clothing. Local footwear and entry guidance will be confirmed before opening.",
};
export const nav = [
  ["Home", "home"],
  ["About", "about"],
  ["Darshan", "darshan"],
  ["Sevas", "sevas"],
  ["Festivals", "festivals"],
  ["Gallery", "gallery"],
  ["Contact", "contact"],
] as const;
export const periods: Period[] = [
  { name: "Morning Darshan", start: "06:00", end: "11:00" },
  { name: "Afternoon Darshan", start: "12:00", end: "13:30" },
  { name: "Evening Darshan", start: "16:00", end: "20:00" },
  { name: "Special Pooja", start: "18:00", end: "18:30" },
];
export const heritage = [
  [
    "History",
    "A space for verified accounts of the temple’s founding and the people who cared for it.",
  ],
  [
    "Architecture",
    "A future study of its gateways, carved stone and the spaces between them.",
  ],
  [
    "Spiritual life",
    "Resident caretakers can introduce the observances particular to this temple here.",
  ],
  [
    "Living traditions",
    "A place for community voices, music, seasonal gatherings and shared memories.",
  ],
];
export const sevas: Story[] = [
  {
    title: "Archana",
    text: "A personal moment of prayer and floral offering.",
    image: "flowers",
  },
  {
    title: "Abhishekam",
    text: "An enquiry about the ceremonial bathing offering.",
    image: "stone",
  },
  {
    title: "Maha Pooja",
    text: "Come together for a collective offering of devotion.",
    image: "lamp",
  },
  {
    title: "Annadanam",
    text: "Support the sharing of a nourishing community meal.",
    image: "rangoli",
  },
  {
    title: "Special Seva",
    text: "Ask about an offering for a meaningful occasion.",
    image: "dawn",
  },
];
export const festivals: Festival[] = [
  {
    title: "Courtyard of Lamps",
    date: "2027-01-16T18:00:00+05:30",
    text: "An illustrative evening of lamplight and quiet gathering.",
    image: "lamp",
  },
  {
    title: "A Festival of Flowers",
    date: "2027-03-20T07:00:00+05:30",
    text: "A sample celebration of petals, colour and community.",
    image: "flowers",
  },
  {
    title: "Patterns of Light",
    date: "2027-10-23T17:00:00+05:30",
    text: "A demonstration programme inspired by rangoli and light.",
    image: "rangoli",
  },
];
export const gallery = [
  ["dawn", "The morning tower", "Sunlight on the carved tower at Thanjavur"],
  ["lamp", "Brass & flame", "A traditional brass lamp glowing in the light"],
  [
    "flowers",
    "A floral mosaic",
    "Flower petals arranged in a circular pookalam",
  ],
  ["stone", "The stone courtyard", "Carved gateway and open temple courtyard"],
  ["rangoli", "Festival colours", "A decorated rangoli with a diya lamp"],
  [
    "dusk",
    "Between light and shadow",
    "Temple silhouette against a clouded dawn sky",
  ],
] as const;
