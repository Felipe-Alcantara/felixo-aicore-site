// Cada frase sobre o app tem apoio no README ou no Guia do Usuário do Felixo AI Core.
export default {
  lang: 'pt-BR',
  ogLocale: 'pt_BR',
  path: '/',
  other: { path: '/en/', lang: 'en', label: 'English' },
  title: 'Felixo AI Core: agentes de IA num canvas',
  description:
    'Times de agentes de IA num canvas, com as contas de IA que você já tem. Grátis e de código aberto, para Windows, macOS e Linux.',
  ogImage: '/og.png',
  ogAlt: 'Felixo AI Core. Pare de trocar de IA. Comece a orquestrar.',
  skip: 'Pular para o conteúdo',
  nav: {
    label: 'Principal',
    download: 'Baixar',
    start: 'Como começar',
    firstRun: 'Primeira abertura',
    faq: 'Perguntas',
  },
  hero: {
    title: 'Pare de trocar de IA. Comece a orquestrar.',
    lead: 'Times de agentes de IA para qualquer área, começando por código e tarefas no Notion, num canvas, com as contas de IA que você já tem.',
    plain:
      'É um programa para o seu computador. Cada agente de IA vira um bloco numa tela, e você acompanha todos lado a lado.',
    download: 'Baixar',
    downloadFor: {
      windows: 'Baixar para Windows',
      mac: 'Baixar para Mac',
      'linux-x64': 'Baixar para Linux',
      'linux-arm64': 'Baixar para Linux (ARM64)',
    },
    others: 'Ver todos os sistemas',
    note: 'Grátis e de código aberto. Para Windows, macOS (chip Apple) e Linux.',
    mobile: 'Este programa é para computador. Abra esta página no computador para baixar.',
    copy: 'Copiar o link',
    copied: 'Link copiado',
    macIntel:
      'Este Mac parece ter processador Intel. Ainda não há versão para ele, só para Mac com chip Apple.',
    shotAlt:
      'Canvas do Felixo AI Core: uma nota com o pedido, três agentes (Claude, Gemini e Codex) trabalhando, o site que eles montaram e um cartaz.',
    pauseVideo: 'Pausar o vídeo',
    playVideo: 'Ver o vídeo',
  },
  shotNote: 'Telas do app real. O projeto e as respostas dos agentes são exemplos.',
  features: {
    title: 'O que dá para fazer',
    items: [
      [
        'Vários agentes ao mesmo tempo',
        'Cada agente trabalha no próprio bloco. Você acompanha todos na mesma tela.',
      ],
      [
        'Blocos que se conectam',
        'Ligue um agente a outro para eles saberem que trabalham juntos. Arquivos e notas guardam o que precisam saber.',
      ],
      [
        'As contas que você já tem',
        'O app não vende IA. Ele usa as ferramentas do Claude, do Codex, do Gemini e outras, com a sua conta.',
      ],
      [
        'Mais de uma conta',
        'Conta pessoal e de trabalho? Cada bloco usa a sua, sem sair de uma para entrar na outra.',
      ],
      [
        'Tarefas do Notion',
        'Veja suas tarefas do Notion no canvas e envie uma delas para um agente.',
      ],
      [
        'Avisos e limites',
        'Veja quais agentes terminaram ou esperam resposta, e quanto ainda sobra em cada conta.',
      ],
    ],
    note: 'Hoje o foco é código e tarefas no Notion. Módulos para outras áreas ainda não existem: são a direção do projeto.',
    noteLink: 'Ver o roadmap',
  },
  screens: {
    title: 'Por dentro do app',
    items: [
      {
        image: 'leitura',
        caption:
          'Leitura: a resposta do agente aparece como texto formatado, sem sair do app.',
        alt: 'Aba Leitura do Felixo AI Core com a resposta de um agente em texto formatado: três posts, para quarta, sexta e sábado.',
      },
      {
        image: 'agente',
        caption: 'Ao criar um agente, você escolhe a ferramenta de IA e a conta.',
        alt: 'Criação de agente no Felixo AI Core, com a lista de ferramentas aberta: Claude, Codex, Gemini, Antigravity e OpenCode.',
      },
    ],
    note: 'Telas do app real, com um projeto e respostas de exemplo.',
  },
  steps: {
    title: 'Como começar',
    items: [
      [
        'Baixe e instale',
        'Escolha o seu sistema. Na primeira vez o computador mostra um aviso, e explicamos o que fazer.',
      ],
      [
        'Entre na sua conta de IA',
        'Claude, ChatGPT (Codex) ou Google. O app instala as ferramentas oficiais que faltarem. O login é você quem faz.',
      ],
      [
        'Crie um agente',
        'Escolha a pasta onde ele vai trabalhar, clique em Agente e escreva o que precisa.',
      ],
    ],
  },
  needs: {
    title: 'Antes de baixar',
    items: [
      [
        'Uma conta de IA',
        'Pelo menos uma: Claude, ChatGPT (Codex) ou Google. O uso sai do plano ou dos créditos dessa conta.',
      ],
      [
        'Conta pessoal do Google?',
        'Desde 18/06/2026, o Google usa o Antigravity no lugar do Gemini CLI em contas pessoais. O app também abre o Antigravity.',
      ],
      [
        'Um destes sistemas',
        'Windows 10 ou 11 (64 bits), macOS 13 ou mais novo num Mac com chip Apple, ou Linux (x86-64 ou ARM64).',
      ],
      [
        'Seus dados',
        'O canvas e as notas ficam no seu computador. O que você escreve para um agente vai para a empresa de IA dele.',
      ],
    ],
  },
  download: {
    title: 'Baixar',
    version: 'Versão mais nova: {version}, de {date}.',
    badge: 'Seu computador',
    button: 'Baixar',
    sha: 'Conferir o arquivo (SHA-256)',
    all: 'Todas as versões no GitHub',
    changelog: 'O que mudou',
    cards: [
      {
        key: 'windows',
        name: 'Windows',
        text: 'Windows 10 ou 11, 64 bits.',
        files: [['windows', 'Instalador (.exe)']],
      },
      {
        key: 'mac',
        name: 'macOS',
        text: 'Mac com chip Apple (M1 ou mais novo) e macOS 13 ou mais novo. Ainda não há versão para Mac com Intel.',
        files: [['mac', 'Imagem de disco (.dmg)']],
      },
      {
        key: 'linux',
        name: 'Linux',
        text: 'Na dúvida, use o AppImage x86-64. O AppImage se atualiza sozinho; o .deb não.',
        files: [
          ['linux-x64', 'AppImage (x86-64)'],
          ['linux-arm64', 'AppImage (ARM64)'],
          ['linux-deb', 'Pacote .deb (Debian e Ubuntu, x86-64)'],
        ],
      },
    ],
  },
  firstRun: {
    title: 'Na primeira abertura',
    intro:
      'O Felixo AI Core ainda não tem a assinatura digital que a Apple e a Microsoft reconhecem. Por isso o computador avisa na primeira vez. Baixe somente por esta página ou pelo GitHub do projeto.',
    see: 'O que você vê:',
    source: 'Fonte:',
    systems: [
      {
        name: 'Windows',
        see: 'o Edge pode segurar o download, e o Windows pode mostrar uma tela azul com “Windows protegeu seu computador”.',
        steps: [
          'Se o Edge segurar o download, dizendo que o arquivo não é baixado com frequência, abra os downloads (Ctrl + J) e clique em <strong>Manter</strong>.',
          'Abra o arquivo que você baixou.',
          'Se aparecer a tela azul, clique em <strong>Mais informações</strong>.',
          'Clique em <strong>Executar assim mesmo</strong>. Depois, siga o instalador.',
        ],
        shots: [
          {
            image: 'avisoEdge',
            alt: 'Aviso do Edge, em inglês: o instalador “isn’t commonly downloaded”, com os botões Keep e Delete.',
            caption: 'No Edge em inglês. “Keep” é “Manter”.',
          },
          {
            image: 'avisoWindows1',
            alt: 'Aviso do Windows, em inglês: “Windows protected your PC”, com o link More info e o botão Don’t run.',
            caption: 'Num Windows em inglês. “More info” é “Mais informações”.',
          },
          {
            image: 'avisoWindows2',
            alt: 'O mesmo aviso depois de More info: nome do instalador, editor desconhecido e os botões Run anyway e Don’t run.',
            caption: '“Run anyway” é “Executar assim mesmo”. O editor aparece como desconhecido porque o app não é assinado.',
          },
        ],
        notes: [
          'Se o aviso for do <strong>Controle Inteligente de Aplicativos</strong> (Windows 11), não há como liberar só este app. Dá para desligar esse recurso, mas isso reduz a proteção do computador todo. Se não quiser fazer isso, não instale.',
          'Em computador do trabalho ou da escola, o administrador pode impedir a liberação.',
        ],
        sources: [
          [
            'Microsoft: SmartScreen',
            'https://learn.microsoft.com/pt-br/windows/apps/package-and-deploy/smartscreen-reputation',
          ],
          [
            'Microsoft: Controle Inteligente de Aplicativos',
            'https://support.microsoft.com/pt-br/windows/security/threat-malware-protection/smart-app-control-frequently-asked-questions',
          ],
        ],
      },
      {
        name: 'macOS',
        see: 'o aviso “O Item Felixo AI Core Não Foi Aberto”. O Mac mostra isso porque o app não tem o certificado pago da Apple. Você libera uma vez só.',
        steps: [
          'Abra o arquivo .dmg e arraste o app para <strong>Aplicativos</strong>.',
          'Abra o app. No aviso, clique em <strong>OK</strong>, e não em Mover para o Lixo.',
          'Abra <strong>Ajustes do Sistema</strong>, clique em <strong>Privacidade e Segurança</strong> e role até <strong>Segurança</strong>.',
          'Clique em <strong>Abrir Mesmo Assim</strong>, confirme em <strong>Abrir Mesmo Assim</strong> de novo e digite a senha de administrador do Mac.',
        ],
        shots: [
          {
            image: 'avisoMac',
            alt: 'Aviso do macOS: O Item Felixo AI Core Não Foi Aberto, com os botões Mover para o Lixo e OK.',
            caption: 'O aviso no macOS. Clique em “OK”.',
          },
          {
            image: 'abrirMac',
            alt: 'Ajustes do Sistema, seção Segurança: o app Felixo AI Core foi bloqueado para proteger o Mac, com o botão Abrir Mesmo Assim.',
            caption: 'Em Privacidade e Segurança, no fim da página.',
          },
        ],
        notes: [
          'Libere só um app baixado desta página ou do GitHub do projeto.',
          'As versões novas chegam pelo próprio app. Depois de cada uma, o Mac pede a senha do seu usuário para “felixo-ai-core Safe Storage”: clique em <strong>Permitir Sempre</strong>.',
          'Já usava o app no Mac antes de 23/12/2026? Baixe o .dmg mais uma vez e arraste por cima: a atualização pelo app não funcionava nas versões antigas.',
        ],
        sources: [
          ['Apple: abrir apps com segurança', 'https://support.apple.com/pt-br/102445'],
        ],
      },
      {
        name: 'Linux',
        see: 'o AppImage baixado não abre até você permitir que ele rode.',
        steps: [
          'Clique no arquivo com o botão direito e abra <strong>Propriedades</strong>, depois <strong>Permissões</strong>.',
          'Marque a opção que permite executar o arquivo como programa.',
          'Abra com dois cliques.',
        ],
        extra: {
          summary: 'Prefere o terminal, ou baixou o .deb?',
          text: 'Na pasta do download. As duas primeiras linhas são do AppImage; a última, do .deb.',
          code: 'chmod +x Felixo-AI-Core-*.AppImage\n./Felixo-AI-Core-*.AppImage\n\nsudo dpkg -i Felixo-AI-Core-*.deb',
        },
        notes: [
          'Erro citando FUSE no Ubuntu? Instale com <code>sudo apt install libfuse2</code>. No Ubuntu 24.04 o pacote se chama <code>libfuse2t64</code>.',
        ],
        sources: [
          [
            'AppImage: como executar',
            'https://docs.appimage.org/introduction/quickstart.html',
          ],
          [
            'AppImage: FUSE',
            'https://docs.appimage.org/user-guide/troubleshooting/fuse.html',
          ],
        ],
      },
    ],
  },
  faq: {
    title: 'Perguntas',
    items: [
      [
        'É grátis mesmo?',
        'O app é grátis e o código é aberto, sob a licença MIT. O uso de IA sai do plano ou dos créditos da sua conta. Gerar imagem no canvas usa créditos do OpenRouter, e nada é cobrado sem você confirmar.',
      ],
      [
        'Preciso saber programar?',
        'Não para começar: você instala, entra na sua conta e escreve o que precisa. Alguns recursos são feitos para quem programa.',
      ],
      [
        'O agente pode mexer nos meus arquivos?',
        'Pode. Ele trabalha no seu computador, na pasta que você escolher. Nos blocos do canvas, o acesso total vem desligado: vale a permissão da própria ferramenta, que normalmente pede confirmação. Já o Chat antigo e a Pergunta rápida vêm com acesso total.',
      ],
      [
        'O app mexe nas ferramentas de IA que já tenho?',
        'Sim. Ao abrir, ele instala as que faltam e atualiza o Claude Code, o Codex e o Gemini CLI, também os que você instalou por conta própria, para a versão mais nova, inclusive versões de teste. Para desligar: Configurações, Geral, “Instalar e atualizar as CLIs sozinho”.',
      ],
      [
        'O app se atualiza sozinho?',
        'No Windows e no Linux com AppImage, sim: a versão nova é instalada quando você fecha o app. No Mac e no pacote .deb, baixe a versão nova por aqui.',
      ],
      ['Funciona no celular?', 'Não. É um programa para Windows, macOS e Linux.'],
    ],
  },
  open: {
    title: 'Código aberto',
    text: 'O código está no GitHub, sob a licença MIT. Você pode ler, usar, mudar e contribuir.',
    links: {
      code: 'Ver o código',
      issues: 'Relatar um problema',
      contributing: 'Como contribuir',
      changelog: 'O que mudou',
      roadmap: 'Para onde vai',
    },
  },
  footer: {
    ecosystem: 'Felixo AI Core é parte do ecossistema',
    privacy:
      'Esta página não usa cookies nem rastreadores. Para achar a versão mais nova, seu navegador consulta o GitHub.',
    marks:
      'Os nomes de produtos citados pertencem aos seus donos. O Felixo AI Core funciona com eles e não é ligado a essas empresas.',
  },
};
