// Melhora os links que já funcionam sem JavaScript (o build grava os arquivos
// da última release). Se algo falhar aqui, eles continuam como estão.
import { API_URL, detectPlatform, formatSize, pickAssets } from './platform.mjs';

const $$ = (selector) => document.querySelectorAll(selector);
const show = (selector) => $$(selector).forEach((el) => (el.hidden = false));
const lang = document.documentElement.lang;

const copy = document.querySelector('[data-copy]');
copy?.addEventListener('click', async () => {
  const url = location.origin + location.pathname;
  try {
    await navigator.clipboard.writeText(url);
    copy.textContent = copy.dataset.copied;
  } catch {
    copy.textContent = url;
  }
});

const hints = navigator.userAgentData;
let architecture = '';
try {
  architecture =
    (await hints?.getHighEntropyValues(['architecture']))?.architecture ?? '';
} catch {
  // Navegador recusou a dica: seguimos só com o user agent.
}
const platform = detectPlatform({
  userAgent: navigator.userAgent,
  platform: hints?.platform,
  mobile: hints?.mobile,
  architecture,
  maxTouchPoints: navigator.maxTouchPoints,
});

const main = document.querySelector('[data-dl="auto"]');
if (platform === 'mobile') {
  show('[data-mobile]');
  main.hidden = true;
} else if (platform === 'mac-intel') {
  show('[data-mac-intel]');
  main.hidden = true;
} else if (platform) {
  main.textContent = JSON.parse(main.dataset.labels)[platform];
  // Arquivo gravado no build: o botão principal baixa mesmo com a API fora.
  main.href = document.querySelector(`[data-dl="${platform}"]`).href;
  const card = document.querySelector(`[data-card="${platform.split('-')[0]}"]`);
  card?.setAttribute('data-detected', '');
  card?.querySelector('[data-badge]')?.removeAttribute('hidden');
}

try {
  const response = await fetch(API_URL, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!response.ok) throw new Error(`GitHub respondeu ${response.status}`);
  const release = await response.json();
  const files = pickAssets(release);

  for (const link of $$('[data-dl]')) {
    const key = link.dataset.dl === 'auto' ? platform : link.dataset.dl;
    const file = files[key];
    if (file) link.href = file.url;
  }

  for (const [key, file] of Object.entries(files)) {
    const meta = document.querySelector(`[data-meta="${key}"]`);
    if (meta) {
      meta.textContent = `${formatSize(file.size, lang)} · ${file.name}`;
      meta.hidden = false;
    }
    const sha = document.querySelector(`[data-sha="${key}"]`);
    if (sha && file.sha256) {
      sha.querySelector('code').textContent = file.sha256;
      sha.hidden = false;
    }
  }

  const version = document.querySelector('[data-version]');
  if (version && release.tag_name && release.published_at) {
    version.textContent = version.dataset.template
      .replace('{version}', release.tag_name)
      .replace('{date}', new Date(release.published_at).toLocaleDateString(lang));
    version.hidden = false;
  }
} catch (error) {
  console.info('Sem a API do GitHub; os botões usam a release gravada no build.', error.message);
}
