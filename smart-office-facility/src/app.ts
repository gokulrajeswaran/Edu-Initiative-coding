import { FacilityControlCenter } from './services/FacilityControlCenter';
import { CommandProcessor } from './commands/CommandProcessor';
import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const facility = FacilityControlCenter.getInstance();
const processor = new CommandProcessor(facility);

console.log('🏢 Smart Office Facility Manager');
console.log('Type help for commands.');

function prompt() {
  rl.question('> ', (line: string) => {
    if (line.trim() === 'exit') {
      rl.close();
      return;
    }
    processor.process(line.trim());
    prompt();
  });
}

prompt();
