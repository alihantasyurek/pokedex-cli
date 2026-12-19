import { State } from './state.js';

export async function commandExit(state: State) {
  console.log('Closing the Pokedex... Goodbye!');
  const { rlInterface } = state;
  rlInterface.close();
  state.pokeAPI.closeCache();
  process.exit(0);
}
