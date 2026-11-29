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
    subtitle: 'Every feature in Typeflux is free with local models or your own API keys. Sign in for 10 free Typeflux Cloud credits every month, or upgrade anytime for managed cloud voice and AI.',
    billingLabel: 'Billing cycle',
    currencyLabel: 'Display currency',
    yearly: 'Yearly',
    monthly: 'Monthly',
    saveUpTo: 'Save up to 50%',
    perMonth: '/ mo',
    freePrice: 'Free',
    forever: 'Forever free',
    billedYearly: 'Billed {total}/year · Save {save}%',
    billedMonthly: 'Billed monthly · Cancel anytime',
    creditsPerMonth: '{credits} Credits / month',
    popularBadge: 'Most popular',
    plans: {
      free: {
        name: 'Free',
        desc: 'Start with 10 free Cloud credits every month — no credit card required.',
        features: [
          '10 free Typeflux Cloud credits every month',
          'All macOS features unlocked with no paywalls',
          'Unlimited local models & bring your own API keys',
          'No credit card required to get started',
        ],
        cta: 'Download for Mac',
      },
      pro: {
        name: 'Pro',
        desc: 'For daily voice dictation, rewriting, and AI agent workflows.',
        features: [
          '400 Typeflux Cloud credits every month',
          'Managed cloud speech recognition & AI models',
          'Pay via Stripe, WeChat Pay, or Alipay',
          'No overage charges when credits run out',
        ],
        cta: 'Choose Pro',
      },
      premium: {
        name: 'Premium',
        desc: 'Generous monthly headroom for heavy voice input and intensive AI chat.',
        features: [
          '1,000 Typeflux Cloud credits every month',
          'Full access to all cloud speech & AI models',
          'Pay via Stripe, WeChat Pay, or Alipay',
          'Pair with add-on credit packs anytime',
        ],
        cta: 'Choose Premium',
      },
    },
    openSource: {
      eyebrow: 'No subscription required',
      title: 'Use Typeflux 100% free with open source, your own API keys, or local models',
      subtitle: 'Typeflux Cloud is strictly optional convenience. The app itself is open source under AGPL-3.0 and never locks features behind a paid plan.',
      cards: [
        {
          title: 'Bring your own API keys (BYOK)',
          desc: 'Connect any OpenAI-compatible endpoint, Anthropic, OpenAI Responses API, or third-party speech provider. You pay your provider directly with zero markup from Typeflux.',
          linkLabel: 'View source on GitHub',
          kind: 'github',
        },
        {
          title: 'Run 100% local & offline models',
          desc: 'Use Ollama for local LLMs and Whisper, SenseVoice, Qwen3-ASR, or FunASR for offline speech recognition — completely free, no word caps, and your data never leaves your Mac.',
          linkLabel: 'Read the offline voice guide',
          kind: 'offlineGuide',
        },
      ],
    },
    packs: {
      eyebrow: 'Pay-as-you-go',
      title: 'Add-on Credit Packs',
      subtitle: 'Need extra cloud credits without upgrading your plan? Top up anytime — add-on credits stay valid for 365 days and are only used after your monthly credits run out.',
      creditsLabel: '{credits} Credits',
      validity: 'Valid 365 days',
      cta: 'Buy credit packs',
      ctaSignIn: 'Sign in to buy credit packs',
      ctaInApp: 'Download Typeflux to purchase in app',
    },
    faq: {
      title: 'Pricing FAQ',
      items: [
        {
          q: 'Can I use Typeflux without paying anything?',
          a: 'Yes. Typeflux is open source (AGPL-3.0) and every feature works without a subscription. You can run local models offline for free, connect your own API keys, and still get 10 free Typeflux Cloud credits every month just by signing in.',
        },
        {
          q: 'How far do 10 Credits or 400 Credits go?',
          a: 'Cloud voice recognition starts at 0.50 Credits per minute of audio, and lightweight AI polish costs around 0.15 Credits per typical rewrite. So 10 free monthly credits cover roughly 15–20 minutes of cloud dictation and polish, while Pro’s 400 credits cover over 10 hours of daily cloud dictation plus AI chat.',
        },
        {
          q: 'What happens when my monthly credits run out?',
          a: 'You are never billed overage fees. If you have add-on credit packs, they are used automatically; otherwise you can switch seamlessly to local models or your own API keys, buy a pack, or upgrade.',
        },
        {
          q: 'Which payment methods are supported and how do I cancel?',
          a: 'Typeflux Cloud supports Stripe (international cards) as well as WeChat Pay and Alipay. Monthly credits refresh each billing period (including on yearly plans), and you can manage or cancel your subscription anytime from Typeflux or your web account.',
        },
      ],
    },
  },
  'zh-CN': {
    seoTitle: '定价 — Typeflux',
    seoDescription: 'Typeflux 开源免费，支持自带 API Key 与本地模型；可选的 Typeflux Cloud 提供免费版每月 10 Credits，支持按需升级与加购额度包。',
    eyebrow: '开源免费 · 可选 Typeflux Cloud',
    title: '简单透明的定价',
    subtitle: 'Typeflux 全部功能开源免费，支持使用你自己的 API Key 或本地模型。免费账户每月赠送 10 Credits 体验云端语音与 AI；如需更省心的云端额度，可随时升级 Typeflux Cloud。',
    billingLabel: '计费周期',
    currencyLabel: '显示币种',
    yearly: '年付',
    monthly: '月付',
    saveUpTo: '最高省 50%',
    perMonth: '/ 月',
    freePrice: '免费',
    forever: '永久免费',
    billedYearly: '按年支付 {total}/年 · 省 {save}%',
    billedMonthly: '按月计费 · 随时取消',
    creditsPerMonth: '每月 {credits} Credits',
    popularBadge: '推荐',
    plans: {
      free: {
        name: '免费版',
        desc: '免费账户每月赠送 10 Credits，无需绑卡即可体验云端语音与 AI。',
        features: [
          '每月免费赠送 10 Typeflux Cloud Credits',
          '全部 macOS 核心功能开放，不设功能付费墙',
          '无限使用本地离线模型或自带 API Key',
          '无需绑定银行卡，下载登录即可体验',
        ],
        cta: '免费下载 Mac 版',
      },
      pro: {
        name: '专业版 Pro',
        desc: '适合日常办公中的高频语音输入、润色改写与 AI 助手对话。',
        features: [
          '每月 400 Typeflux Cloud Credits',
          '开箱即用的云端语音识别与多模型 AI 服务',
          '支持微信支付、支付宝与 Stripe 国际卡',
          '额度用完不会自动扣费，零超额风险',
        ],
        cta: '选择专业版',
      },
      premium: {
        name: '旗舰版 Premium',
        desc: '为重度语音输入、长文改写与密集 AI Agent 工作流提供充足额度。',
        features: [
          '每月 1,000 Typeflux Cloud Credits',
          '完整接入全部云端语音与前沿 AI 模型',
          '支持微信支付、支付宝与 Stripe 国际卡',
          '可随时叠加 365 天有效的加购额度包',
        ],
        cta: '选择旗舰版',
      },
    },
    openSource: {
      eyebrow: '不付费也能完整使用',
      title: '完全支持开源自用、自带 API Key 与本机离线模型',
      subtitle: 'Typeflux 客户端基于 AGPL-3.0 协议开源，Typeflux Cloud 只是为不想折腾配置的用户提供的可选云端服务。',
      cards: [
        {
          title: '自带 API Key（BYOK）',
          desc: '自由接入任何 OpenAI 兼容接口、Anthropic、OpenAI Responses API 或第三方语音识别服务。费用直接由你与服务商结算，Typeflux 不收任何额外加价。',
          linkLabel: '在 GitHub 查看源码',
          kind: 'github',
        },
        {
          title: '本机离线运行（完全免费）',
          desc: '通过 Ollama 运行本地大模型，结合 Whisper、SenseVoice、Qwen3-ASR、FunASR 实现离线语音输入——无字数限制、无每周配额，音视频与文本全程不离开本机。',
          linkLabel: '查看离线语音指南',
          kind: 'offlineGuide',
        },
      ],
    },
    packs: {
      eyebrow: '按需充值',
      title: '加购额度包',
      subtitle: '不想升级订阅，或偶尔有高峰用量？可随时单独购买加购额度包，到账起 365 天有效，并在当月套餐额度用完后自动顺延扣减。',
      creditsLabel: '{credits} Credits',
      validity: '365 天有效',
      cta: '前往购买额度包',
      ctaSignIn: '登录后购买额度包',
      ctaInApp: '下载 Typeflux 在应用内购买',
    },
    faq: {
      title: '定价常见问题',
      items: [
        {
          q: '不订阅付费套餐，可以一直免费使用吗？',
          a: '完全可以。Typeflux 采用 AGPL-3.0 协议开源，所有客户端功能不设付费墙。你可以永久免费使用本地模型或填入自己的 API Key；同时只要登录免费账户，每月还会赠送 10 Credits 用于体验 Typeflux Cloud 云端服务。',
        },
        {
          q: '10 Credits 或 400 Credits 大概能用多久？',
          a: '以云端语音识别为例，豆包流式识别每分钟仅需 0.50 Credit，搭配 DeepSeek Flash 润色约 0.15 Credit。免费版每月 10 Credits 约可体验 15–20 分钟云端语音输入与润色；专业版每月 400 Credits 可支撑超过 10 小时云端语音与日常 AI 对话。',
        },
        {
          q: '月度 Credits 用完了会怎么样？',
          a: '绝不会产生超额扣费。如果你有加购额度包，会自动优先使用加购余额；否则你可以一键切换到本地离线模型或自己的 API Key，也可以随时加购额度包或升级套餐。',
        },
        {
          q: '支持哪些支付方式？如何取消订阅？',
          a: '支持微信支付、支付宝和 Stripe 国际银行卡。会员额度按月发放（年付同样每月自动刷新额度），在 Typeflux 应用内或网页账户中随时可以管理或取消订阅。',
        },
      ],
    },
  },
  'zh-TW': {
    seoTitle: '定價 — Typeflux',
    seoDescription: 'Typeflux 開源免費，支援自帶 API Key 與本機模型；選用的 Typeflux Cloud 提供免費版每月 10 Credits，支援按需升級與加購額度包。',
    eyebrow: '開源免費 · 選用 Typeflux Cloud',
    title: '簡單透明的定價',
    subtitle: 'Typeflux 所有功能開源免費，支援使用你自己的 API Key 或本機模型。免費帳戶每月附贈 10 Credits 體驗雲端語音與 AI；如需開箱即用的雲端額度，可隨時升級 Typeflux Cloud。',
    billingLabel: '計費週期',
    currencyLabel: '顯示幣別',
    yearly: '年繳',
    monthly: '月繳',
    saveUpTo: '最高省 50%',
    perMonth: '/ 月',
    freePrice: '免費',
    forever: '永久免費',
    billedYearly: '年繳 {total}/年 · 省 {save}%',
    billedMonthly: '按月計費 · 隨時取消',
    creditsPerMonth: '每月 {credits} Credits',
    popularBadge: '推薦',
    plans: {
      free: {
        name: '免費版',
        desc: '免費帳戶每月附贈 10 Credits，無需綁卡即可體驗雲端語音與 AI。',
        features: [
          '每月免費附贈 10 Typeflux Cloud Credits',
          '所有 macOS 核心功能開放，不設付費牆',
          '無限使用本機離線模型或自帶 API Key',
          '無需綁定信用卡，下載登入即可開始',
        ],
        cta: '免費下載 Mac 版',
      },
      pro: {
        name: '專業版 Pro',
        desc: '適合日常工作中的語音輸入、潤飾改寫與 AI Agent 對話。',
        features: [
          '每月 400 Typeflux Cloud Credits',
          '開箱即用的雲端語音辨識與多模型 AI',
          '支援 Stripe、微信支付與支付寶',
          '額度用完絕不額外扣款',
        ],
        cta: '選擇專業版',
      },
      premium: {
        name: '旗艦版 Premium',
        desc: '為重度語音輸入、長文改寫與高頻 AI 對話提供充裕額度。',
        features: [
          '每月 1,000 Typeflux Cloud Credits',
          '完整使用所有雲端語音與前沿 AI 模型',
          '支援 Stripe、微信支付與支付寶',
          '隨時搭配 365 天有效的加購額度包',
        ],
        cta: '選擇旗艦版',
      },
    },
    openSource: {
      eyebrow: '不訂閱也能完整使用',
      title: '完全支援開源自用、自帶 API Key 與本機離線模型',
      subtitle: 'Typeflux 採用 AGPL-3.0 授權開源，Typeflux Cloud 只是讓不想自行設定模型的使用者能開箱即用的選用服務。',
      cards: [
        {
          title: '自帶 API Key（BYOK）',
          desc: '自由連接任何 OpenAI 相容介面、Anthropic、OpenAI Responses API 或第三方語音服務。費用直接由你向供應商支付，Typeflux 不收額外加價。',
          linkLabel: '在 GitHub 查看原始碼',
          kind: 'github',
        },
        {
          title: '本機離線運行（永久免費）',
          desc: '透過 Ollama 執行本機大型語言模型，並搭配 Whisper、SenseVoice、Qwen3-ASR、FunASR 離線語音辨識——沒有字數或每週配額限制，資料完全留在本機。',
          linkLabel: '閱讀離線語音指南',
          kind: 'offlineGuide',
        },
      ],
    },
    packs: {
      eyebrow: '按需加購',
      title: '加購額度包',
      subtitle: '不想升級方案，或偶爾有高用量需求？可隨時加購額度包，入帳起 365 天有效，並在每月方案額度用畢後自動接續使用。',
      creditsLabel: '{credits} Credits',
      validity: '365 天有效',
      cta: '前往購買額度包',
      ctaSignIn: '登入後購買額度包',
      ctaInApp: '下載 Typeflux 在應用程式內購買',
    },
    faq: {
      title: '定價常見問題',
      items: [
        {
          q: '不付費可以一直使用 Typeflux 嗎？',
          a: '可以。Typeflux 以 AGPL-3.0 開源，所有功能不設付費牆。你可以永久免費使用本機離線模型或接入自己的 API Key，登入免費帳戶每月還能獲得 10 Credits 體驗 Typeflux Cloud。',
        },
        {
          q: '10 Credits 或 400 Credits 大約能用多少？',
          a: '雲端語音辨識每分鐘自 0.50 Credit 起，輕量 AI 潤飾每次約 0.15 Credit。免費版每月 10 Credits 約可使用 15–20 分鐘雲端語音與潤飾；專業版每月 400 Credits 足夠支撐每月超過 10 小時語音與日常 AI 對話。',
        },
        {
          q: '每月額度用完了會怎樣？',
          a: '不會產生超額費用。若有加購額度包會自動扣抵；你也可以立即改用本機模型或自己的 API Key，或依需求加購額度包、升級方案。',
        },
        {
          q: '支援哪些付款方式？如何取消訂閱？',
          a: '支援 Stripe 國際信用卡、微信支付與支付寶。每月額度會按週期自動刷新（年繳亦按月發放），可隨時在 Typeflux 應用程式或網頁帳戶中管理或取消。',
        },
      ],
    },
  },
  ja: {
    seoTitle: '料金プラン — Typeflux',
    seoDescription: 'Typeflux はオープンソースで無料。自分の API キーやローカルモデルで全機能を利用でき、Typeflux Cloud の無料プランでも毎月 10 Credits が付いてきます。',
    eyebrow: 'オープンソースで無料 · 任意の Typeflux Cloud',
    title: 'シンプルで透明な料金プラン',
    subtitle: 'ローカルモデルや自分の API キーを使えば、Typeflux のすべての機能を無料で利用できます。Typeflux Cloud の無料プランでも毎月 10 Credits が付与され、必要に応じていつでもアップグレードできます。',
    billingLabel: '請求サイクル',
    currencyLabel: '表示通貨',
    yearly: '年払い',
    monthly: '月払い',
    saveUpTo: '最大 50% お得',
    perMonth: '/ 月',
    freePrice: '無料',
    forever: 'ずっと無料',
    billedYearly: '年額 {total}（{save}% お得）',
    billedMonthly: '月額請求 · いつでも解約可能',
    creditsPerMonth: '毎月 {credits} Credits',
    popularBadge: 'おすすめ',
    plans: {
      free: {
        name: 'Free',
        desc: '毎月 10 Credits 付き。クレジットカード不要でクラウド音声・AI を試せます。',
        features: [
          '毎月 10 Typeflux Cloud Credits を無料付与',
          'macOS アプリの全機能を制限なく利用可能',
          'ローカルモデル・自分の API キーは無制限で利用可能',
          'クレジットカード登録不要ですぐ開始',
        ],
        cta: 'Mac 版を無料ダウンロード',
      },
      pro: {
        name: 'Pro',
        desc: '毎日の音声入力、文章のリライト、AI エージェント活用に。',
        features: [
          '毎月 400 Typeflux Cloud Credits',
          '設定不要のクラウド音声認識 & 最新 AI モデル',
          'Stripe・WeChat Pay・Alipay に対応',
          'クレジット切れでも追加課金は一切なし',
        ],
        cta: 'Pro を選ぶ',
      },
      premium: {
        name: 'Premium',
        desc: '長時間の音声入力やヘビーな AI チャットに余裕のあるクレジット。',
        features: [
          '毎月 1,000 Typeflux Cloud Credits',
          'すべてのクラウド音声・AI モデルをフル活用',
          'Stripe・WeChat Pay・Alipay に対応',
          '365 日間有効な追加クレジットパックと併用可能',
        ],
        cta: 'Premium を選ぶ',
      },
    },
    openSource: {
      eyebrow: '有料プランなしでも全機能を利用可能',
      title: 'オープンソース、自分の API キー、ローカルモデルで完全無料',
      subtitle: 'Typeflux は AGPL-3.0 ライセンスのオープンソースです。Typeflux Cloud は設定の手間を省くための任意オプションにすぎません。',
      cards: [
        {
          title: '自分の API キーを接続（BYOK）',
          desc: 'OpenAI 互換 API、Anthropic、OpenAI Responses API、外部音声認識サービスを自由に設定可能。プロバイダーへ直接支払うだけで、Typeflux 側の手数料はかかりません。',
          linkLabel: 'GitHub でソースを見る',
          kind: 'github',
        },
        {
          title: 'ローカルモデルで完全オフライン',
          desc: 'Ollama でローカル LLM を動かし、Whisper・SenseVoice・Qwen3-ASR・FunASR でオフライン音声入力。文字数制限も週次上限もなく、データは Mac の外に出ません。',
          linkLabel: 'オフライン音声入力ガイドを読む',
          kind: 'offlineGuide',
        },
      ],
    },
    packs: {
      eyebrow: '都度購入',
      title: '追加クレジットパック',
      subtitle: 'プランを変更せずにクレジットを足したいときに。付与日から 365 日間有効で、月間クレジットを使い切った後に自動で消費されます。',
      creditsLabel: '{credits} Credits',
      validity: '365 日間有効',
      cta: 'クレジットパックを購入',
      ctaSignIn: 'サインインして購入する',
      ctaInApp: 'Typeflux をダウンロードしてアプリ内で購入',
    },
    faq: {
      title: '料金に関するよくある質問',
      items: [
        {
          q: '課金せずにずっと使えますか？',
          a: 'はい。Typeflux は AGPL-3.0 のオープンソースで、機能ごとの課金制限はありません。ローカルモデルや自分の API キーで永久無料で使えるほか、サインインするだけで毎月 10 Credits のクラウド枠も利用できます。',
        },
        {
          q: '10 Credits や 400 Credits でどれくらい使えますか？',
          a: 'クラウド音声認識は 1 分あたり 0.50 Credit から、軽量モデルでの整文は 1 回あたり約 0.15 Credit です。無料の 10 Credits で約 15〜20 分のクラウド音声入力と整文を試せ、Pro の 400 Credits なら月 10 時間以上の音声入力と日々の AI チャットに対応します。',
        },
        {
          q: '月間クレジットを使い切るとどうなりますか？',
          a: '自動で超過課金されることはありません。追加パックがあれば自動で使われ、なければローカルモデルや自分の API キーへ切り替えるか、パック購入・アップグレードを選べます。',
        },
        {
          q: '支払い方法と解約方法は？',
          a: 'Stripe（クレジットカード）、WeChat Pay、Alipay に対応しています。月間クレジットは毎月更新され（年払いでも毎月付与）、アプリ内またはウェブアカウントからいつでも解約できます。',
        },
      ],
    },
  },
  ko: {
    seoTitle: '요금제 — Typeflux',
    seoDescription: 'Typeflux는 오픈 소스 무료 앱입니다. 직접 API 키나 로컬 모델을 연결해 무료로 사용할 수 있고, Typeflux Cloud 무료 요금제도 매달 10 Credits를 제공합니다.',
    eyebrow: '무료 오픈 소스 · 선택형 Typeflux Cloud',
    title: '단순하고 투명한 요금제',
    subtitle: '로컬 모델이나 직접 발급한 API 키를 사용하면 Typeflux의 모든 기능을 무료로 쓸 수 있습니다. Typeflux Cloud 무료 계정도 매달 10 Credits를 기본 제공하며, 필요할 때 언제든 업그레이드할 수 있습니다.',
    billingLabel: '결제 주기',
    currencyLabel: '표시 통화',
    yearly: '연간 결제',
    monthly: '월간 결제',
    saveUpTo: '최대 50% 할인',
    perMonth: '/ 월',
    freePrice: '무료',
    forever: '영구 무료',
    billedYearly: '연 {total} 청구 · {save}% 할인',
    billedMonthly: '매월 결제 · 언제든 해지 가능',
    creditsPerMonth: '매월 {credits} Credits',
    popularBadge: '추천',
    plans: {
      free: {
        name: 'Free',
        desc: '매달 10 Credits 무료 제공 — 카드 등록 없이 클라우드 음성·AI를 바로 체험하세요.',
        features: [
          '매월 10 Typeflux Cloud Credits 무료 제공',
          'macOS 앱의 모든 기능 제한 없이 무료 사용',
          '로컬 오프라인 모델 및 개인 API 키 무제한 연결',
          '결제 수단 등록 없이 바로 시작',
        ],
        cta: 'Mac용 무료 다운로드',
      },
      pro: {
        name: 'Pro',
        desc: '매일 쓰는 음성 입력, 텍스트 다듬기, AI 에이전트 작업에 최적화.',
        features: [
          '매월 400 Typeflux Cloud Credits',
          '별도 설정 없이 바로 쓰는 클라우드 음성 인식 및 AI 모델',
          'Stripe, WeChat Pay, Alipay 결제 지원',
          '크레딧 소진 시 추가 자동 과금 없음',
        ],
        cta: 'Pro 선택하기',
      },
      premium: {
        name: 'Premium',
        desc: '장시간 음성 입력과 집중적인 AI 대화를 위한 넉넉한 월간 크레딧.',
        features: [
          '매월 1,000 Typeflux Cloud Credits',
          '모든 클라우드 음성 및 최신 AI 모델 이용',
          'Stripe, WeChat Pay, Alipay 결제 지원',
          '365일 유효한 추가 크레딧 팩과 함께 사용 가능',
        ],
        cta: 'Premium 선택하기',
      },
    },
    openSource: {
      eyebrow: '유료 구독 없이도 모든 기능 사용',
      title: '오픈 소스, 개인 API 키, 로컬 모델로 100% 무료 사용',
      subtitle: 'Typeflux는 AGPL-3.0 오픈 소스이며, Typeflux Cloud는 별도 설정 없이 바로 쓰고 싶은 분을 위한 선택 사항입니다.',
      cards: [
        {
          title: '직접 API 키 연결 (BYOK)',
          desc: 'OpenAI 호환 API, Anthropic, OpenAI Responses API 및 외부 음성 인식 서비스를 자유롭게 연결하세요. 공급업체에만 직접 지불하며 Typeflux 추가 수수료는 없습니다.',
          linkLabel: 'GitHub에서 소스 보기',
          kind: 'github',
        },
        {
          title: '로컬 모델로 완전 오프라인 실행',
          desc: 'Ollama로 로컬 LLM을 실행하고 Whisper, SenseVoice, Qwen3-ASR, FunASR로 오프라인 음성 입력을 무료로 쓰세요. 글자 수나 주간 한도 없이 데이터가 Mac 밖으로 나가지 않습니다.',
          linkLabel: '오프라인 음성 가이드 보기',
          kind: 'offlineGuide',
        },
      ],
    },
    packs: {
      eyebrow: '필요할 때만 충전',
      title: '추가 크레딧 팩',
      subtitle: '요금제를 올리지 않고 크레딧만 보충하고 싶을 때. 구매 후 365일간 유효하며 월간 크레딧을 모두 사용한 뒤 자동으로 차감됩니다.',
      creditsLabel: '{credits} Credits',
      validity: '365일 유효',
      cta: '크레딧 팩 구매하기',
      ctaSignIn: '로그인하고 크레딧 팩 구매하기',
      ctaInApp: 'Typeflux 다운로드 후 앱에서 구매',
    },
    faq: {
      title: '요금제 자주 묻는 질문',
      items: [
        {
          q: '결제하지 않고 계속 무료로 쓸 수 있나요?',
          a: '네. Typeflux는 AGPL-3.0 오픈 소스이며 기능별 유료 제한이 없습니다. 로컬 모델이나 개인 API 키로 영구 무료로 사용할 수 있고, 무료 계정으로 로그인만 해도 매달 10 Credits의 클라우드 체험 크레딧을 드립니다.',
        },
        {
          q: '10 Credits나 400 Credits로 얼마나 쓸 수 있나요?',
          a: '클라우드 음성 인식은 분당 0.50 Credit부터 시작하며 가벼운 AI 다듬기는 1회 약 0.15 Credit 수준입니다. 무료 10 Credits로 약 15~20분 분량의 클라우드 음성 입력과 다듬기를 체험할 수 있고, Pro 400 Credits는 월 10시간 이상의 음성 입력과 일상적인 AI 대화를 넉넉히 감당합니다.',
        },
        {
          q: '월간 크레딧을 다 쓰면 어떻게 되나요?',
          a: '추가 요금이 자동으로 청구되지 않습니다. 추가 크레딧 팩이 있으면 자동으로 사용되며, 없으면 로컬 모델이나 개인 API 키로 전환하거나 팩 구매·업그레이드를 선택할 수 있습니다.',
        },
        {
          q: '어떤 결제 수단을 지원하며 어떻게 해지하나요?',
          a: 'Stripe(해외 카드), WeChat Pay, Alipay를 지원합니다. 월간 크레딧은 매 결제 주기마다 초기화되며(연간 결제도 매월 지급), 앱이나 웹 계정에서 언제든 관리·해지할 수 있습니다.',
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
