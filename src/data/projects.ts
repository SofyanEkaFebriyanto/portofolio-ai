import type { CapabilityPillar, DomainKey, ProjectDossier } from './types';

export const PROJECTS: readonly ProjectDossier[] = [
  {
    index: '01',
    slug: 'kantor-ai',
    name: 'Kantor AI',
    domain: 'agents',
    status: 'live',
    featured: 'lead',
    isLocalOnly: false,
    roleNote: {
      en: 'Author & Systems Builder',
      id: 'Penulis & Arsitek Sistem',
    },
    tagline: {
      en: '3D isometric multi-agent office orchestration with live runtime telemetry',
      id: 'Orkestrasi kantor 3D isometrik multi-agent dengan telemetri runtime nyata',
    },
    summary: {
      en: 'Visualizes 156+ active AI agents across 18 divisions in a Three.js isometric office connected to a Python dispatcher and natural-language command panel.',
      id: 'Memvisualisasikan 156+ AI agent aktif di 18 divisi dalam kantor isometrik Three.js yang terhubung ke dispatcher Python dan panel perintah bahasa natural.',
    },
    problem: {
      en: 'Background multi-agent workflows expose only raw terminal logs, making team delegation, bottlenecks, and agent states hard to monitor.',
      id: 'Alur kerja multi-agent di background biasanya hanya terlihat lewat log terminal, sehingga delegasi tim dan status agent sulit dipantau.',
    },
    solution: {
      en: 'Built a real-time office visualizer in Three.js/WebGL backed by a zero-dependency Python state server, plus a PixiJS/TypeScript variant with Live and 9:16 Director modes.',
      id: 'Membangun visualizer kantor real-time di Three.js/WebGL dengan server state Python tanpa dependensi, ditambah varian PixiJS/TypeScript untuk mode Live dan Director 9:16.',
    },
    decisions: {
      en: [
        'Mapped real agent tool states (working, reading, running, idle, waiting, done) directly to 3D chibi animations instead of looping fake motion.',
        'Separated live backend snapshots from procedural ambient mode so stale or empty feeds are visually honest.',
        'Added a natural-language "Command to Noir" queue matched against division personas via scheduled dispatch.',
      ],
      id: [
        'Memetakan status tool nyata agent (working, reading, running, idle, waiting, done) langsung ke animasi 3D, bukan gerak dekoratif.',
        'Memisahkan snapshot backend live dari mode ambient prosedural agar kondisi data kosong tetap terbaca jujur.',
        'Menambahkan antrean "Perintah ke Noir" berbahasa natural yang dicocokkan ke persona tiap divisi oleh dispatcher.',
      ],
    },
    stack: ['Three.js', 'WebGL', 'Python stdlib', 'TypeScript', 'PixiJS'],
    links: [
      {
        label: { en: 'Open Live Office', id: 'Buka Kantor Live' },
        url: 'https://sefy.my.id/kantorv3/',
        kind: 'live',
      },
      {
        label: { en: 'Kantor AI v3', id: 'Kantor AI v3' },
        url: 'https://sefy.my.id/kantorv3/',
        kind: 'live',
      },
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/kantor-ai',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'cmd', label: 'NL Command', sublabel: 'POST /api/commands', col: 0, row: 0, tone: 'gold' },
        { id: 'disp', label: 'Dispatcher', sublabel: 'Python + Personas', col: 1, row: 0, tone: 'ok' },
        { id: 'snap', label: 'Snapshot API', sublabel: '156+ Agents / 18 Divs', col: 2, row: 0 },
        { id: 'office', label: '3D Isometric UI', sublabel: 'Three.js / WebGL', col: 3, row: 0, tone: 'gold' },
        { id: 'pixi', label: 'Director Mode', sublabel: 'PixiJS 9:16', col: 3, row: 1, tone: 'info' },
      ],
      edges: [
        { from: 'cmd', to: 'disp' },
        { from: 'disp', to: 'snap' },
        { from: 'snap', to: 'office' },
        { from: 'snap', to: 'pixi' },
      ],
    },
  },
  {
    index: '02',
    slug: 'noir-app',
    name: 'Noir App',
    domain: 'voice-media',
    status: 'active',
    featured: 'companion',
    isLocalOnly: false,
    roleNote: {
      en: 'Author & Systems Architect',
      id: 'Penulis & Arsitek Sistem',
    },
    tagline: {
      en: 'Zero-text voice-to-voice AI companion with a 24/7 Go brain and Flutter body',
      id: 'Asisten suara full voice-to-voice tanpa teks dengan otak Go 24/7 dan aplikasi Flutter',
    },
    summary: {
      en: 'Follows a single-brain, multi-body architecture: noir-brain runs 24/7 on Armbian STB in Go with SQLite memory, paired with a Flutter voice mobile client.',
      id: 'Menggunakan arsitektur satu otak banyak badan: noir-brain berjalan 24/7 di STB Armbian dengan Go + SQLite memory, terhubung ke klien suara Flutter.',
    },
    problem: {
      en: 'Most mobile AI assistants force users into chat bubbles and typing, breaking hands-free conversational flow.',
      id: 'Sebagian besar asisten AI mobile masih memaksa interaksi lewat teks dan chat bubble, memutus alur bicara langsung.',
    },
    solution: {
      en: 'Designed a pure voice-to-voice loop ("Hey Noir" wake word, on-device STT, sentence-streamed TTS, and 4-state avatar) decoupled over WebSockets to a persistent Go backend.',
      id: 'Merancang loop voice-to-voice murni (wake word "Hey Noir", STT on-device, TTS per kalimat, avatar 4 status) yang terhubung lewat WebSocket ke backend Go.',
    },
    decisions: {
      en: [
        'Split brain (noir-brain in Go/Gin) from body (noir-mobile in Flutter) so future hardware robots can share the same memory and persona.',
        'Implemented Hermes-style SQLite fact consolidation, daily notes, and vault export directly inside the Go backend.',
        'Added opencode-inspired file/search toolsets and voice guards for reliable hands-free execution.',
      ],
      id: [
        'Memisahkan otak (noir-brain di Go/Gin) dari badan (noir-mobile di Flutter) agar perangkat fisik di masa depan bisa memakai memori yang sama.',
        'Mengimplementasikan konsolidasi fakta SQLite, daily notes, dan export vault ala Hermes langsung di backend Go.',
        'Menambahkan toolset file/search ala opencode dan voice guard untuk eksekusi suara yang aman.',
      ],
    },
    stack: ['Go', 'Gin', 'WebSocket', 'Flutter', 'SQLite'],
    links: [
      {
        label: { en: 'Open Live App', id: 'Buka Noir Live' },
        url: 'https://noir.sefy.my.id',
        kind: 'live',
      },
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/noir-app',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'wake', label: 'noir-mobile', sublabel: 'Flutter + Wake Word', col: 0, row: 0, tone: 'gold' },
        { id: 'ws', label: 'WebSocket Bus', sublabel: 'Events + Audio Stream', col: 1, row: 0 },
        { id: 'brain', label: 'noir-brain', sublabel: 'Go + Gin (24/7 STB)', col: 2, row: 0, tone: 'ok' },
        { id: 'mem', label: 'SQLite Memory', sublabel: 'Facts + Toolset', col: 3, row: 0, tone: 'info' },
        { id: 'avatar', label: 'Voice + Avatar', sublabel: 'Sentence TTS (4 states)', col: 0, row: 1 },
      ],
      edges: [
        { from: 'wake', to: 'ws' },
        { from: 'ws', to: 'brain' },
        { from: 'brain', to: 'mem' },
        { from: 'ws', to: 'avatar' },
      ],
    },
  },
  {
    index: '03',
    slug: 'noirstudio-content-engine',
    name: 'Noir Studio Content Engine',
    domain: 'voice-media',
    status: 'active',
    featured: 'companion',
    isLocalOnly: false,
    roleNote: {
      en: 'Author & Pipeline Engineer',
      id: 'Penulis & Engineer Pipeline',
    },
    tagline: {
      en: 'Code-first video production engine turning TypeScript episode specs into mastered films',
      id: 'Engine produksi video berbasis kode yang mengubah spec TypeScript menjadi film siap tayang',
    },
    summary: {
      en: 'Compiles typed episode.ts specs into frame-accurate Remotion motion graphics with 20 studio shots, 126 motion recipes, AI voiceovers, loudness mastering, and Zernio publishing.',
      id: 'Mengompilasi spec episode.ts menjadi motion graphics Remotion presisi frame dengan 20 studio shot, 126 motion recipe, voiceover AI, loudness mastering, dan publish Zernio.',
    },
    problem: {
      en: 'Manual timeline editing breaks whenever script copy changes, causing captions, audio cues, and aspect-ratio exports to drift apart.',
      id: 'Editing timeline manual memakan waktu ulang tiap naskah berubah dan sering membuat subtitle, audio cue, dan format platform tidak sinkron.',
    },
    solution: {
      en: 'Treated every film as typed data in TypeScript: timeline, captions, sound cues, loudness mastering, and social publishing payloads all derive from one episode spec.',
      id: 'Memperlakukan setiap video sebagai data terstruktur TypeScript: timeline, caption, cue audio, mastering suara, dan payload publish berasal dari satu file spec.',
    },
    decisions: {
      en: [
        'Built 20 reusable studio shots and integrated 126 motion recipes from video-shotcraft inside Remotion.',
        'Automated narration alignment and soundtrack cues using ElevenLabs and AI Studio voiceover imports.',
        'Paired with noir-video-workflow for 9:16 pixel-art narrated episodes generated via Claude Code.',
      ],
      id: [
        'Membangun 20 studio shot reusable dan mengintegrasikan 126 motion recipe dari video-shotcraft di Remotion.',
        'Mengotomatiskan alignment narasi dan cue musik menggunakan ElevenLabs serta import voiceover AI Studio.',
        'Dilengkapi noir-video-workflow untuk produksi episode pixel-art bernarasi 9:16 lewat Claude Code.',
      ],
    },
    stack: ['TypeScript', 'Remotion', 'Python', 'ElevenLabs', 'Zernio'],
    links: [
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/noirstudio-content-engine',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'spec', label: 'episode.ts', sublabel: 'Typed Film Spec', col: 0, row: 0, tone: 'gold' },
        { id: 'remotion', label: 'Remotion Engine', sublabel: '20 Shots + 126 Recipes', col: 1, row: 0, tone: 'ok' },
        { id: 'vo', label: 'Voice & Audio', sublabel: 'ElevenLabs + Mastering', col: 1, row: 1, tone: 'info' },
        { id: 'master', label: 'Loudness Master', sublabel: 'Captions + Cue Sync', col: 2, row: 0 },
        { id: 'pub', label: 'Zernio Publish', sublabel: 'Multi-Platform Output', col: 3, row: 0, tone: 'gold' },
      ],
      edges: [
        { from: 'spec', to: 'remotion' },
        { from: 'spec', to: 'vo' },
        { from: 'remotion', to: 'master' },
        { from: 'vo', to: 'master' },
        { from: 'master', to: 'pub' },
      ],
    },
  },
  {
    index: '04',
    slug: 'otnay-agent',
    name: 'OTNAY Agent',
    domain: 'agents',
    status: 'active',
    isLocalOnly: false,
    roleNote: {
      en: 'Author & Workflow Designer',
      id: 'Penulis & Perancang Workflow',
    },
    tagline: {
      en: 'Role-isolated Hermes editorial agent system for literary brand @catatan.otnay',
      id: 'Sistem kerja redaksi AI berbasis Hermes dengan isolasi peran untuk @catatan.otnay',
    },
    summary: {
      en: 'Structures a full editorial newsroom inside Hermes Agent with 21 command skills, 4 calibrated voices, persistent taste rules, and dual writing paths.',
      id: 'Menyusun struktur ruang redaksi di Hermes Agent dengan 21 skill perintah, 4 voice terkalibrasi, aturan taste persisten, dan dua jalur penulisan.',
    },
    problem: {
      en: 'Single-prompt writing assistants mix brainstorming, drafting, and critique in one context, producing generic literary tone.',
      id: 'Asisten penulisan satu-prompt mencampur riset, penulisan, dan kritik dalam satu konteks sehingga suara tulisan terasa generik.',
    },
    solution: {
      en: 'Enforced strict "one skill = one role" isolation across 21 commands (/challenge, /commission, /idea, etc.) backed by explicit brand taste and memory files.',
      id: 'Menerapkan isolasi ketat "satu skill = satu peran" pada 21 command (/challenge, /commission, /idea, dll.) yang ditopang dokumen taste dan memori.',
    },
    decisions: {
      en: [
        'Separated four distinct editorial registers: Companion, Editorial, Reflection, and Story.',
        'Defined both top-down (editorial brief to draft) and bottom-up (spark to developed piece) pipelines.',
        'Encoded anti-manifesto guardrails and reader pattern specs so outputs stay consistent across sessions.',
      ],
      id: [
        'Memisahkan empat register editorial: Companion, Editorial, Reflection, dan Story.',
        'Mendefinisikan dua jalur kerja: top-down (brief redaksi ke naskah) dan bottom-up (spark ke karya utuh).',
        'Menanamkan aturan anti-manifesto dan reader pattern agar karakter tulisan konsisten lintas sesi.',
      ],
    },
    stack: ['Hermes Agent', 'Prompt Skills', 'Markdown Specs', 'Editorial Memory'],
    links: [
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/otnay-agent',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'spark', label: 'Dual Intake', sublabel: 'Top-Down / Bottom-Up', col: 0, row: 0, tone: 'gold' },
        { id: 'router', label: 'Hermes Router', sublabel: '1 Skill = 1 Role', col: 1, row: 0, tone: 'ok' },
        { id: 'skills', label: '21 Core Skills', sublabel: '/idea /challenge /edit', col: 2, row: 0 },
        { id: 'voice', label: 'Brand & Memory', sublabel: '4 Voices + Taste Specs', col: 2, row: 1, tone: 'info' },
        { id: 'out', label: '@catatan.otnay', sublabel: 'Published Literary Output', col: 3, row: 0, tone: 'gold' },
      ],
      edges: [
        { from: 'spark', to: 'router' },
        { from: 'router', to: 'skills' },
        { from: 'voice', to: 'skills' },
        { from: 'skills', to: 'out' },
      ],
    },
  },
  {
    index: '05',
    slug: 'trading-ai',
    name: 'Trading AI: XAUUSD RSI Gatekeeper',
    domain: 'ml-infra',
    status: 'local-rd',
    isLocalOnly: true,
    roleNote: {
      en: 'Author & Quant Researcher (local private prototype)',
      id: 'Penulis & Peneliti Quant (prototipe lokal privat)',
    },
    tagline: {
      en: 'Random Forest signal filter for M5/M1 XAUUSD RSI mean-reversion entries',
      id: 'Filter sinyal Random Forest untuk strategi mean-reversion RSI M5/M1 di XAUUSD',
    },
    summary: {
      en: 'Acts as an ML gatekeeper on top of an explicit M5/M1 RSI 21 (30/70) strategy, using 2024 and 2025 XAUUSD M1 datasets to filter low-probability entries during strong trends.',
      id: 'Berfungsi sebagai gatekeeper ML di atas aturan RSI 21 M5/M1 (30/70) dengan dataset XAUUSD M1 2024 dan 2025 untuk menyaring sinyal palsu saat tren kuat.',
    },
    problem: {
      en: 'Mean-reversion RSI triggers fail repeatedly when gold enters strong directional trends and stays oversold or overbought.',
      id: 'Sinyal mean-reversion RSI sering menghasilkan false signal beruntun saat harga emas berada dalam tren searah yang kuat.',
    },
    solution: {
      en: 'Kept signal timing deterministic via M5/M1 RSI rules and trained a Random Forest classifier (rf_gatekeeper.pkl) to score market context and block weak entries.',
      id: 'Mempertahankan aturan pemicu RSI M5/M1 yang terukur, lalu melatih model Random Forest (rf_gatekeeper.pkl) untuk menilai konteks pasar sebelum eksekusi.',
    },
    decisions: {
      en: [
        'Restricted ML strictly to binary trade gating instead of opaque end-to-end price prediction.',
        'Built modular Python stages: data_fetcher, feature_engineering, strategy_logic, train_model, and retrain_pipeline.',
        'Kept training data and model artifacts private in local R&D without publishing unverified return claims.',
      ],
      id: [
        'Membatasi peran ML hanya sebagai gatekeeper probabilitas, bukan prediksi harga kotak hitam.',
        'Memisahkan pipeline Python secara modular: data_fetcher, feature_engineering, strategy_logic, train_model, dan retrain_pipeline.',
        'Menjaga dataset dan artefak model tetap di repositori lokal privat tanpa klaim profit yang tidak terverifikasi.',
      ],
    },
    stack: ['Python', 'scikit-learn', 'Random Forest', 'XAUUSD M1 Data'],
    links: [],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'feed', label: 'XAUUSD M1/M5', sublabel: '2024 & 2025 OHLC', col: 0, row: 0 },
        { id: 'rsi', label: 'RSI 21 Rule', sublabel: 'M5 Context + M1 Trigger', col: 1, row: 0, tone: 'gold' },
        { id: 'feat', label: 'Feature Pipeline', sublabel: 'feature_engineering.py', col: 2, row: 0, tone: 'info' },
        { id: 'rf', label: 'RF Gatekeeper', sublabel: 'rf_gatekeeper.pkl', col: 3, row: 0, tone: 'ok' },
        { id: 'retrain', label: 'Retrain Loop', sublabel: 'retrain_pipeline.py', col: 2, row: 1 },
      ],
      edges: [
        { from: 'feed', to: 'rsi' },
        { from: 'rsi', to: 'feat' },
        { from: 'feat', to: 'rf' },
        { from: 'retrain', to: 'rf' },
      ],
    },
  },
  {
    index: '06',
    slug: 'obsidian-vault',
    name: 'Obsidian AI Second-Brain Vault',
    domain: 'agents',
    status: 'active',
    isLocalOnly: false,
    roleNote: {
      en: 'Author & System Maintainer',
      id: 'Penulis & Pengelola Sistem',
    },
    tagline: {
      en: 'Structured knowledge graph and JavaScript/Python automation for AI agent memory',
      id: 'Graf pengetahuan terstruktur dan otomasi JavaScript/Python untuk memori AI agent',
    },
    summary: {
      en: 'Organizes projects, architectural decisions, daily logs, and resources into an agent-readable Obsidian vault backed by custom JavaScript and Python indexing helpers.',
      id: 'Mengelola proyek, catatan keputusan arsitektur, daily log, dan riset dalam vault Obsidian yang terbaca agent melalui helper JavaScript dan Python.',
    },
    problem: {
      en: 'Coding agents lose project context, past trade-offs, and recurring decisions whenever a session resets.',
      id: 'Agent coding kehilangan konteks proyek, alasan keputusan teknis, dan pelajaran sebelumnya setiap kali sesi baru dimulai.',
    },
    solution: {
      en: 'Maintained a disciplined PARA + Decisions + Daily + Agent folder layout paired with scripts for vault indexing, health checks, and session capture.',
      id: 'Menyusun struktur folder PARA + Decisions + Daily + Agent yang dipadukan dengan skrip pengindeksan, pemeriksaan konsistensi, dan log sesi.',
    },
    decisions: {
      en: [
        'Separated immutable decision logs (300 Decisions) from active boards and daily operational context.',
        'Automated vault maintenance and retrieval scripts in JavaScript and Python.',
        'Integrated directly with Noir App and agent workflows for cross-session fact consolidation.',
      ],
      id: [
        'Memisahkan catatan keputusan (300 Decisions) dari board aktif dan konteks harian.',
        'Mengotomatiskan skrip pemeliharaan dan pencarian vault menggunakan JavaScript dan Python.',
        'Terintegrasi dengan Noir App dan alur agent untuk konsolidasi fakta lintas sesi.',
      ],
    },
    stack: ['JavaScript', 'Python', 'Obsidian', 'Markdown Graph'],
    links: [
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/obsidian-vault',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 1,
      nodes: [
        { id: 'inbox', label: '00 Inbox & Daily', sublabel: 'Session Capture', col: 0, row: 0 },
        { id: 'para', label: '100-300 PARA', sublabel: 'Projects + Decisions', col: 1, row: 0, tone: 'gold' },
        { id: 'scripts', label: 'JS / Py Scripts', sublabel: 'Health & Retrieval', col: 2, row: 0, tone: 'info' },
        { id: 'agent', label: 'Agent Memory', sublabel: 'Cross-Session Context', col: 3, row: 0, tone: 'ok' },
      ],
      edges: [
        { from: 'inbox', to: 'para' },
        { from: 'para', to: 'scripts' },
        { from: 'scripts', to: 'agent' },
      ],
    },
  },
  {
    index: '07',
    slug: 'noirskala',
    name: 'Noirskala',
    domain: 'ml-infra',
    status: 'fork-localization',
    isLocalOnly: false,
    roleNote: {
      en: 'Fork, Brand Adaptation & ID/EN Localization (upstream ARTEX)',
      id: 'Fork, Adaptasi Brand & Lokalisasi ID/EN (upstream ARTEX)',
    },
    tagline: {
      en: 'Autonomous AI penetration testing UI adaptation with Go backend and asset coverage graph',
      id: 'Adaptasi sistem AI penetration testing otonom dengan backend Go dan graf cakupan aset',
    },
    summary: {
      en: 'Full-stack Go + Next.js autonomous security testing platform adapted and rebranded from upstream ARTEX, adding bilingual Indonesian/English UI switching and clean residual refactoring.',
      id: 'Platform pengujian keamanan otonom Go + Next.js yang diadaptasi dari upstream ARTEX dengan penambahan language switcher Bahasa Indonesia/Inggris dan pembersihan rebrand.',
    },
    problem: {
      en: 'Security dashboards are complex for local Indonesian teams when every finding, bucket review, and execution trace exists only in a single upstream language.',
      id: 'Dashboard keamanan sulit dipakai secara optimal oleh tim lokal ketika seluruh string temuan dan eksekusi hanya tersedia dalam satu bahasa upstream.',
    },
    solution: {
      en: 'Maintained the Go backend, PostgreSQL persistence, and force-directed asset coverage graph while engineering complete ID/EN i18n localization and Noirskala brand isolation.',
      id: 'Mempertahankan backend Go, PostgreSQL, dan graf aset force-directed sambil membangun lokalisasi penuh ID/EN serta adaptasi identitas Noirskala.',
    },
    decisions: {
      en: [
        'Explicitly documented upstream ARTEX lineage and verified zero leftover upstream naming.',
        'Translated execution traces, bucket review strings, and findings views into bilingual ID/EN with a runtime switcher.',
        'Preserved force-directed asset coverage visualization and Docker deployment workflows.',
      ],
      id: [
        'Mendokumentasikan asal upstream ARTEX secara terbuka serta memverifikasi kebersihan rebrand.',
        'Menerjemahkan string execution trace, bucket review, dan findings ke ID/EN dengan switcher UI.',
        'Mempertahankan visualisasi graf cakupan aset force-directed dan konfigurasi Docker.',
      ],
    },
    stack: ['Go', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    links: [
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/Noirskala',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 1,
      nodes: [
        { id: 'ui', label: 'Next.js UI', sublabel: 'ID/EN Switcher', col: 0, row: 0, tone: 'info' },
        { id: 'go', label: 'Go Backend', sublabel: 'Agent & Guard', col: 1, row: 0, tone: 'ok' },
        { id: 'pg', label: 'PostgreSQL', sublabel: 'Findings & Evidence', col: 2, row: 0 },
        { id: 'graph', label: 'Asset Graph', sublabel: 'Force-Directed Coverage', col: 3, row: 0, tone: 'gold' },
      ],
      edges: [
        { from: 'ui', to: 'go' },
        { from: 'go', to: 'pg' },
        { from: 'pg', to: 'graph' },
      ],
    },
  },
  {
    index: '08',
    slug: 'collab-ollama',
    name: 'Colab-Ollama Qwen3.8-27B',
    domain: 'ml-infra',
    status: 'local-rd',
    isLocalOnly: true,
    roleNote: {
      en: 'Author & Infra Prototype (local private notebooks)',
      id: 'Penulis & Prototipe Infra (notebook lokal privat)',
    },
    tagline: {
      en: 'Cloud GPU notebook pipeline running Qwen3.8-27B via Ollama and Ngrok tunnel',
      id: 'Pipeline notebook GPU cloud untuk menjalankan model Qwen3.8-27B lewat Ollama dan Ngrok',
    },
    summary: {
      en: 'Reproducible Google Colab notebooks pairing Ollama model serving (Qwen3.8-27B full and Q2 quantized variants) with Ngrok tunneling for remote API prototyping.',
      id: 'Notebook Google Colab untuk menjalankan model Qwen3.8-27B (varian full dan kuantisasi Q2) via Ollama serta mengekspos endpoint lewat Ngrok untuk prototyping.',
    },
    problem: {
      en: 'Local workstation hardware cannot load 27B-parameter open-weights models quickly during early agent experiments.',
      id: 'Perangkat lokal memiliki keterbatasan VRAM untuk memuat model open-weights 27B secara cepat saat eksperimen awal.',
    },
    solution: {
      en: 'Packaged notebook bootstrap flows for both Q2 quantized and standard Qwen3.8-27B builds on Colab GPUs exposed securely via Ngrok.',
      id: 'Menyusun alur bootstrap notebook untuk varian Q2 dan standar Qwen3.8-27B di GPU Colab yang diekspos melalui tunnel Ngrok.',
    },
    decisions: {
      en: [
        'Provided separate notebooks for standard and Q2 quantized builds to match available Colab GPU memory.',
        'Exposed standard Ollama HTTP endpoints over Ngrok so local scripts and agents can query cloud weights.',
        'Kept setup notebooks lightweight and focused strictly on rapid R&D prototyping.',
      ],
      id: [
        'Memisahkan notebook untuk build standar dan kuantisasi Q2 agar sesuai kapasitas VRAM GPU Colab.',
        'Mengekspos endpoint HTTP Ollama lewat Ngrok agar skrip lokal dapat mengakses inferensi cloud.',
        'Menjaga struktur notebook tetap ringkas khusus untuk kebutuhan eksperimen cepat.',
      ],
    },
    stack: ['Jupyter', 'Google Colab', 'Ollama', 'Ngrok', 'Qwen3.8-27B'],
    links: [],
    graph: {
      cols: 4,
      rows: 1,
      nodes: [
        { id: 'nb', label: 'Colab Notebook', sublabel: 'GPU Bootstrap', col: 0, row: 0 },
        { id: 'ollama', label: 'Ollama Runtime', sublabel: 'Qwen3.8-27B Q2/Full', col: 1, row: 0, tone: 'ok' },
        { id: 'ngrok', label: 'Ngrok Tunnel', sublabel: 'HTTPS Endpoint', col: 2, row: 0, tone: 'info' },
        { id: 'client', label: 'Local Client', sublabel: 'Agent Prototyping', col: 3, row: 0, tone: 'gold' },
      ],
      edges: [
        { from: 'nb', to: 'ollama' },
        { from: 'ollama', to: 'ngrok' },
        { from: 'ngrok', to: 'client' },
      ],
    },
  },
];

