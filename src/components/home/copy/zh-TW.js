export default {
  hero: {
    title: '一個快捷鍵，\nMac 上的事就搞定。',
    subtitle: '用超級搜尋找檔案、執行指令，用滑鼠圓環叫出常用工具。長截圖、剪貼簿和翻譯，開源免費。',
    download: '下載 Mac 版',
    source: '在 GitHub 上按 Star',
    requirement: 'macOS 13+ · Apple 晶片與 Intel',
    demoLabel: 'Typeflux 示範',
    scenes: {
      agent: {
        label: 'AI Agent',
      },
      launcher: {
        label: '超級搜尋',
      },
      voice: {
        label: '語音輸入',
        text: '把設計審查改到週四下午三點，再把議程寄給大家。',
      },
      ring: {
        label: '圓環',
        hint: '按住呼出圓環，移向操作放開即執行',
      },
    },
  },
  replaces: {
    title: '一個 App，抵七個',
    items: {
      dictation: '語音輸入',
      launcher: '超級搜尋',
      chat: 'AI 聊天',
      capture: '截圖工具',
      recorder: '螢幕錄影',
      clipboard: '剪貼簿管理',
      translator: '翻譯工具',
    },
  },
  entrances: {
    items: {
      agent: {
        name: 'AI Agent',
        desc: '能聊天、搜尋、瀏覽網頁、執行指令、處理你的檔案。',
      },
      launcher: {
        name: '超級搜尋',
        desc: '叫出超級搜尋框，就能找 App、搜尋文件內容、執行指令，或直接問 AI。',
      },
      voice: {
        name: '語音輸入',
        desc: '在任何輸入框裡說話打字，或選取文字後說出要怎麼改。',
      },
      ring: {
        name: '圓環',
        desc: '常用操作排成一圈，在滑鼠下方彈出，移向目標放開即執行。',
      },
    },
  },
  agent: {
    badge: 'AI Agent',
    title: '真正能幫你把事做完的 AI Agent',
    capabilities: {
      chat: {
        title: '對話',
      },
      web: {
        title: '上網搜尋',
      },
      browser: {
        title: '內建瀏覽器',
      },
      files: {
        title: '你的檔案',
      },
      commands: {
        title: '執行指令',
      },
      computer: {
        title: '操作 App',
      },
      code: {
        title: '程式碼與專案',
      },
      images: {
        title: '產生圖片',
      },
      memory: {
        title: '記憶與筆記',
      },
      skills: {
        title: 'Skills',
      },
      mcp: {
        title: 'MCP',
      },
      models: {
        title: '任何模型',
      },
    },
    modesTitle: '它能自己做多少，由你決定',
    modes: {
      strict: {
        name: '每步都問',
        desc: '每次呼叫工具都要你核准。',
      },
      standard: {
        name: '標準',
        desc: '讀取類操作自動進行，修改前先問你。',
      },
      auto: {
        name: '全自動',
        desc: '每一步都自動執行，適合放心交給它的長任務。',
      },
    },
    demo: {
      user: '幫我整理「下載項目」資料夾：依類型分到不同資料夾，並刪掉一個月前的安裝檔。',
      steps: [
        {
          label: '已列出 ~/Downloads 中的 214 個檔案',
          state: 'done',
        },
        {
          label: '已建立 圖片、文件、壓縮檔 資料夾',
          state: 'done',
        },
        {
          label: '刪除 12 個舊安裝檔（3.1 GB）',
          state: 'approve',
        },
      ],
      approve: '允許',
      answer: '已把 202 個檔案分到 5 個資料夾。刪除 12 個安裝檔前需要你確認。',
      agentLabel: 'Typeflux Agent',
    },
  },
  launcher: {
    badge: '超級搜尋',
    title: '打幾個字，什麼都找得到、都能執行',
    subtitle: '離線搜內文、切分頁、跑指令，或按 ⌘↩ 問 AI。',
    demos: {
      apps: '開啟 App',
      files: '找檔案',
      cmd: '執行指令',
      translate: '翻譯',
      quickAsk: '快速提問',
      calendar: '行事曆',
      monitor: '系統監控',
      system: '本機配置',
    },
    placeholder: '搜尋或對話…',
    demosTitle: '看看它能做什麼',
  },
  voice: {
    badge: '語音輸入',
    title: '想到哪說到哪，任何 App 都能輸入',
    subtitle: '按住 Fn 說話，放開後文字會出現在游標處。',
    demo: {
      app: '郵件',
      draft: '大家好，同步一下：測試版週五發布，回饋請在週三前提交。',
      status: '正在聆聽…',
      persona: '人設：工作信件',
    },
  },
  capture: {
    badge: '截圖錄影',
    title: '截圖、長截圖、螢幕錄影，一個就夠',
    subtitle: '自動捲動拼接長截圖、遮蔽手機號碼，錄影可裁剪並匯出 GIF。',
    modes: {
      region: {
        name: '框選截圖',
      },
      fullScreen: {
        name: '全螢幕截圖',
      },
      scrolling: {
        name: '長截圖',
      },
      recording: {
        name: '螢幕錄影',
      },
      gif: {
        name: 'GIF',
      },
    },
  },
  clipboard: {
    badge: '剪貼簿',
    title: '複製過的，隨時找回來。',
    subtitle: '按 {shortcut} 開啟剪貼簿紀錄。',
    retentionTitle: '紀錄保留',
    retention: ['1 天', '1 週', '1 個月', '1 年', '永久'],
    cards: {
      text: {
        kind: '文字',
        time: '已釘選',
        body: '收件地址：台北市信義區市府路 45 號 12 樓',
      },
      link: {
        kind: '連結',
        time: '2 分鐘前',
        body: 'typeflux.app/releases',
      },
      code: {
        kind: '程式碼',
        time: '5 分鐘前',
        body: 'git commit -m "feat: add dark mode support"',
      },
      image: {
        kind: '圖片',
        time: '12 分鐘前',
        body: '1920 × 1080 · 842 KB',
      },
      note: {
        kind: '文字',
        time: '昨天',
        body: '設計審查改到週四下午三點',
      },
    },
    search: '搜尋剪貼簿',
  },
  ring: {
    badge: '圓環',
    title: '滑鼠在哪，操作就在哪',
    subtitle: '圓環會依目前的 App 切換常用操作。',
    tryTitle: '按住桌面滑向目標，放開就執行。',
    centerTitle: 'Typeflux',
    ran: '已執行「{action}」',
    actions: {
      dictation: '語音輸入',
      ask: '超級搜尋',
      translate: '翻譯選取文字',
      screenshot: '截圖',
      screenshotText: '截圖取字',
      clipboard: '剪貼簿紀錄',
    },
    label: '圓環示範。按空白鍵開啟，用方向鍵選擇，再按 Enter 執行。',
    holding: '按住中…',
    effects: {
      dictation: '在游標處開始語音輸入',
      ask: '在滑鼠附近打開超級搜尋框，選取的文字已作為脈絡',
      translate: '已翻譯選取的文字',
      screenshot: '開始框選截圖',
      screenshotText: '已辨識並拷貝區域中的文字',
      clipboard: '已打開剪貼簿紀錄',
    },
    doc: {
      title: '週會紀錄',
      heading: '產品週會 · 10/21',
      lines: ['1. 週五前完成第四季發布檢查清單。', '3. 把新版引導流程同步給設計團隊審查。', '4. 下週二檢視使用者回饋與使用數據。'],
      selected: '圓環就在滑鼠下方打開，移向目標放開即執行。',
    },
  },
  more: {
    title: '還有許多每天都用得到的小功能',
    items: {
      translate: {
        name: '翻譯',
        desc: '多個翻譯引擎並排比較，選取文字或螢幕區域都能翻。',
      },
      wordBook: {
        name: '單字本',
        desc: '查過的字存下來，隨時複習。',
      },
      calendar: {
        name: '行事曆',
        desc: '月曆、假日、農曆和你的行程。',
      },
      monitor: {
        name: '系統監控',
        desc: 'CPU、記憶體、磁碟、網路和處理程序。',
      },
      terminal: {
        name: '終端機',
        desc: '在小型浮動終端機裡執行一次性指令。',
      },
      notebook: {
        name: '筆記本',
        desc: '對話、AI 結果、截圖文字都能存成 Markdown 筆記。',
      },
      emoji: {
        name: '表情符號',
        desc: '依名稱搜尋並貼上表情符號。',
      },
      tabs: {
        name: '分頁與書籤',
        desc: '支援 Safari、Chrome、Arc、Edge 和 Dia。',
      },
    },
  },
  custom: {
    badge: '自訂',
    title: '少了個功能？一分鐘做一個。',
    items: {
      aiBuild: {
        title: '讓 AI 幫你做',
      },
      workflows: {
        title: '用任何語言寫工作流程',
      },
      gallery: {
        title: '18 個現成工作流程',
      },
      alfred: {
        title: '相容 Alfred 腳本',
      },
      aiCommands: {
        title: '自訂 AI 指令',
      },
      hotkeys: {
        title: '任何功能都能綁快捷鍵',
      },
      skills: {
        title: 'Agent 技能',
      },
      mcp: {
        title: 'MCP 服務',
      },
    },
    demo: {
      user: '幫我做個工具：輸入 ts 加一個 Unix 時間戳，就顯示對應的日期。',
      steps: ['已用 Python 寫好工作流程「ts」', '已用 1760000000 測試通過', '可以儲存了'],
      result: 'ts 1760000000 → 2025-10-09 16:53:20（台北時間）',
      save: '儲存到超級搜尋',
    },
  },
  privacy: {
    title: '能力很強，控制權仍在你手上',
    items: [
      {
        title: '在本機執行',
        desc: '本機語音模型可離線使用。',
      },
      {
        title: '自帶模型',
        desc: '可接入自己的 API 金鑰或本機模型。',
      },
      {
        title: '私密對話',
        desc: '紀錄留在本機。遠端模型仍會收到對話。',
      },
      {
        title: '界線由你設定',
        desc: '限制檔案存取，選擇哪些操作需要確認。',
      },
      {
        title: '開源',
        desc: '程式碼以 AGPL-3.0 公開。',
      },
    ],
  },
  ios: {
    badge: '即將推出',
    title: 'Typeflux iPhone 版正在籌備中',
    desc: '在 iPhone 上繼續你的對話，用語音輸入，使用 Typeflux Cloud 或你自己的模型。我們正在準備上架。',
  },
  closing: {
    title: '一個快捷鍵，把事搞定',
    subtitle: '以 AGPL-3.0 開源、免費。下載後按下 ⌘Space，讓它幫你做點什麼。',
    download: '免費下載 Typeflux',
    github: '在 GitHub 上按 Star',
  },
  ui: {
    launcher: {
      hints: ['↑ 最近輸入', '⌘↩ 問 AI', '⌘K 脈絡'],
      appsGroup: 'App',
      filesGroup: '檔案',
      aiGroup: 'AI',
      askAi: '問 AI',
      open: '開啟',
    },
    apps: {
      items: ['郵件', '備忘錄', '行事曆', '音樂', '照片', '終端機', '預覽程式'],
    },
    files: {
      query: '發票',
      items: [['發票-2026-09.pdf', '~/文件/財務'], ['發票-2026-08.pdf', '~/下載項目'], ['第三季報帳.xlsx', '~/文件/財務']],
      contentGroup: '檔案內容',
      contentItem: ['會議紀錄.md', '…週五前把 9 月發票交給財務…'],
    },
    monitor: {
      chip: '系統監控',
      placeholder: '篩選處理程序：名稱或 PID',
      live: '即時 · 每 1 秒 · Apple M3 Max · 14 核 · 36 GB',
      uptime: '電池 99% · 散熱 正常',
      cards: {
        cpu: ['CPU', '14 核 · 負載 3.10'],
        mem: ['記憶體', '22.4 GB / 36 GB'],
        disk: ['磁碟', '讀 12MB/s · 寫 640K/s'],
        net: ['網路', '↑ 4.2 KB/s'],
      },
      processes: '處理程序 共 612 個',
      sorts: ['依 CPU', '依記憶體', '依磁碟'],
      cols: ['名稱', 'CPU', '記憶體', '磁碟', 'PID'],
      hints: '↑↓ 選擇處理程序 · ⇥ 切換指標 · ⌘O 獨立視窗 · esc 返回',
    },
    calendar: {
      chip: '行事曆',
      placeholder: '日期、節日或行程：12-25、下週五、春節…',
      month: '2026年10月',
      monthSub: '丙午年 · 馬年',
      weekdays: ['日', '一', '二', '三', '四', '五', '六'],
      todayButton: '今天 ⌘T',
      dayTitle: '10月21日',
      dayWeek: '週三',
      today: '今天',
      dayMeta: '農曆九月十二 · 第 43 週 · 第 294 天',
      eventsTitle: '行程',
      events: [['10:00', '產品審查'], ['15:30', '設計審查']],
      newEvent: '在行事曆中新增 ⌘N',
      legend: ['放假', '補班'],
      marks: [[10, '國慶日'], [18, '重陽節']],
      holidayPlan: false,
      hints: '←→↑↓ 選擇日期 · ⌘←→ 切換月份 · ⇥ 行程 · ↩ 開啟 · esc 返回',
    },
    system: {
      chip: '本機配置',
      placeholder: '搜尋配置項：IP、序號、解析度、電池…',
      nav: ['概覽', '處理器', '記憶體', '儲存空間', '顯示與圖形', '網路', '電池', '系統'],
      device: 'MacBook Pro (14 吋)',
      deviceSub: 'Apple M3 Max · macOS 26',
      tiles: [
        ['處理器', 'Apple M3 Max', '14 核 CPU · 30 核 GPU'],
        ['記憶體', '36 GB', '統一記憶體'],
        ['儲存空間', '995 GB', '可用 509 GB'],
        ['顯示與圖形', '3024 × 1964', '120 Hz'],
        ['網路', 'Wi-Fi', '192.168.1.20'],
        ['電池', '99%', '使用電池'],
      ],
      status: '已讀取 · 剛剛',
      hints: '↑↓ 選擇 · ↩ 拷貝 · ⌘1–8 切換分區',
      copyReport: '⇧⌘C 拷貝報告',
    },
    translate: {
      chip: '翻譯',
      query: 'hello',
      detected: '偵測到 英文',
      target: '繁體中文',
      engine: 'AI · Typeflux Cloud',
      wordBook: '單字本',
      word: 'hello',
      meaning: '你好',
      phonetics: ['UK /həˈləʊ/', 'US /həˈloʊ/'],
      defs: [['interj.', '你好；喂（打電話或引起注意時用）'], ['n.', '問候；招呼；「你好」這句話']],
      example: ['She smiled and said hello to me.', '她微笑著對我說了聲「你好」。'],
      synonymsLabel: '近義',
      synonyms: ['hi', 'hey', 'greetings'],
      compare: '對照',
      local: '本機翻譯',
      localTag: '不離開本機',
      localResult: '你好',
      hints: '↩ 拷貝第一項 · ⌘1–9 拷貝第 n 項 · ⌥↩ 插入 · ⇥ 換語言',
    },
    quickAsk: {
      chip: '快速提問',
      query: '怎麼讓 MacBook 電池更耐用？',
      title: '最有效的幾個方法',
      sections: [
        ['設定', ['離開電源時開啟低耗電模式。', '把螢幕亮度調低一兩格，螢幕是最耗電的部件。']],
        ['習慣', ['結束不用的 App，尤其是正在播影片的瀏覽器分頁。', '保持 macOS 為最新版本，及時取得電池相關的修正。']],
      ],
      tail: '要我幫你看看現在哪些 App 最耗電嗎？',
      actions: ['拷貝', '繼續追問'],
      actionsRight: ['在聊天中開啟', '新問題'],
    },
    terminal: {
      title: '$ git log --oneline -5',
      running: '執行中',
      shell: 'zsh · 登入 + 互動',
      interrupt: '^C 中斷',
      stop: '停止',
    },
    chat: {
      newChat: '新對話',
      search: '搜尋對話',
      scopes: ['全部', '雲端', '僅本機'],
      groups: ['今天', '昨天', '更早'],
      conversations: [
        ['整理下載項目', '20:47'],
        ['週報初稿', '15:52'],
        ['擷取截圖中的文字', '13:15'],
        ['幫我做一個俄羅斯方塊', '22:38'],
        ['幫小狗取名字', '22:38'],
        ['設定 SSH 登入伺服器', '20:41'],
        ['週末出遊計畫', '10月18日'],
        ['幫我改寫這個標題', '10月18日'],
      ],
      composer: '輸入問題，/ 呼叫指令',
      user: 'Alex',
      empty: '有什麼想問的？',
      emptyHint: '隨時按 ⌘Space 喚起 · 按住 Fn 語音輸入',
    },
    clipboard: {
      forms: ['列表', '卡片架'],
      tabs: ['剪貼簿', '轉寫', '片段'],
      items: [
        ['發布前檢查清單', '文字 · 18 字 · 備忘錄 · 2 分鐘前'],
        ['https://typeflux.app/releases', '連結 · typeflux.app · Safari · 5 分鐘前'],
        ['PNG · 1280×720 · 642 KB', '預覽程式 · 21 分鐘前'],
        ['設計審查改到週四下午三點', '文字 · 12 字 · 郵件 · 1 小時前'],
      ],
      count: '500 項',
      actions: [['快速查看', '⌘Y'], ['釘選', '⌘P'], ['貼上', '↩']],
      shelfHints: '↩ 貼上 · ⌘↩ 貼上純文字 · Space 預覽 · ⌘P 釘選 · ⌘1–9 快速貼上',
    },
    capture: {
      size: '640 × 360 pt · 1280 × 720 px',
      sources: ['區域', '視窗', '全螢幕'],
      options: '選項',
      recover: '恢復錄影 (2)',
      start: '開始錄影',
      recordInfo: '1280 × 720 · MP4 · 30 FPS · 倒數 3 秒',
      recordHints: '↩ 開始 · esc 取消 · ⇥ 切換來源',
      editorTitle: '錄影 2026-10-21 10.24.35',
      setCurrent: '設為目前',
      keep: '保留 6.0 秒（完整）',
      meta: '1280 × 720 · 30 FPS · 約 2.4 MB',
      metaSub: '影片 · 含聲音',
      saveTo: '儲存到 桌面',
      copy: '拷貝',
      saveMp4: '儲存 MP4',
      saveGif: '儲存 GIF',
      scrolling: '正在自動捲動 · 移動滑鼠即可接手',
      stitched: '已拼接 3 屏',
      trimStart: '起點',
      trimEnd: '終點',
    },
    voice: {
      app: '備忘錄',
      listening: '正在聆聽',
    },
    ring: {
      actionsCount: '6 個操作',
    },
    desktop: {
      menus: ['檔案', '編輯', '顯示方式', '視窗', '輔助說明'],
      clock: '10月21日 週三 10:24',
    },
  },
}
