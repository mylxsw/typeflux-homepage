// English home page copy. Every other locale mirrors this structure exactly
// (enforced by homeCopy.test.js). `ui` holds the text shown inside the
// redrawn app interfaces.
export default {
  hero: {
    title: 'Your Mac,\none keystroke from done.',
    subtitle: 'Find files and run commands with Launcher. Flick the Ring for everyday tools like scrolling capture, clipboard history, and translation.',
    download: 'Download for Mac',
    source: 'Star on GitHub',
    requirement: 'macOS 13+ · Apple silicon & Intel',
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
        hint: 'Hold to open the ring, move to an action, release to run',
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
    items: {
      agent: {
        name: 'AI Agent',
        desc: 'Chats, searches, browses, runs commands and works with your files.',
      },
      launcher: {
        name: 'Launcher',
        desc: 'Any app, any file, any command, or a question for AI.',
      },
      voice: {
        name: 'Voice Input',
        desc: 'Dictate into any text field, or select text and say how to change it.',
      },
      ring: {
        name: 'Ring',
        desc: 'Your favorite actions in a radial menu right under the mouse.',
      },
    },
  },
  agent: {
    badge: 'AI Agent',
    title: 'A complete AI agent that can actually do things',
    capabilities: {
      chat: {
        title: 'Conversation',
      },
      web: {
        title: 'Web search',
      },
      browser: {
        title: 'Built-in browser',
      },
      files: {
        title: 'Your files',
      },
      commands: {
        title: 'Commands',
      },
      computer: {
        title: 'Operates apps',
      },
      code: {
        title: 'Code & projects',
      },
      images: {
        title: 'Images',
      },
      memory: {
        title: 'Memory & notes',
      },
      skills: {
        title: 'Skills',
      },
      mcp: {
        title: 'MCP',
      },
      models: {
        title: 'Any model',
      },
    },
    modesTitle: 'You decide how much it can do on its own',
    modes: {
      strict: {
        name: 'Ask every time',
        desc: 'Every tool call waits for your approval.',
      },
      standard: {
        name: 'Standard',
        desc: 'Reads on its own, asks before changing anything.',
      },
      auto: {
        name: 'Full auto',
        desc: 'Runs every step for trusted, long tasks.',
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
    subtitle: 'Search documents offline, switch tabs, run commands, or press ⌘↩ to ask AI.',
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
  voice: {
    badge: 'Voice Input',
    title: 'Talk at the speed of thought, in any app',
    subtitle: 'Hold Fn to speak and release to insert text at the cursor.',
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
    subtitle: 'Stitch scrolling captures, redact phone numbers, and trim recordings for GIF export.',
    modes: {
      region: {
        name: 'Region',
      },
      fullScreen: {
        name: 'Full screen',
      },
      scrolling: {
        name: 'Long screenshot',
      },
      recording: {
        name: 'Screen recording',
      },
      gif: {
        name: 'GIF',
      },
    },
  },
  clipboard: {
    badge: 'Clipboard',
    title: 'Find anything you’ve copied.',
    subtitle: 'Press {shortcut} to open clipboard history.',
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
    subtitle: 'The Ring adapts its actions to the app you’re using.',
    tryTitle: 'Press on the desktop, flick to an action, and release.',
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
    label: 'Ring demo. Press Space to open, use arrow keys to select, and press Enter to run.',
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
        desc: 'Several engines side by side, for selections or screen regions.',
      },
      wordBook: {
        name: 'Word book',
        desc: 'Save words you look up and review them later.',
      },
      calendar: {
        name: 'Calendar',
        desc: 'Months, holidays, lunar dates and your events.',
      },
      monitor: {
        name: 'System monitor',
        desc: 'CPU, memory, disk, network and processes.',
      },
      terminal: {
        name: 'Terminal',
        desc: 'One-off commands in a small floating terminal.',
      },
      notebook: {
        name: 'Notebook',
        desc: 'Markdown notes from chats, AI results and screenshots.',
      },
      emoji: {
        name: 'Emoji',
        desc: 'Search and paste emoji by name.',
      },
      tabs: {
        name: 'Tabs & bookmarks',
        desc: 'Safari, Chrome, Arc, Edge and Dia.',
      },
    },
  },
  custom: {
    badge: 'Make it yours',
    title: 'Missing a feature? Build it in a minute.',
    items: {
      aiBuild: {
        title: 'Let AI build it',
      },
      workflows: {
        title: 'Workflows in any language',
      },
      gallery: {
        title: '18 ready-made workflows',
      },
      alfred: {
        title: 'Alfred-compatible output',
      },
      aiCommands: {
        title: 'Your own AI commands',
      },
      hotkeys: {
        title: 'Hotkeys for anything',
      },
      skills: {
        title: 'Agent skills',
      },
      mcp: {
        title: 'MCP servers',
      },
    },
    demo: {
      user: 'Build me a tool: type ts and a Unix timestamp to see the local date.',
      steps: ['Wrote workflow “ts” in Python', 'Tested with 1760000000', 'Ready to save'],
      result: 'ts 1760000000 → 2025-10-09 08:53:20 UTC',
      save: 'Save to launcher',
    },
  },
  privacy: {
    title: 'Powerful, and still yours',
    items: [
      {
        title: 'Runs on your Mac',
        desc: 'Use local speech models offline.',
      },
      {
        title: 'Bring your own models',
        desc: 'Connect your own API key or local model.',
      },
      {
        title: 'Private conversations',
        desc: 'History stays on your Mac. Remote models still receive the conversation.',
      },
      {
        title: 'You set the limits',
        desc: 'Set file access and choose which actions need approval.',
      },
      {
        title: 'Open source',
        desc: 'Read the source under AGPL-3.0.',
      },
    ],
  },
  ios: {
    badge: 'Coming soon',
    title: 'Typeflux for iPhone is on the way',
    desc: 'Pick up your conversations on iPhone, dictate by voice, and use Typeflux Cloud or your own models. We are preparing the release now.',
  },
  closing: {
    title: 'Get it done with one keystroke',
    subtitle: 'Free and open source under AGPL-3.0. Download it, press ⌘Space and ask for something.',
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
