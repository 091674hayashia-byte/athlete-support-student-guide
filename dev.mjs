import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const html = await readFile(new URL('./src/page.html', import.meta.url));
createServer((_, res) => { res.writeHead(200, {'content-type':'text/html; charset=UTF-8'}); res.end(html); }).listen(4173, () => console.log('http://localhost:4173'));
