import { createInterface } from 'node:readline';
import { getCommands } from './command.js';
import { State } from './state.js';
import { PokeAPI } from './pokeapi.js';

export const cleanInput = (input: string): string[] => {
  if (!input.trim().length) return [];
  return input.trim().toLowerCase().split(/\s+/);
};

export const initState = (): State => {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: 'Pokedex > ',
  });

  const commands = getCommands();

  return {
    rlInterface: rl,
    commands,
    pokeAPI: new PokeAPI(300_000),
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokedex: {},
  };
};
