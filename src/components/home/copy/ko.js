export default {
  hero: {
    eyebrow: '무료 오픈 소스 · macOS 앱',
    title: '키 하나로,\nMac의 일을 끝내세요.',
    subtitle: '런처로 파일을 찾고 명령을 실행하거나, 링에서 도구를 골라 쓰세요. 음성 입력, 화면 캡처, 클립보드, AI도 한곳에 있습니다.',
    download: 'Mac용 다운로드',
    source: 'GitHub에서 Star',
    requirement: 'macOS 13 이상 · Apple 실리콘 및 Intel',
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
        hint: '길게 눌러 열고, 원하는 동작으로 움직인 뒤 놓으세요',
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
    title: '키보드와 마우스, 목소리로 바로 실행',
    items: {
      agent: {
        name: 'AI 에이전트',
        desc: '자료를 찾고 파일을 고치고 명령을 실행합니다.',
      },
      launcher: {
        name: '런처',
        desc: '앱이나 문서를 찾고 명령을 실행하거나 AI에 묻습니다.',
      },
      voice: {
        name: '음성 입력',
        desc: '말로 입력하고, 선택한 문장도 말로 고칩니다.',
      },
      ring: {
        name: '링',
        desc: '포인터 옆에서 동작을 고르고 손을 떼세요.',
      },
    },
    more: '자세히 보기',
  },
  agent: {
    badge: 'AI 에이전트',
    title: '정말로 일을 끝내 주는 AI 에이전트',
    subtitle: '자료 조사부터 파일 수정, 명령 실행, 앱 조작까지 맡겨 보세요.',
    capabilities: {
      chat: {
        title: '대화',
        desc: '긴 대화, 첨부 파일, 차트',
      },
      web: {
        title: '웹 검색',
        desc: '자료를 찾고 출처 표시',
      },
      browser: {
        title: '내장 브라우저',
        desc: '사이드바에서 웹 탐색과 양식 입력',
      },
      files: {
        title: '내 파일',
        desc: '허용한 폴더에서 읽기·쓰기',
      },
      commands: {
        title: '명령 실행',
        desc: '셸 명령과 스크립트 실행',
      },
      computer: {
        title: '앱 조작',
        desc: '화면을 보고 클릭하고 입력',
      },
      code: {
        title: '코드와 프로젝트',
        desc: '프로젝트 수정과 결과 미리보기',
      },
      images: {
        title: '이미지 생성',
        desc: '원하는 이미지 생성 서비스 연결',
      },
      memory: {
        title: '메모리와 노트',
        desc: '선호 사항을 기억하고 답변을 노트로 저장',
      },
      skills: {
        title: 'Skills',
        desc: 'GitHub에서 스킬 설치',
      },
      mcp: {
        title: 'MCP',
        desc: '외부 도구와 데이터 연결',
      },
      models: {
        title: '어떤 모델이든',
        desc: 'Cloud, 자체 API 또는 Ollama',
      },
    },
    examplesTitle: '이렇게 물어보세요',
    examples: [
      '다운로드 폴더를 파일 종류별로 정리해 줘',
      'Mac이 왜 뜨거운지 알아봐 줘',
      'PDF 세 개를 요약해 노트로 저장해 줘',
      'GitHub 알림을 할 일로 정리해 줘',
      '타임스탬프 변환 도구를 만들어 줘',
      '촬영일로 사진 이름을 바꿔 줘',
    ],
    modesTitle: '동작 승인 범위를 선택하세요',
    modes: {
      strict: {
        name: '매번 확인',
        desc: '도구를 쓸 때마다 확인',
      },
      standard: {
        name: '표준',
        desc: '읽기는 자동, 변경 전에는 확인',
      },
      auto: {
        name: '완전 자동',
        desc: '믿고 맡긴 작업은 자동 실행',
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
    subtitle: '앱과 문서를 찾고 명령을 실행하거나, ⌘↩로 AI에 질문하세요.',
    capabilities: {
      files: {
        title: '모든 파일',
        desc: '병음과 경로로 파일 찾기',
      },
      content: {
        title: '문서 속 내용',
        desc: 'PDF 등 본문 검색(Apple 실리콘)',
      },
      commands: {
        title: '어떤 명령이든',
        desc: '플로팅 터미널이나 iTerm에서 실행',
      },
      ask: {
        title: '키 하나로 AI',
        desc: '입력 후 ⌘↩로 질문',
      },
      apps: {
        title: '앱과 창',
        desc: '앱 열기, 전환, 종료',
      },
      system: {
        title: '시스템 제어',
        desc: '잠자기, 다크 모드, Bluetooth, 모니터링',
      },
      web: {
        title: '웹과 브라우저',
        desc: '열린 탭과 북마크로 바로 이동',
      },
      calc: {
        title: '즉시 결과',
        desc: '입력하면서 계산, 변환, 번역',
      },
    },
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
  forms: {
    badge: '모양',
    title: '원하는 창 모양을 고르세요',
    tabs: {
      capsule: '음성 캡슐',
      chat: '채팅과 런처',
    },
    capsule: {
      bottom: {
        name: '하단 캡슐',
        desc: '화면 아래에서 입력 상태 확인',
      },
      orb: {
        name: '오브 캡슐',
        desc: '목소리에 반응하고 마우스를 대면 조작 표시',
      },
      corner: {
        name: '코너 카드',
        desc: '화면 위쪽 모서리에 실시간으로 표시',
      },
      notch: {
        name: '노치 아일랜드',
        desc: 'MacBook 노치에 맞춰 펼치기',
      },
    },
    chat: {
      launcher: {
        name: '전체 런처',
        desc: '가운데 또는 마지막 위치에 표시',
      },
      compact: {
        name: '검색 막대',
        desc: '입력 전까지 한 줄만 표시',
      },
      quick: {
        name: '빠른 답변',
        desc: '런처 안에서 답변 확인',
      },
      workspace: {
        name: '작업 공간',
        desc: '한 창에서 기록, 웹, 파일 확인',
      },
    },
    sample: {
      search: '검색하거나 무엇이든 물어보세요…',
    },
  },
  voice: {
    badge: '음성 입력',
    title: '생각하는 속도로, 어떤 앱에서든 입력',
    subtitle: 'Fn을 누르고 말한 뒤 놓으면 커서 위치에 글이 입력됩니다.',
    points: [
      {
        title: '모든 앱에서 받아쓰기',
        desc: '입력란이 있으면 플러그인 없이 사용',
      },
      {
        title: '말로 고치기',
        desc: '텍스트를 선택하고 “줄여 줘”, “번역해 줘”',
      },
      {
        title: '상황에 맞는 말투',
        desc: '메일과 채팅에 다른 말투와 단축키 설정',
      },
      {
        title: '로컬과 클라우드',
        desc: 'Whisper와 SenseVoice는 오프라인 지원',
      },
    ],
    stats: [
      {
        value: '~200',
        label: '단어 / 분',
      },
      {
        value: '60+',
        label: '개 언어',
      },
      {
        value: '100%',
        label: '오프라인 지원',
      },
    ],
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
    subtitle: '영역이나 긴 페이지를 캡처하고 화면을 GIF로 녹화하세요. 텍스트 복사, 가리기, AI 질문도 바로 됩니다.',
    modes: {
      region: {
        name: '영역',
        desc: '확대경으로 픽셀 단위 정렬',
      },
      fullScreen: {
        name: '전체 화면',
        desc: '한 번에 전체 화면 캡처',
      },
      scrolling: {
        name: '긴 스크린샷',
        desc: '자동 스크롤로 한 장에 합치기',
      },
      recording: {
        name: '화면 녹화',
        desc: '소리와 카메라 녹화, 길이 편집',
      },
      gif: {
        name: 'GIF',
        desc: '짧은 녹화를 GIF로 변환',
      },
    },
    toolsTitle: '캡처 후 바로 편집',
    tools: ['화살표와 주석', '단계 번호', '모자이크', '전화번호 가리기', '배경 꾸미기', '화면에 고정', '텍스트 복사', '캡처 번역', 'AI에 묻기'],
  },
  clipboard: {
    badge: '클립보드',
    title: '복사한 내용을 언제든 다시 찾으세요.',
    subtitle: '{shortcut}로 열고 목록과 카드 보기를 오갈 수 있습니다.',
    points: [
      {
        title: '보관 기간 설정',
        desc: '하루부터 영구까지 보관, 중요 항목은 고정',
      },
      {
        title: '검색해서 바로 붙여넣기',
        desc: '본문 검색, 앱 필터, ⌘1–9로 붙여넣기',
      },
      {
        title: '자주 쓰는 문구',
        desc: '자주 쓰는 주소와 답장을 저장',
      },
    ],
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
    subtitle: '포인터 옆에 동작을 최대 8개 띄우고, 쓰는 앱에 맞춰 바꿀 수 있습니다.',
    tryTitle: '아래 바탕 화면을 길게 눌러 보세요',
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
    label: '링 데모. 누르고 있으면 포인터 위치에 링이 열립니다.',
    steps: [
      ['길게 누르기', ' · 바탕 화면이나 스페이스바로 열기'],
      ['움직이기', ' · 원하는 칸 강조'],
      ['놓기', ' · 실행, 가운데로 돌아가면 취소'],
      ['짧게 누르기', ' · 링을 열어 둔 채 1–6으로 선택'],
    ],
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
        desc: '선택한 글이나 화면을 번역하고 결과 비교',
      },
      wordBook: {
        name: '단어장',
        desc: '찾은 단어를 바로 저장',
      },
      calendar: {
        name: '달력',
        desc: '월간 달력, 음력, 휴일, 일정',
      },
      monitor: {
        name: '시스템 모니터',
        desc: 'CPU, 메모리, 디스크, 프로세스',
      },
      terminal: {
        name: '터미널',
        desc: '작은 플로팅 창에서 명령 실행',
      },
      notebook: {
        name: '노트',
        desc: '대화와 발췌문을 Markdown으로 저장',
      },
      emoji: {
        name: '이모지',
        desc: '이름으로 이모지를 찾아 붙여넣기',
      },
      tabs: {
        name: '탭과 북마크',
        desc: 'Safari, Chrome 등 브라우저 탭으로 이동',
      },
    },
  },
  custom: {
    badge: '나만의 설정',
    title: '필요한 도구를 직접 추가하세요',
    subtitle: 'AI에 도구 제작을 맡기거나 직접 쓴 스크립트로 런처를 확장하세요.',
    items: {
      aiBuild: {
        title: 'AI가 만들어 줍니다',
        desc: '필요한 도구를 설명하고 테스트 후 추가',
      },
      workflows: {
        title: '어떤 언어로든 워크플로',
        desc: '키워드로 Python, Node, Shell 실행',
      },
      gallery: {
        title: '바로 쓰는 워크플로 18개',
        desc: '변환 도구, JSON 포매터, QR 도구 추가',
      },
      alfred: {
        title: 'Alfred 호환 출력',
        desc: 'Script Filter 출력 그대로 사용',
      },
      aiCommands: {
        title: '나만의 AI 명령',
        desc: '키워드로 문장 다듬기와 요약 실행',
      },
      hotkeys: {
        title: '무엇이든 단축키로',
        desc: '원하는 키워드에 전역 단축키 지정',
      },
      skills: {
        title: '에이전트 스킬',
        desc: 'GitHub에서 작업용 스킬 설치',
      },
      mcp: {
        title: 'MCP 서버',
        desc: '내 도구와 데이터 연결',
      },
    },
    demo: {
      user: '도구를 만들어 줘: ts와 Unix 타임스탬프를 입력하면 날짜를 보여 줘.',
      steps: ['Python으로 워크플로 "ts" 작성', '1760000000으로 테스트 완료', '저장할 준비 완료'],
      result: 'ts 1760000000 → 2025-10-09 17:53:20 (한국 시간)',
      save: '런처에 저장',
    },
  },
  scenarios: {
    title: '아침부터 밤까지, 앱 하나로',
    tabs: {
      developer: {
        name: '개발자',
        steps: [
          '런처에서 > git status를 실행하세요.',
          'AI에 로그를 보여 주고 테스트 실패 원인을 찾으세요.',
          '편집기에서 커밋 메시지나 리뷰를 말로 쓰세요.',
          '오류 화면을 길게 캡처해 이슈에 붙이세요.',
        ],
      },
      writer: {
        name: '작가·마케터',
        steps: [
          'AI로 자료를 찾아 요점을 노트에 저장하세요.',
          '기억나는 한 줄로 원본 보고서를 찾으세요.',
          '아이디어를 말로 풀고 나중에 초안을 다듬으세요.',
          '클립보드 카드에서 복사한 인용문을 찾으세요.',
        ],
      },
      student: {
        name: '학생·연구자',
        steps: [
          'AI로 논문 세 편의 차이를 정리하세요.',
          '슬라이드나 스캔한 PDF에서 글자를 복사하세요.',
          '작업 과정을 GIF로 녹화해 친구에게 보내세요.',
          '읽다가 만난 낯선 단어를 단어장에 넣으세요.',
        ],
      },
      global: {
        name: '다국어 업무',
        steps: [
          '메시지를 선택하고 fy로 편한 언어로 번역하세요.',
          '답장을 말로 쓰고 상대의 언어로 바꾸세요.',
          '이미지나 영상 속 자막을 선택해 번역하세요.',
          'AI에 상대의 언어로 답장 초안을 부탁하세요.',
        ],
      },
    },
  },
  privacy: {
    title: '강력하지만, 주도권은 여전히 당신에게',
    subtitle: '데이터 처리 위치, 파일 접근 범위, 승인할 동작을 직접 정하세요.',
    items: [
      {
        title: '기기 내 음성 인식',
        desc: '오프라인 모델에서는 음성이 Mac에만 머뭅니다.',
      },
      {
        title: '내 모델 연결',
        desc: 'OpenAI 호환 API, Anthropic, Ollama 등을 지원합니다.',
      },
      {
        title: '비공개 대화',
        desc: '비공개 대화 기록은 이 Mac에만 저장됩니다.',
      },
      {
        title: '동작 승인',
        desc: '폴더 접근을 허용하고, 기본 모드에서는 변경 전 확인합니다.',
      },
      {
        title: '클라우드 처리',
        desc: '클라우드 요청은 선택한 서비스가 처리합니다.',
      },
      {
        title: '오픈 소스',
        desc: 'AGPL-3.0으로 공개된 코드를 확인할 수 있습니다.',
      },
    ],
  },
  ios: {
    badge: '출시 예정',
    title: 'iPhone용 Typeflux를 준비하고 있습니다',
    desc: 'iPhone에서도 대화와 음성 입력을 이어 가세요. Cloud와 직접 설정한 모델을 지원할 예정입니다.',
  },
  closing: {
    title: '키 하나로 일을 끝내세요',
    subtitle: '파일 찾기, 링으로 실행하기, 긴 화면 캡처하기. AI에 맡겨도 좋습니다.',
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
      transcript: '회의를 목요일 오후로 옮겨 줘',
      cancel: '취소',
      done: '완료',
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
