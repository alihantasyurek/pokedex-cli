import { State } from './state.js';

export async function commandMapb(state: State) {
  if (!state.prevLocationsURL) {
    return console.log("You're on the first page");
  }
  const resp = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
  state.nextLocationsURL = resp.next;
  state.prevLocationsURL = resp.previous;
  resp.results.forEach((res) => {
    console.log(res.name);
  });
}
