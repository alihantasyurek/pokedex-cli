import { State } from './state.js';

export async function commandMap(state: State) {
  const resp = await state.pokeAPI.fetchLocations(
    state.nextLocationsURL ?? undefined,
  );
  state.nextLocationsURL = resp.next;
  state.prevLocationsURL = resp.previous;
  resp.results.forEach((res) => {
    console.log(res.name);
  });
}
