export default {
  hero: {
    eyebrow: '开源免费 · 为 Mac 打造',
    title: '从超级搜索框开始，\n搞定 Mac 上的日常工作。',
    subtitle: '用超级搜索找文件、跑命令，用圆环调工具；内置语音输入、截图录屏、剪贴板和 AI 助手。',
    download: '下载 Mac 版',
    source: '查看源码',
    requirement: 'macOS 13+ · Apple 芯片与 Intel',
    demoLabel: 'Typeflux 演示',
    scenes: {
      agent: {
        label: 'AI 助手',
      },
      launcher: {
        label: '超级搜索',
      },
      voice: {
        label: '语音输入',
        text: '把设计评审改到周四下午三点，再把议程发给大家。',
      },
      ring: {
        label: '圆环',
        hint: '按住呼出，划向操作松开即执行',
      },
    },
  },
  replaces: {
    title: '常用的几样工具，这里都有。',
    items: {
      dictation: '语音输入',
      launcher: '超级搜索',
      chat: 'AI 助手',
      capture: '截图',
      recorder: '录屏',
      clipboard: '剪贴板历史',
      translator: '翻译',
    },
  },
  entrances: {
    title: '键盘、鼠标或语音，随手即达。',
    items: {
      agent: {
        name: 'AI 助手',
        desc: '查资料、改文件、跑命令。',
      },
      launcher: {
        name: '超级搜索',
        desc: '搜应用和文档，跑命令或问 AI。',
      },
      voice: {
        name: '语音输入',
        desc: '开口就能输入，选中还能改。',
      },
      ring: {
        name: '圆环',
        desc: '鼠标旁选操作，一划执行。',
      },
    },
    more: '了解更多',
  },
  agent: {
    badge: 'AI 助手（Agent）',
    title: '能聊，也能动手做。',
    subtitle: '查资料、改文件、跑命令、操作应用，直接把事办完。',
    capabilities: {
      chat: {
        title: '对话',
        desc: '长对话、附件与图表',
      },
      web: {
        title: '联网搜索',
        desc: '查资料并附来源',
      },
      browser: {
        title: '内置浏览器',
        desc: '侧栏开网页、读页与填表',
      },
      files: {
        title: '你的文件',
        desc: '读写授权文件夹',
      },
      commands: {
        title: '执行命令',
        desc: '运行终端命令与脚本',
      },
      computer: {
        title: '操作应用',
        desc: '看屏幕、点击与输入',
      },
      code: {
        title: '代码与项目',
        desc: '改项目并预览结果',
      },
      images: {
        title: '生成图片',
        desc: '接入自定义生图服务',
      },
      memory: {
        title: '记忆与笔记',
        desc: '记住偏好，回答存笔记',
      },
      skills: {
        title: '技能（Skills）',
        desc: '从 GitHub 安装技能',
      },
      mcp: {
        title: '连接外部工具（MCP）',
        desc: '连接外部工具与数据',
      },
      models: {
        title: '选择模型',
        desc: 'Cloud、自有 API 或 Ollama',
      },
    },
    examplesTitle: '试着这样问',
    examples: [
      '按类型整理下载文件夹',
      '查查 Mac 为什么发烫',
      '总结三份 PDF 并存入笔记',
      '把 GitHub 通知整理成待办',
      '做个时间戳转换工具',
      '按拍摄日期重命名照片',
    ],
    modesTitle: '操作权限，由你掌控',
    modes: {
      strict: {
        name: '每步都问',
        desc: '每次调用前先确认',
      },
      standard: {
        name: '标准',
        desc: '读取自动，改动前确认',
      },
      auto: {
        name: '全自动',
        desc: '信任任务自动执行',
      },
    },
    demo: {
      user: '帮我整理「下载」文件夹：按类型分到不同文件夹，并删掉一个月前的安装包。',
      steps: [
        {
          label: '已列出 ~/Downloads 中的 214 个文件',
          state: 'done',
        },
        {
          label: '已创建 图片、文档、压缩包 文件夹',
          state: 'done',
        },
        {
          label: '删除 12 个旧安装包（3.1 GB）',
          state: 'approve',
        },
      ],
      approve: '允许',
      answer: '已把 202 个文件分到 5 个文件夹。删除 12 个安装包前需要你确认。',
      agentLabel: 'Typeflux AI 助手',
    },
  },
  launcher: {
    badge: '超级搜索',
    title: '想找什么、做什么，敲几个字。',
    subtitle: '找应用、搜文档正文、跑命令，按 ⌘↩ 问 AI。',
    capabilities: {
      files: {
        title: '查找文件',
        desc: '支持拼音与路径匹配',
      },
      content: {
        title: '文档内容',
        desc: '搜 PDF 等正文（Apple 芯片）',
      },
      commands: {
        title: '运行命令',
        desc: '用悬浮终端或 iTerm',
      },
      ask: {
        title: '一键问 AI',
        desc: '输入后按 ⌘↩ 提问',
      },
      apps: {
        title: '应用与窗口',
        desc: '打开、切换或退出应用',
      },
      system: {
        title: '系统控制',
        desc: '睡眠、蓝牙、深色模式与监控',
      },
      web: {
        title: '网页与浏览器',
        desc: '直达打开的标签页与书签',
      },
      calc: {
        title: '即时结果',
        desc: '即输即得：计算、换算、翻译',
      },
    },
    demos: {
      apps: '打开应用',
      files: '找文件',
      cmd: '执行命令',
      translate: '翻译',
      quickAsk: '快速提问',
      calendar: '日历',
      monitor: '系统监控',
      system: '本机配置',
    },
    placeholder: '搜索或对话…',
    demosTitle: '看看它能做什么',
  },
  forms: {
    badge: '窗口样式',
    title: '窗口放哪儿、长什么样，由你定。',
    tabs: {
      capsule: '语音胶囊',
      chat: '聊天与超级搜索',
    },
    capsule: {
      bottom: {
        name: '底部胶囊',
        desc: '底部中央，随时看状态',
      },
      orb: {
        name: '光球胶囊',
        desc: '随声律动，悬停显按钮',
      },
      corner: {
        name: '顶角卡片',
        desc: '顶角浮现，实时出字',
      },
      notch: {
        name: '刘海岛',
        desc: '贴合 MacBook 刘海展开',
      },
    },
    chat: {
      launcher: {
        name: '完整模式',
        desc: '居中或记住上次位置',
      },
      compact: {
        name: '简约模式',
        desc: '输入前只占一行',
      },
      quick: {
        name: '快速回答',
        desc: '结果就地显示，不切窗',
      },
      workspace: {
        name: '工作区',
        desc: '同窗看历史、网页与文件',
      },
    },
    sample: {
      search: '搜索或对话…',
    },
  },
  voice: {
    badge: '语音输入',
    title: '懒得打字，就直接说。',
    subtitle: '按住 Fn 说话，松开后文字落在光标处。',
    points: [
      {
        title: '全应用通用',
        desc: '无需插件，有输入框就能说',
      },
      {
        title: '选中说着改',
        desc: '选中后说「精简」或「翻译」',
      },
      {
        title: '按场景设语气',
        desc: '邮件、聊天各配语气与快捷键',
      },
      {
        title: '本地与云端',
        desc: '离线跑 Whisper 或 SenseVoice',
      },
    ],
    stats: [
      {
        value: '按住说话',
        label: '语音输入',
      },
      {
        value: '60+',
        label: '云端识别语言',
      },
      {
        value: '支持离线',
        label: '本地语音识别',
      },
    ],
    demo: {
      app: '邮件',
      draft: '大家好，同步一下：测试版周五发布，反馈请在周三前提交。',
      status: '正在聆听…',
      persona: '语气：工作邮件',
    },
  },
  capture: {
    badge: '截图录屏',
    title: '截图、截长图、录屏，都在这里。',
    subtitle: '框选、截长图、录屏转 GIF，截完直接取字、打码或问 AI。',
    modes: {
      region: {
        name: '框选截图',
        desc: '放大镜对齐到像素',
      },
      fullScreen: {
        name: '全屏截图',
        desc: '整块屏幕一键截取',
      },
      scrolling: {
        name: '长截图',
        desc: '自动滚动拼接长页',
      },
      recording: {
        name: '录屏',
        desc: '录声音和摄像头，可裁剪',
      },
      gif: {
        name: 'GIF',
        desc: '短录屏转成动图',
      },
    },
    toolsTitle: '截完接着处理',
    tools: ['箭头与标注', '步骤编号', '马赛克', '手机号打码', '美化背景', '贴到屏幕', '截图取字', '截图翻译', '截图问 AI'],
  },
  clipboard: {
    badge: '剪贴板',
    title: '复制过的，随时找回。',
    subtitle: '按 {shortcut} 呼出，列表与卡片架随时切换。',
    points: [
      {
        title: '保留期自定',
        desc: '1 天到永久，重要项可固定',
      },
      {
        title: '秒搜直贴',
        desc: '全文搜、按应用筛，⌘1–9 直贴',
      },
      {
        title: '常用片段',
        desc: '常备地址与回复，随取随用',
      },
    ],
    retentionTitle: '历史保留',
    retention: ['1 天', '1 周', '1 个月', '1 年', '永久'],
    cards: {
      text: {
        kind: '文本',
        time: '已固定',
        body: '收货地址：上海市徐汇区漕溪北路 88 号 1203 室',
      },
      link: {
        kind: '链接',
        time: '2 分钟前',
        body: 'typeflux.app/releases',
      },
      code: {
        kind: '代码',
        time: '5 分钟前',
        body: 'git commit -m "feat: add dark mode support"',
      },
      image: {
        kind: '图片',
        time: '12 分钟前',
        body: '1920 × 1080 · 842 KB',
      },
      note: {
        kind: '文本',
        time: '昨天',
        body: '设计评审改到周四下午三点',
      },
    },
    search: '搜索剪贴板',
  },
  ring: {
    badge: '圆环',
    title: '鼠标在哪，操作就在哪',
    subtitle: '鼠标旁呼出，最多 8 项，可按当前应用自动切换。',
    tryTitle: '按住下方桌面试试',
    centerTitle: 'Typeflux',
    ran: '已执行「{action}」',
    actions: {
      dictation: '语音输入',
      ask: '超级搜索',
      translate: '翻译选中文字',
      screenshot: '截图',
      screenshotText: '截图取字',
      clipboard: '剪贴板历史',
    },
    label: '圆环演示。按住即可在指针处打开圆环。',
    steps: [
      ['按住', '桌面任意处或空格呼出'],
      ['划向', '目标扇区即高亮'],
      ['松开', '执行；移回圆心取消'],
      ['轻点', '保持展开，1–6 键直选'],
    ],
    holding: '按住中…',
    effects: {
      dictation: '在光标处开始语音输入',
      ask: '在鼠标附近打开超级搜索框，选中的文字已作为上下文',
      translate: '已翻译选中的文字',
      screenshot: '开始框选截图',
      screenshotText: '已识别并复制区域中的文字',
      clipboard: '已打开剪贴板历史',
    },
    doc: {
      title: '周会纪要',
      heading: '产品周会 · 10/21',
      lines: ['1. 周五前完成四季度发布检查清单。', '3. 把新版引导流程同步给设计团队评审。', '4. 下周二复盘用户反馈与使用数据。'],
      selected: '常用操作就在鼠标旁边，移向目标松开即执行。',
    },
  },
  more: {
    title: '还有这些小工具，平时也用得上。',
    items: {
      translate: {
        name: '翻译',
        desc: '多引擎对照，划词截屏即翻',
      },
      wordBook: {
        name: '单词本',
        desc: '生词随查随存',
      },
      calendar: {
        name: '日历',
        desc: '月历、农历、调休与日程',
      },
      monitor: {
        name: '系统监控',
        desc: 'CPU、内存、磁盘与进程',
      },
      terminal: {
        name: '终端',
        desc: '轻量悬浮终端',
      },
      notebook: {
        name: '笔记本',
        desc: '对话与摘录存 Markdown',
      },
      emoji: {
        name: '表情',
        desc: '按名搜表情直贴',
      },
      tabs: {
        name: '标签页与书签',
        desc: '支持 Safari、Chrome 等浏览器',
      },
    },
  },
  custom: {
    badge: '自定义',
    title: '少个顺手的工具？自己加一个。',
    subtitle: '让 AI 写工具，或用脚本扩展超级搜索。',
    items: {
      aiBuild: {
        title: '让 AI 帮你写',
        desc: '描述需求，测试后加入搜索',
      },
      workflows: {
        title: '把脚本变成工具',
        desc: '用关键词调用 Python、Node 或 Shell',
      },
      gallery: {
        title: '从现成工作流开始',
        desc: '装上时间戳、JSON 或二维码工具',
      },
      alfred: {
        title: '兼容 Alfred 脚本',
        desc: '直接复用 Script Filter 输出',
      },
      aiCommands: {
        title: '自定义 AI 指令',
        desc: '关键词触发润色或总结',
      },
      hotkeys: {
        title: '为常用操作设置快捷键',
        desc: '为任意关键词绑全局快捷键',
      },
      skills: {
        title: 'AI 技能（Skills）',
        desc: '从 GitHub 安装任务技能',
      },
      mcp: {
        title: '连接外部工具（MCP）',
        desc: '接入你配置的工具与数据',
      },
    },
    demo: {
      user: '帮我做个工具：输入 ts 加一个 Unix 时间戳，就显示对应的日期。',
      steps: ['已用 Python 写好工作流「ts」', '已用 1760000000 测试通过', '可以保存了'],
      result: 'ts 1760000000 → 2025-10-09 16:53:20（北京时间）',
      save: '保存到超级搜索',
    },
  },
  scenarios: {
    title: '放到你的日常工作里，试试看。',
    tabs: {
      developer: {
        name: '开发者',
        steps: [
          '在超级搜索框里运行 > git status。',
          '让 AI 读日志，定位测试失败原因。',
          '在编辑器里口述提交信息和评审意见。',
          '把报错页面截成长图贴到 Issue。',
        ],
      },
      writer: {
        name: '写作与运营',
        steps: [
          '让 AI 查资料，把要点存进笔记。',
          '搜报告里的一句话，找回原文件。',
          '先口述想法，再把初稿整理成文。',
          '从剪贴板卡片找回摘录的段落。',
        ],
      },
      student: {
        name: '学生与研究',
        steps: [
          '让 AI 对比三篇论文，列出差异。',
          '从幻灯片或扫描版 PDF 中截图取字。',
          '录一段操作，导出 GIF 发给同学。',
          '边阅读边把生词收进单词本。',
        ],
      },
      global: {
        name: '跨语言工作',
        steps: [
          '选中消息，输入 fy 翻成常用语言。',
          '先用中文口述，再翻译成对方的语言。',
          '框选图片或视频字幕，直接翻译。',
          '让 AI 用对方的语言起草回信。',
        ],
      },
    },
  },
  privacy: {
    title: '数据怎么用，操作谁来批，你决定。',
    subtitle: '本地或云端，文件和操作权限由你定。',
    items: [
      {
        title: '本机语音',
        desc: '本机模型离线识别，音频留在设备上。',
      },
      {
        title: '自有模型',
        desc: '支持 OpenAI、Anthropic 和 Ollama 等服务。',
      },
      {
        title: '私密对话',
        desc: '私密对话的聊天记录只留在本机。',
      },
      {
        title: '操作权限',
        desc: '文件夹由你授权，默认改动前先确认。',
      },
      {
        title: '云端处理',
        desc: '云端功能将内容交给所选服务处理。',
      },
      {
        title: '开源',
        desc: '源码按 AGPL-3.0 公开，可审计。',
      },
    ],
  },
  ios: {
    badge: '即将上线',
    title: 'Typeflux iPhone 版筹备中',
    desc: '在 iPhone 续聊与语音输入，支持 Cloud 或自有模型。',
  },
  closing: {
    title: '下载试试，从一件小事开始。',
    subtitle: '搜文件、划圆环、截长图，或直接交给 AI。',
    download: '免费下载 Typeflux',
    github: '查看 GitHub 项目',
  },
  ui: {
    launcher: {
      hints: ['↑ 最近输入', '⌘↩ 问 AI', '⌘K 上下文'],
      appsGroup: '应用',
      filesGroup: '文件',
      aiGroup: 'AI',
      askAi: '问 AI',
      open: '打开',
    },
    apps: {
      items: ['邮件', '备忘录', '日历', '音乐', '照片', '终端', '预览'],
    },
    files: {
      query: '发票',
      items: [['发票-2026-09.pdf', '~/文稿/财务'], ['发票-2026-08.pdf', '~/下载'], ['三季度报销.xlsx', '~/文稿/财务']],
      contentGroup: '文件内容',
      contentItem: ['会议纪要.md', '…周五前把 9 月发票交给财务…'],
    },
    monitor: {
      chip: '系统监控',
      placeholder: '筛选进程：名称或 PID',
      live: '实时 · 每 1 秒 · Apple M3 Max · 14 核 · 36 GB',
      uptime: '电池 99% · 散热 正常',
      cards: {
        cpu: ['CPU', '14 核 · 负载 3.10'],
        mem: ['内存', '22.4 GB / 36 GB'],
        disk: ['磁盘', '读 12MB/s · 写 640K/s'],
        net: ['网络', '↑ 4.2 KB/s'],
      },
      processes: '进程 共 612 个',
      sorts: ['按 CPU', '按内存', '按磁盘'],
      cols: ['名称', 'CPU', '内存', '磁盘', 'PID'],
      hints: '↑↓ 选择进程 · ⇥ 切换指标 · ⌘O 独立窗口 · esc 返回',
    },
    calendar: {
      chip: '日历',
      placeholder: '日期、节日或日程：12-25、下周五、春节…',
      month: '2026年10月',
      monthSub: '丙午年 · 马年',
      weekdays: ['日', '一', '二', '三', '四', '五', '六'],
      todayButton: '今天 ⌘T',
      dayTitle: '10月21日',
      dayWeek: '周三',
      today: '今天',
      dayMeta: '农历九月十二 · 第 43 周 · 第 294 天',
      eventsTitle: '日程',
      events: [['10:00', '产品评审'], ['15:30', '设计评审']],
      newEvent: '在日历中新建 ⌘N',
      legend: ['放假', '调休上班'],
      marks: [[1, '国庆节'], [18, '重阳节']],
      holidayPlan: true,
      hints: '←→↑↓ 选择日期 · ⌘←→ 切换月份 · ⇥ 日程 · ↩ 打开 · esc 返回',
    },
    system: {
      chip: '本机配置',
      placeholder: '搜索配置项：IP、序列号、分辨率、电池…',
      nav: ['概览', '处理器', '内存', '存储', '显示与图形', '网络', '电池', '系统'],
      device: 'MacBook Pro (14 英寸)',
      deviceSub: 'Apple M3 Max · macOS 26',
      tiles: [
        ['处理器', 'Apple M3 Max', '14 核 CPU · 30 核 GPU'],
        ['内存', '36 GB', '统一内存'],
        ['存储', '995 GB', '可用 509 GB'],
        ['显示与图形', '3024 × 1964', '120 Hz'],
        ['网络', 'Wi-Fi', '192.168.1.20'],
        ['电池', '99%', '使用电池'],
      ],
      status: '已读取 · 刚刚',
      hints: '↑↓ 选择 · ↩ 复制 · ⌘1–8 切换分区',
      copyReport: '⇧⌘C 复制报告',
    },
    translate: {
      chip: '翻译',
      query: 'hello',
      detected: '检测到英语',
      target: '简体中文',
      engine: 'AI · Typeflux Cloud',
      wordBook: '单词本',
      word: 'hello',
      meaning: '你好',
      phonetics: ['UK /həˈləʊ/', 'US /həˈloʊ/'],
      defs: [['interj.', '你好；喂（打电话或引起注意时用）'], ['n.', '问候；招呼；“你好”这句话']],
      example: ['She smiled and said hello to me.', '她微笑着对我说了声“你好”。'],
      synonymsLabel: '近义',
      synonyms: ['hi', 'hey', 'greetings'],
      compare: '对照',
      local: '本机翻译',
      localTag: '不出本机',
      localResult: '你好',
      hints: '↩ 复制第一项 · ⌘1–9 复制第 n 项 · ⌥↩ 插入 · ⇥ 换语言',
    },
    quickAsk: {
      chip: '快速提问',
      query: '怎么让 MacBook 电池更耐用？',
      title: '最有效的几个办法',
      sections: [
        ['设置', ['离开电源时打开低电量模式。', '把屏幕亮度调低一两档，屏幕是最耗电的部件。']],
        ['习惯', ['退出不用的应用，尤其是在播视频的浏览器标签页。', '保持 macOS 为最新版本，及时获得电池相关的修复。']],
      ],
      tail: '要我帮你看看现在哪些应用最耗电吗？',
      actions: ['复制', '继续追问'],
      actionsRight: ['在聊天中打开', '新问题'],
    },
    terminal: {
      title: '$ git log --oneline -5',
      running: '运行中',
      shell: 'zsh · 登录 + 交互',
      interrupt: '^C 中断',
      stop: '停止',
    },
    chat: {
      newChat: '新对话',
      search: '搜索对话',
      scopes: ['全部', '云端', '仅本机'],
      groups: ['今天', '昨天', '更早'],
      conversations: [
        ['整理下载文件夹', '20:47'],
        ['周报初稿', '15:52'],
        ['提取截图中的文字', '13:15'],
        ['帮我做一个俄罗斯方块', '22:38'],
        ['给小狗起个名字', '22:38'],
        ['配置 SSH 登录服务器', '20:41'],
        ['周末出游计划', '10月18日'],
        ['帮我改写这个标题', '10月18日'],
      ],
      composer: '输入问题，/ 调用命令',
      user: 'Alex',
      empty: '有什么想问的？',
      emptyHint: '随时按 ⌘Space 唤起 · 按住 Fn 语音输入',
    },
    clipboard: {
      forms: ['列表', '卡片架'],
      tabs: ['剪贴板', '转写', '片段'],
      items: [
        ['发布前检查清单', '文本 · 18 字 · 备忘录 · 2 分钟前'],
        ['https://typeflux.app/releases', '链接 · typeflux.app · Safari · 5 分钟前'],
        ['PNG · 1280×720 · 642 KB', '预览 · 21 分钟前'],
        ['设计评审改到周四下午三点', '文本 · 12 字 · 邮件 · 1 小时前'],
      ],
      count: '500 项',
      actions: [['快速查看', '⌘Y'], ['固定', '⌘P'], ['粘贴', '↩']],
      shelfHints: '↩ 粘贴 · ⌘↩ 粘贴为纯文本 · Space 预览 · ⌘P 固定 · ⌘1–9 快速粘贴',
    },
    capture: {
      size: '640 × 360 pt · 1280 × 720 px',
      sources: ['区域', '窗口', '全屏'],
      options: '选项',
      recover: '恢复录制 (2)',
      start: '开始录制',
      recordInfo: '1280 × 720 · MP4 · 30 FPS · 倒计时 3 秒',
      recordHints: '↩ 开始 · esc 取消 · ⇥ 切换来源',
      editorTitle: '录屏 2026-10-21 10.24.35',
      setCurrent: '设为当前',
      keep: '保留 6.0 秒（完整）',
      meta: '1280 × 720 · 30 FPS · 约 2.4 MB',
      metaSub: '视频 · 含声音',
      saveTo: '保存到桌面',
      copy: '复制',
      saveMp4: '保存 MP4',
      saveGif: '保存 GIF',
      scrolling: '正在自动滚动 · 移动鼠标即可手动滚动',
      stitched: '已拼接 3 屏',
      trimStart: '起点',
      trimEnd: '终点',
    },
    voice: {
      app: '备忘录',
      listening: '正在聆听',
      transcript: '帮我把会议改到周四下午',
      cancel: '取消',
      done: '完成',
    },
    ring: {
      actionsCount: '6 个操作',
    },
    desktop: {
      menus: ['文件', '编辑', '显示', '窗口', '帮助'],
      clock: '10月21日 周三 10:24',
    },
  },
}
