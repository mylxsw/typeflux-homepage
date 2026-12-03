export default {
  hero: {
    title: '키 하나로,\nMac의 일을 끝내세요.',
    subtitle: '런처로 파일을 찾고 명령을 실행하세요. 마우스 링에서 스크롤 캡처, 클립보드 기록, 번역을 빠르게 열 수 있습니다.',
    download: 'Mac용 다운로드',
    source: 'GitHub에서 Star',
    requirement: 'macOS 13+ · Apple 실리콘 및 Intel',
    demoLabel: 'Typeflux 데모',
    scenes: {
      agent: {
        label: 'AI 에이전트',
      },
      launcher: {
        label: '런처',
      },
      voice: {
        label: '음성 입력',
        text: '디자인 리뷰를 목요일 오후 3시로 옮기고 팀에 안건을 공유해 주세요.',
      },
      ring: {
        label: '링',
        hint: '길게 눌러 링을 열고, 방향을 선택해 실행',
      },
    },
  },
  replaces: {
    title: '앱 일곱 개를 하나로',
    items: {
      dictation: '음성 입력',
      launcher: '런처',
      chat: 'AI 채팅',
      capture: '스크린샷',
      recorder: '화면 녹화',
      clipboard: '클립보드 관리',
      translator: '번역기',
    },
  },
  entrances: {
    items: {
      agent: {
        name: 'AI 에이전트',
        desc: '대화하고, 검색하고, 웹을 탐색하고, 명령을 실행하고, 파일을 다룹니다.',
      },
      launcher: {
        name: '런처',
        desc: '어떤 앱이든, 어떤 파일이든, 어떤 명령이든. AI에게 묻기까지.',
      },
      voice: {
        name: '음성 입력',
        desc: '어떤 입력란에든 말로 입력하고, 선택한 글을 말로 고칠 수도 있습니다.',
      },
      ring: {
        name: '링',
        desc: '자주 쓰는 동작을 마우스 바로 아래 원형 메뉴로.',
      },
    },
  },
  agent: {
    badge: 'AI 에이전트',
    title: '정말로 일을 끝내 주는 AI 에이전트',
    capabilities: {
      chat: {
        title: '대화',
      },
      web: {
        title: '웹 검색',
      },
      browser: {
        title: '내장 브라우저',
      },
      files: {
        title: '내 파일',
      },
      commands: {
        title: '명령 실행',
      },
      computer: {
        title: '앱 조작',
      },
      code: {
        title: '코드와 프로젝트',
      },
      images: {
        title: '이미지 생성',
      },
      memory: {
        title: '메모리와 노트',
      },
      skills: {
        title: 'Skills',
      },
      mcp: {
        title: 'MCP',
      },
      models: {
        title: '어떤 모델이든',
      },
    },
    modesTitle: '얼마나 스스로 할지는 직접 정하세요',
    modes: {
      strict: {
        name: '매번 확인',
        desc: '도구를 쓸 때마다 승인을 기다립니다.',
      },
      standard: {
        name: '표준',
        desc: '읽기는 알아서, 바꾸기 전에는 물어봅니다.',
      },
      auto: {
        name: '완전 자동',
        desc: '믿고 맡기는 긴 작업을 모든 단계 자동으로.',
      },
    },
    demo: {
      user: '다운로드 폴더를 정리해 줘. 종류별로 폴더에 나누고, 한 달 넘은 설치 파일은 지워 줘.',
      steps: [
        {
          label: '~/Downloads의 파일 214개 확인',
          state: 'done',
        },
        {
          label: '이미지, 문서, 압축 파일 폴더 생성',
          state: 'done',
        },
        {
          label: '오래된 설치 파일 12개 삭제 (3.1GB)',
          state: 'approve',
        },
      ],
      approve: '허용',
      answer: '파일 202개를 폴더 5개로 정리했어요. 설치 파일 12개 삭제는 확인을 기다리고 있어요.',
      agentLabel: 'Typeflux Agent',
    },
  },
  launcher: {
    badge: '런처',
    title: '몇 글자만 치면, 무엇이든 찾고 무엇이든 실행',
    subtitle: '오프라인 문서 검색, 탭 전환, 명령 실행, ⌘↩로 AI에게 질문하기.',
    demos: {
      apps: '앱 열기',
      files: '파일 찾기',
      cmd: '명령 실행',
      translate: '번역',
      quickAsk: '빠른 답변',
      calendar: '달력',
      monitor: '시스템 모니터',
      system: '내 Mac 사양',
    },
    placeholder: '검색하거나 무엇이든 물어보세요…',
    demosTitle: '직접 보세요',
  },
  voice: {
    badge: '음성 입력',
    title: '생각하는 속도로, 어떤 앱에서든 입력',
    subtitle: 'Fn을 누른 채 말하고 떼면 커서 위치에 글자가 입력됩니다.',
    demo: {
      app: '메일',
      draft: '팀 여러분, 베타는 금요일에 출시됩니다. 피드백은 수요일까지 부탁드립니다.',
      status: '듣고 있습니다…',
      persona: '페르소나: 업무 메일',
    },
  },
  capture: {
    badge: '스크린샷',
    title: '스크린샷, 긴 스크린샷, 화면 녹화까지',
    subtitle: '스크롤 화면을 한 장으로 합치고 전화번호를 가리세요. 녹화는 잘라서 GIF로 내보낼 수 있습니다.',
    modes: {
      region: {
        name: '영역',
      },
      fullScreen: {
        name: '전체 화면',
      },
      scrolling: {
        name: '긴 스크린샷',
      },
      recording: {
        name: '화면 녹화',
      },
      gif: {
        name: 'GIF',
      },
    },
  },
  clipboard: {
    badge: '클립보드',
    title: '복사한 내용은 언제든 다시 찾을 수 있어요.',
    subtitle: '{shortcut}를 누르면 클립보드 기록이 열립니다.',
    retentionTitle: '기록 보관',
    retention: ['1일', '1주', '1개월', '1년', '영구'],
    cards: {
      text: {
        kind: '텍스트',
        time: '고정됨',
        body: '배송지: 서울시 강남구 테헤란로 88, 1203호',
      },
      link: {
        kind: '링크',
        time: '2분 전',
        body: 'typeflux.app/releases',
      },
      code: {
        kind: '코드',
        time: '5분 전',
        body: 'git commit -m "feat: add dark mode support"',
      },
      image: {
        kind: '이미지',
        time: '12분 전',
        body: '1920 × 1080 · 842 KB',
      },
      note: {
        kind: '텍스트',
        time: '어제',
        body: '디자인 리뷰는 목요일 오후 3시로 변경',
      },
    },
    search: '클립보드 검색',
  },
  ring: {
    badge: '링',
    title: '포인터 바로 옆의 액션 링',
    subtitle: '사용 중인 앱에 맞춰 링의 기능이 바뀝니다.',
    tryTitle: '바탕 화면을 누른 채 원하는 기능으로 움직였다 놓으세요.',
    centerTitle: 'Typeflux',
    ran: '“{action}” 실행됨',
    actions: {
      dictation: '음성 입력',
      ask: '대화',
      translate: '선택 번역',
      screenshot: '스크린샷',
      screenshotText: '화면 텍스트 인식',
      clipboard: '클립보드 기록',
    },
    label: '링 데모. 스페이스 키로 열고, 방향키로 선택한 뒤 Enter로 실행하세요.',
    holding: '누르는 중…',
    effects: {
      dictation: '커서 위치에서 음성 입력 시작',
      ask: '포인터 근처에 런처를 열고 선택한 글을 맥락으로 넣었습니다',
      translate: '선택한 글을 번역했습니다',
      screenshot: '영역 스크린샷 시작',
      screenshotText: '영역의 텍스트를 인식해 복사했습니다',
      clipboard: '클립보드 기록을 열었습니다',
    },
    doc: {
      title: '주간 메모',
      heading: '제품 회의 · 10/21',
      lines: ['1. 금요일까지 4분기 릴리스 체크리스트 마무리.', '3. 새 온보딩 흐름을 디자인 팀과 공유.', '4. 다음 주 화요일에 사용자 피드백과 지표 점검.'],
      selected: '링은 포인터 바로 아래에 열려서 모든 동작이 한 번의 손짓이면 됩니다.',
    },
  },
  more: {
    title: '매일 쓰게 될 작은 기능도 가득',
    items: {
      translate: {
        name: '번역',
        desc: '여러 번역 엔진을 나란히 비교. 선택한 글도, 화면 일부도.',
      },
      wordBook: {
        name: '단어장',
        desc: '찾아본 단어를 저장하고 나중에 복습.',
      },
      calendar: {
        name: '달력',
        desc: '월 보기, 공휴일, 음력, 내 일정.',
      },
      monitor: {
        name: '시스템 모니터',
        desc: 'CPU, 메모리, 디스크, 네트워크, 프로세스.',
      },
      terminal: {
        name: '터미널',
        desc: '작은 플로팅 터미널에서 명령을 한 번 실행.',
      },
      notebook: {
        name: '노트',
        desc: '대화, AI 결과, 화면 텍스트를 Markdown 노트로.',
      },
      emoji: {
        name: '이모지',
        desc: '이름으로 이모지를 찾아 붙여 넣기.',
      },
      tabs: {
        name: '탭과 북마크',
        desc: 'Safari, Chrome, Arc, Edge, Dia 지원.',
      },
    },
  },
  custom: {
    badge: '나만의 설정',
    title: '필요한 기능이 없다면? 1분이면 만듭니다.',
    items: {
      aiBuild: {
        title: 'AI가 만들어 줍니다',
      },
      workflows: {
        title: '어떤 언어로든 워크플로',
      },
      gallery: {
        title: '바로 쓰는 워크플로 18개',
      },
      alfred: {
        title: 'Alfred 호환 출력',
      },
      aiCommands: {
        title: '나만의 AI 명령',
      },
      hotkeys: {
        title: '무엇이든 단축키로',
      },
      skills: {
        title: '에이전트 스킬',
      },
      mcp: {
        title: 'MCP 서버',
      },
    },
    demo: {
      user: '도구를 만들어 줘: ts와 Unix 타임스탬프를 입력하면 날짜를 보여 줘.',
      steps: ['Python으로 워크플로 "ts" 작성', '1760000000으로 테스트 완료', '저장할 준비 완료'],
      result: 'ts 1760000000 → 2025-10-09 17:53:20 (한국 시간)',
      save: '런처에 저장',
    },
  },
  privacy: {
    title: '강력하지만, 주도권은 여전히 당신에게',
    items: [
      {
        title: 'Mac 안에서 실행',
        desc: '로컬 음성 모델은 오프라인에서 작동합니다.',
      },
      {
        title: '내 모델 사용',
        desc: '내 API 키나 로컬 모델을 연결하세요.',
      },
      {
        title: '비공개 대화',
        desc: '기록은 기기에 저장됩니다. 외부 모델에는 대화가 전송됩니다.',
      },
      {
        title: '범위는 내가 정한다',
        desc: '파일 접근 범위와 확인이 필요한 동작을 설정합니다.',
      },
      {
        title: '오픈 소스',
        desc: '코드는 AGPL-3.0으로 공개됩니다.',
      },
    ],
  },
  ios: {
    badge: '출시 예정',
    title: 'iPhone용 Typeflux를 준비하고 있습니다',
    desc: 'iPhone에서 대화를 이어 가고, 음성으로 입력하고, Typeflux Cloud나 내 모델을 사용하세요. 지금 출시를 준비하고 있습니다.',
  },
  closing: {
    title: '키 하나로 일을 끝내세요',
    subtitle: 'AGPL-3.0 오픈 소스이며 무료입니다. 다운로드하고 ⌘Space를 눌러 무언가를 부탁해 보세요.',
    download: 'Typeflux 무료 다운로드',
    github: 'GitHub에서 Star',
  },
  ui: {
    launcher: {
      hints: ['↑ 최근 입력', '⌘↩ AI에게 묻기', '⌘K 컨텍스트'],
      appsGroup: '응용 프로그램',
      filesGroup: '파일',
      aiGroup: 'AI',
      askAi: 'AI에게 묻기',
      open: '열기',
    },
    apps: {
      items: ['메일', '메모', '캘린더', '음악', '사진', '터미널', '미리보기'],
    },
    files: {
      query: 'invoice',
      items: [['invoice-2026-09.pdf', '~/문서/재무'], ['invoice-2026-08.pdf', '~/다운로드'], ['3분기-경비.xlsx', '~/문서/재무']],
      contentGroup: '파일 내용',
      contentItem: ['회의록.md', '…금요일까지 9월 청구서를 재무팀에…'],
    },
    monitor: {
      chip: '시스템 모니터',
      placeholder: '프로세스 필터: 이름 또는 PID',
      live: '실시간 · 1초마다 · Apple M3 Max · 14코어 · 36 GB',
      uptime: '배터리 99% · 발열 정상',
      cards: {
        cpu: ['CPU', '14코어 · 부하 3.10'],
        mem: ['메모리', '22.4 GB / 36 GB'],
        disk: ['디스크', '읽기 12MB/s · 쓰기 640K/s'],
        net: ['네트워크', '↑ 4.2 KB/s'],
      },
      processes: '프로세스 612개',
      sorts: ['CPU순', '메모리순', '디스크순'],
      cols: ['이름', 'CPU', '메모리', '디스크', 'PID'],
      hints: '↑↓ 선택 · ⇥ 지표 전환 · ⌘O 별도 창 · esc 뒤로',
    },
    calendar: {
      chip: '달력',
      placeholder: '날짜, 공휴일, 일정: 12-25, 다음 주 금요일…',
      month: '2026년 10월',
      monthSub: '2026년 4분기',
      weekdays: ['일', '월', '화', '수', '목', '금', '토'],
      todayButton: '오늘 ⌘T',
      dayTitle: '10월 21일',
      dayWeek: '수',
      today: '오늘',
      dayMeta: '43주차 · 294일째',
      eventsTitle: '일정',
      events: [['10:00', '제품 리뷰'], ['15:30', '디자인 리뷰']],
      newEvent: '캘린더에서 새로 만들기 ⌘N',
      legend: ['휴일', '대체 근무'],
      marks: [[3, '개천절'], [9, '한글날']],
      holidayPlan: false,
      hints: '←→↑↓ 날짜 선택 · ⌘←→ 월 전환 · ⇥ 일정 · ↩ 열기 · esc 뒤로',
    },
    system: {
      chip: '내 Mac 사양',
      placeholder: '사양 검색: IP, 일련번호, 해상도, 배터리…',
      nav: ['개요', '프로세서', '메모리', '저장 공간', '디스플레이', '네트워크', '배터리', '시스템'],
      device: 'MacBook Pro (14형)',
      deviceSub: 'Apple M3 Max · macOS 26',
      tiles: [
        ['프로세서', 'Apple M3 Max', '14코어 CPU · 30코어 GPU'],
        ['메모리', '36 GB', '통합 메모리'],
        ['저장 공간', '995 GB', '509 GB 사용 가능'],
        ['디스플레이', '3024 × 1964', '120 Hz'],
        ['네트워크', 'Wi-Fi', '192.168.1.20'],
        ['배터리', '99%', '배터리 사용 중'],
      ],
      status: '읽음 · 방금',
      hints: '↑↓ 선택 · ↩ 복사 · ⌘1–8 섹션',
      copyReport: '⇧⌘C 보고서 복사',
    },
    translate: {
      chip: '번역',
      query: 'hello',
      detected: '영어 감지됨',
      target: '한국어',
      engine: 'AI · Typeflux Cloud',
      wordBook: '단어장',
      word: 'hello',
      meaning: '안녕하세요',
      phonetics: ['UK /həˈləʊ/', 'US /həˈloʊ/'],
      defs: [['interj.', '안녕하세요; 여보세요 (전화하거나 주의를 끌 때)'], ['n.', '인사; "안녕하세요"라는 말']],
      example: ['She smiled and said hello to me.', '그녀는 웃으며 내게 "안녕"이라고 말했다.'],
      synonymsLabel: '유의어',
      synonyms: ['hi', 'hey', 'greetings'],
      compare: '비교',
      local: '기기 내 번역',
      localTag: 'Mac 밖으로 나가지 않음',
      localResult: '안녕하세요',
      hints: '↩ 첫 항목 복사 · ⌘1–9 n번째 복사 · ⌥↩ 삽입 · ⇥ 언어 바꾸기',
    },
    quickAsk: {
      chip: '빠른 답변',
      query: 'MacBook 배터리를 오래 쓰려면?',
      title: '효과가 큰 방법',
      sections: [
        ['설정', ['전원에서 멀어질 때는 저전력 모드를 켜세요.', '화면 밝기를 한두 단계 낮추세요. 디스플레이가 전력을 가장 많이 씁니다.']],
        ['습관', ['쓰지 않는 앱, 특히 동영상이 재생 중인 탭은 닫으세요.', 'macOS를 최신으로 유지해 배터리 관련 수정을 받으세요.']],
      ],
      tail: '지금 어떤 앱이 전력을 가장 많이 쓰는지 확인해 볼까요?',
      actions: ['복사', '이어서 묻기'],
      actionsRight: ['채팅에서 열기', '새 질문'],
    },
    terminal: {
      title: '$ git log --oneline -5',
      running: '실행 중',
      shell: 'zsh · 로그인 + 대화형',
      interrupt: '^C 중단',
      stop: '중지',
    },
    chat: {
      newChat: '새 채팅',
      search: '채팅 검색',
      scopes: ['전체', '클라우드', '이 Mac'],
      groups: ['오늘', '어제', '이전'],
      conversations: [
        ['다운로드 폴더 정리', '20:47'],
        ['주간 보고서 초안', '15:52'],
        ['스크린샷 속 텍스트', '13:15'],
        ['테트리스 만들어 줘', '22:38'],
        ['강아지 이름 짓기', '22:38'],
        ['SSH로 서버 접속 설정', '20:41'],
        ['주말 여행 계획', '10월 18일'],
        ['제목 다시 쓰기', '10월 18일'],
      ],
      composer: '질문을 입력하거나 / 로 명령',
      user: 'Alex',
      empty: '무엇이 궁금하세요?',
      emptyHint: '어디서나 ⌘Space로 호출 · Fn을 누른 채 음성 입력',
    },
    clipboard: {
      forms: ['목록', '카드'],
      tabs: ['클립보드', '받아쓰기', '스니펫'],
      items: [
        ['출시 전 체크리스트', '텍스트 · 18자 · 메모 · 2분 전'],
        ['https://typeflux.app/releases', '링크 · typeflux.app · Safari · 5분 전'],
        ['PNG · 1280×720 · 642 KB', '미리보기 · 21분 전'],
        ['디자인 리뷰는 목요일 오후 3시로 변경', '텍스트 · 20자 · 메일 · 1시간 전'],
      ],
      count: '500개',
      actions: [['훑어보기', '⌘Y'], ['고정', '⌘P'], ['붙여넣기', '↩']],
      shelfHints: '↩ 붙여넣기 · ⌘↩ 일반 텍스트 · Space 미리보기 · ⌘P 고정 · ⌘1–9 빠른 붙여넣기',
    },
    capture: {
      size: '640 × 360 pt · 1280 × 720 px',
      sources: ['영역', '윈도우', '전체 화면'],
      options: '옵션',
      recover: '녹화 복구 (2)',
      start: '녹화 시작',
      recordInfo: '1280 × 720 · MP4 · 30 FPS · 카운트다운 3초',
      recordHints: '↩ 시작 · esc 취소 · ⇥ 소스 전환',
      editorTitle: '화면 녹화 2026-10-21 10.24.35',
      setCurrent: '현재 위치로',
      keep: '6.0초 유지 (전체)',
      meta: '1280 × 720 · 30 FPS · 약 2.4 MB',
      metaSub: '비디오 · 소리 포함',
      saveTo: '데스크탑에 저장',
      copy: '복사',
      saveMp4: 'MP4 저장',
      saveGif: 'GIF 저장',
      scrolling: '자동 스크롤 중 · 마우스를 움직이면 직접 조작',
      stitched: '화면 3개를 이어 붙임',
      trimStart: '시작점',
      trimEnd: '끝점',
    },
    voice: {
      app: '메모',
      listening: '듣는 중',
    },
    ring: {
      actionsCount: '6개 동작',
    },
    desktop: {
      menus: ['파일', '편집', '보기', '윈도우', '도움말'],
      clock: '10월 21일 (수) 오전 10:24',
    },
  },
}
