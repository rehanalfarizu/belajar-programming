import { createServer } from 'node:http';
import { checkStatusContract } from './kontrak.mjs';
import { createNativeServer } from './native.mjs';
import { createExpressApp } from './express.mjs';

checkStatusContract('Node.js bawaan', createNativeServer);
checkStatusContract('Express', () => createServer(createExpressApp()));
