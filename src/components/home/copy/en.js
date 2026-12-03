// English home page copy. Every other locale mirrors this structure exactly
// (enforced by homeCopy.test.js). `ui` holds the text shown inside the
// redrawn app interfaces.
export default {
  hero: {
    eyebrow: 'Free & open source · for macOS',
    title: 'Your Mac,\none keystroke from done.',
    subtitle: 'Find files and run commands in Launcher, flick the ring to use tools, or reach for voice typing, capture, clipboard history and AI.',
    download: 'Download for Mac',
    source: 'Star on GitHub',
    requirement: 'macOS 13+ · Apple silicon and Intel',
    demoLabel: 'Typeflux demo',
    scenes: {
      agent: {
        label: 'AI Agent',
      },
      launcher: {
        label: 'Launcher',
      },
      voice: {
        label: 'Voice',
        text: 'Move the design review to Thursday at 3 PM and share the agenda with the team.',
      },
      ring: {
        label: 'Ring',
        hint: 'Hold to open, flick toward an action, then release',
      },
    },
  },
  replaces: {
    title: 'One app instead of seven',
    items: {
      dictation: 'Dictation app',
      launcher: 'Launcher',
      chat: 'AI chat',
      capture: 'Screenshot tool',
      recorder: 'Screen recorder',
      clipboard: 'Clipboard manager',
      translator: 'Translator',
    },
  },
  entrances: {
    title: 'Start with the keyboard, mouse or your voice.',
    items: {
      agent: {
        name: 'AI Agent',
        desc: 'Research a topic, edit files or run commands.',
      },
      launcher: {
        name: 'Launcher',
        desc: 'Find apps, search documents, run commands or ask AI.',
      },
      voice: {
        name: 'Voice Input',
        desc: 'Dictate at the cursor or revise selected text by voice.',
      },
      ring: {
        name: 'Ring',
        desc: 'Open actions by your pointer and flick to run one.',
      },
    },
    more: 'Learn more',
  },
  agent: {
    badge: 'AI Agent',
    title: 'A complete AI agent that can actually do things',
    subtitle: 'Research, edit files, run commands and operate apps from one conversation.',
    capabilities: {
      chat: {
        title: 'Conversation',
        desc: 'Long threads, attachments and diagrams',
      },
      web: {
        title: 'Web search',
        desc: 'Find sources and cite them',
      },
      browser: {
        title: 'Built-in browser',
        desc: 'Browse and fill forms in a side panel',
      },
      files: {
        title: 'Your files',
        desc: 'Read and write in approved folders',
      },
      commands: {
        title: 'Commands',
        desc: 'Run shell commands and scripts',
      },
      computer: {
        title: 'Operates apps',
        desc: 'See the screen, click and type',
      },
      code: {
        title: 'Code & projects',
        desc: 'Edit projects and preview the result',
      },
      images: {
        title: 'Images',
        desc: 'Bring your own image provider',
      },
      memory: {
        title: 'Memory & notes',
        desc: 'Remember preferences and save notes',
      },
      skills: {
        title: 'Skills',
        desc: 'Install skills from GitHub',
      },
      mcp: {
        title: 'MCP',
        desc: 'Connect external tools and data',
      },
      models: {
        title: 'Any model',
        desc: 'Cloud, your own API or Ollama',
      },
    },
    examplesTitle: 'Try asking',
    examples: [
      'Sort Downloads by file type',
      'Find out why my Mac is overheating',
      'Summarize three PDFs and save notes',
      'Turn GitHub notifications into tasks',
      'Build a timestamp converter',
      'Rename photos by date taken',
    ],
    modesTitle: 'Choose what needs approval',
    modes: {
      strict: {
        name: 'Ask every time',
        desc: 'Approve every tool call',
      },
      standard: {
        name: 'Standard',
        desc: 'Read freely, ask before making changes',
      },
      auto: {
        name: 'Full auto',
        desc: 'Run trusted tasks automatically',
      },
    },
    demo: {
      user: 'Tidy up my Downloads folder: sort files into folders by type and delete installers older than a month.',
      steps: [
        {
          label: 'Listed 214 files in ~/Downloads',
          state: 'done',
        },
        {
          label: 'Created Images, Documents, Archives',
          state: 'done',
        },
        {
          label: 'Delete 12 old installers (3.1 GB)',
          state: 'approve',
        },
      ],
      approve: 'Allow',
      answer: 'Sorted 202 files into 5 folders. Waiting for your OK to delete 12 installers.',
      agentLabel: 'Typeflux Agent',
    },
  },
  launcher: {
    badge: 'Launcher',
    title: 'Type a few letters. Find anything, run anything.',
    subtitle: 'Find apps, search inside documents, run commands or press ⌘↩ to ask AI.',
    capabilities: {
      files: {
        title: 'Every file',
        desc: 'Match file names by pinyin or path',
      },
      content: {
        title: 'Inside documents',
        desc: 'Search inside PDFs and more (Apple silicon)',
      },
      commands: {
        title: 'Any command',
        desc: 'Use the floating terminal, Terminal or iTerm',
      },
      ask: {
        title: 'One key to AI',
        desc: 'Type a question and press ⌘↩',
      },
      apps: {
        title: 'Apps & windows',
        desc: 'Open, switch or quit apps',
      },
      system: {
        title: 'System controls',
        desc: 'Sleep, dark mode, Bluetooth and live stats',
      },
      web: {
        title: 'Web & browser',
        desc: 'Jump to open tabs and bookmarks',
      },
      calc: {
        title: 'Instant answers',
        desc: 'Calculate, convert or translate as you type',
      },
    },
    demos: {
      apps: 'Open apps',
      files: 'Find files',
      cmd: 'Run commands',
      translate: 'Translate',
      quickAsk: 'Quick answers',
      calendar: 'Calendar',
      monitor: 'System monitor',
      system: 'Mac specs',
    },
    placeholder: 'Search or ask anything…',
    demosTitle: 'See it in action',
  },
  forms: {
    badge: 'Looks',
    title: 'Shows up the way you like it',
    tabs: {
      capsule: 'Voice capsule',
      chat: 'Chat & launcher',
    },
    capsule: {
      bottom: {
        name: 'Bottom capsule',
        desc: 'Check dictation status at a glance',
      },
      orb: {
        name: 'Orb capsule',
        desc: 'Moves with your voice; hover for controls',
      },
      corner: {
        name: 'Corner card',
        desc: 'See words appear beneath the menu bar',
      },
      notch: {
        name: 'Notch island',
        desc: 'Fits around the MacBook notch',
      },
    },
    chat: {
      launcher: {
        name: 'Full launcher',
        desc: 'Center it or remember its last position',
      },
      compact: {
        name: 'Search bar',
        desc: 'A single line until you type',
      },
      quick: {
        name: 'Quick answer',
        desc: 'Answers stay in Launcher',
      },
      workspace: {
        name: 'Workspace',
        desc: 'Chat history, browser and previews together',
      },
    },
    sample: {
      search: 'Search or ask anything…',
    },
  },
  voice: {
    badge: 'Voice Input',
    title: 'Talk at the speed of thought, in any app',
    subtitle: 'Hold Fn to speak, then release to insert text at the cursor.',
    points: [
      {
        title: 'Dictate in any app',
        desc: 'Speak into any text field without plugins',
      },
      {
        title: 'Edit by voice',
        desc: 'Select text and say “shorten” or “translate” to replace it',
      },
      {
        title: 'Set the tone',
        desc: 'Set a tone and shortcut for email or chat',
      },
      {
        title: 'Local or cloud',
        desc: 'Whisper and SenseVoice work offline',
      },
    ],
    stats: [
      {
        value: '~200',
        label: 'words per minute',
      },
      {
        value: '60+',
        label: 'languages',
      },
      {
        value: '100%',
        label: 'offline capable',
      },
    ],
    demo: {
      app: 'Mail',
      draft: 'Hi team, quick update: the beta ships Friday, and feedback is due by Wednesday.',
      status: 'Listening…',
      persona: 'Persona: Work email',
    },
  },
  capture: {
    badge: 'Screenshots',
    title: 'Screenshots, long screenshots and screen recordings',
    subtitle: 'Capture a region or scrolling page, record a GIF, then copy text, redact details or ask AI.',
    modes: {
      region: {
        name: 'Region',
        desc: 'Align edges with a magnifier',
      },
      fullScreen: {
        name: 'Full screen',
        desc: 'Capture an entire display in one press',
      },
      scrolling: {
        name: 'Long screenshot',
        desc: 'Scroll and stitch a long page',
      },
      recording: {
        name: 'Screen recording',
        desc: 'Record sound and camera, then trim',
      },
      gif: {
        name: 'GIF',
        desc: 'Turn a short recording into a GIF',
      },
    },
    toolsTitle: 'Edit your capture',
    tools: ['Arrows & markup', 'Step numbers', 'Pixelate', 'Mask phone numbers', 'Style the background', 'Pin to screen', 'Copy text', 'Translate capture', 'Ask AI'],
  },
  clipboard: {
    badge: 'Clipboard',
    title: 'Find anything you copied.',
    subtitle: 'Press {shortcut} to open clipboard history and switch between a list and a card shelf.',
    points: [
      {
        title: 'Choose how long to keep it',
        desc: 'Keep history for a day or forever; pin what matters',
      },
      {
        title: 'Search and paste',
        desc: 'Search, filter by app or paste with ⌘1–9',
      },
      {
        title: 'Saved snippets',
        desc: 'Save addresses and replies you use often',
      },
    ],
    retentionTitle: 'Keep history for',
    retention: ['1 day', '1 week', '1 month', '1 year', 'Forever'],
    cards: {
      text: {
        kind: 'Text',
        time: 'Pinned',
        body: 'Shipping address: 88 Market Street, Suite 1203, San Francisco',
      },
      link: {
        kind: 'Link',
        time: '2 min ago',
        body: 'typeflux.app/releases',
      },
      code: {
        kind: 'Code',
        time: '5 min ago',
        body: 'git commit -m "feat: add dark mode support"',
      },
      image: {
        kind: 'Image',
        time: '12 min ago',
        body: '1920 × 1080 · 842 KB',
      },
      note: {
        kind: 'Text',
        time: 'Yesterday',
        body: 'Design review moved to Thursday 3 PM',
      },
    },
    search: 'Search clipboard',
  },
  ring: {
    badge: 'Ring',
    title: 'A ring of actions, right at your pointer',
    subtitle: 'Open up to eight actions at your pointer, with a different set for each app.',
    tryTitle: 'Press and hold the desktop below',
    centerTitle: 'Typeflux',
    ran: 'Ran “{action}”',
    actions: {
      dictation: 'Voice input',
      ask: 'Chat',
      translate: 'Translate selection',
      screenshot: 'Screenshot',
      screenshotText: 'Copy text from screen',
      clipboard: 'Clipboard history',
    },
    label: 'Ring demo. Press and hold to open the ring at the pointer.',
    steps: [
      ['Hold', 'anywhere below, or hold Space'],
      ['Aim', 'to highlight a slice'],
      ['Release', 'to run; return to center to cancel'],
      ['Tap', 'to keep it open, then press 1–6'],
    ],
    holding: 'Holding…',
    effects: {
      dictation: 'Started voice input at the cursor',
      ask: 'Opened the launcher next to the pointer with the selection as context',
      translate: 'Translated the selected text',
      screenshot: 'Started a region screenshot',
      screenshotText: 'Recognised and copied the text in the region',
      clipboard: 'Opened clipboard history',
    },
    doc: {
      title: 'Weekly notes',
      heading: 'Product sync · Oct 21',
      lines: [
        '1. Finalize the Q4 release checklist before Friday.',
        '3. Share the updated onboarding flow with the design team.',
        '4. Review analytics and customer feedback next Tuesday.',
      ],
      selected: 'The ring opens right under the pointer, so every action is one flick away.',
    },
  },
  more: {
    title: 'And dozens of small things you will use every day',
    items: {
      translate: {
        name: 'Translation',
        desc: 'Compare translations of text or screen regions',
      },
      wordBook: {
        name: 'Word book',
        desc: 'Look up words and save them',
      },
      calendar: {
        name: 'Calendar',
        desc: 'Month view, holidays, lunar dates and events',
      },
      monitor: {
        name: 'System monitor',
        desc: 'CPU, memory, disk, network and processes',
      },
      terminal: {
        name: 'Terminal',
        desc: 'Run one-off commands in a floating window',
      },
      notebook: {
        name: 'Notebook',
        desc: 'Save chats and excerpts as Markdown',
      },
      emoji: {
        name: 'Emoji',
        desc: 'Find and paste emoji by name',
      },
      tabs: {
        name: 'Tabs & bookmarks',
        desc: 'Safari, Chrome, Arc, Edge and Dia',
      },
    },
  },
  custom: {
    badge: 'Make it yours',
    title: 'Missing a feature? Build it in a minute.',
    subtitle: 'Have AI build a tool, or extend Launcher with your own scripts.',
    items: {
      aiBuild: {
        title: 'Let AI build it',
        desc: 'Describe a tool, test it and add it to Launcher',
      },
      workflows: {
        title: 'Workflows in any language',
        desc: 'Run Python, Node or Shell with a keyword',
      },
      gallery: {
        title: '18 ready-made workflows',
        desc: 'Install converters, formatters and QR tools',
      },
      alfred: {
        title: 'Alfred-compatible output',
        desc: 'Reuse Alfred Script Filter output',
      },
      aiCommands: {
        title: 'Your own AI commands',
        desc: 'Use keywords to polish or summarize text',
      },
      hotkeys: {
        title: 'Hotkeys for anything',
        desc: 'Give any keyword a global shortcut',
      },
      skills: {
        title: 'Agent skills',
        desc: 'Install task skills from GitHub',
      },
      mcp: {
        title: 'MCP servers',
        desc: 'Connect your own tools and data',
      },
    },
    demo: {
      user: 'Build me a tool: type ts and a Unix timestamp to see the local date.',
      steps: ['Wrote workflow “ts” in Python', 'Tested with 1760000000', 'Ready to save'],
      result: 'ts 1760000000 → 2025-10-09 08:53:20 UTC',
      save: 'Save to launcher',
    },
  },
  scenarios: {
    title: 'One app, from morning to night',
    tabs: {
      developer: {
        name: 'Developers',
        steps: [
          'Run > git status from Launcher.',
          'Ask AI to diagnose a failing test from its logs.',
          'Dictate a commit message or review in your editor.',
          'Attach a scrolling screenshot to an issue.',
        ],
      },
      writer: {
        name: 'Writers & marketers',
        steps: [
          'Have AI research a topic and save notes.',
          'Find a report by searching for a line you remember.',
          'Dictate a rough draft and edit it later.',
          'Recover an excerpt from the clipboard shelf.',
        ],
      },
      student: {
        name: 'Students & researchers',
        steps: [
          'Ask AI to compare three papers.',
          'Copy text from a slide or scanned PDF.',
          'Record a GIF walkthrough for a classmate.',
          'Save unfamiliar words as you read.',
        ],
      },
      global: {
        name: 'Cross-language work',
        steps: [
          'Select a message and translate it with fy.',
          'Dictate a reply and translate it into their language.',
          'Translate text from an image or video subtitle.',
          'Ask AI to draft a reply in their language.',
        ],
      },
    },
  },
  privacy: {
    title: 'Powerful, and still yours',
    subtitle: 'Choose where data is processed, which folders are accessible and what needs approval.',
    items: [
      {
        title: 'On-device dictation',
        desc: 'Offline speech models keep audio on your Mac.',
      },
      {
        title: 'Your choice of model',
        desc: 'Connect OpenAI-compatible APIs, Anthropic, Responses or Ollama.',
      },
      {
        title: 'Private chats',
        desc: 'Private chat history stays on this Mac.',
      },
      {
        title: 'Tool permissions',
        desc: 'Grant folder access and approve changes by default.',
      },
      {
        title: 'Cloud processing',
        desc: 'Cloud requests go to the provider you choose.',
      },
      {
        title: 'Open source',
        desc: 'Audit the source under AGPL-3.0.',
      },
    ],
  },
  ios: {
    badge: 'Coming soon',
    title: 'Typeflux for iPhone is on the way',
    desc: 'Continue chats and dictate on iPhone with Typeflux Cloud or your own model.',
  },
  closing: {
    title: 'Get it done with one keystroke',
    subtitle: 'Find files, flick the ring, capture a long page or hand a task to AI.',
    download: 'Download Typeflux Free',
    github: 'Star on GitHub',
  },
  ui: {
    launcher: {
      hints: ['↑ Recent', '⌘↩ Ask AI', '⌘K Context'],
      appsGroup: 'Applications',
      filesGroup: 'Files',
      aiGroup: 'AI',
      askAi: 'Ask AI',
      open: 'Open',
    },
    apps: {
      items: ['Mail', 'Notes', 'Calendar', 'Music', 'Photos', 'Terminal', 'Preview'],
    },
    files: {
      query: 'invoice',
      items: [
        ['invoice-2026-09.pdf', '~/Documents/Finance'],
        ['invoice-2026-08.pdf', '~/Downloads'],
        ['expenses-q3.xlsx', '~/Documents/Finance'],
      ],
      contentGroup: 'Matches inside files',
      contentItem: ['meeting-notes.md', '…send the September invoice to finance by Friday…'],
    },
    monitor: {
      chip: 'System monitor',
      placeholder: 'Filter processes: name or PID',
      live: 'Live · every second · Apple M3 Max · 14 cores · 36 GB',
      uptime: 'Battery 99% · Thermal normal',
      cards: {
        cpu: ['CPU', '14 cores · load 3.10'],
        mem: ['Memory', '22.4 GB / 36 GB'],
        disk: ['Disk', 'read 12 MB/s · write 640 KB/s'],
        net: ['Network', '↑ 4.2 KB/s'],
      },
      processes: 'Processes · 612',
      sorts: ['By CPU', 'By memory', 'By disk'],
      cols: ['Name', 'CPU', 'Memory', 'Disk', 'PID'],
      hints: '↑↓ Select · ⇥ Switch metric · ⌘O Own window · esc Back',
    },
    calendar: {
      chip: 'Calendar',
      placeholder: 'Dates, holidays or events: 12-25, next Friday…',
      month: 'October 2026',
      monthSub: 'Q4 2026',
      weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
      todayButton: 'Today ⌘T',
      dayTitle: 'October 21',
      dayWeek: 'Wed',
      today: 'Today',
      dayMeta: 'Week 43 · Day 294',
      eventsTitle: 'Events',
      events: [['10:00', 'Product review'], ['15:30', 'Design review']],
      newEvent: 'New event ⌘N',
      legend: ['Day off', 'Make-up workday'],
      marks: [[12, 'Columbus Day'], [31, 'Halloween']],
      holidayPlan: false,
      hints: '←→↑↓ Pick a date · ⌘←→ Month · ⇥ Events · ↩ Open · esc Back',
    },
    system: {
      chip: 'Mac specs',
      placeholder: 'Search specs: IP, serial, resolution, battery…',
      nav: ['Overview', 'Processor', 'Memory', 'Storage', 'Displays', 'Network', 'Battery', 'System'],
      device: 'MacBook Pro (14-inch)',
      deviceSub: 'Apple M3 Max · macOS 26',
      tiles: [
        ['Processor', 'Apple M3 Max', '14-core CPU · 30-core GPU'],
        ['Memory', '36 GB', 'Unified memory'],
        ['Storage', '995 GB', '509 GB available'],
        ['Display', '3024 × 1964', '120 Hz'],
        ['Network', 'Wi-Fi', '192.168.1.20'],
        ['Battery', '99%', 'On battery'],
      ],
      status: 'Read just now',
      hints: '↑↓ Select · ↩ Copy · ⌘1–8 Section',
      copyReport: '⇧⌘C Copy report',
    },
    translate: {
      chip: 'Translate',
      query: 'bonjour',
      detected: 'Detected French',
      target: 'English',
      engine: 'AI · Typeflux Cloud',
      wordBook: 'Word book',
      word: 'bonjour',
      meaning: 'hello',
      phonetics: ['/bɔ̃.ʒuʁ/', 'bon-ZHOOR'],
      defs: [['interj.', 'hello; good morning; good day'], ['n.', 'a greeting; a hello']],
      example: ['Bonjour, comment ça va ?', 'Hello, how are you?'],
      synonymsLabel: 'Similar',
      synonyms: ['salut', 'coucou', 'bonsoir'],
      compare: 'Compare',
      local: 'On-device',
      localTag: 'Stays on this Mac',
      localResult: 'hello',
      hints: '↩ Copy first · ⌘1–9 Copy nth · ⌥↩ Insert · ⇥ Swap languages',
    },
    quickAsk: {
      chip: 'Quick answer',
      query: 'How do I make my MacBook battery last longer?',
      title: 'A few things that help most',
      sections: [
        [
          'Settings',
          [
            'Turn on Low Power Mode when you are away from power.',
            'Lower screen brightness a step or two; the display uses the most energy.',
          ],
        ],
        [
          'Habits',
          [
            'Quit apps you are not using, especially browser tabs with video.',
            'Keep macOS updated for the latest battery fixes.',
          ],
        ],
      ],
      tail: 'Want me to check which apps are using the most energy right now?',
      actions: ['Copy', 'Follow up'],
      actionsRight: ['Open in chat', 'New question'],
    },
    terminal: {
      title: '$ git log --oneline -5',
      running: 'Running',
      shell: 'zsh · login + interactive',
      interrupt: '^C Interrupt',
      stop: 'Stop',
    },
    chat: {
      newChat: 'New chat',
      search: 'Search chats',
      scopes: ['All', 'Cloud', 'This Mac'],
      groups: ['Today', 'Yesterday', 'Earlier'],
      conversations: [
        ['Tidy up Downloads', '20:47'],
        ['Weekly report draft', '15:52'],
        ['Text from a screenshot', '13:15'],
        ['Build a Tetris game', '22:38'],
        ['How to name a puppy', '22:38'],
        ['Set up SSH to a server', '20:41'],
        ['Plan a weekend trip', 'Oct 18'],
        ['Rewrite this headline', 'Oct 18'],
      ],
      composer: 'Ask anything, / for commands',
      user: 'Alex',
      empty: 'What would you like to ask?',
      emptyHint: 'Press ⌘Space anywhere · hold Fn to speak',
    },
    clipboard: {
      forms: ['List', 'Shelf'],
      tabs: ['Clipboard', 'Transcripts', 'Snippets'],
      items: [
        ['Launch checklist', 'Text · 18 words · Notes · 2 min ago'],
        ['https://typeflux.app/releases', 'Link · typeflux.app · Safari · 5 min ago'],
        ['PNG · 1280×720 · 642 KB', 'Preview · 21 min ago'],
        ['Design review moved to Thursday 3 PM', 'Text · 7 words · Mail · 1 hr ago'],
      ],
      count: '500 items',
      actions: [['Quick Look', '⌘Y'], ['Pin', '⌘P'], ['Paste', '↩']],
      shelfHints: '↩ Paste · ⌘↩ Plain text · Space Preview · ⌘P Pin · ⌘1–9 Quick paste',
    },
    capture: {
      size: '640 × 360 pt · 1280 × 720 px',
      sources: ['Region', 'Window', 'Full screen'],
      options: 'Options',
      recover: 'Recover (2)',
      start: 'Start recording',
      recordInfo: '1280 × 720 · MP4 · 30 FPS · countdown 3 s',
      recordHints: '↩ Start · esc Cancel · ⇥ Switch source',
      editorTitle: 'Recording 2026-10-21 10.24.35',
      setCurrent: 'Set to current',
      keep: 'Keep 6.0 s (full)',
      meta: '1280 × 720 · 30 FPS · about 2.4 MB',
      metaSub: 'Video · with sound',
      saveTo: 'Save to Desktop',
      copy: 'Copy',
      saveMp4: 'Save MP4',
      saveGif: 'Save GIF',
      scrolling: 'Auto-scrolling · move the mouse to take over',
      stitched: '3 screens stitched',
      trimStart: 'Start',
      trimEnd: 'End',
    },
    voice: {
      app: 'Notes',
      listening: 'Listening',
      transcript: 'Hello, can you help me?',
      cancel: 'Cancel',
      done: 'Done',
    },
    ring: {
      actionsCount: '6 ACTIONS',
    },
    desktop: {
      menus: ['File', 'Edit', 'View', 'Window', 'Help'],
      clock: 'Wed Oct 21  10:24',
    },
  },
}
