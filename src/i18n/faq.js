// Home page FAQ, grouped by topic. The visible FAQ section and the FAQPage
// structured data both read these groups (see getFaqItems in ./index.jsx),
// so every question here is also what search engines see.
// Group ids are shared across languages and used as anchors (#faq-<id>).

export const FAQ_GROUP_IDS = ['basics', 'agent', 'voice', 'privacy', 'compare']

export const FAQ_COPY = {
  en: {
    title: 'Frequently asked questions',
    subtitle: 'What Typeflux does, where data goes, and how it compares.',
    jump: 'Topics',
    help: {
      title: 'Still have a question?',
      desc: 'Ask on GitHub. Bug reports and feature ideas are welcome too.',
      link: 'Open an issue',
    },
    groups: [
      {
        id: 'basics',
        title: 'Getting started',
        items: [
          {
            q: 'What is Typeflux?',
            a: 'Typeflux is a free, open-source Mac app with an AI agent, Launcher, voice input, a ring of actions at your pointer, screenshots, recording, clipboard history, translation and a calendar. Open them with shortcuts.',
          },
          {
            q: 'Is Typeflux free to use?',
            a: 'The AGPL-3.0 app is free with local models or your own API keys. Typeflux Cloud is optional.',
          },
          {
            q: 'What do I need to run Typeflux?',
            a: 'macOS 13 or later on Apple silicon or Intel. Text insertion needs Accessibility, screenshots need Screen Recording permission, and document content search needs Apple silicon.',
          },
          {
            q: 'Is there an iPhone app?',
            a: 'An iPhone app is coming for chat and dictation with Typeflux Cloud or your own models.',
          },
        ],
      },
      {
        id: 'agent',
        title: 'AI agent and launcher',
        items: [
          {
            q: 'Can the AI agent change things on my Mac without asking?',
            a: 'By default the agent reads approved folders and asks before editing files, running commands or operating apps. Per chat, choose approval every time or full auto.',
          },
          {
            q: 'Which AI models can I use?',
            a: 'Choose Typeflux Cloud, OpenAI-compatible APIs, Anthropic, OpenAI Responses or Ollama for each chat. Private chats use your chosen model and store history locally.',
          },
          {
            q: 'Can I add my own tools and workflows?',
            a: 'Ask the agent to build a tool, or write Python, Node or Shell workflows. Alfred Script Filter output, GitHub Skills, MCP and global shortcuts are supported.',
          },
        ],
      },
      {
        id: 'voice',
        title: 'Voice input',
        items: [
          {
            q: 'Which apps does voice input work in?',
            a: 'Any app with a text field, without plugins. Hold Fn and speak to insert text at the cursor, or select text and dictate an edit.',
          },
          {
            q: 'What languages can Typeflux recognize?',
            a: 'Cloud recognition covers over 60 languages. Local models cover languages including English, Chinese, Japanese and Korean.',
          },
          {
            q: 'Can I use voice input offline?',
            a: 'Yes. Download a local speech model for offline dictation without quotas.',
          },
          {
            q: 'Does Typeflux use Whisper?',
            a: 'Yes. WhisperKit runs Whisper medium and large-v3 locally. SenseVoice, Qwen3-ASR and FunASR are also available.',
          },
        ],
      },
      {
        id: 'privacy',
        title: 'Privacy and data',
        items: [
          {
            q: 'Does Typeflux upload my voice data?',
            a: 'Local audio stays on your Mac. Cloud recognition sends audio to the provider you choose. Typeflux itself does not collect voice or text.',
          },
          {
            q: 'Where are my conversations and clipboard history stored?',
            a: 'Clipboard history stays on your Mac for a day to indefinitely. For each chat, choose Typeflux Cloud or keep the history local with your own model.',
          },
        ],
      },
      {
        id: 'compare',
        title: 'Compared with other apps',
        items: [
          {
            q: 'Does Typeflux replace Raycast or Alfred?',
            a: 'Launcher finds apps, files and browser tabs, runs commands and accepts Alfred Script Filter workflows. An AI agent is built in, and you can use both apps side by side.',
          },
          {
            q: 'Is Typeflux a free alternative to Wispr Flow, SuperWhisper or Typeless?',
            a: 'Yes. Typeflux offers free, open-source voice input system-wide. Local dictation has no caps, and capture and clipboard tools are built in.',
          },
          {
            q: 'Is Typeflux the same app as Typeless?',
            a: 'Typeless is a separate app from another team. This site and github.com/mylxsw/typeflux are the official sources for Typeflux.',
          },
          {
            q: 'How is Typeflux different from the ChatGPT or Claude desktop apps?',
            a: 'Pick your own model, including local ones. Open the agent from Launcher and let it edit files, run commands, operate apps or browse within the permissions you grant.',
          },
          {
            q: 'Do I still need CleanShot X, Paste or Maccy?',
            a: 'Typeflux covers scrolling captures, markup, text recognition, MP4 or GIF recording, and searchable clipboard history with pins and snippets. You can keep specialist tools alongside it.',
          },
        ],
      },
    ],
  },
  'zh-CN': {
    title: '常见问题',
    subtitle: '功能、数据处理与常用应用对比。',
    jump: '分类',
    help: {
      title: '还有其他问题？',
      desc: '到 GitHub 上提问，也欢迎反馈问题和功能建议。',
      link: '提交 Issue',
    },
    groups: [
      {
        id: 'basics',
        title: '入门',
        items: [
          {
            q: 'Typeflux 是什么？',
            a: 'Typeflux 是开源免费的 Mac 工具，内置 AI 助手、超级搜索、语音输入、圆环、截图录屏、剪贴板和翻译。',
          },
          {
            q: 'Typeflux 是免费的吗？',
            a: 'Typeflux 客户端以 AGPL-3.0 开源，所有功能免费。可使用本地模型或自己的 API 密钥，Cloud 按需选择。',
          },
          {
            q: '运行 Typeflux 需要什么条件？',
            a: '支持 macOS 13+、Apple 芯片和 Intel。输入文字需辅助功能权限，截图需屏幕录制权限；搜索文档正文需 Apple 芯片。',
          },
          {
            q: 'Typeflux 有 iPhone 版吗？',
            a: 'Typeflux iPhone 版筹备中，可继续对话、语音输入，并选择 Cloud 或自有模型。',
          },
        ],
      },
      {
        id: 'agent',
        title: 'AI 助手与超级搜索',
        items: [
          {
            q: 'AI 会直接修改文件或操作应用吗？',
            a: '在标准模式下，助手自动读取授权文件夹，修改文件、运行命令或操作应用前会征求同意。每次对话可设为每步确认或全自动。',
          },
          {
            q: '可以使用哪些 AI 模型？',
            a: '按对话选择 Typeflux Cloud、OpenAI 兼容 API、Anthropic、OpenAI Responses 或 Ollama；私密对话使用自有模型，记录留在本机。',
          },
          {
            q: '可以添加自己的工具和工作流吗？',
            a: '可请助手编写、测试并添加工具，或用 Python、Node、Shell 写工作流。支持 Alfred Script Filter、GitHub 技能、MCP 与全局快捷键。',
          },
        ],
      },
      {
        id: 'voice',
        title: '语音输入',
        items: [
          {
            q: '语音输入能在哪些应用里使用？',
            a: '任何有输入框的应用都能用，无需插件。按住 Fn 说话，松开后把文字插到光标处；也能选中原文后口述修改。',
          },
          {
            q: '支持识别哪些语言？',
            a: '云端识别支持 60 多种语言。Whisper 等本地语音模型支持中、英、日、韩等语言。',
          },
          {
            q: '没有网络也能语音输入吗？',
            a: '可以。下载本地语音模型后，无需联网即可输入，也没有字数或每周配额限制。',
          },
          {
            q: 'Typeflux 使用 Whisper 吗？',
            a: '支持通过 WhisperKit 本机运行 Whisper medium 和 large-v3，也可选 SenseVoice、Qwen3-ASR 或 FunASR。',
          },
        ],
      },
      {
        id: 'privacy',
        title: '隐私与数据',
        items: [
          {
            q: '我的语音数据会被上传吗？',
            a: '使用本地模型时，音频只留在 Mac。选择云端识别时，音频发给所选服务；Typeflux 不收集语音或转写文本。',
          },
          {
            q: '我的对话和剪贴板历史保存在哪里？',
            a: '剪贴板历史存入 Mac 的本地数据库，保留期从一天到永久。每次对话可单独选择 Typeflux Cloud，或使用自有模型并将私密对话记录留在本机。',
          },
        ],
      },
      {
        id: 'compare',
        title: '与其他应用对比',
        items: [
          {
            q: 'Typeflux 能替代 Raycast 或 Alfred 吗？',
            a: '超级搜索按关键词找应用、文件正文、浏览器标签与书签，也能运行命令、翻译和计算。工作流兼容 Alfred Script Filter，AI 助手内置，可和 Raycast 或 Alfred 同时使用。',
          },
          {
            q: 'Typeflux 可以作为 Wispr Flow、SuperWhisper 或 Typeless 的免费替代品吗？',
            a: '可以。Typeflux 同样提供 macOS 全局语音输入，开源免费，本地模型不限用量。应用内还带超级搜索、截图与剪贴板历史。',
          },
          {
            q: 'Typeflux 和 Typeless 是同一个产品吗？',
            a: 'Typeless 是独立产品。Typeflux 的官方渠道是本站与 github.com/mylxsw/typeflux。',
          },
          {
            q: 'Typeflux 和 ChatGPT、Claude 的桌面应用有什么区别？',
            a: 'Typeflux 支持自选模型（含本地模型）。从超级搜索框打开 Agent 后，可在授权范围内读写文件、跑命令、操作应用和浏览网页。',
          },
          {
            q: '有了 Typeflux，还需要 CleanShot X、Paste 或 Maccy 吗？',
            a: 'Typeflux 内置框选、全屏和长截图，可加标注、提取文字和翻译；录屏可导出 MP4 或 GIF。剪贴板历史可搜索、固定，也支持常用片段。需要专门功能时，也可和其他工具并用。',
          },
        ],
      },
    ],
  },
  'zh-TW': {
    title: '常見問題',
    subtitle: 'Typeflux 功能、資料處理與 App 比較。',
    jump: '分類',
    help: {
      title: '還有其他問題？',
      desc: '到 GitHub 上提問，也歡迎回報問題和功能建議。',
      link: '提交 Issue',
    },
    groups: [
      {
        id: 'basics',
        title: '入門',
        items: [
          {
            q: 'Typeflux 是什麼？',
            a: 'Typeflux 是開源免費的 Mac 工具，有 AI 助理、超級搜尋、語音輸入和游標旁的快捷圓環，也能截圖、錄製螢幕、查剪貼簿、翻譯和看行事曆。',
          },
          {
            q: 'Typeflux 是免費的嗎？',
            a: 'App 採 AGPL-3.0 授權，免費開源，可使用本機模型或自備 API，Cloud 按需使用。',
          },
          {
            q: '執行 Typeflux 需要什麼條件？',
            a: '支援 macOS 13+、Apple 晶片及 Intel。插入文字需輔助使用權限，截圖需螢幕錄製權限；搜尋文件內文需 Apple 晶片。',
          },
          {
            q: 'Typeflux 有 iPhone 版嗎？',
            a: 'Typeflux iPhone 版籌備中，可接續對話、使用語音輸入、選擇 Cloud 或自訂模型。',
          },
        ],
      },
      {
        id: 'agent',
        title: 'AI Agent 與超級搜尋',
        items: [
          {
            q: 'AI Agent 會不會未經允許就改動我的 Mac？',
            a: '預設會自動讀取授權資料夾，修改檔案、執行指令或操作 App 之前會先問。也可為各段對話選擇每步確認或全自動。',
          },
          {
            q: '可以使用哪些 AI 模型？',
            a: '每段對話可選 Typeflux Cloud、OpenAI 相容 API、Anthropic、Responses 或 Ollama；私密對話使用自訂模型。',
          },
          {
            q: '可以加入自己的工具和工作流程嗎？',
            a: '可請 AI 寫工具，或用 Python、Node、Shell 寫工作流程。支援 Alfred Script Filter、GitHub 技能、MCP 與全域快捷鍵。',
          },
        ],
      },
      {
        id: 'voice',
        title: '語音輸入',
        items: [
          {
            q: '語音輸入能在哪些應用程式裡使用？',
            a: '只要有輸入欄就能用，不必裝外掛。按住 Fn 說話，放開後在游標處輸入；也能選取文字後開口修改。',
          },
          {
            q: '支援辨識哪些語言？',
            a: '雲端辨識支援 60 多種語言；Whisper 等本機模型涵蓋中、英、日、韓等語言。',
          },
          {
            q: '沒有網路也能語音輸入嗎？',
            a: '可以。下載本機模型後就能離線輸入，沒有用量上限。',
          },
          {
            q: 'Typeflux 使用 Whisper 嗎？',
            a: '透過 WhisperKit 在本機執行 Whisper medium 或 large-v3，也可選 SenseVoice、Qwen3-ASR 和 FunASR。',
          },
        ],
      },
      {
        id: 'privacy',
        title: '隱私與資料',
        items: [
          {
            q: '我的語音資料會被上傳嗎？',
            a: '本機辨識時，音訊留在 Mac；雲端辨識由你選的服務處理。Typeflux 本身不蒐集語音或文字。',
          },
          {
            q: '我的對話和剪貼簿歷史保存在哪裡？',
            a: '剪貼簿記錄存在 Mac，保留期限可從一天到永久。每段對話可選 Cloud，或用自訂模型並將私密對話記錄留在本機。',
          },
        ],
      },
      {
        id: 'compare',
        title: '與其他應用程式比較',
        items: [
          {
            q: 'Typeflux 能取代 Raycast 或 Alfred 嗎？',
            a: '超級搜尋可找 App、檔案與分頁、下指令和計算，相容 Alfred Script Filter 並內建 AI 助理，也能和 Raycast 或 Alfred 並用。',
          },
          {
            q: 'Typeflux 可以作為 Wispr Flow、SuperWhisper 或 Typeless 的免費替代品嗎？',
            a: '可以。Typeflux 提供開源免費的全系統語音輸入，本機辨識不限字數，也內建截圖和剪貼簿等工具。',
          },
          {
            q: 'Typeflux 和 Typeless 是同一個產品嗎？',
            a: 'Typeless 是獨立產品。Typeflux 的官方管道是本站與 github.com/mylxsw/typeflux。',
          },
          {
            q: 'Typeflux 和 ChatGPT、Claude 的桌面應用程式有什麼不同？',
            a: 'Typeflux 可自選模型（含本機模型）。從超級搜尋框打開 AI 助理後，可在授權範圍內讀寫檔案、下指令、操作 App 和瀏覽網頁。',
          },
          {
            q: '有了 Typeflux，還需要 CleanShot X、Paste 或 Maccy 嗎？',
            a: 'Typeflux 可截長圖、標註、取字與翻譯，錄影支援 MP4 或 GIF。剪貼簿可搜尋、釘選和存片段，專用工具也可並用。',
          },
        ],
      },
    ],
  },
  ja: {
    title: 'よくある質問',
    subtitle: '機能とデータの扱い、ほかの Mac アプリとの違い。',
    jump: 'トピック',
    help: {
      title: 'ほかに質問がありますか？',
      desc: 'GitHub で質問してください。不具合の報告や機能の提案も歓迎します。',
      link: 'Issue を作成',
    },
    groups: [
      {
        id: 'basics',
        title: 'はじめに',
        items: [
          {
            q: 'Typeflux とは何ですか？',
            a: 'Typeflux は無料でオープンソースの Mac アプリです。AI エージェント、ランチャー、音声入力、ポインタのそばに開くリングに加え、画面撮影・録画、クリップボード履歴、翻訳、カレンダーが使えます。',
          },
          {
            q: 'Typeflux は無料ですか？',
            a: 'AGPL-3.0 で公開された無料のアプリです。手持ちの API キーやローカルモデルを使え、Cloud の利用は任意です。',
          },
          {
            q: 'Typeflux を使うには何が必要ですか？',
            a: 'macOS 13 以降の Apple シリコン／Intel Mac に対応。文字入力はアクセシビリティ、撮影は画面収録の許可が必要です。本文検索は Apple シリコン専用です。',
          },
          {
            q: 'iPhone 版はありますか？',
            a: 'iPhone 版は準備中です。iPhone で会話の続きや音声入力に、Cloud または自分のモデルを使えます。',
          },
        ],
      },
      {
        id: 'agent',
        title: 'AI エージェントとランチャー',
        items: [
          {
            q: 'AI エージェントが許可なく Mac を変更することはありますか？',
            a: '標準では許可したフォルダの読み取りは自動で、ファイルの変更、コマンド実行、アプリ操作の前に確認します。会話ごとに毎回確認や全自動に切り替えられます。',
          },
          {
            q: 'どの AI モデルを使えますか？',
            a: '会話ごとに Cloud、OpenAI 互換 API、Anthropic、Responses、Ollama を選べます。プライベートな会話には自分のモデルを使います。',
          },
          {
            q: '自分のツールやワークフローを追加できますか？',
            a: 'AI に作成とテストを頼んでランチャーに追加するか、Python、Node、Shell で書けます。Alfred Script Filter、GitHub のスキル、MCP、共通ショートカットにも対応します。',
          },
        ],
      },
      {
        id: 'voice',
        title: '音声入力',
        items: [
          {
            q: '音声入力はどのアプリで使えますか？',
            a: '入力欄があればプラグインは不要です。Fn を押しながら話すとカーソル位置に入力され、選択した文章も「短く」「翻訳して」と言えば書き換えられます。',
          },
          {
            q: 'どの言語を認識できますか？',
            a: 'クラウド認識は 60 以上の言語に対応します。Whisper などのローカルモデルは日本語、英語、中国語、韓国語などを認識。',
          },
          {
            q: 'オフラインでも音声入力を使えますか？',
            a: 'ローカル音声モデルをダウンロードすれば、オフラインで上限なく使えます。',
          },
          {
            q: 'Typeflux は Whisper を使っていますか？',
            a: 'WhisperKit で Whisper medium と large-v3 を実行できます。SenseVoice、Qwen3-ASR、FunASR も選べます。',
          },
        ],
      },
      {
        id: 'privacy',
        title: 'プライバシーとデータ',
        items: [
          {
            q: '音声データはアップロードされますか？',
            a: 'ローカル認識なら音声は Mac 内に留まります。クラウド認識では選んだサービスに送信され、Typeflux 自体は音声を収集しません。',
          },
          {
            q: '会話とクリップボード履歴はどこに保存されますか？',
            a: 'クリップボード履歴は Mac に保存し、期間は 1 日から無期限まで選べます。会話は Cloud にするか、自分のモデルを使って履歴を Mac に保存します。',
          },
        ],
      },
      {
        id: 'compare',
        title: 'ほかのアプリとの比較',
        items: [
          {
            q: 'Typeflux は Raycast や Alfred の代わりになりますか？',
            a: 'ランチャーでアプリや書類の本文、タブやブックマークを探し、翻訳・計算・コマンド実行ができます。Alfred Script Filter に対応し、AI エージェントも内蔵。既存のアプリと併用できます。',
          },
          {
            q: 'Typeflux は Wispr Flow、SuperWhisper、Typeless の無料の代替になりますか？',
            a: '無料でオープンソースの音声入力を macOS 全体で使えます。ローカル認識に文字数や週ごとの上限はなく、画面撮影やクリップボード履歴も内蔵します。',
          },
          {
            q: 'Typeflux と Typeless は同じアプリですか？',
            a: 'Typeless は別の製品です。Typeflux の公式配布元はこのサイトと github.com/mylxsw/typeflux です。',
          },
          {
            q: 'ChatGPT や Claude のデスクトップアプリとはどう違いますか？',
            a: 'ローカルを含むモデルを自由に選べます。ランチャーから AI エージェントを開けば、許可した範囲でファイルの読み書き、コマンド実行、アプリ操作、ウェブ閲覧を任せられます。',
          },
          {
            q: 'CleanShot X、Paste、Maccy はまだ必要ですか？',
            a: '範囲や長いページの撮影、注釈、画像からの文字認識と翻訳、MP4 や GIF の録画に対応。クリップボード履歴には検索・ピン留め・定型文があり、専用ツールとの併用も可能です。',
          },
        ],
      },
    ],
  },
  ko: {
    title: '자주 묻는 질문',
    subtitle: 'Typeflux 기능, 데이터 처리, 다른 앱과의 차이.',
    jump: '주제',
    help: {
      title: '다른 질문이 있으신가요?',
      desc: 'GitHub에서 질문해 주세요. 버그 제보와 기능 제안도 환영합니다.',
      link: 'Issue 작성',
    },
    groups: [
      {
        id: 'basics',
        title: '시작하기',
        items: [
          {
            q: 'Typeflux는 무엇인가요?',
            a: 'Typeflux는 무료 오픈 소스 Mac 앱입니다. AI 에이전트, 런처, 음성 입력, 포인터 옆의 동작 링, 화면 캡처와 녹화, 클립보드 기록, 번역, 캘린더를 제공합니다.',
          },
          {
            q: 'Typeflux는 무료인가요?',
            a: 'AGPL-3.0으로 공개된 무료 앱입니다. 로컬 모델이나 직접 발급한 API 키를 쓸 수 있으며 Cloud는 선택 사항입니다.',
          },
          {
            q: 'Typeflux를 실행하려면 무엇이 필요한가요?',
            a: 'macOS 13 이상, Apple 실리콘과 Intel을 지원합니다. 텍스트 삽입에는 손쉬운 사용, 캡처에는 화면 기록 권한이 필요합니다. 본문 검색은 Apple 실리콘에서 지원합니다.',
          },
          {
            q: 'iPhone 앱이 있나요?',
            a: 'iPhone 앱은 준비 중입니다. Cloud나 직접 설정한 모델로 대화와 음성 입력을 이어 갈 수 있습니다.',
          },
        ],
      },
      {
        id: 'agent',
        title: 'AI 에이전트와 런처',
        items: [
          {
            q: 'AI 에이전트가 허락 없이 Mac을 변경할 수 있나요?',
            a: '기본 모드에서는 허용한 폴더를 자동으로 읽고, 파일 수정·명령 실행·앱 조작 전에 확인합니다. 대화마다 매번 확인이나 완전 자동을 고를 수 있습니다.',
          },
          {
            q: '어떤 AI 모델을 쓸 수 있나요?',
            a: '대화마다 Cloud, OpenAI 호환 API, Anthropic, Responses, Ollama를 고릅니다. 비공개 대화에는 직접 설정한 모델을 씁니다.',
          },
          {
            q: '나만의 도구와 워크플로를 추가할 수 있나요?',
            a: 'AI에 제작을 맡기거나 Python, Node, Shell로 작성하세요. Alfred Script Filter, GitHub 스킬, MCP, 전역 단축키도 지원합니다.',
          },
        ],
      },
      {
        id: 'voice',
        title: '음성 입력',
        items: [
          {
            q: '음성 입력은 어떤 앱에서 쓸 수 있나요?',
            a: '입력란이 있는 앱이라면 플러그인 없이 쓸 수 있습니다. Fn을 누르고 말하면 커서 위치에 입력되고, 선택한 글도 “줄여 줘”처럼 말로 고칠 수 있습니다.',
          },
          {
            q: '어떤 언어를 인식하나요?',
            a: '클라우드는 60개 이상 언어를 지원합니다. Whisper 등 로컬 모델은 한국어, 영어, 중국어, 일본어 등을 인식합니다.',
          },
          {
            q: '오프라인에서도 음성 입력을 쓸 수 있나요?',
            a: '로컬 모델을 받으면 오프라인에서 한도 없이 입력할 수 있습니다.',
          },
          {
            q: 'Typeflux는 Whisper를 사용하나요?',
            a: 'WhisperKit으로 Whisper medium과 large-v3를 실행합니다. SenseVoice, Qwen3-ASR, FunASR도 지원합니다.',
          },
        ],
      },
      {
        id: 'privacy',
        title: '개인정보와 데이터',
        items: [
          {
            q: '음성 데이터가 업로드되나요?',
            a: '로컬 음성은 Mac에 남습니다. 클라우드에서는 선택한 서비스가 음성을 받고 Typeflux는 직접 수집하지 않습니다.',
          },
          {
            q: '대화와 클립보드 기록은 어디에 저장되나요?',
            a: '클립보드 기록은 Mac에 두고 보관 기간을 하루에서 영구까지 정합니다. 대화는 Cloud를 쓰거나, 내 모델을 쓰고 이 Mac에 기록을 저장합니다.',
          },
        ],
      },
      {
        id: 'compare',
        title: '다른 앱과 비교',
        items: [
          {
            q: 'Typeflux가 Raycast나 Alfred를 대신할 수 있나요?',
            a: '런처로 앱, 파일, 탭을 찾고 명령을 실행하세요. Alfred Script Filter를 지원하고 AI 에이전트가 내장되어 있으며, 다른 앱과 함께 쓸 수 있습니다.',
          },
          {
            q: 'Typeflux는 Wispr Flow, SuperWhisper, Typeless의 무료 대안인가요?',
            a: '무료 오픈 소스 음성 입력을 macOS 전체에서 제공합니다. 로컬 인식은 글자 수나 주간 한도가 없고, 캡처와 클립보드 기록도 들어 있습니다.',
          },
          {
            q: 'Typeflux와 Typeless는 같은 앱인가요?',
            a: 'Typeless는 별도 제품입니다. 공식 배포처는 이 사이트와 github.com/mylxsw/typeflux입니다.',
          },
          {
            q: 'ChatGPT나 Claude 데스크톱 앱과 무엇이 다른가요?',
            a: '로컬 모델을 포함해 모델을 직접 고릅니다. 런처에서 에이전트를 열면 허용 범위에서 파일을 읽고 수정하거나 명령을 실행하고 앱을 조작하거나 웹을 탐색합니다.',
          },
          {
            q: 'CleanShot X, Paste, Maccy가 아직 필요한가요?',
            a: '긴 화면 캡처, 주석, 글자 인식, MP4·GIF 녹화를 지원합니다. 클립보드 기록은 검색, 고정, 문구 저장이 가능하며 전문 앱과 함께 쓸 수 있습니다.',
          },
        ],
      },
    ],
  },
}
