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

    if (cachedValue) return cachedValue;

    const resp = await fetch(url);
    if (!resp.ok) {
      throw new Error(`Response failed with ${resp.status}`);
    }
    const shallowLocations: ShallowLocations = await resp.json();
    this.cache.add(url, shallowLocations);
    return shallowLocations;
  }

  // TODO: location types
  async fetchLocation(locationName: string): Promise<Location> {
    const cachedValue = this.cache.get<Location>(locationName);

    if (cachedValue) return cachedValue;

    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const resp = await fetch(url);
    if (!resp.ok) {
      throw new Error(`Response failed with ${resp.status}`);
    }
    const location: Location = await resp.json();
    this.cache.add(url, location);

    return location;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const cachedValue = this.cache.get<Pokemon>(pokemonName);
    if (cachedValue) return cachedValue;
    const resp = await fetch(`${PokeAPI.baseURL}/pokemon/${pokemonName}`);
    if (!resp.ok) {
      throw new Error(`Response failed with ${resp.status}`);
    }
    const pokemon: Pokemon = await resp.json();
    this.cache.add(pokemonName, pokemon);
    return pokemon;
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

// TODO: LOCATION
export type Location = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: {
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: {
      rate: number;
      version: {
        name: string;
        url: string;
      };
    };
  }[];
  location: {
    name: string;
    url: string;
  };
  names: {
    name: string;
    language: {
      name: string;
      url: string;
    };
  }[];
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: {
      version: {
        name: string;
        url: string;
      };
      max_chance: number;
      encounter_details: {
        min_level: number;
        max_level: number;
        chance?: number;
        method?: {
          name: string;
          url: string;
        };
        condition_values: {
          name: string;
          url: string;
        }[];
        pokemon_details: {
          min_perfect_ivs?: number | null;
          always_shiny?: boolean;
          never_shiny?: boolean;
          is_alpha?: boolean;
        } | null;
      }[];
    }[];
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  abilities: Array<{
    is_hidden: boolean;
    slot: number;
    ability: {
      name: string;
      url: string;
    };
  }>;
  past_abilities: Array<{
    generation: {
      name: string;
      url: string;
    };
    abilities: Array<{
      is_hidden: boolean;
      slot: number;
      ability: any;
    }>;
  }>;
  forms: Array<{
    name: string;
    url: string;
  }>;
  game_indices: Array<{
    game_index: number;
    version: {
      name: string;
      url: string;
    };
  }>;
  held_items: Array<any>;
  location_area_encounters: string;
  moves: Array<{
    move: {
      name: string;
      url: string;
    };
    version_group_details: Array<{
      level_learned_at: number;
      version_group: {
        name: string;
        url: string;
      };
      move_learn_method: {
        name: string;
        url: string;
      };
      order?: number;
      enhancement_level?: number;
    }>;
  }>;
  species: {
    name: string;
    url: string;
  };
  sprites: {
    other: {
      home: {
        front_shiny: string;
        front_female: any;
        front_default: string;
        front_shiny_female: any;
      };
      showdown: {
        back_shiny: string;
        back_female: any;
        front_shiny: string;
        back_default: string;
        front_female: any;
        front_default: string;
        back_shiny_female: any;
        front_shiny_female: any;
      };
      dream_world: {
        front_female: any;
        front_default: string;
      };
      'official-artwork': {
        versions: {
          'generation-i': {
            'red-and-blue': {
              front_default: string;
            };
            'red-and-green': {
              front_default: string;
            };
          };
          'generation-ii': {
            'gold-and-silver': {
              front_default: any;
            };
          };
        };
        front_shiny: string;
        front_default: string;
      };
    };
    versions: {
      'generation-i': {
        yellow: {
          back_gbc: string;
          back_gray: string;
          front_gbc: string;
          front_gray: string;
          back_default: string;
          front_default: string;
          back_transparent: string;
          front_transparent: string;
          back_transparent_gray: string;
          front_transparent_gray: string;
        };
        'red-blue': {
          back_gray: string;
          front_gray: string;
          back_default: string;
          front_default: string;
          back_transparent: string;
          front_transparent: string;
          back_transparent_gray: string;
          front_transparent_gray: string;
        };
        'red-green-japan': {
          back_gray: string;
          front_gray: string;
          back_default: string;
          front_default: string;
        };
      };
      'generation-v': {
        icons: {
          animated: {
            front_default: string;
          };
          front_default: string;
        };
        'black-white': {
          animated: {
            back_shiny: string;
            back_female: any;
            front_shiny: string;
            back_default: string;
            front_female: any;
            front_default: string;
            back_shiny_female: any;
            front_shiny_female: any;
          };
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
      };
      'generation-ii': {
        gold: {
          back_shiny: string;
          front_shiny: string;
          back_default: string;
          front_default: string;
          back_transparent: string;
          front_transparent: string;
          back_shiny_transparent: string;
          front_shiny_transparent: string;
        };
        silver: {
          back_shiny: string;
          front_shiny: string;
          back_default: string;
          front_default: string;
          back_transparent: string;
          front_transparent: string;
          back_shiny_transparent: string;
          front_shiny_transparent: string;
        };
        crystal: {
          animated: {
            front_shiny: string;
            front_default: string;
          };
          back_shiny: string;
          front_shiny: string;
          back_default: string;
          front_default: string;
          back_transparent: string;
          front_transparent: string;
          back_shiny_transparent: string;
          front_shiny_transparent: string;
        };
      };
      'generation-iv': {
        icons: {
          front_default: string;
        };
        platinum: {
          animated: {
            front_shiny: string;
            front_female: any;
            front_default: string;
            front_shiny_female: any;
          };
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
        'diamond-pearl': {
          animated: {
            front_shiny: string;
            front_female: any;
            front_default: string;
            front_shiny_female: any;
          };
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
        'heartgold-soulsilver': {
          animated: {
            front_shiny: string;
            front_female: any;
            front_default: string;
            front_shiny_female: any;
          };
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
      };
      'generation-ix': {
        champions: {
          icons: {
            front_shiny: any;
            front_default: any;
          };
          back_shiny: any;
          back_female: any;
          front_shiny: any;
          back_default: any;
          front_female: any;
          front_default: any;
          back_shiny_female: any;
          front_shiny_female: any;
        };
        'legends-za': {
          icons: {
            front_shiny: string;
            front_female: any;
            front_default: string;
            front_shiny_female: any;
          };
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
        'scarlet-violet': {
          icons: {
            front_female: any;
            front_default: string;
          };
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
      };
      'generation-vi': {
        'x-y': {
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
        icons: {
          front_female: any;
          front_default: string;
        };
        'omega-ruby-alpha-sapphire': {
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
      };
      'generation-iii': {
        icons: {
          front_default: string;
        };
        emerald: {
          animated: {
            back_shiny: string;
            front_shiny: string;
            back_default: string;
            front_default: string;
          };
          back_shiny: string;
          front_shiny: string;
          back_default: string;
          front_default: string;
        };
        'ruby-sapphire': {
          back_shiny: string;
          front_shiny: string;
          back_default: string;
          front_default: string;
        };
        'firered-leafgreen': {
          back_shiny: string;
          front_shiny: string;
          back_default: string;
          front_default: string;
        };
      };
      'generation-vii': {
        icons: {
          front_female: any;
          front_default: string;
        };
        'ultra-sun-ultra-moon': {
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
        'lets-go-pikachu-lets-go-eevee': {
          icons: {
            front_default: string;
          };
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
      };
      'generation-viii': {
        'sword-shield': {
          icons: {
            front_female: any;
            front_default: string;
          };
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
        'legends-arceus': {
          icons: {
            front_shiny: any;
            front_female: any;
            front_default: any;
            front_shiny_female: any;
          };
          back_shiny: any;
          back_female: any;
          front_shiny: any;
          back_default: any;
          front_female: any;
          front_default: any;
          back_shiny_female: any;
          front_shiny_female: any;
        };
        'brilliant-diamond-shining-pearl': {
          icons: {
            front_default: string;
          };
          back_shiny: string;
          back_female: any;
          front_shiny: string;
          back_default: string;
          front_female: any;
          front_default: string;
          back_shiny_female: any;
          front_shiny_female: any;
        };
      };
    };
    back_shiny: string;
    back_female: any;
    front_shiny: string;
    back_default: string;
    front_female: any;
    front_default: string;
    back_shiny_female: any;
    front_shiny_female: any;
  };
  cries: {
    latest: string;
    legacy: string;
  };
  stats: Array<{
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }>;
  past_stats: Array<{
    generation: {
      name: string;
      url: string;
    };
    stats: Array<{
      base_stat: number;
      effort: number;
      stat: {
        name: string;
        url: string;
      };
    }>;
  }>;
  types: Array<{
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }>;
  past_types: Array<any>;
};
