import { Cache } from './pokecache.js';

export class PokeAPI {
  private static readonly baseURL = 'https://pokeapi.co/api/v2';
  private readonly cache: Cache;
  constructor(private interval: number) {
    this.cache = new Cache(interval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    const cachedValue = this.cache.get<ShallowLocations>(url);
    if (cachedValue) {
      console.log('SERVED FROM THE CACHE');
      return cachedValue;
    }
    const resp = await fetch(url);
    if (!resp.ok) {
      throw new Error(`Response failed with ${resp.status}`);
    }
    const locations = (await resp.json()) as ShallowLocations;
    this.cache.add(url, locations);
    return locations;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    //implement this
    return {};
  }

  closeCache() {
    this.cache.stopReadLoop();
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  // add properties here
};
