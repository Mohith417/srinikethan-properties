export const PROPERTY = { lat: 13.2457778, lng: 77.5909992 };

export type Landmark = {
  slug: string;
  name: string;
  place: string;
  image: string;
  imageNote?: string;
  lat?: number;
  lng?: number;
  roadKm?: number;
  minutes?: number;
  straightKm?: number;
  approx?: boolean;
};

// Road distances from Google Maps Directions. straightKm is labelled
// separately and only used where no road figure is verified.
export const landmarks: Landmark[] = [
  { slug: "airport", name: "Kempegowda International Airport", place: "Devanahalli", image: "/landmarks/airport.jpg", imageNote: "KIA terminal", straightKm: 13.6, minutes: 28 },
  { slug: "amity", name: "Amity University Bengaluru", place: "NH-207, opposite DC Office, Devanahalli", image: "/landmarks/amity-university.jpg", lat: 13.2777, lng: 77.6188, roadKm: 5.9, minutes: 10 },
  { slug: "dc-office", name: "Deputy Commissioner's Office", place: "District Office Complex, Beerasandra, Devanahalli Taluk", image: "/landmarks/dc-office.jpg", lat: 13.2809, lng: 77.6228, roadKm: 6.9, minutes: 13 },
  { slug: "ivc-road", name: "IVC Road", place: "IVC Rd, Devanahalli, 562110", image: "/landmarks/ivc-road.avif", lat: 13.2314, lng: 77.6586, roadKm: 3, minutes: 6 },
  { slug: "foxconn", name: "Foxconn campus", place: "KIADB ITIR Plot 133, INDL PARK, Devanahalli, 562164", image: "/landmarks/foxconn.jpg", lat: 13.2988, lng: 77.6142, roadKm: 12.6, minutes: 22 },
  { slug: "presidency", name: "Presidency University", place: "Rajanakunte, Yelahanka", image: "/landmarks/presidency-university.jpg", lat: 13.16935, lng: 77.53493, roadKm: 19.0, minutes: 33 },
  { slug: "chanakya", name: "Chanakya University", place: "Haraluru Village, near Kempegowda International Airport, Devanahalli Taluk", image: "/landmarks/about-chanakya.png", lat: 13.22465, lng: 77.75783, roadKm: 20, approx: true },
];

export const localities = [
  "Devanahalli",
  "IVC Road",
  "Doddaballapura",
  "Yelahanka",
  "Airport corridor",
];
