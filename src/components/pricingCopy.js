// Public pricing catalog copy for /pricing across all 5 supported languages.
// Production plan allowances and prices match typeflux-docs/typeflux-api/model-pricing-and-credits.md.

export const PLAN_CATALOG = [
  {
    id: 'free',
    monthlyCredits: 10,
    prices: {
      usd: { month: 0, year: 0 },
      cny: { month: 0, year: 0 },
    },
    paid: false,
    highlight: false,
  },
  {
    id: 'pro',
    monthlyCredits: 400,
    prices: {
      usd: { month: 5, year: 30, savePercent: 50 },
      cny: { month: 35, year: 210, savePercent: 50 },
    },
    paid: true,
    highlight: true,
  },
  {
    id: 'premium',
    monthlyCredits: 1000,
    prices: {
      usd: { month: 10, year: 70, savePercent: 42 },
      cny: { month: 70, year: 490, savePercent: 42 },
    },
    paid: true,
    highlight: false,
  },
]

export const CREDIT_PACK_CATALOG = [
  { id: 'pack_s', credits: 190, usd: 3, cny: 19 },
  { id: 'pack_m', credits: 390, usd: 6, cny: 39 },
  { id: 'pack_l', credits: 900, usd: 12, cny: 79 },
  { id: 'pack_xl', credits: 2500, usd: 30, cny: 199 },
  { id: 'pack_xxl', credits: 9000, usd: 100, cny: 680 },
  { id: 'pack_xxxl', credits: 20000, usd: 200, cny: 1360 },
]

