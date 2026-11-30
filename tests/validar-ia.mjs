// IA Expert Guide: o conteúdo de tools/ia/ é válido (formato, fontes, links entre aulas) e as páginas de ia/ estão em dia
// com ele. Também confere os dados sintéticos dos laboratórios. Se falhar: node tools/build-ia.mjs
// Uso: node tests/validar-ia.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { FONTES } from '../tools/ia/fontes.mjs';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const erros = [];
try { execFileSync(process.execPath, [RAIZ + 'tools/build-ia.mjs', '--check'], { stdio: 'pipe' }); }
catch (e) { erros.push(String(e.stderr || e.stdout || e.message).trim()); }

for (const [id, f] of Object.entries(FONTES)) if (!/^https:\/\/[^\s"<>]+$/.test(f.u) || !f.t || !f.d) erros.push(`fonte ${id}: precisa de t, d e URL https`);

// dados dos labs: JSON válido e só endereços de documentação (RFC 5737) e domínio .example, nada que pareça dado real
const dados = ['alertas.json', 'runbooks.json'].map(f => readFileSync(RAIZ + 'ia/dados/' + f, 'utf8'));
dados.forEach((d, i) => { try { JSON.parse(d); } catch { erros.push(`ia/dados: arquivo ${i} não é JSON válido`); } });
const casos = readFileSync(RAIZ + 'ia/dados/casos-teste.jsonl', 'utf8').trim().split(/\r?\n/);
casos.forEach((l, i) => { try { JSON.parse(l); } catch { erros.push(`casos-teste.jsonl linha ${i + 1}: JSON inválido`); } });
if (casos.length !== 50) erros.push(`casos-teste.jsonl deveria ter 50 casos (tem ${casos.length})`);
const tudo = dados.join('\n') + casos.join('\n');
for (const ip of tudo.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g) || []) if (!/^(192\.0\.2|198\.51\.100|203\.0\.113)\./.test(ip)) erros.push(`ia/dados: IP fora das faixas de documentação: ${ip}`);
for (const em of tudo.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g) || []) if (!/\.example$/.test(em)) erros.push(`ia/dados: e-mail fora de .example: ${em}`);
if (/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/.test(tudo)) erros.push('ia/dados: algo com formato de CPF');

if (erros.length) { console.error('FALHOU:\n- ' + erros.join('\n- ')); process.exit(1); }
console.log(`IA: páginas em dia, ${Object.keys(FONTES).length} fontes bem formadas, ${casos.length} casos de teste sintéticos`);
console.log('OK');
