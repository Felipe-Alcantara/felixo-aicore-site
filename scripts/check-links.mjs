// Confere o HTML gerado: todo link, imagem e âncora interna precisa existir em dist/.
// Com --external, também consulta os endereços de fora.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const site = 'https://aicore.felixo.com.br';
const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const broken = [];
const external = new Set();
let checked = 0;

function fileFor(path) {
  const target = join(dist, decodeURIComponent(path));
  if (!existsSync(target)) return null;
  return statSync(target).isDirectory() ? join(target, 'index.html') : target;
}

for (const page of pages) {
  const html = readFileSync(join(dist, page), 'utf8');
  const route = `/${page.replaceAll('\\', '/').replace(/index\.html$/, '')}`;
  const urls = [...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
  for (const [, set] of html.matchAll(/\ssrcset="([^"]*)"/g)) {
    urls.push(...set.split(',').map((part) => part.trim().split(' ')[0]));
  }
  for (const [, url] of html.matchAll(/<meta property="og:(?:image|url)" content="([^"]*)"/g)) {
    urls.push(url);
  }
  for (const raw of urls) {
    checked += 1;
    const url = new URL(raw.replaceAll('&amp;', '&'), site + route);
    if (url.origin !== site) {
      external.add(url.href);
      continue;
    }
    const file = fileFor(url.pathname);
    if (!file || !existsSync(file)) broken.push(`${page}: ${raw}`);
    else if (url.hash && !readFileSync(file, 'utf8').includes(`id="${url.hash.slice(1)}"`)) {
      broken.push(`${page}: âncora ${raw}`);
    }
  }
}

if (process.argv.includes('--external')) {
  for (const href of external) {
    // Sem prazo, um servidor que não responde trava a conferência.
    const response = await fetch(href, { signal: AbortSignal.timeout(15000) }).catch((error) => error);
    const status = response.status ?? response.message;
    // Os instaladores têm centenas de MB: só o status interessa.
    await response.body?.cancel();
    console.log(status, href);
    if (status !== 200) broken.push(`externo ${status}: ${href}`);
  }
}

console.log(
  `${pages.length} páginas, ${checked} referências, ${external.size} endereços de fora, ${broken.length} quebradas`,
);
if (!pages.length || broken.length) {
  console.error(broken.join('\n'));
  process.exit(1);
}
