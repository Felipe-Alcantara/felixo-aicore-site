// Every claim about the app is backed by the Felixo AI Core README or user guide.
export default {
  lang: 'en',
  ogLocale: 'en_US',
  path: '/en/',
  other: { path: '/', lang: 'pt-BR', label: 'Português' },
  title: 'Felixo AI Core: AI agents on a canvas',
  description:
    'Teams of AI agents on a canvas, with the AI accounts you already have. Free and open source, for Windows, macOS and Linux.',
  ogImage: '/og-en.png',
  ogAlt: 'Felixo AI Core. Stop switching AIs. Start orchestrating.',
  skip: 'Skip to content',
  nav: {
    label: 'Main',
    download: 'Download',
    start: 'Get started',
    firstRun: 'First launch',
    faq: 'Questions',
  },
  hero: {
    title: 'Stop switching AIs. Start orchestrating.',
    lead: 'Teams of AI agents for any field, starting with code and Notion tasks, on a canvas, with the AI accounts you already have.',
    plain:
      'It is a program for your computer. Each AI agent becomes a block on a screen, and you follow all of them side by side.',
    download: 'Download',
    downloadFor: {
      windows: 'Download for Windows',
      mac: 'Download for Mac',
      'linux-x64': 'Download for Linux',
      'linux-arm64': 'Download for Linux (ARM64)',
    },
    others: 'See all systems',
    note: 'Free and open source. For Windows, macOS (Apple chip) and Linux.',
    mobile: 'This is a computer program. Open this page on your computer to download it.',
    copy: 'Copy the link',
    copied: 'Link copied',
    macIntel:
      'This Mac seems to have an Intel processor. There is no version for it yet, only for Macs with an Apple chip.',
    shotAlt:
      'Felixo AI Core canvas: a note with the brief, three agents (Claude, Gemini and Codex) working, the website they built and a poster.',
    pauseVideo: 'Pause the video',
    playVideo: 'Watch the video',
  },
  shotNote: 'Real app screens. The project and the agents’ answers are samples.',
  features: {
    title: 'What you can do',
    items: [
      [
        'Several agents at once',
        'Each agent works in its own block. You follow all of them on one screen.',
      ],
      [
        'Blocks that connect',
        'Link one agent to another so they know they work together. Files and notes keep what they need to know.',
      ],
      [
        'The accounts you already have',
        'The app does not sell AI. It uses the tools from Claude, Codex, Gemini and others, with your account.',
      ],
      [
        'More than one account',
        'Personal and work accounts? Each block uses its own, without logging out of one to use the other.',
      ],
      [
        'Notion tasks',
        'See your Notion tasks on the canvas and send one of them to an agent.',
      ],
      [
        'Alerts and limits',
        'See which agents finished or are waiting for you, and how much is left in each account.',
      ],
    ],
    note: 'Today the focus is code and Notion tasks. Modules for other fields do not exist yet: they are where the project is heading.',
    noteLink: 'See the roadmap (in Portuguese)',
  },
  screens: {
    title: 'Inside the app',
    items: [
      {
        image: 'leitura',
        caption:
          'Reading view: the agent answer shows up as formatted text, inside the app.',
        alt: 'Felixo AI Core Reading tab with an agent answer as formatted text: three posts, for Wednesday, Friday and Saturday.',
      },
      {
        image: 'agente',
        caption: 'When you create an agent, you pick the AI tool and the account.',
        alt: 'Creating an agent in Felixo AI Core, with the list of tools open: Claude, Codex, Gemini, Antigravity and OpenCode.',
      },
    ],
    note: 'Real app screens, with a sample project and sample answers.',
  },
  steps: {
    title: 'Get started',
    items: [
      [
        'Download and install',
        'Pick your system. The first time, your computer shows a warning, and we explain what to do.',
      ],
      [
        'Sign in to your AI account',
        'Claude, ChatGPT (Codex) or Google. The app installs the official tools that are missing. You sign in yourself.',
      ],
      [
        'Create an agent',
        'Choose the folder it will work in, click “Agente” and write what you need.',
      ],
    ],
  },
  needs: {
    title: 'Before you download',
    items: [
      [
        'An AI account',
        'At least one: Claude, ChatGPT (Codex) or Google. Usage comes out of that account’s plan or credits.',
      ],
      [
        'Personal Google account?',
        'Since 18 June 2026, Google uses Antigravity instead of Gemini CLI for personal accounts. The app opens Antigravity too.',
      ],
      [
        'One of these systems',
        'Windows 10 or 11 (64-bit), macOS 13 or newer on a Mac with an Apple chip, or Linux (x86-64 or ARM64).',
      ],
      [
        'English or Portuguese',
        'You choose the language the first time you open the app. The user guide is in Portuguese for now.',
      ],
      [
        'Your data',
        'The canvas and notes stay on your computer. What you write to an agent goes to that agent’s AI company.',
      ],
    ],
  },
  download: {
    title: 'Download',
    version: 'Latest version: {version}, from {date}.',
    badge: 'Your computer',
    button: 'Download',
    sha: 'Check the file (SHA-256)',
    all: 'All versions on GitHub',
    changelog: 'What changed (in Portuguese)',
    cards: [
      {
        key: 'windows',
        name: 'Windows',
        text: 'Windows 10 or 11, 64-bit.',
        files: [['windows', 'Installer (.exe)']],
      },
      {
        key: 'mac',
        name: 'macOS',
        text: 'Mac with an Apple chip (M1 or newer) and macOS 13 or newer. There is no version for Intel Macs yet.',
        files: [['mac', 'Disk image (.dmg)']],
      },
      {
        key: 'linux',
        name: 'Linux',
        text: 'If unsure, use the x86-64 AppImage. The AppImage updates itself; the .deb does not.',
        files: [
          ['linux-x64', 'AppImage (x86-64)'],
          ['linux-arm64', 'AppImage (ARM64)'],
          ['linux-deb', '.deb package (Debian and Ubuntu, x86-64)'],
        ],
      },
    ],
  },
  firstRun: {
    title: 'First launch',
    intro:
      'Felixo AI Core does not have the digital signature that Apple and Microsoft recognize yet. So your computer warns you the first time. Download it only from this page or from the project on GitHub.',
    see: 'What you see:',
    source: 'Source:',
    systems: [
      {
        name: 'Windows',
        see: 'Edge may hold the download, and Windows may show a blue screen saying “Windows protected your PC”.',
        steps: [
          'If Edge holds the download, saying the file isn’t commonly downloaded, open your downloads (Ctrl + J) and click <strong>Keep</strong>.',
          'Open the file you downloaded.',
          'If the blue screen shows up, click <strong>More info</strong>.',
          'Click <strong>Run anyway</strong>. Then follow the installer.',
        ],
        shots: [
          {
            image: 'avisoEdge',
            alt: 'Edge warning: the installer “isn’t commonly downloaded”, with the Keep and Delete buttons.',
            caption: 'Click “Keep”.',
          },
          {
            image: 'avisoWindows1',
            alt: 'Windows warning: “Windows protected your PC”, with the More info link and the Don’t run button.',
            caption: 'The first screen only shows “Don’t run”. Click “More info”.',
          },
          {
            image: 'avisoWindows2',
            alt: 'The same warning after More info: installer name, unknown publisher, and the Run anyway and Don’t run buttons.',
            caption: 'The publisher shows as unknown because the app is not signed.',
          },
        ],
        notes: [
          'If the warning comes from <strong>Smart App Control</strong> (Windows 11), there is no way to allow just this app. You can turn that feature off, but it lowers the protection of the whole computer. If you do not want that, do not install it.',
          'On a work or school computer, the administrator can block this.',
        ],
        sources: [
          [
            'Microsoft: SmartScreen',
            'https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation',
          ],
          [
            'Microsoft: Smart App Control',
            'https://support.microsoft.com/en-us/windows/security/threat-malware-protection/smart-app-control-frequently-asked-questions',
          ],
        ],
      },
      {
        name: 'macOS',
        see: 'the warning “Felixo AI Core” Not Opened. Your Mac shows it because the app doesn’t have Apple’s paid certificate. You allow it only once.',
        steps: [
          'Open the .dmg file and drag the app to <strong>Applications</strong>.',
          'Open the app. On the warning, click <strong>Done</strong>, not Move to Trash.',
          'Open <strong>System Settings</strong>, click <strong>Privacy & Security</strong> and scroll to <strong>Security</strong>.',
          'Click <strong>Open Anyway</strong>, confirm <strong>Open Anyway</strong> again and enter your Mac’s administrator password.',
        ],
        shots: [
          {
            image: 'avisoMac',
            alt: 'macOS warning: “Felixo AI Core” Not Opened, with the Move to Trash and Done buttons.',
            caption: 'The warning on macOS. Click “Done”.',
          },
          {
            image: 'abrirMac',
            alt: 'System Settings, Security section: “Felixo AI Core” was blocked to protect your Mac, with the Open Anyway button.',
            caption: 'In Privacy & Security, near the end of the page.',
          },
        ],
        notes: [
          'Allow only an app downloaded from this page or from the project on GitHub.',
          'New versions arrive through the app itself. After each one, your Mac asks for your user password for “felixo-ai-core Safe Storage”: click <strong>Always Allow</strong>.',
          'Were you already using the app on a Mac before December 23, 2026? Download the .dmg once more and drag it over: updating through the app didn’t work in older versions.',
        ],
        sources: [['Apple: safely open apps', 'https://support.apple.com/en-us/102445']],
      },
      {
        name: 'Linux',
        see: 'the downloaded AppImage does not open until you allow it to run.',
        steps: [
          'Right-click the file and open <strong>Properties</strong>, then <strong>Permissions</strong>.',
          'Tick the option that lets the file run as a program.',
          'Open it with a double click.',
        ],
        extra: {
          summary: 'Prefer the terminal, or got the .deb?',
          text: 'In the download folder. The first two lines are for the AppImage; the last one, for the .deb.',
          code: 'chmod +x Felixo-AI-Core-*.AppImage\n./Felixo-AI-Core-*.AppImage\n\nsudo dpkg -i Felixo-AI-Core-*.deb',
        },
        notes: [
          'An error about FUSE on Ubuntu? Run <code>sudo apt install libfuse2</code>. On Ubuntu 24.04 the package is called <code>libfuse2t64</code>.',
        ],
        sources: [
          [
            'AppImage: how to run',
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
    title: 'Questions',
    items: [
      [
        'Is it really free?',
        'The app is free and the code is open, under the MIT license. AI usage comes out of your account’s plan or credits. Generating images on the canvas uses OpenRouter credits, and nothing is charged without your confirmation.',
      ],
      [
        'Do I need to know how to code?',
        'Not to get started: you install it, sign in and write what you need. Some features are made for developers.',
      ],
      [
        'Can the agent change my files?',
        'Yes. It works on your computer, in the folder you choose. In canvas blocks, full access is off by default: the tool’s own permissions apply, and they usually ask for confirmation. The old Chat and Quick Question start with full access.',
      ],
      [
        'Does the app touch the AI tools I already have?',
        'Yes. On launch it installs the missing ones and updates Claude Code, Codex and Gemini CLI, including the ones you installed yourself, to the newest version, test releases included. To turn this off: Settings, General, “Instalar e atualizar as CLIs sozinho” (install and update the CLIs automatically).',
      ],
      [
        'Does the app update itself?',
        'On Windows and on Linux with the AppImage, yes: the new version is installed when you close the app. On Mac and with the .deb package, download the new version from here.',
      ],
      ['Does it work on a phone?', 'No. It is a program for Windows, macOS and Linux.'],
    ],
  },
  open: {
    title: 'Open source',
    text: 'The code is on GitHub, under the MIT license. You can read, use, change and contribute. Developer docs are in Portuguese for now.',
    links: {
      code: 'See the code',
      issues: 'Report a problem',
      contributing: 'How to contribute',
      changelog: 'What changed',
      roadmap: 'Where it is heading',
    },
  },
  footer: {
    ecosystem: 'Felixo AI Core is part of the',
    ecosystemAfter: 'ecosystem',
    privacy:
      'This page uses no cookies and no trackers. To find the latest version, your browser asks GitHub.',
    marks:
      'Product names belong to their owners. Felixo AI Core works with them and is not affiliated with those companies.',
  },
};
