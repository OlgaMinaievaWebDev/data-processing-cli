import os from 'node:os';
import startRepl from './repl.js';

let currentDirectory = os.homedir();
console.log('Welcome to Data Processing CLI!');
console.log(`You are currently in ${currentDirectory}`);

startRepl(currentDirectory)