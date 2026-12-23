/** Places on the homepage globe. */
export interface Place {
  /** Name shown on the globe. */
  name: string;
  lat: number;
  lon: number;
  /** Which side of its marker the name sits on. */
  side: 'left' | 'right';
}

export interface Destination extends Place {
  /** Country name in the Natural Earth map, used by research/globe-land.mjs to cut out its shape. */
  atlas: string;
  /** true: named by the client or in a buyer quote. false: a stand-in, a common market for Indian food, still to be checked. */
  confirmed: boolean;
}

export const home: Place = { name: 'Mumbai', lat: 18.95, lon: 72.84, side: 'right' };

/**
 * BEFORE LAUNCH: replace every `confirmed: false` line with the client's real export list,
 * then run research/globe-land.mjs again to redraw the shapes.
 * When two names would overlap on screen, the one higher in this list is shown.
 */
export const destinations: Destination[] = [
  { name: 'Australia', atlas: 'Australia', lat: -32.05, lon: 115.74, side: 'left', confirmed: true },
  { name: 'Chile', atlas: 'Chile', lat: -33.05, lon: -71.62, side: 'left', confirmed: true },
  { name: 'UAE', atlas: 'United Arab Emirates', lat: 25.2, lon: 55.27, side: 'right', confirmed: false },
  { name: 'USA', atlas: 'United States of America', lat: 40.7, lon: -74.0, side: 'right', confirmed: false },
  { name: 'UK', atlas: 'United Kingdom', lat: 51.5, lon: -0.1, side: 'left', confirmed: false },
  { name: 'Canada', atlas: 'Canada', lat: 49.28, lon: -123.1, side: 'left', confirmed: false },
  { name: 'Singapore', atlas: 'Singapore', lat: 1.3, lon: 103.8, side: 'right', confirmed: false },
  { name: 'South Africa', atlas: 'South Africa', lat: -29.9, lon: 31.0, side: 'right', confirmed: false },
  { name: 'Germany', atlas: 'Germany', lat: 53.55, lon: 10.0, side: 'right', confirmed: false },
  { name: 'Saudi Arabia', atlas: 'Saudi Arabia', lat: 21.5, lon: 39.2, side: 'left', confirmed: false },
  { name: 'Japan', atlas: 'Japan', lat: 35.6, lon: 139.8, side: 'right', confirmed: false },
  { name: 'New Zealand', atlas: 'New Zealand', lat: -36.85, lon: 174.8, side: 'left', confirmed: false },
  { name: 'Kenya', atlas: 'Kenya', lat: -4.05, lon: 39.7, side: 'right', confirmed: false },
  { name: 'Sri Lanka', atlas: 'Sri Lanka', lat: 6.93, lon: 79.85, side: 'right', confirmed: false },
  { name: 'Malaysia', atlas: 'Malaysia', lat: 3.0, lon: 101.4, side: 'left', confirmed: false },
  { name: 'France', atlas: 'France', lat: 43.3, lon: 5.4, side: 'left', confirmed: false },
  { name: 'Mauritius', atlas: 'Mauritius', lat: -20.2, lon: 57.5, side: 'right', confirmed: false },
  { name: 'Oman', atlas: 'Oman', lat: 17.0, lon: 54.1, side: 'right', confirmed: false },
  { name: 'Kuwait', atlas: 'Kuwait', lat: 29.4, lon: 48.0, side: 'left', confirmed: false },
  { name: 'Qatar', atlas: 'Qatar', lat: 25.3, lon: 51.5, side: 'left', confirmed: false },
  { name: 'Fiji', atlas: 'Fiji', lat: -18.1, lon: 178.4, side: 'right', confirmed: false },
];
