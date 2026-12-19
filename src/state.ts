import type { Interface } from 'readline';
import { PokeAPI } from './pokeapi.js';

export type State = {
  rlInterface: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => Promise<void>;
};
