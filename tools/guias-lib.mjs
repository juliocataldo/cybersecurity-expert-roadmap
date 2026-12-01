// Menu "Expert Guides" no cabeçalho dos quatro sites (Cyber, DevSecOps, SRE e IA): troca de guia com um clique, de qualquer página.
// Entra em toda página pelo aplicarSeo() (seo-lib.mjs), que todos os geradores já chamam antes de gravar; para as
// páginas estáticas, rode node tools/seo.mjs. O bloco fica entre <!-- guias --> e <!-- /guias -->, no fim do <nav>.
export const GUIAS = [
  { id: 'cyber', dir: '', nome: 'CYBER', desc: 'Carreira em segurança: guia, trilhas, ferramentas e radar' },
  { id: 'devsecops', dir: 'devsecops/', nome: 'DEVSECOPS', desc: 'Segurança dentro do pipeline, do requisito ao deploy' },
  { id: 'sre', dir: 'sre/', nome: 'SRE', desc: 'Observabilidade e confiabilidade em produção' },
  { id: 'ia', dir: 'ia/', nome: 'IA', desc: 'Curso de IA e agentes, aula a aula' },
];

const RE_BLOCO = /[ \t]*<!-- guias -->[\s\S]*?<!-- \/guias -->\r?\n?/;
// link solto que o IA e o DevSecOps tinham antes do menu
const RE_ANTIGO = /[ \t]*<a href="\.\.\/">Cyber Expert Guide<\/a>\r?\n/;

/** Guia a que a página pertence, pelo caminho relativo à raiz do site. */
export const guiaDe = caminho => GUIAS.find(g => g.dir && caminho.startsWith(g.dir))?.id || 'cyber';

/** HTML do menu para a página `caminho` (a 404 usa caminhos absolutos: ela é servida em qualquer endereço). */
export function menuGuias(caminho) {
  const raiz = caminho === '404.html' ? '/' : caminho.includes('/') ? '../' : '';
  const atual = guiaDe(caminho);
  const itens = GUIAS.map(g => `        <a href="${raiz}${g.dir}"${g.id === atual ? ' aria-current="true"' : ''}><b>${g.nome}<span>/</span>EXPERT GUIDE</b><small>${g.id === atual ? 'Você está aqui · ' : ''}${g.desc}</small></a>`);
  return ['    <!-- guias -->', '    <details class="nav-group nav-guias">', '      <summary>Expert Guides</summary>', '      <div class="nav-menu">', ...itens, '      </div>', '    </details>', '    <!-- /guias -->', ''].join('\n');
}

/** Insere (ou atualiza) o menu no fim do <nav> do cabeçalho. Página sem cabeçalho do site fica como está. */
export function aplicarGuias(html, caminho) {
  const limpo = html.replace(RE_BLOCO, '').replace(RE_ANTIGO, '');
  const h = limpo.search(/<header class="site">/);
  if (h < 0) return limpo;
  const fim = limpo.indexOf('</nav>', h);
  if (fim < 0 || fim > limpo.indexOf('</header>', h)) return limpo;
  const ini = limpo.lastIndexOf('\n', fim) + 1; // começo da linha do </nav>
  return limpo.slice(0, ini) + menuGuias(caminho) + limpo.slice(ini);
}
