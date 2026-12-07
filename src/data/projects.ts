import type {
  CapabilityPillar,
  DomainKey,
  EcosystemTradeoff,
  ProjectDossier,
} from './types';

export const PROJECTS: readonly ProjectDossier[] = [
  {
    index: '01',
    slug: 'noir-app',
    name: 'Noir App',
    domain: 'hub',
    status: 'active',
    isLocalOnly: false,
    controlledByNoirApp: false,
    previewImage: {
      src: './assets/noir-app-live.webp',
      width: 1280,
      height: 800,
      caption: 'LIVE // noir.sefy.my.id',
      alt: {
        en: 'Noir App live voice interface showing the listening eye orb and command mode toggle',
        id: 'Antarmuka suara live Noir App menampilkan orb mata dan tombol mode perintah',
      },
    },
    roleNote: {
      en: 'Author & Systems Architect',
      id: 'Penulis & Arsitek Sistem',
    },
    tagline: {
      en: 'Full-voice AI control hub on Armbian STB HG680P with local Obsidian memory and LAN device control',
      id: 'Pusat kendali AI full-voice di Armbian STB HG680P dengan memori lokal Obsidian dan kontrol perangkat LAN',
    },
    summary: {
      en: 'Inspired by Hermes Agent and operated purely by voice across Web and Android without typing. Its Go noir-brain runs 24/7 on an Armbian STB HG680P homeserver, stores compounding local memory in Obsidian, controls same-router LAN devices, and dispatches commands to Kantor AI, Noir Studio Content Engine, and Noirskala.',
      id: 'Terinspirasi dari Hermes Agent dan dijalankan penuh dengan suara lewat Web dan Android tanpa mengetik. Backend noir-brain berjalan 24/7 di homeserver Armbian STB HG680P, menyimpan memori lokal di Obsidian yang makin terlatih seiring pemakaian, mengendalikan perangkat dalam satu router, serta mengontrol Kantor AI, Noir Studio Content Engine, dan Noirskala.',
    },
    problem: {
      en: 'Desktop and mobile AI assistants force users to retype repetitive context across sessions, rely on text chat bubbles, and sit isolated from local home network machines and separate specialized AI tools.',
      id: 'Asisten AI konvensional memaksa pengguna mengetik ulang konteks di setiap obrolan, bergantung pada antarmuka teks, serta terputus dari perangkat jaringan lokal maupun tools AI lain.',
    },
    solution: {
      en: 'Unified three core components (Web + Android full-voice clients, noir-brain in Go on Armbian STB HG680P, and an LLM reasoning core) with a local Obsidian Markdown memory store and direct bridges to same-router devices plus all three connected AI engines.',
      id: 'Menyatukan tiga komponen utama (klien Web + Android full voice, noir-brain di Go pada Armbian STB HG680P, dan inti LLM) bersama memori lokal Obsidian serta jembatan kendali ke perangkat satu jaringan router dan ketiga engine AI.',
    },
    coreComponents: {
      en: [
        'Web App + Android App (Full Voice)',
        'noir-brain Server (Armbian STB HG680P)',
        'LLM Reasoning Core',
        'Obsidian Local Memory (Hermes-style)',
      ],
      id: [
        'Web App + App Android (Full Voice)',
        'Server noir-brain (Armbian STB HG680P)',
        'Inti Penalaran LLM',
        'Memori Lokal Obsidian (Ala Hermes)',
      ],
    },
    decisions: {
      en: [
        'Deployed noir-brain and all server services 24/7 on an Armbian STB HG680P inside the home router subnet so LAN devices can be reached directly without cloud VPS rent.',
        'Persisted long-term memory locally in Obsidian Markdown so every retrieved or written fact stays transparent, private on local disk, and avoids re-explaining context in new conversations.',
        'Exposed structured tool calling so one voice interface operates local machines as well as Kantor AI, Noir Studio Content Engine, and Noirskala.',
      ],
      id: [
        'Men-deploy noir-brain dan seluruh layanan server 24/7 di Armbian STB HG680P dalam subnet router rumah agar perangkat LAN terkendali langsung tanpa biaya sewa VPS.',
        'Menyimpan memori jangka panjang secara lokal di vault Obsidian sehingga seluruh data yang diambil atau disimpan tetap transparan, aman di mesin lokal, dan obrolan baru tidak perlu mengulang konteks.',
        'Menyediakan tool calling terstruktur agar satu antarmuka suara mengendalikan mesin lokal sekaligus Kantor AI, Noir Studio Content Engine, dan Noirskala.',
      ],
    },
    strengths: {
      en: [
        'Pure voice interaction across Web and Android clients removes keyboard friction during daily machine operation.',
        'Local Obsidian memory compounds with continued usage while keeping all stored context transparent, private, and reusable across conversations.',
        '24/7 Armbian STB HG680P hosting bridges home router devices and all three downstream AI engines from one entry point.',
      ],
      id: [
        'Interaksi full voice lewat Web dan Android menghilangkan kebutuhan mengetik saat mengoperasikan sistem harian.',
        'Memori lokal Obsidian membuat respons makin adaptif seiring pemakaian sambil menjaga seluruh data tetap transparan, aman, dan tidak perlu mengulang konteks.',
        'Deployment 24/7 di Armbian STB HG680P menjangkau perangkat satu router sekaligus mengendalikan ketiga engine AI dari satu pintu.',
      ],
    },
    limitations: {
      en: [
        'Speech-to-text accuracy drops in noisy environments, and exact flags or credentials remain more error-prone by voice than typing.',
        'Direct LAN device control is limited to machines on the same home router subnet unless a private tunnel or VPN is configured.',
        'Giving a voice agent direct machine execution requires strict command guards so misheard transcripts do not trigger destructive actions.',
      ],
      id: [
        'Akurasi pengenalan suara menurun di lingkungan bising dan parameter teknis detail tetap lebih rentan salah dengar dibanding mengetik.',
        'Kendali perangkat lokal terbatas pada jaringan router rumah yang sama jika belum terhubung lewat VPN atau tunnel privat.',
        'Akses langsung agen suara ke mesin menuntut validasi perintah yang ketat agar salah transkrip tidak mengeksekusi aksi berisiko.',
      ],
    },
    stack: ['Go', 'Flutter', 'WebSocket', 'Armbian STB HG680P', 'Obsidian Memory', 'LLM'],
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
        { id: 'voice', label: 'Web + Android', sublabel: 'Full Voice Client', col: 0, row: 0, tone: 'accent' },
        { id: 'brain', label: 'noir-brain', sublabel: 'Armbian STB HG680P', col: 1, row: 0, tone: 'ok' },
        { id: 'obsidian', label: 'Obsidian Memory', sublabel: 'Local Private Vault', col: 1, row: 1, tone: 'info' },
        { id: 'llm', label: 'LLM Core', sublabel: 'Agent Reasoning', col: 2, row: 0, tone: 'info' },
        { id: 'lan', label: 'LAN Devices', sublabel: 'Home Router Network', col: 3, row: 0, tone: 'default' },
        { id: 'engines', label: '3 AI Engines', sublabel: 'Kantor, Studio, Skala', col: 2, row: 1, tone: 'accent' },
      ],
      edges: [
        { from: 'voice', to: 'brain', bidirectional: true },
        { from: 'brain', to: 'obsidian', bidirectional: true },
        { from: 'brain', to: 'llm', bidirectional: true },
        { from: 'llm', to: 'lan' },
        { from: 'llm', to: 'engines' },
      ],
    },
  },
  {
    index: '02',
    slug: 'kantor-ai',
    name: 'Kantor AI',
    domain: 'controlled',
    status: 'live',
    isLocalOnly: false,
    controlledByNoirApp: true,
    previewImage: {
      src: './assets/kantor-ai-live.webp',
      width: 1280,
      height: 800,
      caption: 'LIVE // sefy.my.id/kantorv3/',
      alt: {
        en: 'Kantor AI Command Center showing the 3D isometric office diorama and command dispatcher panel',
        id: 'Kantor AI Command Center menampilkan diorama kantor 3D isometrik dan panel perintah',
      },
    },
    roleNote: {
      en: 'Author & Systems Builder',
      id: 'Penulis & Arsitek Sistem',
    },
    tagline: {
      en: 'AI agency housing 180+ specialist agents across divisions, controllable via Noir App',
      id: 'Agensi AI berisi 180+ agent spesialis lintas divisi yang dapat dikontrol lewat Noir App',
    },
    summary: {
      en: 'Operates as a virtual multi-specialist agency storing 180+ dedicated agents across engineering, marketing, analyst, and domain roles around an LLM core. Live runtime states render in a 3D Three.js office and 2D PixiJS stage, and tasks can be dispatched directly from Noir App voice commands.',
      id: 'Beroperasi layaknya agensi yang menyimpan 180+ agent spesialis dari engineer, marketing, analyst, hingga peran lain dengan LLM sebagai komponen utama. Status runtime tampil langsung di kantor 3D Three.js dan panggung PixiJS, serta dapat diperintah lewat suara dari Noir App.',
    },
    problem: {
      en: 'Single general-purpose prompts dilute domain specialization, while background multi-agent runs expose only raw logs that hide team delegation and runtime status.',
      id: 'Satu prompt umum mencampur seluruh peran sehingga kualitas spesialis turun, sementara eksekusi multi-agent di background hanya menyisakan log terminal.',
    },
    solution: {
      en: 'Structured 180+ specialist agent definitions around an LLM dispatcher paired with a Three.js 3D isometric office, PixiJS 9:16 Director mode, and a command API reachable from both web and Noir App.',
      id: 'Menyusun 180+ definisi agent spesialis di atas dispatcher LLM yang terhubung ke kantor isometrik Three.js, mode Director 9:16 PixiJS, dan API perintah dari web maupun Noir App.',
    },
    coreComponents: {
      en: [
        'LLM Agency Core',
        '180+ Specialist Agents (Engineering, Marketing, Analyst, etc.)',
        'Three.js 3D Office & PixiJS Director Stage',
        'Noir App Voice Control Bridge',
      ],
      id: [
        'Inti Agensi LLM',
        '180+ Agent Spesialis (Engineer, Marketing, Analyst, dll.)',
        'Kantor 3D Three.js & Stage Director PixiJS',
        'Jembatan Kontrol Suara Noir App',
      ],
    },
    decisions: {
      en: [
        'Cataloged 180+ role-scoped agent personas (engineering, marketing, analyst, and operations) routed by an LLM command dispatcher.',
        'Mapped real runtime tool states directly to 3D and 2D character animations instead of decorative idle loops.',
        'Accepted natural-language and voice commands from both the web panel and Noir App so agency tasks start hands-free.',
      ],
      id: [
        'Mengorganisasi 180+ persona agent spesialis (engineer, marketing, analyst, dan divisi lain) yang diarahkan dispatcher LLM.',
        'Memetakan status tool runtime nyata langsung ke animasi 3D/2D alih-alih gerak dekoratif.',
        'Menerima perintah dari panel web maupun suara via Noir App sehingga delegasi ke agensi berjalan cepat.',
      ],
    },
    strengths: {
      en: [
        'Separates 180+ specialist roles cleanly so engineering, marketing, and analytical tasks avoid prompt interference.',
        'Visualizes live runtime delegation across divisions in Three.js 3D and PixiJS Director views.',
        'Dispatches tasks directly via voice through Noir App alongside the standalone web command panel.',
      ],
      id: [
        'Memisahkan 180+ peran spesialis sehingga tugas engineering, marketing, dan analisis tidak saling tumpang tindih dalam satu prompt.',
        'Memvisualisasikan alur delegasi dan status aktif agent secara real-time di stage 3D Three.js maupun PixiJS.',
        'Dapat diperintah langsung lewat suara via Noir App maupun panel komando web.',
      ],
    },
    limitations: {
      en: [
        'Coordinating multiple specialist personas increases LLM token consumption, latency, and occasional overlapping outputs.',
        'Engineering and marketing outputs from autonomous agents still require human review before production release.',
        'WebGL 3D office rendering consumes noticeable GPU and battery resources on low-end mobile devices.',
      ],
      id: [
        'Orkestrasi banyak persona spesialis menaikkan konsumsi token LLM, latensi respons, dan risiko output antar-agent tumpang tindih.',
        'Hasil kerja agent di bidang teknis maupun marketing tetap memerlukan verifikasi manusia sebelum dipakai.',
        'Rendering kantor 3D WebGL cukup berat bagi GPU dan baterai perangkat mobile kelas bawah.',
      ],
    },
    stack: ['LLM', 'Three.js', 'WebGL', 'Python', 'TypeScript', 'PixiJS'],
    links: [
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
        { id: 'cmd', label: 'Noir App / Web', sublabel: 'Voice or NL Command', col: 0, row: 0, tone: 'accent' },
        { id: 'llm', label: 'LLM Agency Core', sublabel: '180+ Specialists', col: 1, row: 0, tone: 'ok' },
        { id: 'snap', label: 'State Snapshot', sublabel: 'Division Telemetry', col: 2, row: 0, tone: 'info' },
        { id: 'office', label: '3D Office UI', sublabel: 'Three.js / WebGL', col: 3, row: 0, tone: 'accent' },
        { id: 'pixi', label: 'Director Mode', sublabel: 'PixiJS 9:16 Stage', col: 2, row: 1, tone: 'default' },
      ],
      edges: [
        { from: 'cmd', to: 'llm' },
        { from: 'llm', to: 'snap' },
        { from: 'snap', to: 'office' },
        { from: 'snap', to: 'pixi' },
      ],
    },
  },
  {
    index: '03',
    slug: 'noirstudio-content-engine',
    name: 'Noir Studio Content Engine',
    domain: 'controlled',
    status: 'active',
    isLocalOnly: false,
    controlledByNoirApp: true,
    roleNote: {
      en: 'Author & Pipeline Engineer',
      id: 'Penulis & Engineer Pipeline',
    },
    tagline: {
      en: 'Creator production engine uniting script, voiceover, and an LLM architect under Noir App control',
      id: 'Engine produksi konten kreator yang menyatukan naskah, voiceover, dan arsitek LLM via Noir App',
    },
    summary: {
      en: 'Built for content creators with three core pillars: script structuring (naskah), voiceover alignment, and an LLM acting as both brain and architect. Typed episode.ts specs compile into frame-accurate Remotion motion graphics with loudness mastering and Noir App voice trigger support.',
      id: 'Dirancang untuk content creator dengan komponen utama naskah, voiceover, dan LLM sebagai otak sekaligus arsiteknya. Spec episode.ts dikompilasi menjadi motion graphics Remotion presisi frame lengkap dengan mastering audio serta dapat dikendalikan lewat Noir App.',
    },
    problem: {
      en: 'Manual timeline editing fractures whenever script wording changes, forcing creators to re-align captions, voiceover timing, and motion cues repeatedly.',
      id: 'Editing timeline manual mudah berantakan setiap kali naskah direvisi sehingga subtitle, voiceover, dan cue animasi harus disesuaikan ulang.',
    },
    solution: {
      en: 'Placed an LLM architect ahead of typed TypeScript episode specs so scripts, voiceover audio tracks, 20 studio shots, and 126 motion recipes compile deterministically in Remotion and can be triggered from Noir App.',
      id: 'Menempatkan arsitek LLM di hulu spec TypeScript agar naskah, trek voiceover, 20 studio shot, dan 126 motion recipe dikompilasi secara deterministik di Remotion dan dapat dipicu dari Noir App.',
    },
    coreComponents: {
      en: [
        'Script Engine (Naskah)',
        'Voiceover Pipeline (ElevenLabs + Mastering)',
        'LLM Brain & Architect',
        'Noir App Voice Control Bridge',
      ],
      id: [
        'Engine Naskah & Struktur Cerita',
        'Pipeline Voiceover (ElevenLabs + Mastering)',
        'LLM sebagai Otak & Arsitek',
        'Jembatan Kontrol Suara Noir App',
      ],
    },
    decisions: {
      en: [
        'Paired typed episode.ts specs with an LLM architect so script edits propagate cleanly across motion timing and captions.',
        'Synchronized voiceover alignment, loudness normalization, 20 reusable studio shots, and 126 motion recipes inside Remotion.',
        'Exposed episode production triggers to Noir App so creators can initiate content workflows via voice.',
      ],
      id: [
        'Memadukan spec TypeScript episode.ts dengan arsitek LLM agar revisi naskah otomatis selaras dengan timing visual dan caption.',
        'Menyelaraskan alignment voiceover, normalisasi loudness, 20 studio shot reusable, dan 126 motion recipe di Remotion.',
        'Membuka trigger produksi episode ke Noir App agar kreator dapat memulai alur konten melalui suara.',
      ],
    },
    strengths: {
      en: [
        'Keeps scripts, voiceover tracks, captions, and Remotion shot timing synchronized in one typed source of truth.',
        'LLM brain plus 20 studio shots and 126 motion recipes cuts repetitive timeline assembly for creators.',
        'Accepts voice-triggered briefs and render commands directly from Noir App.',
      ],
      id: [
        'Menjaga naskah, voiceover, subtitle, dan timing Remotion tetap sinkron dalam satu sumber spec TypeScript.',
        'Peran LLM sebagai otak bersama 20 studio shot dan 126 motion recipe memangkas kerja editing timeline berulang.',
        'Dapat menerima brief dan memicu produksi langsung dari perintah suara Noir App.',
      ],
    },
    limitations: {
      en: [
        'Narrative taste, pacing judgment, and final visual review still depend on human creative direction.',
        'Script generation and voiceover output rely on external LLM and TTS service availability and quotas.',
        'Frame-accurate Remotion rendering demands noticeably more CPU resources than lightweight template video tools.',
      ],
      id: [
        'Rasa cerita, tempo penyampaian, dan kurasi akhir video tetap membutuhkan arahan kreator manusia.',
        'Kualitas dan kelancaran produksi bergantung pada kuota serta kestabilan layanan TTS dan LLM eksternal.',
        'Render video Remotion presisi frame memakan CPU lebih besar dibanding editor template instan.',
      ],
    },
    stack: ['TypeScript', 'Remotion', 'LLM', 'Voiceover / ElevenLabs', 'Python', 'Zernio'],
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
        { id: 'trigger', label: 'Noir App / Brief', sublabel: 'Voice or Spec Input', col: 0, row: 0, tone: 'accent' },
        { id: 'llm', label: 'LLM Architect', sublabel: 'Brain & Story Spec', col: 1, row: 0, tone: 'ok' },
        { id: 'script', label: 'Script & Visuals', sublabel: 'Naskah + Remotion', col: 2, row: 0, tone: 'default' },
        { id: 'vo', label: 'Voiceover Track', sublabel: 'Narration & Loudness', col: 2, row: 1, tone: 'info' },
        { id: 'pub', label: 'Mastered Output', sublabel: 'Creator Publish', col: 3, row: 0, tone: 'accent' },
      ],
      edges: [
        { from: 'trigger', to: 'llm' },
        { from: 'llm', to: 'script' },
        { from: 'script', to: 'vo', bidirectional: true },
        { from: 'script', to: 'pub' },
      ],
    },
  },
  {
    index: '04',
    slug: 'noirskala',
    name: 'Noirskala',
    domain: 'controlled',
    status: 'fork-adaptation',
    isLocalOnly: false,
    controlledByNoirApp: true,
    roleNote: {
      en: 'Active Adaptation & Extension (upstream ARTEX)',
      id: 'Adaptasi & Pengembangan Aktif (upstream ARTEX)',
    },
    tagline: {
      en: 'LLM penetration testing platform targeting vibe-coded websites and bug bounty workflows',
      id: 'Tools penetration testing berbasis LLM untuk mencari celah website hasil vibe coding dan bug bounty',
    },
    summary: {
      en: 'Adapted from upstream ARTEX into a security testing tool focused on finding vulnerabilities in vibe-coded web apps and supporting bug bounty hunting. Combines an LLM security core, Go scan execution, PostgreSQL evidence tracking, bilingual ID/EN UI, and Noir App voice control.',
      id: 'Dikembangkan dari basis upstream ARTEX menjadi platform penetration testing yang berfokus mencari kerentanan pada website hasil vibe coding sekaligus menunjang aktivitas bug bounty. Menggabungkan inti LLM, mesin Go, PostgreSQL, UI bilingual ID/EN, dan kontrol suara lewat Noir App.',
    },
    problem: {
      en: 'Rapidly shipped vibe-coded websites frequently expose misconfigured auth, leaked endpoints, and fragile input validation, while manual recon across targets slows down bug bounty triage.',
      id: 'Banyak website hasil vibe coding dirilis cepat dengan celah autentikasi, endpoint terekspos, dan validasi input yang lemah, sementara pemetaan manual memperlambat proses bug bounty.',
    },
    solution: {
      en: 'Maintained the ARTEX Go backend, PostgreSQL findings store, and asset coverage graph while orienting the LLM core toward vibe-coded application vulnerabilities, full ID/EN UI switching, and Noir App remote command triggers.',
      id: 'Mempertahankan backend Go, penyimpanan temuan PostgreSQL, dan graf aset dari ARTEX sambil mengarahkan inti LLM untuk audit kerentanan web hasil vibe coding, antarmuka ID/EN, dan pemicu perintah dari Noir App.',
    },
    coreComponents: {
      en: [
        'LLM Security Core',
        'Vibe-Coded Web & Bug Bounty Pentest Scanner (Go)',
        'PostgreSQL Evidence Store & Asset Coverage Graph',
        'Noir App Voice Control Bridge',
      ],
      id: [
        'Inti Keamanan LLM',
        'Scanner Pentest Web Vibe Coding & Bug Bounty (Go)',
        'Penyimpanan Bukti PostgreSQL & Graf Cakupan Aset',
        'Jembatan Kontrol Suara Noir App',
      ],
    },
    decisions: {
      en: [
        'Explicitly preserved upstream ARTEX architectural lineage while adapting probes and LLM prompts for common vibe-coded app weaknesses and bug bounty recon.',
        'Kept bilingual Indonesian/English UI coverage across findings, bucket reviews, and execution traces alongside the force-directed asset coverage graph.',
        'Integrated target launch and status inspection hooks so authorized scans can be triggered via Noir App.',
      ],
      id: [
        'Mendokumentasikan asal upstream ARTEX secara terbuka sambil mengarahkan prompt LLM dan probe untuk celah khas aplikasi vibe coding serta bug bounty.',
        'Menjaga cakupan UI bilingual Indonesia/Inggris pada findings, bucket review, dan execution trace bersama graf cakupan aset force-directed.',
        'Menghubungkan pemicu scan dan pengecekan status target agar pengujian berizin bisa dikontrol lewat Noir App.',
      ],
    },
    strengths: {
      en: [
        'Targets recurring misconfigurations common in vibe-coded web apps to speed up early bug bounty triage.',
        'Combines an LLM security core with Go execution speed, PostgreSQL evidence logs, ID/EN localization, and a visual asset coverage graph.',
        'Supports hands-free scan initiation and status checks through Noir App.',
      ],
      id: [
        'Terfokus pada pola salah konfigurasi yang sering muncul di website hasil vibe coding untuk mempercepat triase bug bounty.',
        'Menggabungkan penalaran LLM dengan backend Go, pencatatan bukti PostgreSQL, UI bilingual ID/EN, dan graf cakupan aset.',
        'Memungkinkan inisiasi dan pemantauan scan pada target berizin langsung dari Noir App.',
      ],
    },
    limitations: {
      en: [
        'LLM-guided probes can yield false positives or miss complex business-logic vulnerabilities, so manual pentester verification remains essential.',
        'Operation is strictly restricted to owned assets or explicitly authorized bug bounty scopes.',
        'Running the full Go, Next.js, PostgreSQL, and Docker stack is heavier to deploy than standalone single-binary CLI scanners.',
      ],
      id: [
        'Pemindaian berbantuan LLM tetap dapat menghasilkan false positive atau melewatkan celah business-logic yang halus sehingga verifikasi manual wajib dilakukan.',
        'Penggunaan hanya diperuntukkan bagi aset milik sendiri atau target dengan izin scope bug bounty yang sah.',
        'Stack Go, Next.js, PostgreSQL, dan Docker lebih berat dijalankan dibanding scanner CLI tunggal.',
      ],
    },
    stack: ['LLM', 'Go', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    links: [
      {
        label: { en: 'GitHub Repository', id: 'Repositori GitHub' },
        url: 'https://github.com/SofyanEkaFebriyanto/Noirskala',
        kind: 'github',
      },
    ],
    graph: {
      cols: 4,
      rows: 2,
      nodes: [
        { id: 'trigger', label: 'Noir App / Scope', sublabel: 'Voice or Web Target', col: 0, row: 0, tone: 'accent' },
        { id: 'llm', label: 'LLM Security Core', sublabel: 'Vibe-Code Audit', col: 1, row: 0, tone: 'ok' },
        { id: 'go', label: 'Go Scan Engine', sublabel: 'ARTEX Guard & Probes', col: 2, row: 0, tone: 'info' },
        { id: 'graph', label: 'Coverage Graph', sublabel: 'Next.js ID/EN UI', col: 3, row: 0, tone: 'accent' },
        { id: 'pg', label: 'PostgreSQL', sublabel: 'Findings & Evidence', col: 2, row: 1, tone: 'default' },
      ],
      edges: [
        { from: 'trigger', to: 'llm' },
        { from: 'llm', to: 'go' },
        { from: 'go', to: 'pg', bidirectional: true },
        { from: 'go', to: 'graph' },
      ],
    },
  },
];

