// Después del build: cada página también abre como /pagina.html (y la home como /index.html).
// Google las toma como copias, así que se redirigen (301) a la dirección limpia.
// La "!" fuerza la regla aunque el archivo exista. www, http y la barra final ya los redirige Netlify.
import fs from 'fs';
import path from 'path';

const out = 'out';
const reglas = [];
const recorrer = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== '_next' && e.name !== 'media') recorrer(f); return; }
    if (!e.name.endsWith('.html') || e.name === '404.html') return;
    const url = '/' + path.relative(out, f).replace(/\\/g, '/');
    reglas.push(`${url} ${url === '/index.html' ? '/' : url.replace(/\.html$/, '')} 301!`);
});
recorrer(out);
fs.writeFileSync(path.join(out, '_redirects'), reglas.join('\n') + '\n');
console.log(`_redirects: ${reglas.length} reglas`);
