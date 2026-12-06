import { createServer } from 'node:http';
import { checkStatusContract } from './kontrak.mjs';
import { createApp } from './latihan.mjs';

checkStatusContract('Latihan Express', () => createServer(createApp()));