const PRICING_COPY = {
  en: {
    seoTitle: 'Pricing — Typeflux',
    seoDescription: 'Typeflux is free and open source with local models or your own API keys. Optional Typeflux Cloud starts with 10 free credits every month.',
    eyebrow: 'Free & open source · Optional Typeflux Cloud',
    title: 'Simple, transparent pricing',
    subtitle: '',
    billingLabel: 'Billing cycle',
    currencyLabel: 'Display currency',
    yearly: 'Yearly',
    monthly: 'Monthly',
    saveUpTo: 'Save up to 50%',
    perMonth: '/ mo',
    freePrice: 'Free',
    forever: 'No credit card required',
    billedYearly: 'Billed {total}/year · Save {save}%',
    billedMonthly: 'Billed monthly · Cancel anytime',
    billedMonthlyPrepaid: 'Pay monthly · No auto-renewal',
    creditsPerMonth: '{credits} Credits / month',
    popularBadge: 'Most popular',
    plans: {
      free: {
        name: 'Free',
        desc: '',
        features: [
          'All desktop features, open source & free',
          'Unlimited local models & your own API keys',
          'Sign in for free monthly cloud credits',
        ],
        cta: 'Download for Mac',
      },
      pro: {
        name: 'Pro',
        desc: '',
        features: [
          'Over 10 hours of cloud voice & daily AI',
          'All cloud voice & frontier AI models',
          'Stripe, WeChat Pay & Alipay · No overages',
        ],
        cta: 'Choose Pro',
      },
      premium: {
        name: 'Premium',
        desc: '',
        features: [
          'Over 25 hours of cloud voice & heavy AI',
          'All cloud voice & frontier AI models',
          'Stripe, WeChat Pay & Alipay · No overages',
        ],
        cta: 'Choose Premium',
      },
    },
    openSource: {
      eyebrow: '',
      title: 'Use everything without paying',
      cards: [
        {
          title: 'Bring your own API keys',
          desc: 'Connect popular models or custom speech services. Pay providers directly with no markup.',
          linkLabel: 'View source on GitHub',
          kind: 'github',
        },
        {
          title: 'Run offline on your Mac',
          desc: 'Use local language models and offline speech recognition without internet. Your content stays on your Mac.',
          linkLabel: 'Read the offline voice guide',
          kind: 'offlineGuide',
        },
      ],
    },
    packs: {
      eyebrow: '',
      title: 'Add-on Credit Packs',
      subtitle: 'Valid for 365 days. Used automatically after your monthly credits run out.',
      creditsLabel: '{credits} Credits',
      validity: '',
      cta: 'Buy credit packs',
      ctaSignIn: 'Sign in to buy credit packs',
      ctaInApp: 'Download Typeflux to purchase in app',
    },
    faq: {
      title: 'Pricing FAQ',
      items: [
        {
          q: 'Can I use Typeflux without paying anything?',
          a: 'Yes. Typeflux is open source (AGPL-3.0). Use local models, your own API keys, or free monthly cloud credits after signing in.',
        },
        {
          q: 'How far do 10 Credits or 400 Credits go?',
          a: 'Cloud speech starts at 0.50 Credit per minute. Light AI polish costs about 0.15 Credit per rewrite. Budget 15–20 minutes with 10 Credits or 10+ hours with 400.',
        },
        {
          q: 'What happens when my monthly credits run out?',
          a: 'Add-on credits kick in automatically with no overage fees. You can top up, upgrade, or switch models.',
        },
        {
          q: 'Which payment methods are supported and how do I cancel?',
          a: 'Pay with Stripe (international cards), WeChat Pay, or Alipay. Credits refresh monthly, including yearly plans. Cancel Stripe subscriptions anytime in the app or on the web. WeChat Pay and Alipay are one-time prepayments without auto-renewal.',
        },
      ],
    },
  },
  'zh-CN': {
    seoTitle: '定价 — Typeflux',
    seoDescription: 'Typeflux 开源免费，支持自带 API Key 与本地模型；可选的 Typeflux Cloud 提供免费版每月 10 Credits，支持按需升级与加购额度包。',
    eyebrow: '开源免费 · 可选 Typeflux Cloud',
    title: '简单透明的定价',
    subtitle: '',
    billingLabel: '计费周期',
    currencyLabel: '显示币种',
    yearly: '年付',
    monthly: '月付',
    saveUpTo: '最高省 50%',
    perMonth: '/ 月',
    freePrice: '免费',
    forever: '无需绑卡',
    billedYearly: '按年支付 {total}/年 · 省 {save}%',
    billedMonthly: '按月计费 · 随时取消',
    billedMonthlyPrepaid: '按月购买 · 不自动续费',
    creditsPerMonth: '每月 {credits} Credits',
    popularBadge: '推荐',
    plans: {
      free: {
        name: '免费版',
        desc: '',
        features: [
          '全部客户端功能开源免费',
          '本地模型与自带 API Key 无限用',
          '登录即送每月云端体验额度',
        ],
        cta: '免费下载 Mac 版',
      },
      pro: {
        name: '专业版',
        desc: '',
        features: [
          '约 10+ 小时云端语音与日常 AI',
          '全部云端语音与前沿 AI 模型',
          '微信、支付宝、国际卡，不超额扣费',
        ],
        cta: '选择专业版',
      },
      premium: {
        name: '旗舰版',
        desc: '',
        features: [
          '约 25+ 小时云端语音与重度 AI',
          '全部云端语音与前沿 AI 模型',
          '微信、支付宝、国际卡，不超额扣费',
        ],
        cta: '选择旗舰版',
      },
    },
    openSource: {
      eyebrow: '',
      title: '不付费也能完整使用',
      cards: [
        {
          title: '自带 API Key',
          desc: '接入主流模型或自定义语音服务，直接向服务商付费，零加价。',
          linkLabel: '在 GitHub 查看源码',
          kind: 'github',
        },
        {
          title: '本机离线运行',
          desc: '本地大模型与离线语音识别断网可用，内容始终留在你的 Mac。',
          linkLabel: '查看离线语音指南',
          kind: 'offlineGuide',
        },
      ],
    },
    packs: {
      eyebrow: '',
      title: '加购额度包',
      subtitle: '365 天有效，月度额度用完后自动接续。',
      creditsLabel: '{credits} Credits',
      validity: '',
      cta: '前往购买额度包',
      ctaSignIn: '登录后购买额度包',
      ctaInApp: '下载 Typeflux 在应用内购买',
    },
    faq: {
      title: '定价常见问题',
      items: [
        {
          q: 'Typeflux 可以一直免费使用吗？',
          a: '可以。Typeflux 以 AGPL-3.0 开源，支持本地模型和自带 API Key。登录即送每月云端体验额度。',
        },
        {
          q: '10 Credits 或 400 Credits 大概能用多久？',
          a: '云端语音识别 0.50 Credit/分钟起，轻量 AI 润色约 0.15 Credit/次。视润色用量，10 Credits 约够 15–20 分钟，400 Credits 可用 10 小时以上。',
        },
        {
          q: '月度 Credits 用完了会怎么样？',
          a: '加购额度会自动接续，绝不超额扣费。也可改用本地模型或自己的 API Key，或者加购、升级。',
        },
        {
          q: '支持哪些支付方式？如何取消订阅？',
          a: '支持微信支付、支付宝和 Stripe 国际卡。额度每月刷新，年付也按月发放。Stripe 订阅可在应用或网页随时取消。微信支付和支付宝为单次预付，不自动续费。',
        },
      ],
    },
  },
  'zh-TW': {
    seoTitle: '定價 — Typeflux',
    seoDescription: 'Typeflux 開源免費，支援自帶 API Key 與本機模型；選用的 Typeflux Cloud 提供免費版每月 10 Credits，支援按需升級與加購額度包。',
    eyebrow: '開源免費 · 選用 Typeflux Cloud',
    title: '簡單透明的定價',
    subtitle: '',
    billingLabel: '計費週期',
    currencyLabel: '顯示幣別',
    yearly: '年繳',
    monthly: '月繳',
    saveUpTo: '最高省 50%',
    perMonth: '/ 月',
    freePrice: '免費',
    forever: '無需綁卡',
    billedYearly: '年繳 {total}/年 · 省 {save}%',
    billedMonthly: '按月計費 · 隨時取消',
    billedMonthlyPrepaid: '按月購買 · 不自動續費',
    creditsPerMonth: '每月 {credits} Credits',
    popularBadge: '推薦',
    plans: {
      free: {
        name: '免費版',
        desc: '',
        features: [
          '所有桌面功能開源免費',
          '本機模型與自帶 API Key 不限量',
          '登入即享每月雲端試用額度',
        ],
        cta: '免費下載 Mac 版',
      },
      pro: {
        name: '專業版',
        desc: '',
        features: [
          '超過 10 小時雲端語音與日常 AI',
          '完整雲端語音與最新 AI 模型',
          '微信、支付寶、國際卡，無超額費用',
        ],
        cta: '選擇專業版',
      },
      premium: {
        name: '旗艦版',
        desc: '',
        features: [
          '超過 25 小時雲端語音與高頻 AI',
          '完整雲端語音與最新 AI 模型',
          '微信、支付寶、國際卡，無超額費用',
        ],
        cta: '選擇旗艦版',
      },
    },
    openSource: {
      eyebrow: '',
      title: '不付費也能完整使用',
      cards: [
        {
          title: '自帶 API Key',
          desc: '連接主流模型或自訂語音服務，直接向供應商付款，Typeflux 不加價。',
          linkLabel: '在 GitHub 查看原始碼',
          kind: 'github',
        },
        {
          title: '本機離線運行',
          desc: '本機大型語言模型與離線語音辨識無須連網，內容全程留在你的 Mac 上。',
          linkLabel: '閱讀離線語音指南',
          kind: 'offlineGuide',
        },
      ],
    },
    packs: {
      eyebrow: '',
      title: '加購額度包',
      subtitle: '效期 365 天，每月額度用完後自動接續。',
      creditsLabel: '{credits} Credits',
      validity: '',
      cta: '前往購買額度包',
      ctaSignIn: '登入後購買額度包',
      ctaInApp: '下載 Typeflux 在應用程式內購買',
    },
    faq: {
      title: '定價常見問題',
      items: [
        {
          q: '不付費可以一直使用 Typeflux 嗎？',
          a: '可以。Typeflux 以 AGPL-3.0 開源，支援本機模型與自帶 API Key。登入即享每月雲端試用額度。',
        },
        {
          q: '10 Credits 或 400 Credits 大約能用多少？',
          a: '雲端語音辨識 0.50 Credit／分鐘起，輕量 AI 潤飾約 0.15 Credit／次。依潤飾用量，10 Credits 約可用 15–20 分鐘，400 Credits 可用 10 小時以上。',
        },
        {
          q: '每月額度用完了會怎樣？',
          a: '加購額度會自動接續，無超額費用。也可改用本機模型或自己的 API Key，或加購、升級。',
        },
        {
          q: '支援哪些付款方式？如何取消訂閱？',
          a: '支援微信支付、支付寶與 Stripe 國際卡。額度每月更新，年繳也按月發放。Stripe 訂閱可在 App 或網頁隨時取消。微信支付與支付寶採單次預付，不自動續費。',
        },
      ],
    },
  },
  ja: {
    seoTitle: '料金プラン — Typeflux',
    seoDescription: 'Typeflux はオープンソースで無料。自分の API キーやローカルモデルで全機能を利用でき、Typeflux Cloud の無料プランでも毎月 10 Credits が付いてきます。',
    eyebrow: 'オープンソースで無料 · 任意の Typeflux Cloud',
    title: 'シンプルで透明な料金プラン',
    subtitle: '',
    billingLabel: '請求サイクル',
    currencyLabel: '表示通貨',
    yearly: '年払い',
    monthly: '月払い',
    saveUpTo: '最大 50% お得',
    perMonth: '/ 月',
    freePrice: '無料',
    forever: 'カード登録不要',
    billedYearly: '年額 {total}（{save}% お得）',
    billedMonthly: '月額請求 · いつでも解約可能',
    billedMonthlyPrepaid: '都度購入 · 自動更新なし',
    creditsPerMonth: '毎月 {credits} Credits',
    popularBadge: 'おすすめ',
    plans: {
      free: {
        name: 'Free',
        desc: '',
        features: [
          '全機能が無料のオープンソース',
          'ローカルモデル・自前APIキー無制限',
          'ログインで毎月クラウド無料枠',
        ],
        cta: 'Mac 版を無料ダウンロード',
      },
      pro: {
        name: 'Pro',
        desc: '',
        features: [
          'クラウド音声 10 時間超と普段の AI',
          '全クラウド音声・最新 AI モデル',
          'Stripe・WeChat Pay・Alipay、超過課金なし',
        ],
        cta: 'Pro を選ぶ',
      },
      premium: {
        name: 'Premium',
        desc: '',
        features: [
          'クラウド音声 25 時間超と多めの AI',
          '全クラウド音声・最新 AI モデル',
          'Stripe・WeChat Pay・Alipay、超過課金なし',
        ],
        cta: 'Premium を選ぶ',
      },
    },
    openSource: {
      eyebrow: '',
      title: '課金なしでも全機能を利用可能',
      cards: [
        {
          title: '自分の API キーを接続',
          desc: '主要なモデルや任意の音声サービスを接続できます。料金は提供元に直接支払い、Typeflux による上乗せはありません。',
          linkLabel: 'GitHub でソースを見る',
          kind: 'github',
        },
        {
          title: 'ローカルで完全オフライン',
          desc: 'ローカル言語モデルと音声認識はネット接続不要。データは Mac 内に留まります。',
          linkLabel: 'オフライン音声入力ガイドを読む',
          kind: 'offlineGuide',
        },
      ],
    },
    packs: {
      eyebrow: '',
      title: '追加クレジットパック',
      subtitle: '有効期間は 365 日。月間クレジットを使い切ると自動で適用されます。',
      creditsLabel: '{credits} Credits',
      validity: '',
      cta: 'クレジットパックを購入',
      ctaSignIn: 'サインインして購入する',
      ctaInApp: 'Typeflux をダウンロードしてアプリ内で購入',
    },
    faq: {
      title: '料金に関するよくある質問',
      items: [
        {
          q: '課金せずにずっと使えますか？',
          a: 'はい。Typeflux は AGPL-3.0 のオープンソースです。ローカルモデルや自分の API キーを使え、ログインで毎月クラウドの無料枠も利用できます。',
        },
        {
          q: '10 Credits や 400 Credits でどれくらい使えますか？',
          a: 'クラウド音声認識は毎分 0.50 Credit から。軽い AI 整文は 1 回約 0.15 Credit。目安は 10 Credits で 15〜20 分、400 Credits で 10 時間以上です。',
        },
        {
          q: '月間クレジットを使い切るとどうなりますか？',
          a: '追加クレジットが自動で使われ、超過課金はありません。ローカルモデルや自分の API キーへの切り替え、追加購入、プラン変更もできます。',
        },
        {
          q: '支払い方法と解約方法は？',
          a: 'Stripe（国際カード）、WeChat Pay、Alipay に対応。年払いでもクレジットは毎月付与されます。Stripe の契約はアプリやウェブでいつでも解約可能。WeChat Pay と Alipay は都度前払いで自動更新はありません。',
        },
      ],
    },
  },
  ko: {
    seoTitle: '요금제 — Typeflux',
    seoDescription: 'Typeflux는 오픈 소스 무료 앱입니다. 직접 API 키나 로컬 모델을 연결해 무료로 사용할 수 있고, Typeflux Cloud 무료 요금제도 매달 10 Credits를 제공합니다.',
    eyebrow: '무료 오픈 소스 · 선택형 Typeflux Cloud',
    title: '단순하고 투명한 요금제',
    subtitle: '',
    billingLabel: '결제 주기',
    currencyLabel: '표시 통화',
    yearly: '연간 결제',
    monthly: '월간 결제',
    saveUpTo: '최대 50% 할인',
    perMonth: '/ 월',
    freePrice: '무료',
    forever: '카드 등록 불필요',
    billedYearly: '연 {total} 청구 · {save}% 할인',
    billedMonthly: '매월 결제 · 언제든 해지 가능',
    billedMonthlyPrepaid: '월별 단건 결제 · 자동 갱신 없음',
    creditsPerMonth: '매월 {credits} Credits',
    popularBadge: '추천',
    plans: {
      free: {
        name: 'Free',
        desc: '',
        features: [
          '모든 데스크톱 기능 무료 · 오픈 소스',
          '로컬 모델과 내 API 키 무제한 사용',
          '로그인하면 매월 클라우드 무료 크레딧',
        ],
        cta: 'Mac용 무료 다운로드',
      },
      pro: {
        name: 'Pro',
        desc: '',
        features: [
          '클라우드 음성 10시간 이상과 일상 AI',
          '모든 클라우드 음성 기능과 최신 AI 모델',
          'Stripe·위챗페이·알리페이, 초과금 없음',
        ],
        cta: 'Pro 선택하기',
      },
      premium: {
        name: 'Premium',
        desc: '',
        features: [
          '클라우드 음성 25시간 이상과 집중 AI',
          '모든 클라우드 음성 기능과 최신 AI 모델',
          'Stripe·위챗페이·알리페이, 초과금 없음',
        ],
        cta: 'Premium 선택하기',
      },
    },
    openSource: {
      eyebrow: '',
      title: '결제 없이도 모든 기능 사용',
      cards: [
        {
          title: '직접 API 키 연결',
          desc: '주요 모델이나 원하는 음성 서비스를 연결하세요. 제공업체에 직접 결제하며 Typeflux가 요금을 더하지 않습니다.',
          linkLabel: 'GitHub에서 소스 보기',
          kind: 'github',
        },
        {
          title: '로컬에서 완전 오프라인',
          desc: '로컬 언어 모델과 오프라인 음성 인식은 인터넷 없이 작동합니다. 콘텐츠는 Mac에만 남습니다.',
          linkLabel: '오프라인 음성 가이드 보기',
          kind: 'offlineGuide',
        },
      ],
    },
    packs: {
      eyebrow: '',
      title: '추가 크레딧 팩',
      subtitle: '365일간 유효하며 월간 크레딧을 다 쓰면 자동으로 사용됩니다.',
      creditsLabel: '{credits} Credits',
      validity: '',
      cta: '크레딧 팩 구매하기',
      ctaSignIn: '로그인하고 크레딧 팩 구매하기',
      ctaInApp: 'Typeflux 다운로드 후 앱에서 구매',
    },
    faq: {
      title: '요금제 자주 묻는 질문',
      items: [
        {
          q: '결제하지 않고 계속 무료로 쓸 수 있나요?',
          a: '네. Typeflux는 AGPL-3.0 오픈 소스입니다. 로컬 모델이나 내 API 키를 쓸 수 있고 로그인하면 매월 클라우드 무료 크레딧을 받습니다.',
        },
        {
          q: '10 Credits나 400 Credits로 얼마나 쓸 수 있나요?',
          a: '클라우드 음성 인식은 분당 0.50 Credit부터, 가벼운 AI 다듬기는 1회 약 0.15 Credit입니다. 다듬기 빈도에 따라 10 Credits로 약 15~20분, 400 Credits로 10시간 이상 쓸 수 있습니다.',
        },
        {
          q: '월간 크레딧을 다 쓰면 어떻게 되나요?',
          a: '추가 크레딧이 자동으로 사용되며 초과 요금은 없습니다. 로컬 모델이나 내 API 키로 전환하거나 추가 구매·업그레이드할 수도 있습니다.',
        },
        {
          q: '어떤 결제 수단을 지원하며 어떻게 해지하나요?',
          a: 'Stripe(해외 카드), 위챗페이, 알리페이를 지원합니다. 연간 결제도 크레딧은 매월 지급됩니다. Stripe 구독은 앱이나 웹에서 언제든 해지할 수 있습니다. 위챗페이와 알리페이는 단건 선결제이며 자동 갱신되지 않습니다.',
        },
      ],
    },
  },
}

export function getPricingCopy(lang) {
  return PRICING_COPY[lang] || PRICING_COPY.en
}

export function formatPricingText(template, values) {
  return String(template).replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match))
}
