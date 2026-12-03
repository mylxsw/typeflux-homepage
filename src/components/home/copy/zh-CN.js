export default {
  hero: {
    title: '从超级搜索框开始，\n搞定 Mac 上的日常工作。',
    subtitle: '用超级搜索找文件、跑命令，用鼠标圆环调用常用工具。长截图、剪贴板和翻译，开源免费。',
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
        hint: '按住呼出圆环，移向操作松开即执行',
      },
    },
  },
  replaces: {
    title: '常用的几样工具，这里都有。',
    items: {
      dictation: '语音输入',
      launcher: '超级搜索',
      chat: 'AI 助手',
      capture: '截图工具',
      recorder: '录屏工具',
      clipboard: '剪贴板历史',
      translator: '翻译工具',
    },
  },
  entrances: {
    items: {
      agent: {
        name: 'AI 助手',
        desc: '有问题直接问，有任务交给它。查资料、处理文件，也能帮你操作应用。',
      },
      launcher: {
        name: '超级搜索',
        desc: '像 Spotlight 一样随时呼出超级搜索框：找应用、搜文档正文、跑命令、用小工具，或直接按 ⌘↩ 问 AI。',
      },
      voice: {
        name: '语音输入',
        desc: '按住说话，松开后文字就出现在光标处；选中文字，还能直接说怎么改。',
      },
      ring: {
        name: '圆环',
        desc: '按住快捷键，在鼠标旁展开常用操作，移向目标松开即执行。',
      },
    },
  },
  agent: {
    badge: 'AI 助手（Agent）',
    title: '不光能聊，还能动手帮你做。',
    capabilities: {
      chat: {
        title: '对话',
      },
      web: {
        title: '联网搜索',
      },
      browser: {
        title: '内置浏览器',
      },
      files: {
        title: '你的文件',
      },
      commands: {
        title: '执行命令',
      },
      computer: {
        title: '操作应用',
      },
      code: {
        title: '代码与项目',
      },
      images: {
        title: '生成图片',
      },
      memory: {
        title: '记忆与笔记',
      },
      skills: {
        title: '技能（Skills）',
      },
      mcp: {
        title: '连接外部工具（MCP）',
      },
      models: {
        title: '选择模型',
      },
    },
    modesTitle: '哪些操作要先问你，由你来定。',
    modes: {
      strict: {
        name: '每步都问',
        desc: '每次调用工具都要你批准。',
      },
      standard: {
        name: '标准',
        desc: '读取类操作自动进行，改动之前先问你。',
      },
      auto: {
        name: '全自动',
        desc: '自动批准工具调用，适合你信任的任务。',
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
    subtitle: '离线搜正文、切标签、跑命令，或按 ⌘↩ 问 AI。',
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
  voice: {
    badge: '语音输入',
    title: '懒得打字，就直接说。',
    subtitle: '按住 Fn 说话，松开后文字出现在光标处。',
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
    subtitle: '自动滚动拼长图、打码手机号，录屏可裁剪并导出 GIF。',
    modes: {
      region: {
        name: '框选截图',
      },
      fullScreen: {
        name: '全屏截图',
      },
      scrolling: {
        name: '长截图',
      },
      recording: {
        name: '录屏',
      },
      gif: {
        name: 'GIF',
      },
    },
  },
  clipboard: {
    badge: '剪贴板',
    title: '复制过的，随时找回来。',
    subtitle: '按 {shortcut} 打开剪贴板历史。',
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
    subtitle: '圆环随当前应用切换常用操作。',
    tryTitle: '按住桌面划向目标，松开即执行。',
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
    label: '圆环演示。按空格打开，方向键选择，回车执行。',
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
        desc: '多个翻译引擎并排对比，选中文字或屏幕区域都能翻。',
      },
      wordBook: {
        name: '单词本',
        desc: '查过的词存下来，随时复习。',
      },
      calendar: {
        name: '日历',
        desc: '月历、节假日、农历和你的日程。',
      },
      monitor: {
        name: '系统监控',
        desc: 'CPU、内存、磁盘、网络和进程。',
      },
      terminal: {
        name: '终端',
        desc: '在小型悬浮终端里运行一次性命令。',
      },
      notebook: {
        name: '笔记本',
        desc: '对话、AI 结果、截图文字都能存成 Markdown 笔记。',
      },
      emoji: {
        name: '表情',
        desc: '按名称搜索并粘贴表情。',
      },
      tabs: {
        name: '标签页与书签',
        desc: '支持 Safari、Chrome、Arc、Edge 和 Dia。',
      },
    },
  },
  custom: {
    badge: '自定义',
    title: '少个顺手的工具？自己加一个。',
    items: {
      aiBuild: {
        title: '让 AI 帮你写',
      },
      workflows: {
        title: '把脚本变成工具',
      },
      gallery: {
        title: '从现成工作流开始',
      },
      alfred: {
        title: '兼容 Alfred 脚本',
      },
      aiCommands: {
        title: '自定义 AI 指令',
      },
      hotkeys: {
        title: '为常用操作设置快捷键',
      },
      skills: {
        title: 'AI 技能（Skills）',
      },
      mcp: {
        title: '连接外部工具（MCP）',
      },
    },
    demo: {
      user: '帮我做个工具：输入 ts 加一个 Unix 时间戳，就显示对应的日期。',
      steps: ['已用 Python 写好工作流「ts」', '已用 1760000000 测试通过', '可以保存了'],
      result: 'ts 1760000000 → 2025-10-09 16:53:20（北京时间）',
      save: '保存到超级搜索',
    },
  },
  privacy: {
    title: '数据怎么处理，AI 能做什么，你来决定。',
    items: [
      {
        title: '在本机运行',
        desc: '本地语音模型可离线使用。',
      },
      {
        title: '接入自己的模型服务',
        desc: '接入自己的 API 密钥或本地模型。',
      },
      {
        title: '私密对话',
        desc: '记录保存在本机。远程模型仍会收到对话。',
      },
      {
        title: '边界由你设定',
        desc: '限定文件访问范围，设置哪些操作需要确认。',
      },
      {
        title: '开源',
        desc: '代码以 AGPL-3.0 公开。',
      },
    ],
  },
  ios: {
    badge: '即将上线',
    title: 'Typeflux iPhone 版正在筹备中',
    desc: '在 iPhone 上继续你的对话，用语音输入，使用 Typeflux Cloud 或你自己的模型。我们正在准备上线。',
  },
  closing: {
    title: '下载试试，从一件小事开始。',
    subtitle: '找一份文件，口述一段文字，或者把手头的任务交给 AI。',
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
