import * as Location from 'expo-location';

export type Spot = { lat: number; lng: number };

/** Middle of Bed-Stuy, used to center the map until we know where you are. */
export const DEFAULT_CENTER: Spot = { lat: 40.6872, lng: -73.9418 };

/**
 * Where you are right now, if you allow location. Only used to center the map
 * and show the "you are here" dot. It is never saved.
 */
export async function currentSpot(): Promise<Spot | null> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return null;
    const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    return { lat: pos.coords.latitude, lng: pos.coords.longitude };
  } catch {
    return null;
  }
}

/**
 * Privacy: requests never show an exact spot. This snaps a point to a grid about
 * 200 m wide and nudges it a little, so a pin shows the block, not the building.
 */
export function blur(spot: Spot): Spot {
  const grid = 0.002;
  const nudge = () => (Math.random() - 0.5) * grid;
  return {
    lat: Math.round(spot.lat / grid) * grid + nudge(),
    lng: Math.round(spot.lng / grid) * grid + nudge(),
  };
}

/**
 * Finds a place typed in words ("Near Fulton St, Bed-Stuy") with OpenStreetMap's
 * free Nominatim search. Returns null if nothing is found or there's no internet.
 */
export async function findPlace(words: string): Promise<Spot | null> {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(words)}`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) return null;
    const results = (await res.json()) as { lat: string; lon: string }[];
    return results[0] ? { lat: Number(results[0].lat), lng: Number(results[0].lon) } : null;
  } catch {
    return null;
  }
}

/**
 * Where to put a new request's pin: your current location if you allow it,
 * otherwise the area you typed. Always blurred.
 */
export async function requestSpot(area: string, neighborhood: string): Promise<Spot | null> {
  const here = await currentSpot();
  if (here) return blur(here);
  const typed = (area.replace(/^near\s+/i, '') + ', ' + neighborhood).trim();
  const found = (await findPlace(`${typed}, New York`)) ?? (await findPlace(`${neighborhood}, New York`));
  return found ? blur(found) : null;
}
