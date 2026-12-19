import { createInterface } from 'node:readline';
import { getCommands } from './command.js';
import { State } from './state.js';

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

  return { rlInterface: rl, commands };
};
