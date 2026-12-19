export class PokeAPI {
  private static readonly baseURL = 'https://pokeapi.co/api/v2';
  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = `${PokeAPI.baseURL}/location-area`;
    const resp = await fetch(pageURL ?? url);
    if (!resp.ok) {
      throw new Error(`Response failed with ${resp.status}`);
    }
    return resp.json();
  }

  async fetchLocation(locationName: string): Promise<Location> {
    //implement this
    return {};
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
