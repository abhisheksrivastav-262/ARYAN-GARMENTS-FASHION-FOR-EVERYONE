import { cp, mkdir, rm, copyFile } from 'node:fs/promises';

const output = new URL('./dist/', import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await Promise.all([
  copyFile(new URL('./index.html', import.meta.url), new URL('./index.html', output)),
  copyFile(new URL('./styles.css', import.meta.url), new URL('./styles.css', output)),
  copyFile(new URL('./app.js', import.meta.url), new URL('./app.js', output)),
  cp(new URL('./public/images/', import.meta.url), new URL('./images/', output), { recursive: true }),
]);
console.log('Static site built in dist/');
