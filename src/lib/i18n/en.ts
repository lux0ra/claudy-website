export const en = {
  nav: {
    skip: 'Skip to content',
    home: 'Claudy home',
    features: 'Features',
    docs: 'Documentation',
    download: 'Download',
    main: 'Main navigation',
    mobile: 'Mobile navigation',
    open: 'Open navigation',
    close: 'Close navigation',
    language: 'Language',
    theme: 'Theme',
    switchTheme: 'Switch to',
    modes: { system: 'system', light: 'light', dark: 'AMOLED' },
  },
  hero: {
    title: 'Self-hosted file sharing.',
    summary: 'Your files, media, and Markdown on a server you control.',
    stable: 'Stable',
    notes: 'Release notes',
    download: 'Download now',
    github: 'View on GitHub',
    seoTitle: 'Claudy — Self-hosted file sharing',
    seoDescription:
      'Self-hosted file sharing, media hosting, and Markdown notes in one Go Linux binary with SQLite. Explore Claudy and download the signed stable release.',
  },
  features: {
    title: 'Inside the workspace.',
    summary: 'The tools to organize your own files and choose what other people can see.',
    libraryAlt: 'Claudy file library',
    markdownAlt: 'Claudy Markdown viewer',
    analyticsAlt: 'Claudy analytics dashboard',
    settingsAlt: 'Claudy storage settings',
    items: {
      files: {
        title: 'Files & folders',
        detail:
          'Drag in a file, paste a screenshot, or resume a large upload. Organize with nested folders, tags, favorites and Trash.',
      },
      media: {
        title: 'Media & Markdown',
        detail:
          'Seek through video, preview images, or write a Markdown note with tables, highlighted code and diagrams.',
      },
      sharing: {
        title: 'Links & privacy',
        detail:
          'Keep items private, publish a short link, or make a guest link with a password, expiry or one-time access.',
      },
      accounts: {
        title: 'Accounts & API tokens',
        detail:
          'Start solo or invite a team. Set individual quotas, share folders with view or edit access, and issue personal tokens.',
      },
      analytics: {
        title: 'Analytics',
        detail:
          'Inspect server health and storage, review per-user usage, or open a personal view of your own library.',
      },
      backups: {
        title: 'Backups & updates',
        detail:
          'Schedule verified SQLite snapshots and opt into signed software updates. Back up your media separately.',
      },
    },
  },
  architecture: {
    eyebrow: 'Architecture & performance',
    title: 'One Linux binary.',
    summary:
      'Go serves an embedded Svelte 5 interface. SQLite keeps the catalog on disk. No Docker or external database is required.',
    notes: 'Read the architecture notes',
    measurement: 'The measurement covers systemd cgroup memory.',
    source: 'Measurement source',
    rows: {
      runtime: {
        name: 'Runtime',
        title: 'Go + Svelte 5',
        detail:
          'A static executable for Linux AMD64 or ARM64. No Go or Node.js runtime to install.',
      },
      database: {
        name: 'Database',
        title: 'SQLite · WAL',
        detail: 'File metadata, shares and settings live in an embedded SQLite database.',
      },
      storage: {
        name: 'Storage',
        title: 'Local / object / hybrid',
        detail: 'Keep media on disk, use Oracle or S3-compatible object storage, or combine both.',
      },
      footprint: {
        name: 'Footprint',
        title: '8–9 MiB idle cgroup memory',
        detail: 'Reported on a Linux ARM64 systemd deployment before first sign-in.',
      },
    },
  },
  downloads: {
    title: 'Run Claudy.',
    summary:
      'Get the signed stable release for your Linux server, then finish setup in your browser.',
    binaries: 'Linux binaries',
    unavailable: 'Binaries are unavailable for this release.',
    amd64: 'x86-64 · Intel / AMD',
    arm64: 'AArch64 · 64-bit ARM',
    mib: 'MiB',
    installer: 'Installer',
    checksums: 'SHA-256 checksums',
    signature: 'Signature',
    sources: {
      snapshot: 'Bundled release snapshot.',
      cached: 'Last known stable release.',
      live: 'Official GitHub release.',
    },
    latest: 'Check latest',
    notes: 'Release notes',
    installLead: 'Use a clean directory. Review the installer and',
    verify: 'verify the release',
    installTail:
      'before running it with sudo. After installation, follow the guide for the setup token and HTTPS reverse proxy.',
    quick: {
      title: 'Quick start',
      copy: 'Copy commands',
      copied: 'Copied',
      success: 'Commands copied.',
      copyFallback: 'Copy the selected commands using your keyboard or browser menu.',
      commands: 'Shell installation commands',
      architecture: 'Installation architecture',
      unavailable: 'The installer bundle is unavailable for this release. See the',
      guide: 'installation guide',
    },
  },
  resources: {
    eyebrow: 'Documentation & open source',
    title: 'Open by design.',
    licenseLead: 'Claudy is licensed under',
    licenseTail: '. Read the source, run it yourself, or contribute on GitHub.',
    install: 'Installation guide',
    api: 'API reference',
    upgrade: 'Updates & backups',
    source: 'Source repository',
    sourceDetail: 'Code, issues and release history.',
  },
  docs: {
    summary: 'Install, configure, integrate and upgrade your Claudy server.',
    seoDescription:
      'Official Claudy documentation: install the Linux binary, configure storage and environment variables, integrate the API, and run signed upgrades.',
    onPage: 'On this page',
    source: 'View upstream source',
    changelog: 'Changelog',
    changelogDescription:
      'Complete Claudy release history and changelog: new features, performance improvements, security hardening, and fixes from the official repository.',
    changelogIntro: 'All notable changes to Claudy are documented in this file.',
    items: {
      installation: {
        title: 'Installation',
        summary: 'Linux setup, HTTPS and first run.',
        seoDescription:
          'Install Claudy on Linux AMD64 or ARM64 with systemd, verify Ed25519 release signatures, configure HTTPS reverse proxy, and complete initial setup.',
      },
      configuration: {
        title: 'Configuration',
        summary: 'Environment variables and storage modes.',
        seoDescription:
          'Configure Claudy environment variables, SQLite database settings, local disk, S3-compatible or Oracle Object Storage modes, and upload limits.',
      },
      api: {
        title: 'API',
        summary: 'Uploads, tokens and client integrations.',
        seoDescription:
          'Claudy HTTP API reference: personal API tokens, file and screenshot uploads, resumable transfers, share links, and ShareX or client integrations.',
      },
      upgrade: {
        title: 'Upgrade',
        summary: 'Signed updates, snapshots and rollback.',
        seoDescription:
          'Upgrade Claudy safely with Ed25519-signed releases, automated SQLite backups, health checks, and instant rollback on Linux systemd servers.',
      },
      oracle: {
        title: 'Oracle Object Storage',
        summary: 'Oracle authentication and bucket setup.',
        seoDescription:
          'Configure Oracle Cloud Infrastructure (OCI) Object Storage for Claudy with API key authentication, buckets, and hybrid local-plus-object storage.',
      },
    },
  },
  footer: {
    summary: 'Self-hosted file sharing.',
    project: 'Project',
    releases: 'Releases',
    docs: 'Docs',
    install: 'Install',
    community: 'Community',
    contributing: 'Contributing',
    security: 'Security',
    issues: 'Issues',
  },
  error: { missing: 'Page not found', generic: 'Something went wrong', home: 'Back to Claudy' },
};
