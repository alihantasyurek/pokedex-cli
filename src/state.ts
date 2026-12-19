import { createInterface, type Interface } from 'readline';

export type State = {
  rlInterface: Interface;
  commands: Record<string, CLICommand>;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => void;
};
