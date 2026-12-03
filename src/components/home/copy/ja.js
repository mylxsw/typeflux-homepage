export default {
  hero: {
    title: 'ワンキーで、\nMac の用事が片づく。',
    subtitle: 'ランチャーでファイルを探し、コマンドを実行。マウスのリングから長いスクリーンショット、クリップボード履歴、翻訳を呼び出せます。',
    download: 'Mac 版をダウンロード',
    source: 'GitHub でスター',
    requirement: 'macOS 13+ · Apple シリコンと Intel',
    demoLabel: 'Typeflux デモ',
    scenes: {
      agent: {
        label: 'AI エージェント',
      },
      launcher: {
        label: 'ランチャー',
      },
      voice: {
        label: '音声入力',
        text: 'デザインレビューを木曜の 15 時に移して、議題をチームに共有してください。',
      },
      ring: {
        label: 'リング',
        hint: '長押しでリングを開き、方向を選んで実行',
      },
    },
  },
  replaces: {
    title: '7 つのアプリが、ひとつに',
    items: {
      dictation: '音声入力',
      launcher: 'ランチャー',
      chat: 'AI チャット',
      capture: 'スクリーンショット',
      recorder: '画面録画',
      clipboard: 'クリップボード管理',
      translator: '翻訳',
    },
  },
  entrances: {
    items: {
      agent: {
        name: 'AI エージェント',
        desc: '会話、検索、Web 閲覧、コマンド実行、ファイル操作までこなします。',
      },
      launcher: {
        name: 'ランチャー',
        desc: 'どのアプリも、どのファイルも、どのコマンドも。AI への質問も。',
      },
      voice: {
        name: '音声入力',
        desc: 'どの入力欄にも音声で入力。選択した文章を声で書き直すこともできます。',
      },
      ring: {
        name: 'リング',
        desc: 'よく使う操作を、マウスのすぐ下の放射状メニューに。',
      },
    },
  },
  agent: {
    badge: 'AI エージェント',
    title: '本当に仕事を片づけてくれる AI エージェント',
    capabilities: {
      chat: {
        title: '会話',
      },
      web: {
        title: 'Web 検索',
      },
      browser: {
        title: '内蔵ブラウザ',
      },
      files: {
        title: 'あなたのファイル',
      },
      commands: {
        title: 'コマンド実行',
      },
      computer: {
        title: 'アプリを操作',
      },
      code: {
        title: 'コードとプロジェクト',
      },
      images: {
        title: '画像生成',
      },
      memory: {
        title: 'メモリとノート',
      },
      skills: {
        title: 'Skills',
      },
      mcp: {
        title: 'MCP',
      },
      models: {
        title: 'どのモデルでも',
      },
    },
    modesTitle: 'どこまで任せるかは、あなたが決める',
    modes: {
      strict: {
        name: '毎回確認',
        desc: 'ツールを使うたびに承認を求めます。',
      },
      standard: {
        name: '標準',
        desc: '読み取りは自動、変更の前には確認します。',
      },
      auto: {
        name: '全自動',
        desc: '安心して任せられる長い作業を、すべて自動で実行。',
      },
    },
    demo: {
      user: 'ダウンロードフォルダを整理して。種類別にフォルダに分けて、1 か月以上前のインストーラは削除して。',
      steps: [
        {
          label: '~/Downloads の 214 ファイルを一覧',
          state: 'done',
        },
        {
          label: '画像・書類・アーカイブのフォルダを作成',
          state: 'done',
        },
        {
          label: '古いインストーラ 12 個を削除（3.1 GB）',
          state: 'approve',
        },
      ],
      approve: '許可',
      answer: '202 ファイルを 5 つのフォルダに整理しました。インストーラ 12 個の削除はあなたの確認待ちです。',
      agentLabel: 'Typeflux Agent',
    },
  },
  launcher: {
    badge: 'ランチャー',
    title: '数文字打てば、何でも見つかり、何でも実行できる',
    subtitle: 'オフラインで本文を検索。タブ切り替え、コマンド実行、⌘↩ で AI に質問も。',
    demos: {
      apps: 'アプリを開く',
      files: 'ファイル検索',
      cmd: 'コマンド実行',
      translate: '翻訳',
      quickAsk: 'クイック回答',
      calendar: 'カレンダー',
      monitor: 'システムモニタ',
      system: 'この Mac の構成',
    },
    placeholder: '検索、またはチャット…',
    demosTitle: '実際に見てみよう',
  },
  voice: {
    badge: '音声入力',
    title: '考えるスピードで、どのアプリにも入力',
    subtitle: 'Fn を押したまま話し、離すとカーソル位置に文字が入ります。',
    demo: {
      app: 'メール',
      draft: 'チームの皆さん、ベータ版は金曜にリリースします。フィードバックは水曜までにお願いします。',
      status: '聞いています…',
      persona: 'ペルソナ：仕事のメール',
    },
  },
  capture: {
    badge: 'スクリーンショット',
    title: 'スクリーンショットも、長いページも、画面録画も',
    subtitle: 'スクロールをつなげて撮影し、電話番号を自動で隠せます。録画はトリミングして GIF に。',
    modes: {
      region: {
        name: '範囲',
      },
      fullScreen: {
        name: '全画面',
      },
      scrolling: {
        name: 'スクロール撮影',
      },
      recording: {
        name: '画面録画',
      },
      gif: {
        name: 'GIF',
      },
    },
  },
  clipboard: {
    badge: 'クリップボード',
    title: 'コピーしたものは、いつでも探せます。',
    subtitle: '{shortcut} でクリップボード履歴を開きます。',
    retentionTitle: '履歴の保存期間',
    retention: ['1 日', '1 週間', '1 か月', '1 年', '無期限'],
    cards: {
      text: {
        kind: 'テキスト',
        time: 'ピン留め',
        body: 'お届け先：東京都渋谷区神南 1-2-3 1203 号室',
      },
      link: {
        kind: 'リンク',
        time: '2 分前',
        body: 'typeflux.app/releases',
      },
      code: {
        kind: 'コード',
        time: '5 分前',
        body: 'git commit -m "feat: add dark mode support"',
      },
      image: {
        kind: '画像',
        time: '12 分前',
        body: '1920 × 1080 · 842 KB',
      },
      note: {
        kind: 'テキスト',
        time: '昨日',
        body: 'デザインレビューは木曜 15 時に変更',
      },
    },
    search: 'クリップボードを検索',
  },
  ring: {
    badge: 'リング',
    title: 'ポインタのすぐそばにアクションリング',
    subtitle: '使っているアプリに合わせて、リングの操作が切り替わります。',
    tryTitle: 'デスクトップを押したまま操作へ動かし、離すと実行。',
    centerTitle: 'Typeflux',
    ran: '「{action}」を実行しました',
    actions: {
      dictation: '音声入力',
      ask: 'チャット',
      translate: '選択を翻訳',
      screenshot: 'スクリーンショット',
      screenshotText: '画面の文字を取得',
      clipboard: 'クリップボード履歴',
    },
    label: 'リングのデモ。スペースキーで開き、矢印キーで選び、Enter で実行します。',
    holding: '押しています…',
    effects: {
      dictation: 'カーソル位置で音声入力を開始',
      ask: 'ポインタの近くにランチャーを開き、選択したテキストを文脈にしました',
      translate: '選択したテキストを翻訳しました',
      screenshot: '範囲のスクリーンショットを開始',
      screenshotText: '範囲内の文字を認識してコピーしました',
      clipboard: 'クリップボード履歴を開きました',
    },
    doc: {
      title: '週次メモ',
      heading: '製品定例 · 10/21',
      lines: ['1. 金曜までに Q4 リリースチェックリストを確定。', '3. 新しいオンボーディング案をデザインチームに共有。', '4. 来週火曜にユーザーフィードバックと指標を確認。'],
      selected: 'リングはポインタのすぐ下に開くので、どの操作もひと振りで届きます。',
    },
  },
  more: {
    title: '毎日使える小さな便利機能も、たくさん',
    items: {
      translate: {
        name: '翻訳',
        desc: '複数の翻訳エンジンを並べて比較。選択範囲も画面の一部も。',
      },
      wordBook: {
        name: '単語帳',
        desc: '調べた単語を保存して、あとで復習。',
      },
      calendar: {
        name: 'カレンダー',
        desc: '月表示、祝日、旧暦、あなたの予定。',
      },
      monitor: {
        name: 'システムモニタ',
        desc: 'CPU、メモリ、ディスク、ネットワーク、プロセス。',
      },
      terminal: {
        name: 'ターミナル',
        desc: '小さなフローティングターミナルでコマンドを一度だけ実行。',
      },
      notebook: {
        name: 'ノート',
        desc: 'チャット、AI の結果、画面の文字を Markdown ノートに。',
      },
      emoji: {
        name: '絵文字',
        desc: '名前で絵文字を検索して貼り付け。',
      },
      tabs: {
        name: 'タブとブックマーク',
        desc: 'Safari、Chrome、Arc、Edge、Dia に対応。',
      },
    },
  },
  custom: {
    badge: 'カスタマイズ',
    title: '欲しい機能がない？1 分で作れます。',
    items: {
      aiBuild: {
        title: 'AI に作らせる',
      },
      workflows: {
        title: 'どの言語でもワークフロー',
      },
      gallery: {
        title: 'すぐ使えるワークフロー 18 個',
      },
      alfred: {
        title: 'Alfred 互換の出力',
      },
      aiCommands: {
        title: '自分だけの AI コマンド',
      },
      hotkeys: {
        title: 'どんな機能もショートカットに',
      },
      skills: {
        title: 'エージェントのスキル',
      },
      mcp: {
        title: 'MCP サーバー',
      },
    },
    demo: {
      user: 'ツールを作って：ts と Unix タイムスタンプを入力したら日付を表示して。',
      steps: ['Python でワークフロー「ts」を作成', '1760000000 でテスト済み', '保存できます'],
      result: 'ts 1760000000 → 2025-10-09 17:53:20（日本時間）',
      save: 'ランチャーに保存',
    },
  },
  privacy: {
    title: '高機能でも、主導権はあなたに',
    items: [
      {
        title: 'Mac の中で動く',
        desc: 'ローカル音声モデルはオフラインで使えます。',
      },
      {
        title: '自分のモデルを使う',
        desc: '自分の API キーやローカルモデルを使えます。',
      },
      {
        title: 'プライベートな会話',
        desc: '履歴は端末に保存。外部モデルには会話が送信されます。',
      },
      {
        title: '範囲はあなたが決める',
        desc: 'ファイルのアクセス範囲と確認が必要な操作を設定できます。',
      },
      {
        title: 'オープンソース',
        desc: 'ソースコードは AGPL-3.0 で公開しています。',
      },
    ],
  },
  ios: {
    badge: '近日公開',
    title: 'Typeflux for iPhone を準備中',
    desc: 'iPhone で会話の続きを、音声入力で、Typeflux Cloud または自分のモデルで。現在リリースに向けて準備しています。',
  },
  closing: {
    title: 'ワンキーで、用事を片づけよう',
    subtitle: 'AGPL-3.0 のオープンソースで無料。ダウンロードしたら ⌘Space を押して、何か頼んでみてください。',
    download: 'Typeflux を無料ダウンロード',
    github: 'GitHub でスター',
  },
  ui: {
    launcher: {
      hints: ['↑ 最近の入力', '⌘↩ AI に聞く', '⌘K コンテキスト'],
      appsGroup: 'アプリケーション',
      filesGroup: 'ファイル',
      aiGroup: 'AI',
      askAi: 'AI に聞く',
      open: '開く',
    },
    apps: {
      items: ['メール', 'メモ', 'カレンダー', 'ミュージック', '写真', 'ターミナル', 'プレビュー'],
    },
    files: {
      query: 'invoice',
      items: [['invoice-2026-09.pdf', '~/書類/経理'], ['invoice-2026-08.pdf', '~/ダウンロード'], ['経費-第3四半期.xlsx', '~/書類/経理']],
      contentGroup: 'ファイルの中身',
      contentItem: ['議事録.md', '…金曜までに 9 月の請求書を経理へ…'],
    },
    monitor: {
      chip: 'システムモニタ',
      placeholder: 'プロセスを絞り込む：名前または PID',
      live: 'ライブ · 1 秒ごと · Apple M3 Max · 14 コア · 36 GB',
      uptime: 'バッテリー 99% · 温度 正常',
      cards: {
        cpu: ['CPU', '14 コア · 負荷 3.10'],
        mem: ['メモリ', '22.4 GB / 36 GB'],
        disk: ['ディスク', '読 12MB/s · 書 640K/s'],
        net: ['ネットワーク', '↑ 4.2 KB/s'],
      },
      processes: 'プロセス 612 個',
      sorts: ['CPU 順', 'メモリ順', 'ディスク順'],
      cols: ['名前', 'CPU', 'メモリ', 'ディスク', 'PID'],
      hints: '↑↓ 選択 · ⇥ 指標を切替 · ⌘O 別ウインドウ · esc 戻る',
    },
    calendar: {
      chip: 'カレンダー',
      placeholder: '日付、祝日、予定：12-25、来週金曜…',
      month: '2026年10月',
      monthSub: '令和8年',
      weekdays: ['日', '月', '火', '水', '木', '金', '土'],
      todayButton: '今日 ⌘T',
      dayTitle: '10月21日',
      dayWeek: '水',
      today: '今日',
      dayMeta: '第 43 週 · 294 日目',
      eventsTitle: '予定',
      events: [['10:00', 'プロダクトレビュー'], ['15:30', 'デザインレビュー']],
      newEvent: 'カレンダーで新規作成 ⌘N',
      legend: ['休日', '振替出勤'],
      marks: [[12, 'スポーツの日'], [31, 'ハロウィン']],
      holidayPlan: false,
      hints: '←→↑↓ 日付を選択 · ⌘←→ 月を切替 · ⇥ 予定 · ↩ 開く · esc 戻る',
    },
    system: {
      chip: 'この Mac の構成',
      placeholder: '構成を検索：IP、シリアル、解像度、バッテリー…',
      nav: ['概要', 'プロセッサ', 'メモリ', 'ストレージ', 'ディスプレイ', 'ネットワーク', 'バッテリー', 'システム'],
      device: 'MacBook Pro (14インチ)',
      deviceSub: 'Apple M3 Max · macOS 26',
      tiles: [
        ['プロセッサ', 'Apple M3 Max', '14 コア CPU · 30 コア GPU'],
        ['メモリ', '36 GB', 'ユニファイドメモリ'],
        ['ストレージ', '995 GB', '空き 509 GB'],
        ['ディスプレイ', '3024 × 1964', '120 Hz'],
        ['ネットワーク', 'Wi-Fi', '192.168.1.20'],
        ['バッテリー', '99%', 'バッテリー駆動'],
      ],
      status: '読み取り済み · たった今',
      hints: '↑↓ 選択 · ↩ コピー · ⌘1–8 セクション',
      copyReport: '⇧⌘C レポートをコピー',
    },
    translate: {
      chip: '翻訳',
      query: 'hello',
      detected: '英語を検出',
      target: '日本語',
      engine: 'AI · Typeflux Cloud',
      wordBook: '単語帳',
      word: 'hello',
      meaning: 'こんにちは',
      phonetics: ['UK /həˈləʊ/', 'US /həˈloʊ/'],
      defs: [['interj.', 'こんにちは；もしもし（電話や呼びかけで）'], ['n.', 'あいさつ；「こんにちは」という言葉']],
      example: ['She smiled and said hello to me.', '彼女はほほえんで「こんにちは」と言った。'],
      synonymsLabel: '類義語',
      synonyms: ['hi', 'hey', 'greetings'],
      compare: '比較',
      local: 'デバイス上の翻訳',
      localTag: 'Mac の外に出ません',
      localResult: 'こんにちは',
      hints: '↩ 先頭をコピー · ⌘1–9 n 番目をコピー · ⌥↩ 挿入 · ⇥ 言語を入れ替え',
    },
    quickAsk: {
      chip: 'クイック回答',
      query: 'MacBook のバッテリーを長持ちさせるには？',
      title: '効果の大きい方法',
      sections: [
        ['設定', ['電源から離れるときは低電力モードをオンに。', '画面の明るさを 1〜2 段階下げる。ディスプレイが最も電力を使います。']],
        ['習慣', ['使っていないアプリ、特に動画を再生しているタブは閉じる。', 'macOS を最新にして、バッテリー関連の修正を取り込む。']],
      ],
      tail: '今どのアプリが電力を多く使っているか確認しましょうか？',
      actions: ['コピー', '続けて質問'],
      actionsRight: ['チャットで開く', '新しい質問'],
    },
    terminal: {
      title: '$ git log --oneline -5',
      running: '実行中',
      shell: 'zsh · ログイン + 対話',
      interrupt: '^C 中断',
      stop: '停止',
    },
    chat: {
      newChat: '新しいチャット',
      search: 'チャットを検索',
      scopes: ['すべて', 'クラウド', 'この Mac'],
      groups: ['今日', '昨日', 'それ以前'],
      conversations: [
        ['ダウンロードを整理', '20:47'],
        ['週報の下書き', '15:52'],
        ['スクリーンショットの文字', '13:15'],
        ['テトリスを作って', '22:38'],
        ['子犬の名前を考えて', '22:38'],
        ['SSH でサーバーに接続', '20:41'],
        ['週末の旅行プラン', '10月18日'],
        ['見出しを書き直して', '10月18日'],
      ],
      composer: '質問を入力、/ でコマンド',
      user: 'Alex',
      empty: '何を聞きたいですか？',
      emptyHint: 'どこでも ⌘Space で呼び出し · Fn を押したまま音声入力',
    },
    clipboard: {
      forms: ['リスト', 'カード'],
      tabs: ['クリップボード', '文字起こし', 'スニペット'],
      items: [
        ['リリース前チェックリスト', 'テキスト · 18 文字 · メモ · 2 分前'],
        ['https://typeflux.app/releases', 'リンク · typeflux.app · Safari · 5 分前'],
        ['PNG · 1280×720 · 642 KB', 'プレビュー · 21 分前'],
        ['デザインレビューは木曜 15 時に変更', 'テキスト · 17 文字 · メール · 1 時間前'],
      ],
      count: '500 項目',
      actions: [['クイックルック', '⌘Y'], ['ピン留め', '⌘P'], ['ペースト', '↩']],
      shelfHints: '↩ ペースト · ⌘↩ プレーンテキスト · Space プレビュー · ⌘P ピン留め · ⌘1–9 クイックペースト',
    },
    capture: {
      size: '640 × 360 pt · 1280 × 720 px',
      sources: ['範囲', 'ウインドウ', '全画面'],
      options: 'オプション',
      recover: '録画を復元 (2)',
      start: '録画を開始',
      recordInfo: '1280 × 720 · MP4 · 30 FPS · カウントダウン 3 秒',
      recordHints: '↩ 開始 · esc キャンセル · ⇥ ソース切替',
      editorTitle: '画面録画 2026-10-21 10.24.35',
      setCurrent: '現在位置に',
      keep: '6.0 秒を保持（全体）',
      meta: '1280 × 720 · 30 FPS · 約 2.4 MB',
      metaSub: 'ビデオ · 音声あり',
      saveTo: 'デスクトップに保存',
      copy: 'コピー',
      saveMp4: 'MP4 を保存',
      saveGif: 'GIF を保存',
      scrolling: '自動スクロール中 · マウスを動かすと手動に',
      stitched: '3 画面をつなぎました',
      trimStart: '開始点',
      trimEnd: '終了点',
    },
    voice: {
      app: 'メモ',
      listening: '聞いています',
    },
    ring: {
      actionsCount: '6 つの操作',
    },
    desktop: {
      menus: ['ファイル', '編集', '表示', 'ウインドウ', 'ヘルプ'],
      clock: '10月21日(水) 10:24',
    },
  },
}
