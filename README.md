# Página do Felixo AI Core

Fonte de <https://aicore.felixo.com.br>. Astro e Tailwind 4, estática, publicada no
GitHub Pages por `.github/workflows/deploy.yml`.

```bash
npm ci
npm run dev
npm test          # detecção de sistema e escolha do instalador
npm run build
npm run check:links              # links internos do dist/
npm run check:links -- --external  # e os de fora
```

- Textos: `src/i18n/pt.mjs` e `src/i18n/en.mjs`. Toda afirmação sobre o app precisa
  ter apoio no README ou no Guia do Usuário do
  [Felixo AI Core](https://github.com/Felipe-Alcantara/Felixo-AI-Core).
- Download: os botões apontam para `releases/latest`; com JavaScript,
  `src/scripts/download.mjs` troca pelo arquivo do sistema de quem abriu.
- Capturas: `src/assets/`, tiradas do app instalado com um perfil de demonstração.

Licença MIT.
