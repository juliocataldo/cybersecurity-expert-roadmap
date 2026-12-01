// Menu Expert Guides: toda página com o cabeçalho do site tem exatamente um menu, em dia, marcando o guia certo, e os links
// dele apontam para os três guias. O menu entra pelo aplicarSeo() (validar-seo confere que os geradores o chamam).
// Se falhar: node tools/seo.mjs
// Uso: node tests/validar-guias.mjs
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { relative } from 'node:path';
import { paginas } from '../tools/bump-css.mjs';
import { menuGuias, GUIAS } from '../tools/guias-lib.mjs';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const erros = [];
let n = 0;
for (const u of paginas()) {
  const caminho = relative(RAIZ, fileURLToPath(u)).replace(/\\/g, '/');
  const s = readFileSync(u, 'utf8').replace(/\r\n/g, '\n');
  const cab = (s.match(/<header class="site">[\s\S]*?<\/header>/) || [''])[0];
  if (!cab) continue;
  const blocos = cab.match(/ *<!-- guias -->[\s\S]*?<!-- \/guias -->\n/g) || [];
  if (blocos.length !== 1) { erros.push(`${caminho}: ${blocos.length} menus Guias no cabeçalho`); continue; }
  if (blocos[0] !== menuGuias(caminho)) erros.push(`${caminho}: menu Guias desatualizado`);
  if (/<a href="\.\.\/">Cyber Expert Guide<\/a>/.test(cab)) erros.push(`${caminho}: ainda tem o link solto "Cyber Expert Guide"`);
  n++;
}
for (const g of GUIAS) if (!existsSync(RAIZ + g.dir + 'index.html')) erros.push(`guia ${g.id}: ${g.dir}index.html não existe`);
if (n < 100) erros.push(`poucas páginas com menu Guias (${n})`);

if (erros.length) { console.error('FALHOU:\n- ' + erros.slice(0, 30).join('\n- ')); process.exit(1); }
console.log(`Guias: menu em dia em ${n} páginas`);
console.log('OK');
