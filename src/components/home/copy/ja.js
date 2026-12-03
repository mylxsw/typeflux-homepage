export default {
  hero: {
    eyebrow: '無料・オープンソース · macOS アプリ',
    title: 'ワンキーで、\nMac の作業が楽に',
    subtitle: 'ランチャーでファイルを探し、リングからツールを実行。音声入力、画面キャプチャ、クリップボード履歴、AI も使えます。',
    download: 'Mac 版をダウンロード',
    source: 'GitHub でスター',
    requirement: 'macOS 13 以降 · Apple シリコン／Intel',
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
        hint: '長押しで開き、使う項目に向けて離す',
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
    title: 'キー、マウス、声で。',
    items: {
      agent: {
        name: 'AI エージェント',
        desc: '調べもの、ファイル編集、コマンド実行を任せる。',
      },
      launcher: {
        name: 'ランチャー',
        desc: 'アプリや書類を探す。コマンドや AI も。',
      },
      voice: {
        name: '音声入力',
        desc: '声で入力し、選択した文章も声で直せる。',
      },
      ring: {
        name: 'リング',
        desc: 'ポインタのそばで開き、使う項目に向けて離す。',
      },
    },
    more: '詳しく見る',
  },
  agent: {
    badge: 'AI エージェント',
    title: '本当に仕事を片づけてくれる AI エージェント',
    subtitle: '調べもの、ファイル編集、コマンド実行、アプリ操作まで任せられます。',
    capabilities: {
      chat: {
        title: '会話',
        desc: '長い会話、添付、図表',
      },
      web: {
        title: 'Web 検索',
        desc: '調べて出典を示す',
      },
      browser: {
        title: '内蔵ブラウザ',
        desc: 'サイドバーで閲覧・フォーム入力',
      },
      files: {
        title: 'あなたのファイル',
        desc: '許可したフォルダの読み書き',
      },
      commands: {
        title: 'コマンド実行',
        desc: 'シェルコマンドやスクリプトを実行',
      },
      computer: {
        title: 'アプリを操作',
        desc: '画面を見てクリック・入力',
      },
      code: {
        title: 'コードとプロジェクト',
        desc: 'プロジェクトを直してプレビュー',
      },
      images: {
        title: '画像生成',
        desc: '好みの画像生成サービスに接続',
      },
      memory: {
        title: 'メモリとノート',
        desc: '好みを記憶し、回答をノートに保存',
      },
      skills: {
        title: 'Skills',
        desc: 'GitHub からスキルを追加',
      },
      mcp: {
        title: 'MCP',
        desc: '外部ツールやデータに接続',
      },
      models: {
        title: 'どのモデルでも',
        desc: 'Cloud、自前の API、Ollama',
      },
    },
    examplesTitle: 'こんなふうに聞いてみて',
    examples: [
      'ダウンロードを種類別に整理して',
      'Mac が熱くなる原因を調べて',
      'PDF 3 本を要約してノートに保存',
      'GitHub の通知をタスクにまとめて',
      'タイムスタンプ変換ツールを作って',
      '撮影日で写真の名前をそろえて',
    ],
    modesTitle: '操作ごとに確認レベルを選ぶ',
    modes: {
      strict: {
        name: '毎回確認',
        desc: 'ツールを使うたびに確認',
      },
      standard: {
        name: '標準',
        desc: '読み取りは自動、変更前は確認',
      },
      auto: {
        name: '全自動',
        desc: '任せたい作業を自動で実行',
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
    title: '数文字打って、探す・実行する',
    subtitle: 'アプリや書類を探す、コマンドを実行する、⌘↩ で AI に質問する。',
    capabilities: {
      files: {
        title: 'すべてのファイル',
        desc: 'ピンインやパスでも検索',
      },
      content: {
        title: '書類の中身',
        desc: 'PDF などの本文検索（Apple シリコン）',
      },
      commands: {
        title: 'どんなコマンドも',
        desc: '内蔵ターミナルや iTerm で実行',
      },
      ask: {
        title: 'ワンキーで AI',
        desc: '入力して ⌘↩ で質問',
      },
      apps: {
        title: 'アプリとウインドウ',
        desc: 'アプリの起動・切り替え・終了',
      },
      system: {
        title: 'システム操作',
        desc: 'スリープ、外観、Bluetooth、監視',
      },
      web: {
        title: 'Web とブラウザ',
        desc: '開いているタブやブックマークへ',
      },
      calc: {
        title: 'すぐに答え',
        desc: '入力しながら計算・変換・翻訳',
      },
    },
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
  forms: {
    badge: '見た目',
    title: '好きなかたちで現れる',
    tabs: {
      capsule: '音声カプセル',
      chat: 'チャットとランチャー',
    },
    capsule: {
      bottom: {
        name: '下部カプセル',
        desc: '視線を下げて入力状態を確認',
      },
      orb: {
        name: 'オーブカプセル',
        desc: '声に反応し、カーソルを重ねると操作表示',
      },
      corner: {
        name: 'コーナーカード',
        desc: '画面の隅でリアルタイムに文字表示',
      },
      notch: {
        name: 'ノッチアイランド',
        desc: 'MacBook のノッチに沿って開く',
      },
    },
    chat: {
      launcher: {
        name: 'フルランチャー',
        desc: '中央または前回の位置に表示',
      },
      compact: {
        name: '検索バー',
        desc: '入力するまでは一行だけ',
      },
      quick: {
        name: 'クイック回答',
        desc: 'ランチャー内に回答を表示',
      },
      workspace: {
        name: 'ワークスペース',
        desc: '履歴、ウェブ、ファイルを一画面で',
      },
    },
    sample: {
      search: '検索、またはチャット…',
    },
  },
  voice: {
    badge: '音声入力',
    title: '考えるスピードで、どのアプリにも入力',
    subtitle: 'Fn を押しながら話し、離すとカーソル位置に入力。',
    points: [
      {
        title: 'どのアプリでも',
        desc: '入力欄があれば、プラグインなしで使える',
      },
      {
        title: '声で書き直す',
        desc: '選択した文章に「短く」「翻訳して」と指示',
      },
      {
        title: '場面に合う文体',
        desc: 'メールやチャットごとに文体とキーを設定',
      },
      {
        title: 'ローカルとクラウド',
        desc: 'Whisper や SenseVoice はオフライン対応',
      },
    ],
    stats: [
      {
        value: '~200',
        label: '語 / 分',
      },
      {
        value: '60+',
        label: '言語',
      },
      {
        value: '100%',
        label: 'オフライン対応',
      },
    ],
    demo: {
      app: 'メール',
      draft: 'チームの皆さん、ベータ版は金曜にリリースします。フィードバックは水曜までにお願いします。',
      status: '聞いています…',
      persona: 'ペルソナ：仕事のメール',
    },
  },
  capture: {
    badge: 'スクリーンショット',
    title: 'スクリーンショットも画面録画も',
    subtitle: '範囲や長いページを撮影し、画面を GIF に。文字認識、目隠し、AI への質問も。',
    modes: {
      region: {
        name: '範囲',
        desc: '拡大鏡でピクセルを合わせる',
      },
      fullScreen: {
        name: '全画面',
        desc: '画面全体をワンタッチで撮影',
      },
      scrolling: {
        name: 'スクロール撮影',
        desc: '自動スクロールで一枚に合成',
      },
      recording: {
        name: '画面録画',
        desc: '音声・カメラの収録とトリミング',
      },
      gif: {
        name: 'GIF',
        desc: '短い録画を GIF に変換',
      },
    },
    toolsTitle: '撮ったあともそのまま編集',
    tools: ['矢印と注釈', '手順番号', 'モザイク', '電話番号を隠す', '背景を整える', '画面にピン留め', '文字をコピー', '画像を翻訳', 'AI に聞く'],
  },
  clipboard: {
    badge: 'クリップボード',
    title: 'コピーしたものがすぐ見つかる。',
    subtitle: '{shortcut} で開き、リストとカード棚を切り替えられます。',
    points: [
      {
        title: '保存期間を選ぶ',
        desc: '1 日から無期限まで。大事な項目はピン留め',
      },
      {
        title: '探して貼り付け',
        desc: '全文検索、アプリで絞り込み、⌘1–9 で貼り付け',
      },
      {
        title: '定型文',
        desc: 'よく使う住所や返信をすぐ呼び出し',
      },
    ],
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
    subtitle: 'ポインタのそばに最大 8 項目を表示。使うアプリに合わせて切り替わります。',
    tryTitle: '下のデスクトップを長押し',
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
    label: 'リングのデモ。押したままにするとポインタの位置にリングが開きます。',
    steps: [
      ['長押し', 'で開く（下の画面かスペースキー）'],
      ['移動', 'して使う項目を選ぶ'],
      ['離す', 'と実行。中央に戻すとキャンセル'],
      ['軽く押す', 'と開いたまま。1–6 で選ぶ'],
    ],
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
        desc: '選択した文字や画面を複数エンジンで翻訳',
      },
      wordBook: {
        name: '単語帳',
        desc: '調べた単語をその場で保存',
      },
      calendar: {
        name: 'カレンダー',
        desc: '月間カレンダー、祝日、旧暦、予定',
      },
      monitor: {
        name: 'システムモニタ',
        desc: 'CPU、メモリ、ディスク、プロセス',
      },
      terminal: {
        name: 'ターミナル',
        desc: '小さなフローティングターミナル',
      },
      notebook: {
        name: 'ノート',
        desc: '会話や抜粋を Markdown で保存',
      },
      emoji: {
        name: '絵文字',
        desc: '名前で絵文字を探して貼り付け',
      },
      tabs: {
        name: 'タブとブックマーク',
        desc: 'Safari や Chrome などのタブに移動',
      },
    },
  },
  custom: {
    badge: 'カスタマイズ',
    title: '欲しい機能がない？1 分で作れます。',
    subtitle: 'AI にツール作りを頼むか、自分のスクリプトでランチャーを拡張できます。',
    items: {
      aiBuild: {
        title: 'AI に作らせる',
        desc: '要望を伝え、試してから追加',
      },
      workflows: {
        title: 'どの言語でもワークフロー',
        desc: 'Python、Node、Shell をキーワードで実行',
      },
      gallery: {
        title: 'すぐ使えるワークフロー 18 個',
        desc: '時刻変換や QR コード作成を追加',
      },
      alfred: {
        title: 'Alfred 互換の出力',
        desc: 'Script Filter の出力をそのまま利用',
      },
      aiCommands: {
        title: '自分だけの AI コマンド',
        desc: 'キーワードで推敲や要約を実行',
      },
      hotkeys: {
        title: 'どんな機能もショートカットに',
        desc: '好きなキーワードに共通ショートカット',
      },
      skills: {
        title: 'エージェントのスキル',
        desc: 'GitHub からタスク用スキルを追加',
      },
      mcp: {
        title: 'MCP サーバー',
        desc: '自分のツールやデータを接続',
      },
    },
    demo: {
      user: 'ツールを作って：ts と Unix タイムスタンプを入力したら日付を表示して。',
      steps: ['Python でワークフロー「ts」を作成', '1760000000 でテスト済み', '保存できます'],
      result: 'ts 1760000000 → 2025-10-09 17:53:20（日本時間）',
      save: 'ランチャーに保存',
    },
  },
  scenarios: {
    title: '朝から夜まで、アプリはこれひとつ',
    tabs: {
      developer: {
        name: '開発者',
        steps: [
          'ランチャーで > git status を実行。',
          'ログを AI に読ませ、テスト失敗の原因を探る。',
          'エディタでコミット文やレビューを口述。',
          'エラーページを長い画像にして Issue に添付。',
        ],
      },
      writer: {
        name: 'ライター・マーケター',
        steps: [
          'AI で資料を調べ、要点をノートに保存。',
          '覚えている一文から元のレポートを検索。',
          'アイデアを口述し、あとで下書きを整える。',
          'クリップボードのカードから引用文を回収。',
        ],
      },
      student: {
        name: '学生・研究者',
        steps: [
          'AI に論文 3 本を比べさせて違いを整理。',
          'スライドやスキャン済み PDF から文字をコピー。',
          '操作を録画し、GIF にして同級生に共有。',
          '読書中に出会った知らない単語を単語帳へ。',
        ],
      },
      global: {
        name: '多言語の仕事',
        steps: [
          'メッセージを選び、fy で読みやすい言語に翻訳。',
          '返事を声で書き、相手の言語に翻訳。',
          '画像や動画の字幕を囲んで翻訳。',
          '相手の言語で返信の下書きを AI に頼む。',
        ],
      },
    },
  },
  privacy: {
    title: '高機能でも、主導権はあなたに',
    subtitle: '処理先、ファイルのアクセス範囲、操作の許可を設定できます。',
    items: [
      {
        title: '端末内の音声認識',
        desc: 'オフライン認識なら音声は Mac の中だけ。',
      },
      {
        title: '自分のモデル',
        desc: 'OpenAI 互換 API、Anthropic、Ollama などに対応。',
      },
      {
        title: 'プライベートな会話',
        desc: 'プライベートな会話履歴はこの Mac に保存。',
      },
      {
        title: '操作の許可',
        desc: 'フォルダを許可し、標準では変更前に確認。',
      },
      {
        title: 'クラウド処理',
        desc: 'クラウドの処理は選んだサービスが担当。',
      },
      {
        title: 'オープンソース',
        desc: 'AGPL-3.0 で公開。誰でもコードを確認できます。',
      },
    ],
  },
  ios: {
    badge: '近日公開',
    title: 'iPhone 版を準備中',
    desc: 'iPhone で会話の続きや音声入力を。Cloud と自分のモデルに対応予定。',
  },
  closing: {
    title: 'ワンキーで、用事を片づけよう',
    subtitle: 'ファイルを探す、リングを使う、長いページを撮る。AI に頼むのもすぐ。',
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
      transcript: '会議を木曜の午後に移して',
      cancel: 'キャンセル',
      done: '完了',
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
