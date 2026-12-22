import assert from 'node:assert/strict';
import { test } from 'node:test';
import { detectPlatform, formatSize, pickAssets } from '../src/scripts/platform.mjs';

const UA = {
  windows: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  mac: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15',
  linux: 'Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0',
  linuxArm: 'Mozilla/5.0 (X11; Linux aarch64; rv:140.0) Gecko/20100101 Firefox/140.0',
  android: 'Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 Mobile Safari/537.36',
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)',
  chromeOs: 'Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36',
};

test('detecta o sistema pelo user agent', () => {
  assert.equal(detectPlatform({ userAgent: UA.windows }), 'windows');
  assert.equal(detectPlatform({ userAgent: UA.mac }), 'mac');
  assert.equal(detectPlatform({ userAgent: UA.linux }), 'linux-x64');
  assert.equal(detectPlatform({ userAgent: UA.linuxArm }), 'linux-arm64');
  assert.equal(detectPlatform({ userAgent: UA.chromeOs }), null);
  assert.equal(detectPlatform({}), null);
});

test('celular e tablet não recebem instalador', () => {
  assert.equal(detectPlatform({ userAgent: UA.android }), 'mobile');
  assert.equal(detectPlatform({ userAgent: UA.iphone }), 'mobile');
  assert.equal(detectPlatform({ userAgent: UA.mac, maxTouchPoints: 5 }), 'mobile');
});

test('userAgentData: arquitetura separa o Mac Intel e o Linux ARM', () => {
  const mac = { userAgent: UA.mac, platform: 'macOS' };
  assert.equal(detectPlatform({ ...mac, architecture: 'x86' }), 'mac-intel');
  assert.equal(detectPlatform({ ...mac, architecture: 'arm' }), 'mac');
  assert.equal(
    detectPlatform({ userAgent: UA.linux, platform: 'Linux', architecture: 'arm' }),
    'linux-arm64',
  );
});

const base = 'https://github.com/Felipe-Alcantara/Felixo-AI-Core/releases/download/v9/';
const asset = (name, extra = {}) => ({
  name,
  size: 219859208,
  browser_download_url: base + name,
  digest: `sha256:${'a'.repeat(64)}`,
  ...extra,
});

test('escolhe o instalador de cada sistema e ignora os outros arquivos', () => {
  const found = pickAssets({
    assets: [
      asset('Felixo-AI-Core-9-win-x64.exe.blockmap'),
      asset('Felixo-AI-Core-9-win-x64.exe'),
      asset('Felixo-AI-Core-9-mac-arm64.zip'),
      asset('Felixo-AI-Core-9-mac-arm64.dmg'),
      asset('Felixo-AI-Core-9-linux-x86_64.AppImage'),
      asset('Felixo-AI-Core-9-linux-arm64.AppImage'),
      asset('Felixo-AI-Core-9-linux-amd64.deb'),
      asset('latest.yml'),
    ],
  });
  assert.deepEqual(
    Object.fromEntries(Object.entries(found).map(([key, value]) => [key, value.name])),
    {
      windows: 'Felixo-AI-Core-9-win-x64.exe',
      mac: 'Felixo-AI-Core-9-mac-arm64.dmg',
      'linux-x64': 'Felixo-AI-Core-9-linux-x86_64.AppImage',
      'linux-arm64': 'Felixo-AI-Core-9-linux-arm64.AppImage',
      'linux-deb': 'Felixo-AI-Core-9-linux-amd64.deb',
    },
  );
  assert.equal(found.windows.sha256, 'a'.repeat(64));
});

test('recusa link de fora do repositório e aguenta resposta estranha', () => {
  const name = 'Felixo-AI-Core-9-win-x64.exe';
  const evil = asset(name, { browser_download_url: `javascript:alert(1)//${name}` });
  assert.deepEqual(pickAssets({ assets: [evil] }), {});
  assert.deepEqual(pickAssets({ message: 'API rate limit exceeded' }), {});
  assert.deepEqual(pickAssets(null), {});
  assert.equal(pickAssets({ assets: [asset(name, { digest: 'x' })] }).windows.sha256, '');
});

test('tamanho em MB', () => {
  assert.equal(formatSize(219859208, 'en'), '220\u00a0MB');
  assert.equal(formatSize(undefined, 'en'), '');
});
