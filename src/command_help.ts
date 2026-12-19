import { State } from './state.js';

export async function commandHelp(state: State) {
  console.log('Welcome to the Pokedex!');
  console.log('Usage:\n\n');
  for (const value of Object.values(state.commands)) {
    console.log(`${value.name}: ${value.description}`);
  }
}
