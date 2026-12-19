import { State } from './state.js';

export async function commandExplore(state: State, ...userInput: string[]) {
  const locationName = userInput.at(0);

  if (!locationName) {
    return console.error('Invalid location name');
  }

  const location = await state.pokeAPI.fetchLocation(locationName);
  console.log(`Exploring ${locationName}`);
  console.log('Found Pokemon:');
  location.pokemon_encounters.forEach((p) => {
    console.log(` - ${p.pokemon.name}`);
  });
}
