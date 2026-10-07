import { MACHINES } from './src/data/machines.ts';
import fs from 'fs';

fs.writeFileSync('./src/data/machines.json', JSON.stringify(MACHINES, null, 2));
console.log('Successfully wrote machines.json');
