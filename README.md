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
- Download: o build grava no HTML os arquivos da última release (links, tamanho e
  SHA-256), que valem sem JavaScript e com a API do GitHub fora; o deploy roda
  também uma vez por dia para acompanhar versões novas. Com JavaScript,
  `src/scripts/download.mjs` atualiza pela API e destaca o sistema de quem abriu.
- Downloads por sistema: a contagem que o GitHub guarda por arquivo (inclui as
  atualizações automáticas do app no Windows e no AppImage). A página não tem
  rastreador.

  ```bash
  gh api repos/Felipe-Alcantara/Felixo-AI-Core/releases --paginate \
    --jq '.[].assets[] | select(.name | test("\\.(exe|dmg|AppImage|deb)$")) | "\(.name | sub("^.*-(?<s>win|mac|linux)-.*$"; "\(.s)")) \(.download_count)"' \
    | awk '{ total[$1] += $2 } END { for (s in total) print s, total[s] }'
  ```
- Primeira abertura: passos e capturas `aviso-*.png` conferidos em máquinas limpas
  (v0.1.701, macOS 15 e 26, Windows 11 e Server 2025). Se a assinatura do app mudar,
  o aviso muda: teste de novo antes de mexer no texto.
- Capturas: `src/assets/`, tiradas do app instalado com um perfil de demonstração.

Licença MIT.