export const DOMAIN_COUNTS: Record<DomainKey, number> = {
  all: PROJECTS.length,
  hub: PROJECTS.filter((p) => p.domain === 'hub').length,
  controlled: PROJECTS.filter((p) => p.domain === 'controlled').length,
};

export const CAPABILITY_PILLARS: readonly CapabilityPillar[] = [
  {
    id: 'voice-hub',
    title: {
      en: 'Voice Control Hub & Local Obsidian Memory',
      id: 'Pusat Kendali Suara & Memori Lokal Obsidian',
    },
    description: {
      en: 'Full-voice Web and Android clients backed by a 24/7 Armbian STB HG680P Go server, compounding local Obsidian memory, and home router LAN device execution.',
      id: 'Klien suara penuh di Web dan Android dengan server Go 24/7 di Armbian STB HG680P, memori lokal Obsidian yang terus berkembang, serta kendali perangkat LAN satu router.',
    },
    projectSlugs: ['noir-app'],
  },
  {
    id: 'agency-orchestration',
    title: {
      en: 'Multi-Agent Agency Orchestration',
      id: 'Orkestrasi Agensi Multi-Agent',
    },
    description: {
      en: 'Organizing 180+ specialist agents across engineering, marketing, and analytical roles under an LLM dispatcher with live 3D Three.js and PixiJS runtime visualization.',
      id: 'Mengelola 180+ agent spesialis dari engineer, marketing, hingga analyst di bawah dispatcher LLM dengan visualisasi runtime 3D Three.js dan PixiJS.',
    },
    projectSlugs: ['kantor-ai'],
  },
  {
    id: 'creator-pipeline',
    title: {
      en: 'Code-First Creator Media Engine',
      id: 'Engine Media Kreator Berbasis Kode',
    },
    description: {
      en: 'Combining script composition, voiceover alignment, loudness mastering, and an LLM architect inside typed Remotion video specs controllable from Noir App.',
      id: 'Menyatukan penyusunan naskah, sinkronisasi voiceover, loudness mastering, dan arsitek LLM dalam spec video Remotion yang bisa dipicu dari Noir App.',
    },
    projectSlugs: ['noirstudio-content-engine'],
  },
  {
    id: 'security-pentesting',
    title: {
      en: 'LLM Penetration Testing & Bug Bounty Tooling',
      id: 'Penetration Testing LLM & Tooling Bug Bounty',
    },
    description: {
      en: 'Targeting vulnerability patterns common in vibe-coded websites by pairing an LLM reasoning core with ARTEX Go scanning, PostgreSQL evidence logs, and bilingual ID/EN reporting.',
      id: 'Mendeteksi kerentanan umum pada website hasil vibe coding dengan memadukan penalaran LLM, scanner Go berbasis ARTEX, log bukti PostgreSQL, dan UI bilingual ID/EN.',
    },
    projectSlugs: ['noirskala'],
  },
];

