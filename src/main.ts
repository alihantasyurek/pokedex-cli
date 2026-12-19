import { cleanInput, initState } from './repl.js';

function main() {
  const state = initState();
  const { rlInterface: rl, commands } = state;

  rl.prompt();
  rl.on('line', (line) => {
    const command = cleanInput(line).at(0);

    if (command) {
      if (Object.hasOwn(commands, command)) {
        commands[command].callback(state);
      } else {
        console.log('Unknown command');
      }
    }

    rl.prompt();
  });
}
main();
