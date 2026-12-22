// Lógica pura do download: sem DOM, para o `node --test` cobrir.

export const REPO_URL = 'https://github.com/Felipe-Alcantara/Felixo-AI-Core';
export const LATEST_URL = `${REPO_URL}/releases/latest`;
export const API_URL =
  'https://api.github.com/repos/Felipe-Alcantara/Felixo-AI-Core/releases/latest';

// O nome do arquivo traz a versão: casa só pelo final.
export const FILES = {
  windows: /-win-x64\.exe$/,
  mac: /-mac-arm64\.dmg$/,
  'linux-x64': /-linux-x86_64\.AppImage$/,
  'linux-arm64': /-linux-arm64\.AppImage$/,
  'linux-deb': /-linux-amd64\.deb$/,
};

/**
 * @param {{ userAgent?: string, platform?: string, mobile?: boolean,
 *   architecture?: string, maxTouchPoints?: number }} info
 *   `platform`, `mobile` e `architecture` vêm de `navigator.userAgentData`.
 * @returns {'windows'|'mac'|'mac-intel'|'linux-x64'|'linux-arm64'|'mobile'|null}
 */
export function detectPlatform({
  userAgent = '',
  platform = '',
  mobile = false,
  architecture = '',
  maxTouchPoints = 0,
} = {}) {
  // Android também diz "Linux" e o iPad diz "Macintosh": celular vem antes.
  if (mobile || /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent)) return 'mobile';
  if (/Macintosh/.test(userAgent) && maxTouchPoints > 1) return 'mobile';
  if (/CrOS/.test(userAgent)) return null;

  const system = platform || userAgent;
  if (/Win/i.test(system)) return 'windows';
  // No Mac o user agent diz "Intel" até em chip Apple: só a arquitetura informada vale.
  if (/mac/i.test(system)) return architecture === 'x86' ? 'mac-intel' : 'mac';
  if (/Linux/i.test(system)) {
    return architecture === 'arm' || /aarch64|arm64/i.test(userAgent)
      ? 'linux-arm64'
      : 'linux-x64';
  }
  return null;
}

/** Só aceita arquivo do próprio repositório: a resposta da API vira `href`. */
export function pickAssets(release) {
  const found = {};
  const assets = Array.isArray(release?.assets) ? release.assets : [];
  for (const [key, pattern] of Object.entries(FILES)) {
    const asset = assets.find(
      (item) =>
        pattern.test(item?.name ?? '') &&
        String(item.browser_download_url).startsWith(`${REPO_URL}/releases/download/`),
    );
    if (!asset) continue;
    found[key] = {
      name: asset.name,
      url: asset.browser_download_url,
      size: asset.size,
      sha256: /^sha256:([0-9a-f]{64})$/.exec(asset.digest ?? '')?.[1] ?? '',
    };
  }
  return found;
}

export function formatSize(bytes, locale) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  // Espaço inseparável: "244 MB" não quebra no meio.
  return `${Math.round(bytes / 1e6).toLocaleString(locale)}\u00a0MB`;
}