export const ECOSYSTEM_TRADEOFFS: EcosystemTradeoff = {
  strengths: {
    en: [
      'Single voice control plane: one spoken command in Noir App reaches home router LAN devices and triggers Kantor AI, Noir Studio Content Engine, or Noirskala without switching interfaces.',
      'Local, inspectable Obsidian memory: conversation context stays on local disk in Markdown, keeping data transparent, private, and reusable across sessions without repeating setup.',
      'Low-cost 24/7 Armbian STB hosting: running noir-brain on an STB HG680P removes recurring cloud VPS fees while keeping direct access to the local router subnet.',
      'Domain-isolated engines: separating voice control, 180+ agency specialists, creator media, and pentesting prevents tool collisions and bloated single prompts.',
    ],
    id: [
      'Satu pusat kendali suara: satu perintah suara lewat Noir App menjangkau perangkat LAN rumah sekaligus memicu Kantor AI, Noir Studio Content Engine, dan Noirskala tanpa pindah aplikasi.',
      'Memori lokal Obsidian yang transparan: seluruh riwayat dan konteks tersimpan di mesin lokal dalam format Markdown sehingga aman, mudah diaudit, dan tidak perlu mengulang konteks.',
      'Self-hosting 24/7 hemat biaya: menjalankan noir-brain di Armbian STB HG680P menghilangkan biaya sewa VPS rutin dan memberi akses langsung ke jaringan router rumah.',
      'Pemisahan domain per engine: memisahkan kontrol suara, agensi 180+ spesialis, pipeline konten, dan pentesting mencegah tabrakan tool maupun prompt yang terlalu gemuk.',
    ],
  },
  limitations: {
    en: [
      'LAN and homeserver uptime dependency: local device control and Obsidian memory require the HG680P STB and home router to stay online; remote access outside the house requires a VPN or tunnel.',
      'ARM STB compute limits: the HG680P runs orchestration and state servers cleanly, not heavy local LLM weights, so reasoning still relies on external LLM endpoints or separate GPU machines.',
      'Token cost, latency, and model reliability: multi-agent agency workflows, long-form script generation, and security probing remain bounded by external LLM quotas and response latency.',
      'Cross-system maintenance overhead: keeping Noir App tool schemas synchronized across three distinct controlled engines adds integration upkeep whenever an API changes.',
    ],
    id: [
      'Ketergantungan jaringan LAN dan uptime STB: kendali perangkat lokal serta akses memori Obsidian mensyaratkan STB HG680P dan router rumah aktif; akses dari luar rumah butuh VPN atau tunnel.',
      'Keterbatasan komputasi ARM STB: HG680P ideal untuk server dan orkestrasi ringan, bukan memuat bobot LLM besar secara lokal, sehingga penalaran tetap bergantung pada endpoint LLM eksternal atau node GPU lain.',
      'Biaya token, latensi, dan kestabilan LLM: koordinasi 180+ agent, pembuatan naskah panjang, dan pemindaian keamanan bergantung pada kuota serta respons model LLM.',
      'Beban sinkronisasi lintas sistem: perubahan skema perintah atau API pada salah satu engine harus ikut diselaraskan dengan tool bridge di Noir App.',
    ],
  },
};
