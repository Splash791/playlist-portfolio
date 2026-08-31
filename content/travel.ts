export interface TravelEntry {
  slug: string;
  place: string;
  dateRange: string;
  coordinates?: [number, number];
  coverPhoto: string;
  story: string;
  photos?: string[];
}

export const travelEntries: TravelEntry[] = [
  {
    slug: "mock-kyoto",
    place: "[MOCK: Kyoto, Japan]",
    dateRange: "[MOCK: March 2025]",
    coordinates: [35.0116, 135.7681],
    coverPhoto: "",
    story:
      "[MOCK: A longer first-person story about this trip — the kind of paragraph Tyler will replace with something real: what the trip was for, one specific memory that stuck, and how it changed the way he thinks about travel. Replace with Tyler's real writing and photos.]",
  },
  {
    slug: "mock-lisbon",
    place: "[MOCK: Lisbon, Portugal]",
    dateRange: "[MOCK: August 2024]",
    coordinates: [38.7223, -9.1393],
    coverPhoto: "",
    story: "[MOCK: A short first-person story about this trip. Replace with Tyler's real writing and photos.]",
  },
  {
    slug: "mock-banff",
    place: "[MOCK: Banff, Canada]",
    dateRange: "[MOCK: July 2024]",
    coordinates: [51.1784, -115.5708],
    coverPhoto: "",
    story: "[MOCK: A short first-person story about this trip. Replace with Tyler's real writing and photos.]",
  },
];