export const DOMAIN_COUNTS: Record<DomainKey, number> = {
  all: PROJECTS.length,
  agents: PROJECTS.filter((p) => p.domain === 'agents').length,
  'voice-media': PROJECTS.filter((p) => p.domain === 'voice-media').length,
  'ml-infra': PROJECTS.filter((p) => p.domain === 'ml-infra').length,
};

export const CAPABILITY_PILLARS: readonly CapabilityPillar[] = [
  {
    id: 'multi-agent',
    title: {
      en: 'Multi-Agent Orchestration & Memory',
      id: 'Orkestrasi Multi-Agent & Memori',
    },
    description: {
      en: 'Role-isolated agent workflows, natural-language task dispatching, and persistent SQLite or Obsidian vault memory across sessions.',
      id: 'Alur kerja agent terisolasi per peran, dispatcher perintah bahasa natural, serta memori persisten di SQLite maupun vault Obsidian lintas sesi.',
    },
    projectSlugs: ['kantor-ai', 'otnay-agent', 'obsidian-vault'],
  },
  {
    id: 'voice-realtime',
    title: {
      en: 'Voice & Real-Time Companion Runtimes',
      id: 'Runtime Voice & Companion Real-Time',
    },
    description: {
      en: 'Full voice-to-voice interaction loops combining wake-word detection, on-device STT, WebSocket state buses, and Go backends.',
      id: 'Loop interaksi suara penuh yang memadukan deteksi wake word, STT on-device, bus WebSocket real-time, dan backend Go 24/7.',
    },
    projectSlugs: ['noir-app'],
  },
  {
    id: 'code-media',
    title: {
      en: 'Code-First Media & Audio Pipelines',
      id: 'Pipeline Media & Audio Berbasis Kode',
    },
    description: {
      en: 'Deterministic video rendering from typed TypeScript specs using Remotion, automated voiceover alignment, loudness mastering, and multi-platform publishing.',
      id: 'Rendering video deterministik dari spec TypeScript memakai Remotion, sinkronisasi voiceover otomatis, loudness mastering, dan publikasi multi-platform.',
    },
    projectSlugs: ['noirstudio-content-engine'],
  },
  {
    id: 'ml-infra',
    title: {
      en: 'Applied ML & Self-Hosted LLM Infra',
      id: 'Applied ML & Infrastruktur LLM Mandiri',
    },
    description: {
      en: 'Quantitative signal gatekeeping with scikit-learn on XAUUSD data, cloud GPU LLM serving via Ollama, and bilingual full-stack security tooling adaptation.',
      id: 'Penyaringan sinyal trading kuantitatif dengan scikit-learn pada data XAUUSD, serving LLM GPU via Ollama, serta adaptasi sistem keamanan full-stack bilingual.',
    },
    projectSlugs: ['trading-ai', 'collab-ollama', 'noirskala'],
  },
];
