import type { Locale } from "@/types/card";

export type GuideCategory =
  | "opening-guide"
  | "ai-billing"
  | "fee-audit"
  | "market-news";

export interface GuideSection {
  heading: Record<Locale, string>;
  paragraphs: Record<Locale, string[]>;
  bullets?: Record<Locale, string[]>;
  callout?: Record<Locale, string>;
}

export interface GuideFaq {
  q: Record<Locale, string>;
  a: Record<Locale, string>;
}

export interface GuideArticle {
  slug: string;
  category: GuideCategory;
  publishedAt: string;
  updatedAt: string;
  readMinutes: number;
  title: Record<Locale, string>;
  headline?: Record<Locale, string>;
  description: Record<Locale, string>;
  tldr: Record<Locale, string>;
  relatedCards: string[];
  sections: GuideSection[];
  faqs: GuideFaq[];
}

export const GUIDE_CATEGORIES: {
  id: GuideCategory | "all";
  label: Record<Locale, string>;
}[] = [
  { id: "all", label: { en: "All Articles", zh: "全部资讯与攻略" } },
  { id: "opening-guide", label: { en: "Opening Guides", zh: "开卡攻略" } },
  { id: "ai-billing", label: { en: "AI & SaaS Billing", zh: "AI 订阅实战" } },
  { id: "fee-audit", label: { en: "Fee & FX Audits", zh: "费率与避坑" } },
  { id: "market-news", label: { en: "Card News", zh: "行业资讯" } },
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: "crypto-card-opening-guide-2026",
    category: "opening-guide",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-20",
    readMinutes: 7,
    headline: { en: "Your first crypto card, step by step", zh: "第一张加密卡，怎么选、怎么开？" },
    title: {
      en: "2026 Crypto Card Opening Guide: KYC, Funding & Avoiding Freeze Traps",
      zh: "2026 全球加密卡 / U 卡开卡全攻略：选卡、KYC 过审、入金与防风控清单",
    },
    description: {
      en: "Step-by-step opening playbook for global crypto cards in 2026: choosing between self-custody and custodial issuers, preparing KYC & POA documents, and funding cleanly.",
      zh: "从零跑通 2026 年主流加密卡与 U 卡开卡流程：自托管与托管卡怎么选、护照与地址证明准备清单、合规入金路径及降低风控冻卡概率的实操要点。",
    },
    tldr: {
      en: "Start with one low-friction USD card for AI/SaaS subscriptions and one self-custody or low-FX card for travel. Prepare an uncropped passport photo, a <90-day original PDF bank/utility statement, and a dedicated non-VoIP SIM/eSIM before starting KYC.",
      zh: "最稳妥的配置是「1 张美元低损耗卡（专供 ChatGPT/Claude/海外 SaaS）+ 1 张自托管或低 FX 卡（日常/差旅）」。开户前提前备齐：高清无反光护照、90 天内原始 PDF 银行/水电账单、以及长期可控的非 VoIP 实体/eSIM 手机号。",
    },
    relatedCards: ["etherfi-cash", "redotpay", "kast-card", "bleap-card"],
    sections: [
      {
        heading: {
          en: "1. Pick the Right Custody Model Before Applying",
          zh: "一、开卡前先定托管模式：自托管还是平台托管？",
        },
        paragraphs: {
          en: [
            "Crypto cards fall into two primary architectures. Custodial cards (exchange or fintech wallets) are fastest to top up and often support mobile wallets immediately, but you bear platform solvency and freeze risk.",
            "Self-custody cards (such as Gnosis Pay, ether.fi Cash, Ready, or Bleap) keep your USDC or yield-bearing collateral in your own smart wallet until the moment of settlement—drastically reducing counterparty exposure.",
          ],
          zh: [
            "目前市面上的加密卡主要分为两类：平台托管型（交易所或 fintech 预付卡）开卡与充值门槛最低、往往支持 Apple Pay / 支付宝，但需要承担平台合规冻结与流动性风险。",
            "链上自托管型（如 ether.fi Cash、Gnosis Pay、Bleap、Ready 等）在刷卡结算前资金始终留在你自己的智能合约钱包里，不产生预存资金池敞口，更适合大额长期持有者。",
          ],
        },
        bullets: {
          en: [
            "For <$300/mo AI subscriptions: prioritize 0% USD FX + high Stripe pass rate.",
            "For $1,000+/mo everyday spend: prioritize self-custody or verified cashback that beats conversion spread.",
            "Never keep more than 1–2 months of spending balance inside a prepaid custodial card.",
          ],
          zh: [
            "月消费 $300 以内的 AI 订阅党：优先选美元 0 换汇费、Stripe 通过率高的卡。",
            "月消费 $1,000 以上的高频用户：优先选链上自托管或真实净返现为正的卡。",
            "托管预付卡内切勿长期沉淀超过 1–2 个月预算的余额，随用随充最安全。",
          ],
        },
      },
      {
        heading: {
          en: "2. Pre-KYC Preparation Checklist (Higher First-Try Approval)",
          zh: "二、KYC 一次过审准备清单",
        },
        paragraphs: {
          en: [
            "Most KYC rejections happen due to preventable formatting errors—cropped document corners, glare over MRZ lines, IP/GPS mismatch, or submitting edited screenshots instead of original PDF statements.",
          ],
          zh: [
            "绝大多数开卡被拒并不是资格问题，而是细节踩坑：证件四角被裁、反光遮挡机读码、网络环境与申报居住地剧烈冲突，或上传了经过裁剪/编辑的账单截图。",
          ],
        },
        bullets: {
          en: [
            "ID document: Valid passport (highest global pass rate) photographed flat under natural light.",
            "Proof of Address (when requested): Bank or utility PDF issued within 90 days showing exact full name and address.",
            "Phone number: Use a personal carrier SIM/eSIM (giffgaff, Club Sim, Tello)—never disposable shared SMS sites.",
            "Network hygiene: Keep a stable, clean residential IP consistent with your stated jurisdiction during onboarding.",
          ],
          zh: [
            "身份证件：优先使用有效期 6 个月以上的护照，自然光平拍，确保四角完整无反光。",
            "地址证明（如需）：90 天内银行电子结单或水电燃气原始 PDF，姓名与地址需与填写表单逐字一致。",
            "手机验证：使用自己长期持有的实体卡或正规 eSIM（如 Club Sim、giffgaff、Tello），严禁使用共享接码平台。",
            "网络环境：提交认证期间保持稳定干净的网络节点，避免频繁切换国家触发风控。",
          ],
        },
        callout: {
          en: "Tip: Use CardFilter's Proof of Address Guide and Overseas SIM Picker before starting a strict EEA/UK issuer KYC.",
          zh: "提示：申请欧洲或新加坡高门槛发卡方前，可先在 CardFilter「实用工具」里核对地址证明清单与境外保号 SIM 方案。",
        },
      },
      {
        heading: {
          en: "3. Clean Funding & First-Transaction Warmup",
          zh: "三、安全入金与新卡首刷养卡节奏",
        },
        paragraphs: {
          en: [
            "Always fund from a clean personal wallet or reputable exchange on a low-fee network (Arbitrum, Base, Polygon, or Solana when supported). Avoid direct deposits from mixers or flagged high-risk contracts.",
            "After activation, start with 1–2 small legitimate transactions (such as a $5–$20 SaaS charge or Apple Pay coffee purchase) before running large cross-border payments.",
          ],
          zh: [
            "入金时优先选择低 Gas 网络（如 Arbitrum、Base、Polygon 或 Solana），并从干净的个人钱包或主流合规交易所转出，切勿直接从混币器或高危链上地址直充。",
            "新卡激活后建议先进行 1–2 笔小额常规消费（例如 $5–$20 的 SaaS 账单或 Apple Pay 日常扣款），不要刚下卡就连续尝试大额高风控商户。",
          ],
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "How long does crypto card KYC approval usually take?",
          zh: "加密卡 KYC 审核一般需要多久？",
        },
        a: {
          en: "Automated passport KYC typically clears in 2–10 minutes. Manual Proof of Address reviews can take 1–3 business days.",
          zh: "仅需护照的自动化 KYC 通常 2–10 分钟即可通过；若涉及人工复核地址证明，一般需要 1–3 个工作日。",
        },
      },
      {
        q: {
          en: "Can I use a crypto card immediately after approval?",
          zh: "审核通过后可以立刻使用吗？",
        },
        a: {
          en: "Yes—most modern issuers provision a virtual card immediately for online billing and Apple Pay/Google Pay while physical cards ship in 7–14 days.",
          zh: "可以。绝大多数主流发卡方过审后会秒发虚拟卡，可立即用于线上订阅和 Apple Pay / Google Pay，实体卡通常需 7–14 天邮寄。",
        },
      },
      {
        q: {
          en: "What causes sudden crypto card freezes?",
          zh: "哪些行为最容易导致 U 卡被临时风控或冻结？",
        },
        a: {
          en: "Deposits from sanctioned or high-risk on-chain addresses, repeated failed AVS/3DS attempts on Stripe, or mismatched KYC/IP regions are the top triggers.",
          zh: "最常见的三大诱因是：收到高风险链上涉诈资金、在 Stripe 商户连续多次账单地址错误导致拒付、以及开户资料与长期登录地区严重不符。",
        },
      },
    ],
  },
  {
    slug: "chatgpt-claude-cursor-crypto-card-billing-guide",
    category: "ai-billing",
    publishedAt: "2026-11-26",
    updatedAt: "2026-12-21",
    readMinutes: 6,
    headline: { en: "Paying for ChatGPT, Claude and Cursor with a crypto card", zh: "ChatGPT、Claude 和 Cursor 订阅绑卡指南" },
    title: {
      en: "How to Pay for ChatGPT Plus, Claude Pro & Cursor with Crypto Cards (Zero-Decline Setup)",
      zh: "ChatGPT Plus / Claude / Cursor 绑卡防拒付实战：卡段选择、账单地址与 0 磨损配置",
    },
    description: {
      en: "Why Stripe rejects certain prepaid BINs on OpenAI and Anthropic, and the exact card + billing address + IP setup that passes cleanly.",
      zh: "拆解 OpenAI、Anthropic 与 Cursor 背后 Stripe 风控拒付的 4 大原因，给出高通过率卡段特征、账单地址规范与美元 0 换汇省钱方案。",
    },
    tldr: {
      en: "OpenAI and Anthropic rely on Stripe Radar, which scores BIN type (Debit > Prepaid), IP/billing country consistency, and prior decline history. Choose a verified Debit BIN with 0% USD FX, match your billing ZIP to a clean US/HK/EU address, and avoid retrying declined cards more than twice.",
      zh: "OpenAI 与 Anthropic 均接入 Stripe Radar 风控，核心看 3 点：卡段类型（借记卡 Debit 通过率显著高于预付卡 Prepaid）、IP 与账单邮编一致性、以及卡片是否有连续拒付记录。选 0% 美元 FX 的实测借记卡段、保持账单邮编一致、单卡拒付不超过 2 次即可大幅提升成功率。",
    },
    relatedCards: ["etherfi-cash", "kast-card", "redotpay", "metamask-card"],
    sections: [
      {
        heading: {
          en: "1. Why Your Card Gets Declined on OpenAI & Claude",
          zh: "一、为什么明明余额充足，绑 ChatGPT / Claude 还是被拒？",
        },
        paragraphs: {
          en: [
            "Stripe Radar runs real-time risk scoring combining BIN metadata, AVS (Address Verification Service), and IP reputation. Shared data-center VPN IPs paired with heavily abused prepaid virtual BINs trigger automatic 'Your card has been declined' blocks—even when your balance is sufficient.",
          ],
          zh: [
            "Stripe Radar 会综合评估卡 BIN 属性、AVS（账单地址校验）和当前 IP 信誉。如果用高污染机房节点搭配被大量滥用的低权重预付卡段，即使卡里余额充足，也会直接弹出「Your card has been declined」。",
          ],
        },
        bullets: {
          en: [
            "BIN reputation: Debit & Credit BINs clear Stripe far more reliably than disposable prepaid BINs.",
            "Insufficient buffer: Keep at least $3–$5 above the subscription price to pass temporary $1–$2 pre-authorization holds.",
            "Retry penalty: Retrying a declined card 4–5 times locks the Stripe customer session for 24–72 hours.",
          ],
          zh: [
            "卡段权重：Debit（借记）与 Credit（信用）卡段明显优于低门槛虚拟 Prepaid 卡段。",
            "预授权余量：卡内至少多留 $3–$5 缓冲余额，防止 $1–$2 预授权验证余额不足。",
            "切忌狂点重试：连续拒付 4–5 次会导致账号触发 Stripe 冷却风控（24–72 小时内换好卡也会被拒）。",
          ],
        },
      },
      {
        heading: {
          en: "2. The Hidden 1.5%–2.5% Subscription Tax You Can Avoid",
          zh: "二、别忽视每月自动续费里的 1.5%–2.5% 隐形税",
        },
        paragraphs: {
          en: [
            "If you spend $200/month across ChatGPT Plus, Claude Pro, Cursor Pro, GitHub Copilot, and Vercel ($2,400/year), using a 1.5% conversion + 1% FX card costs you $60/year in pure friction—whereas a 0% USD conversion + 2%–3% cashback card saves $108–$132/year on the exact same bills.",
          ],
          zh: [
            "以一名重度 AI 开发者每月 $200 订阅（ChatGPT + Claude + Cursor + Vercel，年消费 $2,400）为例：用 1.5% 兑换费 + 1% 换汇费的卡一年白亏 $60；换成美元 0 损耗且带 2%–3% 返现的卡，同样账单一年里外相差超过 $100。",
          ],
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Does Apple Pay work for ChatGPT Plus if direct card entry fails?",
          zh: "网页直接填卡号失败时，通过 Apple Pay / App Store 内购能解决吗？",
        },
        a: {
          en: "Yes. Binding your crypto card to Apple Pay or funding an Apple ID balance often bypasses direct Stripe BIN blocks, though App Store pricing may differ slightly by region.",
          zh: "可以。将支持 Apple Pay 的 U 卡绑定到美区/港区 Apple ID 进行内购或充值，往往能绕过网页端 Stripe 对特定 BIN 的拦截。",
        },
      },
      {
        q: {
          en: "Should I check my card BIN before subscribing to SaaS?",
          zh: "绑卡前有必要先查一下卡 BIN 吗？",
        },
        a: {
          en: "Yes—checking the first 6 digits in CardFilter's BIN Lookup tells you whether your card is Debit, Credit, or Prepaid and which country it is issued in, helping you set the right billing region.",
          zh: "非常有必要。通过 CardFilter 的「卡 BIN 查询」查看前 6 位，能确认是 Debit 还是 Prepaid 以及发卡国家，方便填写匹配的账单地区。",
        },
      },
    ],
  },
  {
    slug: "hidden-crypto-card-fees-spread-fx-caps-explained",
    category: "fee-audit",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-22",
    readMinutes: 6,
    headline: { en: "Four fees that can eat into your cashback", zh: "四项隐形费用，能吃掉多少返现？" },
    title: {
      en: "The 4 Hidden Crypto Card Fees That Wipe Out 'Up to 5% Cashback' Claims",
      zh: "拆穿「最高 5% 返现」套路：加密卡 4 大隐形损耗（点差、FX、封顶与质押锁仓）",
    },
    description: {
      en: "A quantitative breakdown of how crypto conversion spreads, non-USD FX markups, monthly cashback caps, and token staking requirements affect your real net return.",
      zh: "用真实公式拆解加密卡的 4 个核心隐藏成本：兑换点差、非美货币换汇费、基础档月返现上限与高返现质押门槛，教你算出真正的年化净收益。",
    },
    tldr: {
      en: "Never judge a crypto card by its headline max cashback. Real net yield = Capped Base Cashback − (Crypto Conversion Spread + Non-USD FX Markup + Top-up Fee + Amortized Annual Fee). Use CardFilter's Net Cost Calculator to see which cards actually stay net-positive at your spend level.",
      zh: "选卡不能只看海报上的「最高返现」。真实净收益率 = 封顶后实得返现 −（兑换点差 + 非美 FX 费 + 入金费 + 折算年费）。很多宣传 3% 返现的卡，在叠加 1.5% 兑换费和 $25 月封顶后，实际年化反而是负的。",
    },
    relatedCards: ["etherfi-cash", "gnosis-pay", "bleap-card", "cryptocom-pro"],
    sections: [
      {
        heading: {
          en: "1. Conversion Spread vs. Stated '0% Fee'",
          zh: "一、「0 手续费」背后最常见的隐形点差（Spread）",
        },
        paragraphs: {
          en: [
            "Several cards advertise 0% transaction fees while silently quoting a 0.8%–2.0% worse USDT/EUR or BTC/USD rate than spot mid-market. Always compare the actual debit amount against the Visa/Mastercard reference FX rate on a test purchase.",
          ],
          zh: [
            "不少卡片宣称「消费 0 手续费」，但在把 USDT/BTC 换成法币结算时暗藏 0.8%–2.0% 的汇率点差。最简单的核验方法是刷一笔 $20 等值非美货币，拿实际扣款额直接对比 Visa/Mastercard 当日官方汇率。",
          ],
        },
      },
      {
        heading: {
          en: "2. Monthly Cashback Caps & Staking Lockups",
          zh: "二、月返现封顶与平台币质押锁仓风险",
        },
        paragraphs: {
          en: [
            "A 3% cashback card capped at $25/month stops earning rewards after just $833 in monthly spend—so on $3,000/month spend, your effective cashback drops from 3.0% to 0.83%. Meanwhile, cards requiring $4,000+ in volatile native token lockups expose you to far more downside than the cashback earned.",
          ],
          zh: [
            "如果一张卡 3% 返现但每月封顶 $25，意味着月消费超过 $833 后就不再返现——当你月刷 $3,000 时，真实返现率直接从 3% 摊薄到 0.83%。此外，需要锁仓数千美元平台币才能解锁的高档位，币价单周波动就可能吞掉一整年的返现。",
          ],
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "How do I calculate whether a paid annual-fee crypto card is worth it?",
          zh: "如何判断一张收年费的高端加密卡值不值得开？",
        },
        a: {
          en: "Divide total fixed fees (annual + issuance) by your net margin (cashback % minus conversion fee %). CardFilter's Fee Break-Even Calculator computes the exact monthly spend threshold instantly.",
          zh: "用「首年固定成本（年费 + 开卡费）」除以「净利差（实得返现率 − 消费损耗率）」即可得出回本消费额，直接用 CardFilter 的「年费回本计算」工具 3 秒就能算清。",
        },
      },
    ],
  },
  {
    slug: "self-custody-vs-custodial-crypto-cards-2026",
    category: "opening-guide",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-20",
    readMinutes: 5,
    headline: { en: "Self-custody or custodial cards? How to choose", zh: "自托管卡和平台托管卡，哪种适合你？" },
    title: {
      en: "Self-Custody vs. Custodial Crypto Cards: Security, Speed & Real Trade-offs",
      zh: "链上自托管卡 vs 平台托管 U 卡：安全性、流畅度与适用人群深度对比",
    },
    description: {
      en: "Understand how smart-wallet spending cards like ether.fi Cash, Gnosis Pay, Ready, and Bleap compare against exchange and prepaid U-cards.",
      zh: "深入对比 ether.fi Cash、Gnosis Pay、Bleap、Ready 等链上自托管卡与交易所/预付 U 卡在资金安全、Apple Pay 体验、充值速度与地区覆盖上的核心差异。",
    },
    tldr: {
      en: "Choose self-custody if you hold $5,000+ in stablecoins/ETH and want zero exchange solvency risk or yield while waiting to spend. Choose custodial only for smaller everyday budgets where instant Alipay/WeChat binding or broader APAC KYC is required.",
      zh: "如果你在卡内或备用池存放 $5,000 以上资金、看重资产所有权与闲置生息，优先选链上自托管卡；如果你只需小额随充随用、强依赖 CN 身份证秒开或微信/支付宝绑卡，托管型 U 卡在便利性上仍有优势。",
    },
    relatedCards: ["etherfi-cash", "gnosis-pay", "bleap-card", "ready-card"],
    sections: [
      {
        heading: {
          en: "1. How Self-Custody Spending Actually Works",
          zh: "一、链上自托管卡是怎么做到「不预存也能秒刷」的？",
        },
        paragraphs: {
          en: [
            "Modern self-custody cards rely on ERC-4337 smart accounts or Safe modules with strict daily spending allowances. Your funds remain in your own on-chain address (and can even earn DeFi yield) until the card processor pulls the exact settled amount.",
          ],
          zh: [
            "新一代自托管卡普遍基于 Safe 或 ERC-4337 智能合约钱包，通过授权单日限额模块实现刷卡即时链上扣款。在消费发生前，USDC 或生息资产始终由你的私钥掌控，甚至还能在待消费期间持续赚取链上收益。",
          ],
        },
      },
      {
        heading: {
          en: "2. Where Custodial Cards Still Win",
          zh: "二、平台托管卡在哪些场景下依然不可替代？",
        },
        paragraphs: {
          en: [
            "Custodial issuers generally offer broader onboarding across APAC/emerging markets, built-in exchange off-ramps with zero gas friction, and easier multi-card virtual issuance for team or subscription isolation.",
          ],
          zh: [
            "托管型发卡方在亚太区 KYC 覆盖面、交易所内转 0 Gas 划转以及多张虚拟卡隔离订阅（一张卡绑一个服务防止盗刷）方面体验依然更成熟。",
          ],
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Do self-custody crypto cards still require KYC?",
          zh: "链上自托管加密卡还需要做 KYC 吗？",
        },
        a: {
          en: "Yes. Self-custody refers to who holds your crypto keys before settlement—Visa and Mastercard rails still require identity verification to issue a card.",
          zh: "需要。自托管解决的是「刷卡前谁掌握资金私钥」的问题，而只要接入 Visa / Mastercard 清算网络，发卡环节仍需遵守基础 KYC 合规要求。",
        },
      },
    ],
  },
  {
    slug: "proof-of-address-and-overseas-esim-kyc-playbook",
    category: "opening-guide",
    publishedAt: "2026-12-10",
    updatedAt: "2026-12-22",
    readMinutes: 5,
    headline: { en: "Preparing proof of address and an eSIM for KYC", zh: "开卡前如何准备地址证明和境外 eSIM" },
    title: {
      en: "Proof of Address (POA) & Overseas eSIM Playbook for Global Fintech KYC",
      zh: "海外开卡基础设施攻略：地址证明（POA）合规准备与低成本保号 eSIM 指南",
    },
    description: {
      en: "Which POA documents pass regulated fintech reviews on the first try, and how to pick a reliable non-VoIP overseas SIM/eSIM for 3DS OTP delivery.",
      zh: "总结海外金融与加密卡 KYC 中通过率最高的地址证明文件格式，以及香港/英国/美国低月租实体与 eSIM 漫游收码保号方案对比。",
    },
    tldr: {
      en: "For POA, always submit an unedited <90-day PDF bank statement or utility bill with exact name/address match. For OTPs and 3DS codes, invest $1–$5/mo in a real carrier SIM/eSIM (Club Sim, giffgaff, or Tello) rather than risking account lockout with shared SMS sites.",
      zh: "地址证明只传 90 天内未裁剪的银行或水电原始 PDF；手机收码宁可花极低成本办一张自己长期持有的正规运营商 eSIM（如香港 Club Sim、英国 giffgaff、美国 Tello），也绝对不要把金融账户绑在共享接码平台上。",
    },
    relatedCards: ["redotpay", "kast-card", "etherfi-cash", "gnosis-pay"],
    sections: [
      {
        heading: {
          en: "1. Address Proof Hierarchy (What Passes vs. What Fails)",
          zh: "一、地址证明认可度梯队",
        },
        paragraphs: {
          en: [
            "Tier 1 documents (government tax letters, bank statements, electricity/water/gas bills within 90 days) clear automated compliance checks with the highest success rate. E-commerce receipts, parcel invoices, and edited screenshots are rejected immediately.",
          ],
          zh: [
            "第一梯队（银行结单、水电燃气账单、政府税单）审核通过率最高；家宽账单与信用卡账单次之；电商购物订单、外卖/快递面单及裁剪改图 PDF 会直接触发系统拒审。",
          ],
        },
      },
      {
        heading: {
          en: "2. Picking a Long-Term Roaming SMS Number",
          zh: "二、长期收 3DS 验证码的境外保号卡怎么选？",
        },
        paragraphs: {
          en: [
            "When evaluating overseas SIMs for crypto card 3DS codes, check three things: real carrier prefix (non-VoIP), free incoming roaming SMS or Wi-Fi Calling support, and annual keep-alive cost.",
          ],
          zh: [
            "挑选金融收码卡核心看三点：是否为真实移动运营商号段（非 VoIP）、是否支持全球免费收短信或 Wi-Fi Calling、以及年化保号成本。具体套餐对比可直接查看 CardFilter「境外手机卡」工具。",
          ],
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can I use a VoIP number for bank or crypto card 3DS verification?",
          zh: "VoIP 虚拟号能稳定接收加密卡 3DS 验证码吗？",
        },
        a: {
          en: "Often no—many banking SMS gateways block VoIP prefixes by default. A real carrier eSIM or physical SIM is much safer.",
          zh: "很不稳定。许多银行与卡组织的短信网关会直接拦截 VoIP 号段，建议使用正规运营商实体卡或 eSIM。",
        },
      },
    ],
  },
  {
    slug: "2026-crypto-card-market-trends-and-policy-radar",
    category: "market-news",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-22",
    readMinutes: 5,
    headline: { en: "December 2026 card trends in custody, yield and FX", zh: "12 月行业观察：自托管、生息消费与换汇费" },
    title: {
      en: "Dec 2026 Crypto Card Market Radar: Self-Custody Boom, Yield-Backed Spend & Fee Compression",
      zh: "2026 年 12 月全球加密卡行业观察：自托管爆发、生息消费与 0 FX 价格战",
    },
    description: {
      en: "Key industry shifts across 80+ audited crypto cards in late 2026: on-chain credit lines, zero-FX competition, and stricter APAC/EU issuer compliance.",
      zh: "基于 CardFilter 追踪的 80+ 全球活跃加密卡最新动态，复盘 2026 年底三大核心趋势：DeFi 抵押生息卡崛起、非美 0 FX 价格战以及亚太/欧盟发卡合规收紧。",
    },
    tldr: {
      en: "Late 2026 marks a structural shift from high-spread custodial prepaid U-cards toward self-custody debit/credit cards backed by yield-bearing stables and ETH, compressing conversion + FX fees toward 0%–0.5%.",
      zh: "2026 年底加密卡市场正加速从「高点差预付托管卡」转向「自托管 + 生息抵押消费卡」，头部产品正将综合兑换与换汇损耗压低至 0%–0.5% 区间。",
    },
    relatedCards: ["etherfi-cash", "bleap-card", "gnosis-pay", "metamask-card"],
    sections: [
      {
        heading: {
          en: "1. Yield-Backed & Collateralized Spending Goes Mainstream",
          zh: "一、边生息边消费成为 2026 头部产品标配",
        },
        paragraphs: {
          en: [
            "Instead of leaving idle USDT in a 0% prepaid balance, users increasingly prefer cards that spend directly against yield-bearing vaults or borrow stablecoins against staked ETH without triggering an immediate taxable sale.",
          ],
          zh: [
            "越来越多用户不再愿意把闲置 USDT 停在 0 息预付卡余额里，而是转向直接挂钩链上生息金库或质押借贷额度的卡片，既保留资产敞口又能对冲日常消费成本。",
          ],
        },
      },
      {
        heading: {
          en: "2. Compliance Consolidation: Why Auditing Active Issuers Matters",
          zh: "二、发卡通道洗牌加快：为什么必须核验「当前活跃状态」？",
        },
        paragraphs: {
          en: [
            "Tighter Visa/Mastercard sponsor-bank oversight in 2026 caused several smaller white-label prepaid programs to pause onboarding or restrict regions overnight. Checking recent verification dates before paying an issuance fee is essential.",
          ],
          zh: [
            "2026 年 Visa / Mastercard 对底层发卡行（BIN Sponsor）的合规审查趋严，不少小型白标预付卡频繁暂停新户或收紧地区政策。付开卡费前务必核对最新实测状态与发卡行背景。",
          ],
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "How frequently does CardFilter audit card fees and live status?",
          zh: "CardFilter 多久核验一次卡片费率与活跃状态？",
        },
        a: {
          en: "Core cards and fee schedules are audited monthly and whenever issuers announce fee, cashback cap, or regional KYC updates.",
          zh: "核心活跃卡片按月定期核验，遇到发卡方调整费率、返现上限或地区 KYC 政策时会第一时间同步更新。",
        },
      },
    ],
  },
  {
    slug: "crypto-card-year-end-2026-gnosis-etherfi-plasma-update",
    category: "market-news",
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-23",
    readMinutes: 9,
    headline: { en: "Year-end changes at Gnosis Pay, ether.fi and Plasma One", zh: "年末追踪：Gnosis Pay、ether.fi 和 Plasma One 有哪些变化？" },
    title: {
      en: "Year-End Crypto Card Shake-Up: Gnosis Pay Consumer Card Closes, ether.fi Cuts Core Cashback, Plasma One Reprices Tiers",
      zh: "2026 年末 U 卡洗牌：Gnosis Pay 消费卡关停、ether.fi 下调 Core 返现、Plasma One 会员重新定价",
    },
    description: {
      en: "Verified 23 Dec 2026 against issuer pages: Gnosis Pay stopped consumer cards on 20 Dec, ether.fi moves Core from flat 3% to 2% outside select categories in Jan/Feb 2027, and Plasma One now charges $600/$2,500 a year for Premium/Platinum. What holders should do, and what the fee pages still do not agree on.",
      zh: "2026-12-23 按发卡方官方页核实：Gnosis Pay 消费卡已于 12 月 20 日停服，ether.fi Core 将在 2027 年 1/2 月从全类目 3% 降为非特定类目 2%，Plasma One Premium/Platinum 定价 600/2,500 美元年费。持卡人该做什么、哪些费率口径仍对不上，一篇说清。",
    },
    tldr: {
      en: "Three year-end signals point the same way: free 3% cashback and consumer cards run at a loss are being repriced. Gnosis Pay funds remain withdrawable with no deadline; ether.fi Core users lose about $20/month at $2,000 of ordinary USD spend; Plasma One paid tiers only pay off with heavy non-USD spend. Mainland-China eligibility remains product-specific — RedotPay, for example, still lists mainland China as unsupported.",
      zh: "三条年末信号指向同一件事：免费 3% 返现和亏本跑量的消费卡正在重新定价。Gnosis Pay 资金仍可无期限提取；ether.fi Core 每月刷 2,000 美元普通消费约少拿 20 美元返现；Plasma One 付费档只对非美元高消费用户划算。中国大陆身份能否开卡仍逐产品而定——例如 RedotPay 官方仍将中国大陆列为不支持地区。",
    },
    relatedCards: [
      "gnosis-pay",
      "etherfi-cash",
      "plasma-one",
      "redotpay",
    ],
    sections: [
      {
        heading: {
          en: "1. Gnosis Pay consumer card has closed: funds remain, the card does not",
          zh: "一、Gnosis Pay 消费卡已停服：钱还在，卡没了",
        },
        paragraphs: {
          en: [
            "Gnosis Pay's formal notice of 21 September 2026 stated that its physical and virtual consumer cards, and the web app except withdrawals, would stop at 23:59 UTC on 20 December 2026, as the company ends consumer services to focus on enterprise card programmes. As of our verification date, 23 December 2026, that moment has passed: payments and ATM withdrawals are declined, and subscriptions or recurring charges on the card will fail. The issuer cannot move those charges to another card; each merchant needs new payment details from you.",
            "The balance structure is the mitigating factor. Funds sit in a Safe smart-contract account controlled by the cardholder, and Gnosis Pay states the Safe and its assets are unaffected, with the withdrawal page kept open and no deadline. General cardholder support runs to 18 June 2027, and refund, dispute and chargeback support to 12 June 2028. That is the core value of self-custody in a shutdown: the platform closes the payment rail, not your access to the assets. With custodial prepaid cards, by contrast, users typically wait for the platform's withdrawal window and processing queue.",
            "Three actions for holders: list every subscription on the card and move each one, so AI tools and cloud services are not suspended for failed billing; withdraw through the official page or any Safe-compatible wallet, never via unsolicited links, and never share a seed phrase — Gnosis Pay warns it will never ask for one, a private key or a full card number; keep transaction records plus the card's last four digits and expiry for later refunds or disputes. Anyone moving to a similar self-custodial card should re-check its issuer, supported regions and current fees rather than assuming partner-app terms match the old card.",
          ],
          zh: [
            "Gnosis Pay 在 2026 年 9 月 21 日向全体持卡人发出的正式通知中写明：实体与虚拟消费卡、以及 Web App（提款功能除外）于 2026 年 12 月 20 日 23:59 UTC 停止工作，原因是公司结束面向消费者的服务、全面转向企业卡项目。截至本文核实日 2026 年 12 月 23 日，该时间点已经过去，停服后所有支付与 ATM 取现都会被拒绝，绑在卡上的订阅和自动扣款也会失败，发卡方无法替用户把扣款迁移到另一张卡，必须逐个商户更换支付方式。",
            "好消息是资金结构。Gnosis Pay 的余额放在用户自己控制的 Safe 智能合约账户里，官方明确表示 Safe 与其中资产不受停服影响，提款页长期保留且不设期限。一般持卡人客服保留到 2027 年 6 月 18 日，退款、争议与拒付支持保留到 2028 年 6 月 12 日。这正是自托管卡在停服场景下的核心价值：平台关的是支付通道，不是你的资产入口。对比之下，托管型预付卡停服时，用户往往只能等平台开放提款窗口并受其处理进度约束。",
            "持卡人现在该做的三件事：第一，列出所有绑卡订阅并逐一换卡，避免 AI 订阅、云服务等因扣款失败被暂停；第二，通过官方提款页或任何兼容 Safe 的钱包把资产转出，不要点陌生链接、不要向任何人提供助记词，官方已提醒不会索要助记词、私钥或完整卡号；第三，保留交易记录截图与卡号后四位、到期日，以便后续退款或争议举证。若想继续用同类自托管卡，应重新核对目标产品的发卡行、支持地区与当前费率，不要假设合作 App 的条款与原卡相同。",
          ],
        },
        bullets: {
          en: [
            "Closure: 23:59 UTC, 20 Dec 2026 (official formal notice)",
            "Safe assets: unaffected, no withdrawal deadline",
            "Support to 18 Jun 2027; refunds/disputes to 12 Jun 2028",
          ],
          zh: [
            "停服时间：2026-12-20 23:59 UTC（官方正式通知）",
            "Safe 资产：不受影响，提款无期限",
            "客服至 2027-06-18；退款/争议至 2028-06-12",
          ],
        },
      },
      {
        heading: {
          en: "2. ether.fi Core cashback cut: 3% is no longer flat",
          zh: "二、ether.fi Core 返现下调：3% 不再是全类目",
        },
        paragraphs: {
          en: [
            "ether.fi's help centre, updated 9 December 2026 and consistently reported by several industry outlets (cross-checked here on 23 December 2026), changes the deal: from 8 January 2027, new Core members keep 3% on the first $2,000 of monthly spending for 30 days, after which only select categories earn 3% and everything else earns 2%. Existing Core members move to the new rates on 8 February 2027. Select categories may include travel (airlines, hotels, car rentals, cruises, airports), health and wellness, taxes and utilities, and luxury jewellery and watches — determined by merchant category code, not the merchant's name.",
            "The arithmetic: $2,000 a month of ordinary spend drops from $60 to $40 of cashback, $20 a month or $240 a year less. Paid tiers are trimmed too: Luxe's euro/Swiss-franc 3% band narrows from the first $3,000 equivalent to $2,500, Pinnacle's from $16,000 to $12,000, with the 1% ceilings lowered in step; VIP is unchanged. A quieter change matters for euro spenders: from 8 January 2027, euro purchases funded with assets other than EURC or Liquid EUR, such as USDC, convert at the card network's exchange rate or better, ending the previous no-markup euro-stablecoin conversion. Keeping EURC or Liquid EUR first in the app's spend priority avoids that conversion.",
            "Payout mechanics stay the same: cashback is paid in ETHFI, locked for seven days after a purchase clears, so a headline 2% or 3% is not dollar cash and its realised value moves with the ETHFI price. Core users should look at how much of their spending falls in select categories before concentrating everyday spend on this card; if the bulk is ordinary categories such as USD SaaS subscriptions, re-run the comparison against other cards at 2%, net of conversion and FX costs. Never spend extra just to fill a cashback band — cashback is a discount, not income.",
          ],
          zh: [
            "ether.fi 帮助中心 2026 年 12 月 9 日更新的返现规则（多家行业媒体一致转述，本文于 2026 年 12 月 23 日交叉核对）显示：2027 年 1 月 8 日起，新 Core 会员前 30 天仍享每月首 2,000 美元消费 3% 返现，之后只有特定类目维持 3%，其他消费降为 2%；现有 Core 会员则在 2027 年 2 月 8 日切换到新费率。特定类目可能包括旅行（航空、酒店、租车、邮轮、机场）、健康养生、税费与水电、奢侈珠宝腕表等，最终以商户类目代码（MCC）判定，而不是商户名称。",
            "算一笔账：每月在非特定类目刷满 2,000 美元，返现从 60 美元降到 40 美元，每月少 20 美元、一年少 240 美元。付费档也没躲开：Luxe 的欧元/瑞郎 3% 档从每月首 3,000 美元等值收窄到 2,500 美元，Pinnacle 从 16,000 美元收窄到 12,000 美元，1% 档上限同步下调；VIP 不变。另一个容易被忽略的变化是，2027 年 1 月 8 日起用 USDC 等非 EURC、非 Liquid EUR 资产支付欧元消费，将按卡组织汇率或更优汇率转换，不再是此前无加价的欧元稳定币市价，想保留零损耗需在 App 的消费优先级里把 EURC 或 Liquid EUR 排在前面。",
            "返现的发放方式不变：仍以 ETHFI 代币支付，交易清算后锁定 7 天。这意味着标题上的 2% 或 3% 不是美元现金，实际到手价值随 ETHFI 价格波动。对 Core 用户的实际建议是：先看自己的消费结构里特定类目占比，再决定是否还值得把日常消费集中到这张卡；如果主力是美元 SaaS 订阅等普通类目，应按 2% 而非 3% 重新与其它卡的净返现（扣兑换与换汇损耗后）比较。切忌为了凑返现档位而超额消费——返现是折扣，不是收入。",
          ],
        },
        bullets: {
          en: [
            "New Core: from 8 Jan 2027, 2% outside select categories after 30 days",
            "Existing Core: switches 8 Feb 2027",
            "$2,000/month ordinary spend: $60 → $40 (in ETHFI, 7-day lock)",
          ],
          zh: [
            "新 Core：2027-01-08 起，30 天后非特定类目 2%",
            "现有 Core：2027-02-08 切换",
            "每月刷 $2,000 普通消费：$60 → $40（ETHFI，锁 7 天）",
          ],
        },
      },
      {
        heading: {
          en: "3. Plasma One reprices memberships: paid tiers suit heavy non-USD spenders only",
          zh: "三、Plasma One 会员重新定价：付费档只对非美元高消费划算",
        },
        paragraphs: {
          en: [
            "Plasma One's official membership page (updated 10 December 2026, verified here on 23 December 2026) lists three tiers: Standard free; Premium $600 a year or 40,000 XPL locked for twelve months; Platinum $2,500 a year or 200,000 XPL locked for twelve months. USD purchases carry no fee on any tier. Non-USD FX fees are 1% on Standard, 0% on Premium's first $3,000 a month then 1.5%, and 0% on Platinum. Everyday cashback ceilings are 1%, 2% and 3% respectively, paid in XPL; eligible categories and caps follow the membership terms, so treat the percentages as ceilings, not guarantees.",
            "FX maths decides upgrades. At $500 a month of non-USD spend, Standard FX costs about $5 a month, $60 a year — nowhere near Premium's $600 fee. At $3,000 a month, Standard FX is roughly $360 a year; adding Premium's stated $200 annual AI credit, if you would genuinely use it, gets close to break-even. Only users spending five figures monthly in other currencies and flying often need to model Platinum seriously. Locking XPL instead of paying the fee is not free either: a twelve-month lock carries token-price risk and opportunity cost.",
            "One official inconsistency needs flagging. Plasma's official fees page, as indexed, shows Standard non-USD spending at 2% including Visa's 1%, and ATM withdrawals at 2% plus $2, while the membership page states 1% FX and cash-withdrawal fees of 1% / 0.5% / 0.1% by tier. One figure is likely the platform markup and the other the all-in cost including the network fee, but the pages do not reconcile this, and the fees page was temporarily unavailable when checked. Until confirmed, treat Standard's true non-USD cost as a 1%–2% range and the ATM fee as unconfirmed; rely on the fee shown in the app before you confirm, and keep a screenshot.",
          ],
          zh: [
            "Plasma One 官方会员页（2026 年 12 月 10 日更新，本文 2026 年 12 月 23 日核实）列出三档：Standard 免费，Premium 每年 600 美元或锁仓 40,000 XPL 十二个月，Platinum 每年 2,500 美元或锁仓 200,000 XPL 十二个月。三档美元消费均免手续费；非美元消费换汇费 Standard 为 1%，Premium 每月首 3,000 美元为 0%、之后 1.5%，Platinum 全额 0%。日常返现上限分别为 1%、2%、3%，以 XPL 代币支付，实际类目与上限以会员条款为准，百分比应理解为天花板而非保证值。",
            "是否升级可以用换汇费直接测算。每月非美元消费 500 美元，Standard 换汇费约 5 美元，一年 60 美元，远低于 Premium 的 600 美元年费，没有升级理由；每月非美元消费 3,000 美元，Standard 一年换汇费约 360 美元，再叠加 Premium 标称的每年 200 美元 AI 额度（前提是你真的用得上），才接近回本；每月非美元消费上万且常飞行的用户，才需要认真比较 Platinum。锁仓 XPL 替代年费也不是免费：十二个月锁仓意味着承担代币价格波动与机会成本，不能把锁仓档当作零成本。",
            "需要特别提醒的是官方口径冲突。Plasma 官方费率页的检索摘要显示 Standard 非美元消费为 2%（含 Visa 的 1%）、ATM 取现 2% 加 2 美元，而会员页写的是换汇费 1%、取现费 Standard 1%、Premium 0.5%、Platinum 0.1%。两者很可能一个是平台加价、一个是含卡组织费的总成本，但官方页面本身没有把口径讲清，本文核实时费率页还一度提示暂时无法显示。因此在确认前，Standard 非美元消费的真实总损耗应按 1%–2% 区间理解，取现费未确认，下单或升级前务必以 App 内确认页显示的费率为准，并截图留存。",
          ],
        },
        bullets: {
          en: [
            "Standard free; Premium $600/yr; Platinum $2,500/yr (or XPL lock)",
            "USD spend fee-free on all tiers; non-USD FX 1% / 0% to $3,000 / 0%",
            "Official fees and membership pages disagree; ATM fee unconfirmed",
          ],
          zh: [
            "Standard 免费；Premium $600/年；Platinum $2,500/年（或锁 XPL）",
            "美元消费三档免手续费；非美元 FX 1% / 首 $3,000 0% / 0%",
            "官方费率页与会员页口径不一致，取现费未确认",
          ],
        },
      },
      {
        heading: {
          en: "4. Mainland-China eligibility: check each issuer's official list, ignore 'guaranteed approval' claims",
          zh: "四、中国大陆身份：逐产品看官方名单，别信「包开」说法",
        },
        paragraphs: {
          en: [
            "Nothing in this year-end round loosens eligibility for mainland-China users. RedotPay's official help centre, updated 10 November 2026, still lists mainland China and the United States among unsupported regions whose citizens cannot complete KYC or use the service; we re-opened the official page on 23 December 2026 to confirm. Rules differ by product: some restrict by citizenship, some by residence, some only limit physical-card delivery. Check in this order — the issuer's official unsupported list and KYC terms first, the residence-country options in signup second, media and community claims last. Reversing that order is how most people pay an issuance fee before discovering they cannot pass KYC.",
            "We do not provide or recommend any method to bypass KYC, fabricate proof of address, borrow another person's identity or evade regional restrictions. When an issuing bank's risk systems detect this, the usual outcomes are frozen accounts, restricted withdrawals and, in serious cases, closure of linked accounts. If a product does not support your region, the correct move is a product that officially supports your real residence and documents, or waiting for an official expansion announcement. Treat any channel promising guaranteed approval with mainland ID or no KYC as high risk by default: ask for the official terms link first, and do not deposit if they cannot produce one.",
          ],
          zh: [
            "年末这波调整里，中国大陆用户的开卡资格没有任何放宽信号。以 RedotPay 为例，其官方帮助中心 2026 年 11 月 10 日更新的不支持地区名单仍包括中国大陆与美国，名单内地区的公民无法完成 KYC 或使用其服务，本文于 2026 年 12 月 23 日打开官方页复核无误。不同产品的口径差异很大：有的按公民身份限制，有的按居住地限制，有的只限制实体卡寄送。判断顺序应该是先看发卡方官方的不支持名单与 KYC 条款，再看注册流程里居住国下拉选项，最后才是媒体与社群说法；顺序反过来，是多数人付了开卡费才发现过不了 KYC 的原因。",
            "本文不提供、也不建议任何绕过 KYC、伪造地址证明、借用他人身份或规避地区限制的方法。这类做法一旦被发卡行风控识别，常见后果是账户冻结、余额提款受限，严重时连带关联账户被关。产品明确不支持某地区时，正确做法是换一张官方支持你真实居住地与证件的产品，或者等待其官方扩区公告。凡是宣称「大陆身份证包开」「无需 KYC」的渠道，都应默认按高风险处理：先要求对方给出官方条款链接，给不出的不要入金。",
          ],
        },
      },
      {
        heading: {
          en: "5. What the shake-up means: the free high-cashback era is ebbing",
          zh: "五、这波洗牌说明什么：免费高返现的时代在退潮",
        },
        paragraphs: {
          en: [
            "Read together, the three moves share one logic. Crypto-card revenue comes mainly from interchange, FX markups, membership fees and yield on idle balances; when cashback long exceeds interchange with no annual fee, the gap is filled by growth subsidies or token incentives. Gnosis Pay exits consumer cards entirely, ether.fi narrows free-tier flat 3% to 3% on select categories and 2% elsewhere, and Plasma One bundles low FX and higher cashback into $600 and $2,500 annual tiers — three approaches, one direction: pricing back to a level that covers costs. For users that is not bad news, provided decisions use the new prices rather than old marketing.",
            "Card selection for 2027 follows. First, compute net cost before admiring cashback: deduct conversion fees, non-USD FX and amortised annual or monthly fees; what remains is the real rate. Second, discount token cashback: ETHFI and XPL rewards carry lock-ups and price volatility, so a conservative valuation counts them at 70–80% of face value. Third, keep a backup card: shutdowns, paused signups and regional tightening can happen overnight, so never rest all subscriptions on one card. Fourth, re-check official fee pages quarterly and keep screenshots; changing fees are the norm in this category, not the exception.",
          ],
          zh: [
            "把三件事放在一起看，逻辑是一致的。加密卡的收入主要来自刷卡回佣、换汇加价、会员年费与闲置余额收益；当返现率长期高于回佣、又不收年费时，差额只能靠增长补贴或代币激励填补。Gnosis Pay 直接退出消费端，ether.fi 把免费档的无差别 3% 收窄为特定类目 3%、其余 2%，Plasma One 则把低换汇费与高返现明确打包进 600 与 2,500 美元的年费档——三种做法，同一个方向：让价格回到能覆盖成本的位置。对用户而言，这不是坏事，前提是按新价格重新算账，而不是按旧宣传做决定。",
            "2027 年选卡建议随之调整。第一，先算净成本再看返现：兑换费、非美元换汇费、月费年费摊销全部扣掉后，剩下的才是真实返现率。第二，把代币返现打折看待：ETHFI、XPL 等代币返现带锁定期与价格波动，保守估值时可按面值七到八折计入。第三，给主力卡配一张备用卡：停服、暂停新户、收紧地区都可能在一夜之间发生，订阅扣款不要只押在一张卡上。第四，每季度复核一次官方费率页并留存截图，费率随时变动是这一品类的常态，不是例外。",
          ],
        },
        bullets: {
          en: [
            "Net cashback = cashback − conversion − FX − amortised fees",
            "Value token cashback at 70–80% of face, conservatively",
            "Primary plus backup card; never single-point your subscriptions",
          ],
          zh: [
            "净返现 = 返现 − 兑换费 − 换汇费 − 年费摊销",
            "代币返现保守按面值 7–8 折估值",
            "主力卡 + 备用卡，订阅不要单点押注",
          ],
        },
      },
      {
        heading: {
          en: "6. Risks and sources",
          zh: "六、风险提示与来源",
        },
        paragraphs: {
          en: [
            "Risk note: crypto and virtual cards are mostly prepaid or debit products, not bank deposits, and carry no deposit insurance. Issuers and platforms can shut down, pause signups, freeze accounts or change fees and cashback rules — as all three cases here show. Token cashback fluctuates with token prices, and locking tokens for a membership tier carries price and liquidity risk. Cross-border spending also involves exchange rates, merchant-category determination and local tax-reporting duties; this article is not financial, tax or legal advice. All fees, limits and regional eligibility follow the issuers' official pages and in-app confirmation screens, verified 23 December 2026; where official pages disagree, the text marks the figure unconfirmed.",
            "Main sources: Gnosis Pay's official help-centre closure notice (21 September 2026) and its 'What stops and what continues' page; ether.fi's help-centre cashback update of 9 December 2026, as reported by Finflags and other industry outlets and cross-checked here; Plasma One's official membership page (updated 10 December 2026) and official fees page; RedotPay's official unsupported-regions list (updated 10 November 2026). This is an original synthesis with no promotional or affiliate links.",
          ],
          zh: [
            "风险提示：U 卡与虚拟信用卡多为预付或借记性质，不是银行存款，不受存款保险保护；发卡行与平台可能停服、暂停新户、冻结账户或调整费率与返现规则，本文三例正是如此。代币返现价值随币价波动，锁仓换会员档位承担价格与流动性风险。跨境消费还涉及汇率、商户类目判定与当地税务申报义务，本文不构成财务、税务或法律建议。所有费率、限额与地区资格以发卡方官方页面与 App 内确认页为准，核实日期为 2026 年 12 月 23 日；官方口径不一致处已在文中标注未确认。",
            "主要来源：Gnosis Pay 官方帮助中心正式停服通知（2026 年 9 月 21 日）与「What stops and what continues」页面；ether.fi 帮助中心 2026 年 12 月 9 日返现规则更新，经 Finflags 等行业媒体转述并交叉核对；Plasma One 官方会员页（2026 年 12 月 10 日更新）与官方费率页；RedotPay 官方帮助中心不支持地区名单（2026 年 11 月 10 日更新）。本文为原创综述，未使用推广或联盟链接。",
          ],
        },
        callout: {
          en: "Prepaid cards are not deposits; shutdowns, freezes and fee changes are real risks. Confirm on official pages and in-app screens before opening or upgrading.",
          zh: "预付卡不是存款；停服、冻结与费率变动都是真实风险。开卡或升级前以官方页与 App 确认页为准。",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "My Gnosis Pay card stopped working. Is my money gone?",
          zh: "Gnosis Pay 卡不能用了，钱还在吗？",
        },
        a: {
          en: "No. Funds sit in your own Safe and remain withdrawable with no deadline via the official withdrawal page or a Safe-compatible wallet. Move subscriptions to another card, and never share your seed phrase with anyone claiming to help.",
          zh: "还在。资金在你自己的 Safe 里，可通过官方提款页或兼容 Safe 的钱包无期限提取。把订阅换到其他卡上，且不要把助记词给任何声称能帮忙的人。",
        },
      },
      {
        q: {
          en: "Is ether.fi Core still worth it at 2% outside select categories?",
          zh: "ether.fi Core 非特定类目降到 2% 后还值得用吗？",
        },
        a: {
          en: "It depends on your category mix and FX costs. At $2,000/month of ordinary USD spend you earn about $40 in ETHFI instead of $60, locked seven days. Compare that net figure, after conversion and FX, with alternatives before concentrating spend.",
          zh: "取决于消费类目结构与换汇损耗。每月 2,000 美元普通消费约得 40 美元等值 ETHFI（此前 60 美元），锁定 7 天。集中消费前，先把扣掉兑换与换汇后的净返现与其它卡比较。",
        },
      },
      {
        q: {
          en: "Should I upgrade to Plasma One Premium for $600 a year?",
          zh: "Plasma One Premium 年费 600 美元值得升级吗？",
        },
        a: {
          en: "Only if non-USD spending is high. At $3,000/month of non-USD spend, Standard FX is about $360/year; Premium waives FX on that band and adds a stated $200 AI credit. Below that level, Standard is usually cheaper. Confirm the FX basis in the app, as official pages currently disagree on whether the network fee is included.",
          zh: "只适合非美元高消费。每月非美元消费 3,000 美元时 Standard 换汇费约 360 美元/年，Premium 免除该档换汇费并含标称 200 美元 AI 额度；低于该水平通常 Standard 更便宜。官方页对是否含卡组织费口径不一致，升级前在 App 内确认。",
        },
      },
      {
        q: {
          en: "Can mainland-China ID holders open these cards?",
          zh: "中国大陆身份证能开这些卡吗？",
        },
        a: {
          en: "It varies by product and must be checked on each issuer's official unsupported list. RedotPay still lists mainland China as unsupported as of its 10 November 2026 update. We do not provide KYC or regional-restriction bypass methods.",
          zh: "逐产品而定，必须查各发卡方官方不支持名单。RedotPay 2026 年 11 月 10 日更新的名单仍含中国大陆。本文不提供绕过 KYC 或地区限制的方法。",
        },
      },
    ],
  },
  {
    slug: "us-crypto-cards-2026-okx-ethena-krak-metamask-update",
    category: "market-news",
    publishedAt: "2026-12-24",
    updatedAt: "2026-12-24",
    readMinutes: 9,
    title: {
      en: "US Crypto Cards Diverge: OKX Secured Spending, Ethena Pay ENA Locks, Krak Credit Waitlist, MetaMask Pauses Signups",
      zh: "美国加密卡分化：OKX 担保消费、Ethena Pay 锁 ENA 升级、Krak 信用卡候补、MetaMask 暂停新申请",
    },
    description: {
      en: "Four US-facing crypto card moves checked against official pages on 24 Dec 2026: OKX Card's stablecoin-secured spending, Ethena Pay's ENA-lock tiers, Krak's credit-card waitlist, and MetaMask Card's paused US signups — with cashback caps, excluded states and what mainland-China ID holders should not assume.",
      zh: "2026 年 12 月 24 日对照官方页核实四条美国向加密卡动态：OKX Card 稳定币担保消费、Ethena Pay 锁 ENA 升级、Krak 信用卡候补、MetaMask Card 美国暂停新申请，并算清返现上限、排除州与中国大陆身份的适用边界。",
    },
    tldr: {
      en: "The US market is splitting into secured/credit products that reward balances locked on-platform (OKX, Ethena Pay, Krak) and self-custody debit that is currently harder to join (MetaMask US signups paused). Headline cashback of 4–10% always comes with a cap, a token, a subscription or a lock. None of these four is a mainland-China product; do not treat US availability as a route around KYC or regional limits.",
      zh: "美国市场正在分化：一边是要求把余额锁在平台内换返现的担保/信用产品（OKX、Ethena Pay、Krak），一边是自托管借记卡但新用户暂时进不来（MetaMask 美国暂停新申请）。4%–10% 的标题返现无一例外带上限、代币、订阅或锁仓条件。这四张都不是面向中国大陆的产品，不要把美国上线理解成绕过 KYC 或地区限制的通道。",
    },
    relatedCards: ["okx-card", "ethena-pay", "kraken-krak-card", "metamask-card"],
    sections: [
      {
        heading: {
          en: "The timeline: four moves in seven weeks",
          zh: "时间线：七周内的四步",
        },
        paragraphs: {
          en: ["Between 2 November and 17 December 2026, four large US-facing programmes moved in different directions. OKX launched its US card on 2 November. Kraken's Krak opened a waitlist for two US credit cards on 24 November. MetaMask's official card page, updated 23 November, notes that US signups are temporarily paused. Ethena Pay opened to US users in early December according to multiple reports, then switched on ENA locking for tier upgrades on 17 December, per its own 10 December post. All figures below were re-checked against official pages on 24 December 2026; where a number comes only from consistent media reporting of an official table, we say so.", "Read together, the pattern is not 'more cashback for everyone'. It is a shift from prepaid debit toward secured charge and credit structures, where the issuer holds collateral or a subscription relationship, and rewards are priced against balances kept on the platform. That matters for how you compare cards: the right question is no longer the headline rate, but what you must lock, hold or pay monthly to earn it, and in what asset the reward arrives."],
          zh: ["2026 年 11 月 2 日至 12 月 17 日，四个面向美国的大型项目走向了不同方向。OKX 于 11 月 2 日上线美国版卡；Kraken 旗下 Krak 于 11 月 24 日开放两张美国信用卡的候补名单；MetaMask 官方卡页 11 月 23 日更新注明美国新申请暂时暂停；Ethena Pay 据多家报道于 12 月初向美国用户开放，并按其 12 月 10 日官方帖所述，于 12 月 17 日开启锁 ENA 升级等级。下文所有数字均于 2026 年 12 月 24 日对照官方页复核；仅来自多家媒体一致转述官方表格的数字，会明确标注。", "放在一起看，趋势不是「人人返现更高」，而是从预付借记转向担保消费与信用结构：发卡方持有抵押品或订阅关系，返现按留在平台内的余额定价。这改变了比卡的方法：正确的问题不再是标题返现率，而是你要锁多少、持多少、每月付多少才能拿到，以及返现以什么资产发放。"],
        },
      },
      {
        heading: {
          en: "OKX Card US: stablecoin collateral, cashback only on USDG with Autopay",
          zh: "OKX Card 美国版：稳定币担保，返现只认开启 Autopay 的 USDG 消费",
        },
        paragraphs: {
          en: ["OKX's official launch post (2 November 2026, re-read 24 December) describes a virtual Mastercard issued by WebBank. USDC, USDT and USDG held in OKX Pay secure the spending limit, the card can be added to Apple Pay or Google Pay, and OKX states zero transaction fees and zero FX fees on purchases. That 'zero' is OKX's own fee claim; it does not remove merchant-side or network conversion effects outside OKX's control, so test small non-USD purchases before relying on it.", "Cashback is narrower than the headline. It applies only to eligible USDG purchases with Autopay enabled, starting at 2% and reaching 10% at the highest tier, with a maximum of $18,000 in annual rewards at that top tier on up to $15,000 of monthly spend. Your tier is set by the highest of VIP tier, 30-day average OKX Pay balance, or 30-day card spend. A separate 50% back on select subscriptions (OpenAI, Claude and Netflix are named) is capped at $20 per month. In other words, a user spending USDT, or paying manually from a USD balance, should not budget for 10%. Availability excludes Massachusetts, New York and five territories (American Samoa, Guam, Northern Mariana Islands, Puerto Rico, US Virgin Islands). This is a US-resident product; nothing on the official page opens it to mainland-China ID holders."],
          zh: ["OKX 官方上线帖（2026 年 11 月 2 日，12 月 24 日复读）称该卡为 WebBank 发行的虚拟 Mastercard，OKX Pay 内的 USDC、USDT、USDG 担保消费额度，可绑定 Apple Pay 或 Google Pay，OKX 宣称消费零交易费、零换汇费。这个「零」是 OKX 自身费用的口径，不消除商户侧或卡组织在 OKX 控制之外的兑换影响，非美元小额消费应先实测再依赖。", "返现比标题窄得多：仅适用于开启 Autopay 的合资格 USDG 消费，2% 起、最高档 10%，最高档年返现上限 18,000 美元、对应每月消费上限 15,000 美元。等级由 VIP 等级、30 天平均 OKX Pay 余额、30 天刷卡额三者取最高。另有指定订阅 50% 返（点名 OpenAI、Claude、Netflix），每月上限 20 美元。换句话说，用 USDT 消费或手动用美元余额还款的人，不应按 10% 做预算。可用范围排除马萨诸塞州、纽约州及五个领地（美属萨摩亚、关岛、北马里亚纳群岛、波多黎各、美属维尔京群岛）。这是面向美国居民的产品，官方页没有任何面向中国大陆身份证持有人的开放说明。"],
        },
        bullets: {
          en: ["Budget cashback on USDG + Autopay only; other stablecoins earn no stated rate.", "Check your tier basis before assuming the top rate — balance and spend both count.", "Excluded: MA, NY and five US territories, per the official footnote."],
          zh: ["只按 USDG + Autopay 预算返现；其他稳定币没有公布的返现率。", "假设最高档前先确认等级依据——余额与刷卡额都参与计算。", "官方脚注排除：MA、NY 及五个美国领地。"],
        },
      },
      {
        heading: {
          en: "Ethena Pay: ENA locks turn tier upgrades into a six-month commitment",
          zh: "Ethena Pay：锁 ENA 把等级升级变成六个月承诺",
        },
        paragraphs: {
          en: ["Ethena Pay's official post of 10 December 2026 says that from 17 December users can lock ENA in the app to unlock Pro or VIP, that the lock lasts six months with no early withdrawal, that tier benefits are not adjusted during the lock, and that the required ENA amount is indexed to a dollar target, recalculated roughly monthly and rounded to the nearest 1,000 ENA. Its worked example uses a $10,000 target for VIP. Multiple reports of the official tier table put Pro at a $2,000 target; we could not read that figure in text on the official page (it sits in an image), so treat the Pro target as reported, not independently confirmed here.", "The same reported table gives AVAX cashback bands: Standard 4% on the first $2,500 of monthly spend, Pro 4.5% on the first $8,000, VIP 5% on the first $20,000, stepping down above each band. Two cautions follow. First, cashback paid in AVAX and a six-month ENA lock both carry token-price risk; Ethena's own disclaimer says locked ENA cannot be withdrawn and can fall in value. Second, US availability is reported as 31 states from 7 December, but we did not verify the state list in Ethena's official terms text on 24 December, and summaries of its country list describe mainland China as 'coming soon', not live. Until Ethena publishes otherwise, mainland-China residents should treat Ethena Pay as unavailable, and nobody should lock ENA for a tier whose cashback band exceeds their real monthly spend: below $2,500 a month, Standard already captures most of the value without any lock."],
          zh: ["Ethena Pay 2026 年 12 月 10 日官方帖称，12 月 17 日起可在 App 内锁 ENA 解锁 Pro 或 VIP，锁仓六个月、不可提前提取，锁定期内等级权益不变，所需 ENA 按美元目标换算、约每月重算并取整到千枚。其举例使用 VIP 10,000 美元目标。多家报道转述的官方等级表称 Pro 目标为 2,000 美元；该数字在官方页以图片呈现、本文未能以文本核实，故 Pro 目标应视为转述数字，而非本文独立确认。", "同一转述表格的 AVAX 返现分档为：Standard 每月首 2,500 美元消费 4%，Pro 首 8,000 美元 4.5%，VIP 首 20,000 美元 5%，超出部分逐档下降。由此有两点提醒。其一，以 AVAX 支付的返现与六个月 ENA 锁仓都带代币价格风险；Ethena 自己的免责声明也写明锁定的 ENA 不可提取且可能贬值。其二，美国可用范围据报道为 12 月 7 日起 31 个州，但本文 12 月 24 日未能在 Ethena 官方条款文本中核实州名单，其国家名单摘要将中国大陆列为「即将推出」而非已上线。在 Ethena 另行公布前，中国大陆居民应视为不可用；也不要为超出真实月消费的返现档锁仓：月消费低于 2,500 美元时，Standard 已能拿到大部分价值且无需锁仓。"],
        },
        bullets: {
          en: ["Lock: 6 months, no early exit; benefits fixed during the lock (official).", "Cashback bands are monthly and step down — the top rate is not on all spend.", "Mainland China: described as coming soon in summaries; not confirmed live."],
          zh: ["锁仓：六个月、不可提前退出；锁定期权益不变（官方）。", "返现按月分档并逐档下降——最高率不覆盖全部消费。", "中国大陆：摘要称即将推出；未确认已上线。"],
        },
      },
      {
        heading: {
          en: "Krak credit cards: a waitlist, a subscription, and unpublished APR",
          zh: "Krak 信用卡：候补名单、订阅费与未公布的 APR",
        },
        paragraphs: {
          en: ["Kraken's official Krak credit-card page (24 November 2026, re-read 24 December) is explicit that the Krak Credit Card and Krak Secured Card are not yet available and applications are not being accepted; joining the waitlist guarantees neither approval nor early access. The cards are to be issued by First Electronic Bank on Visa, offered through Payward Interactive (d/b/a Kraken) and Cardless. Eligibility requires age 18+, US residency, a Krak account in good standing and an active Krakpass membership; Indiana, Maine, Massachusetts and New York are excluded, and the secured card also excludes the District of Columbia.", "Krakpass is the real price of admission: $6.99 per month or $75.48 per year billed annually, free through 1 February 2027 with a new card, and the card may be suspended then closed if membership lapses. Cashback is paid in US dollars unless you choose bitcoin, is based on Assets on Platform in the Krak account, and higher rates apply only up to a monthly purchase limit. Consistent media reporting of the official tiers puts the range at 1% below $1,000 of balance rising to 4% at $150,000 or more, with 3–4% rates on the first $10,000 of monthly purchases. APR and card fees had not been published as of 24 December — 'full details will be provided prior to card issuance' — so any comparison that assumes a low APR is speculation. At the 1% starter rate you must spend about $699 a month just to offset the monthly Krakpass price from cashback alone."],
          zh: ["Kraken 官方 Krak 信用卡页（2026 年 11 月 24 日，12 月 24 日复读）明确写道 Krak Credit Card 与 Krak Secured Card 尚未推出、不接受申请，加入候补名单不保证获批或优先资格。两卡拟由 First Electronic Bank 以 Visa 发行，经 Payward Interactive（以 Kraken 名义）与 Cardless 提供。资格要求 18 岁以上、美国居民、Krak 账户状态良好且持有有效 Krakpass；排除印第安纳、缅因、马萨诸塞、纽约四州，担保卡另排除哥伦比亚特区。", "Krakpass 才是真正的入场价：每月 6.99 美元或年付 75.48 美元，新卡免费至 2027 年 2 月 1 日，会员失效后卡可能被暂停乃至关闭。返现以美元支付（可改选比特币），按 Krak 账户内平台资产计算，高档率仅适用于每月消费上限以内。多家媒体一致转述的官方分档为余额低于 1,000 美元时 1%、150,000 美元及以上 4%，3%–4% 档适用于每月首 10,000 美元消费。截至 12 月 24 日 APR 与卡费用尚未公布（官方称发卡前提供完整细节），任何假设低 APR 的比较都是臆测。按 1% 起步档计算，仅靠返现抵消月付 Krakpass 就需要每月消费约 699 美元。"],
        },
      },
      {
        heading: {
          en: "MetaMask Card: self-custody stays, US door is temporarily closed",
          zh: "MetaMask Card：自托管还在，美国的门暂时关着",
        },
        paragraphs: {
          en: ["MetaMask's official card page, updated 23 November 2026 and re-read 24 December, still describes the model that made the card distinctive: a Mastercard debit card linked directly to your MetaMask wallet, funds staying in the wallet until you tap to pay, built with Mastercard and Baanx. Supported tokens are mUSD, wETH, EURe, GBPe, USDC, aUSDC and USDT; supported networks are Linea, Solana, Monad and Base, with Solana not supported in the US and Base not supported in New York and Texas.", "The same page carries the constraint: 'Update Nov 2026: Signups for the MetaMask Card in the United States are temporarily paused.' No reopening date is given on the page, and we did not find one in official text on 24 December, so treat any rumoured date as unconfirmed. The contrast with the other three is instructive. OKX, Ethena Pay and Krak all monetise balances held or locked inside their platforms; MetaMask's pitch is that assets stay in your wallet. A pause on new US signups does not by itself say existing cards stop working — the page does not state that — but new US users cannot currently join, and users elsewhere should check the country list on the official page rather than assuming the November expansion headlines apply to them."],
          zh: ["MetaMask 官方卡页 2026 年 11 月 23 日更新、12 月 24 日复读，仍描述其标志性模式：直接连接 MetaMask 钱包的 Mastercard 借记卡，资金留在钱包里直到刷卡，与 Mastercard 及 Baanx 合作。支持代币为 mUSD、wETH、EURe、GBPe、USDC、aUSDC、USDT；支持网络为 Linea、Solana、Monad、Base，其中 Solana 在美国不支持，Base 在纽约州与得克萨斯州不支持。", "同一页面也写明限制：「2026 年 11 月更新：MetaMask Card 在美国的新申请暂时暂停。」页面未给出恢复日期，本文 12 月 24 日在官方文本中也未找到，任何传闻日期都应视为未确认。与另外三家对照很有启发：OKX、Ethena Pay、Krak 都在把留在或锁在平台内的余额变现，MetaMask 的卖点则是资产留在自己钱包。暂停新申请本身不等于存量卡停用——页面并未这样写——但美国新用户目前无法加入，其他地区用户应查官方页国家名单，不要假设 11 月的扩张标题适用于自己。"],
        },
      },
      {
        heading: {
          en: "How to compare these four without fooling yourself",
          zh: "如何比较这四张而不自欺",
        },
        paragraphs: {
          en: ["Use net cashback, not headline cashback. For each card, multiply only the spend inside the top band by the top rate, add lower bands at their lower rates, then subtract subscription fees, the opportunity cost of locked collateral, and any FX or conversion spread you actually pay. Convert token rewards (USDG, AVAX, BTC, mUSD) at a price you would accept on the day they arrive, not the price in the announcement. OKX's 10% needs USDG plus Autopay at the top tier; Ethena's 5% needs a $10,000-target ENA lock or 50 referrals and $20,000 of monthly spend to fully use; Krak's 4% needs $150,000 on platform plus Krakpass; MetaMask's US offer currently needs a signup that is paused.", "Then check eligibility before economics. Every product here is gated by residency and state lists, and none is confirmed open to mainland-China ID holders. We do not provide methods to bypass KYC, forge address proof, borrow identities or evade regional restrictions; if a product says your region is unsupported or coming soon, that is the answer until the issuer changes it. Finally, remember what these instruments are: prepaid and secured cards are not bank deposits, rewards programmes and fee schedules can change or end, issuers and platforms can suspend service, and locked or pledged crypto can fall in value while you cannot move it. Verify the current terms on the official page and in the app confirmation screen before applying, locking or concentrating spend."],
          zh: ["用净返现，不要用标题返现。对每张卡，只把最高档内的消费乘最高率，低档部分按低率加总，再减去订阅费、锁定抵押品的机会成本，以及你实际支付的换汇或兑换价差。代币返现（USDG、AVAX、BTC、mUSD）按到账日你能接受的价格折算，不要按公告里的价格。OKX 的 10% 需要最高档加 USDG 与 Autopay；Ethena 的 5% 需要 10,000 美元目标的 ENA 锁仓或 50 个推荐，且月消费 20,000 美元才能用满；Krak 的 4% 需要平台内 150,000 美元加 Krakpass；MetaMask 的美国优惠目前需要一个已被暂停的申请入口。", "然后先查资格，再算经济账。这里每个产品都受居住地与州名单限制，没有一个确认向中国大陆身份证持有人开放。本文不提供绕过 KYC、伪造地址证明、借用身份或规避地区限制的方法；产品说你的地区不支持或即将推出，在发卡方更改前那就是答案。最后记住这些工具的本质：预付卡与担保卡不是银行存款，返现计划与费率表可以变更或终止，发卡行与平台可以停服，锁定或质押的加密资产在你无法移动期间可能贬值。申请、锁仓或集中消费前，以官方页与 App 确认页的当期条款为准。"],
        },
        bullets: {
          en: ["Sources checked 24 Dec 2026: OKX US launch post (2 Nov), Ethena Pay ENA-lock post (10 Dec), Kraken Krak credit-card page (24 Nov), MetaMask Card page (updated 23 Nov). Tier tables marked 'reported' come from consistent media reporting of official tables.", "Risk note: prepaid/secured cards are not deposits; platform or issuer shutdown, freezes and fee changes are real risks; token rewards and locked collateral can lose value."],
          zh: ["2026 年 12 月 24 日核查来源：OKX 美国上线帖（11 月 2 日）、Ethena Pay ENA 锁仓帖（12 月 10 日）、Kraken Krak 信用卡页（11 月 24 日）、MetaMask Card 页（11 月 23 日更新）。标注「转述」的分档表来自多家媒体对官方表格的一致报道。", "风险提示：预付/担保卡不是存款；平台或发卡行停服、冻结与费率变动都是真实风险；代币返现与锁定抵押品可能贬值。"],
        },
        callout: {
          en: "Headline rate ÷ (lock + subscription + caps) = the only number worth comparing.",
          zh: "标题返现率 ÷（锁仓 + 订阅 + 上限）＝唯一值得比较的数字。",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can mainland-China ID holders open any of these four cards?",
          zh: "中国大陆身份证能开这四张卡吗？",
        },
        a: {
          en: "None is confirmed open to mainland-China residents as of 24 Dec 2026. OKX US and Krak require US residency, MetaMask US signups are paused, and Ethena Pay summaries describe mainland China as coming soon. Check each issuer's official eligibility list; we do not provide KYC or regional-restriction bypass methods.",
          zh: "截至 2026 年 12 月 24 日，没有一张确认向中国大陆居民开放。OKX 美国版与 Krak 要求美国居住，MetaMask 美国新申请暂停，Ethena Pay 摘要将中国大陆列为即将推出。请查各发卡方官方资格名单；本文不提供绕过 KYC 或地区限制的方法。",
        },
      },
      {
        q: {
          en: "Which card really pays the most cashback?",
          zh: "哪张卡返现真的最高？",
        },
        a: {
          en: "It depends on spend inside each band and what you lock. OKX reaches 10% only on USDG with Autopay at the top tier (annual cap $18,000). Ethena Pay VIP pays 5% on the first $20,000 a month in AVAX after a $10,000-target ENA lock or 50 referrals. Krak reaches 4% at $150,000 on platform plus Krakpass. Below $2,500 a month, Ethena Standard at 4% with no lock is hard to beat on net terms.",
          zh: "取决于各档内消费与锁定金额。OKX 仅最高档 USDG 加 Autopay 达 10%（年上限 18,000 美元）。Ethena Pay VIP 在 10,000 美元目标 ENA 锁仓或 50 个推荐后，每月首 20,000 美元以 AVAX 返 5%。Krak 平台内 150,000 美元加 Krakpass 才达 4%。月消费低于 2,500 美元时，Ethena Standard 无锁仓 4% 在净值上很难被超过。",
        },
      },
      {
        q: {
          en: "Can I apply for the Krak Credit Card now?",
          zh: "现在能申请 Krak 信用卡吗？",
        },
        a: {
          en: "No. Kraken's official page says the cards are not yet available and applications are not being accepted; only a waitlist is open, with no guarantee of approval. APR and fees were unpublished as of 24 Dec 2026, and Krakpass ($6.99/month or $75.48/year) is required to open and keep the card.",
          zh: "不能。Kraken 官方页称两卡尚未推出、不接受申请，仅开放候补名单且不保证获批。截至 2026 年 12 月 24 日 APR 与费用未公布，且开卡与持卡都必须持有 Krakpass（每月 6.99 美元或每年 75.48 美元）。",
        },
      },
      {
        q: {
          en: "Does MetaMask's US pause mean existing cards stopped working?",
          zh: "MetaMask 美国暂停是否意味着存量卡停用了？",
        },
        a: {
          en: "The official page says US signups are temporarily paused; it does not state that existing cards stopped working, and gives no reopening date. Existing holders should watch official channels, keep a backup payment method, and not share seed phrases with anyone claiming to restore access.",
          zh: "官方页称美国新申请暂时暂停，并未写明存量卡停用，也未给出恢复日期。存量持卡人应关注官方渠道、备好备用支付方式，不要把助记词给任何声称能恢复资格的人。",
        },
      },
    ],
  },
  {
    slug: "crypto-card-shutdown-wave-december-2026-balance-recovery",
    category: "market-news",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    readMinutes: 9,
    title: {
      en: "Crypto Card Shutdown Wave, December 2026: MEXC and 1inch Closed, Offramp and DeCard Mastercard End Dec 31, RedotPay Exits Japan in Phases",
      zh: "2026 年 12 月 U 卡关停潮：MEXC 与 1inch 已关闭、Offramp 与 DeCard Mastercard 12 月 31 日截止、RedotPay 日本分阶段退出",
    },
    description: {
      en: "Verified against official notices on 25 December 2026: how balances are recovered differs sharply by programme — automatic Spot credit at MEXC, a six-year manual redemption window at 1inch, a hard platform closure at Offramp, a scheme-only sunset at DeCard, and a dateless phased exit for RedotPay in Japan.",
      zh: "2026 年 12 月 25 日逐一核对官方公告：各项目余额回收方式差异极大——MEXC 自动退回现货账户、1inch 六年人工赎回窗口、Offramp 平台硬关闭、DeCard 仅关 Mastercard 项目、RedotPay 日本无日期分阶段退出。",
    },
    tldr: {
      en: "Two programmes are already closed (MEXC Global Card on 18 Nov, 1inch Card with its FAQ updated 18 Dec), two hit a hard deadline on 31 Dec 2026 (Offramp's platform and DeCard's Mastercard programme), and RedotPay has stopped new sign-ups in Japan with existing services to be restricted and ended on an unpublished schedule. The practical lesson is not the shutdown itself but the recovery route: automatic credit, manual claim, or nothing published at all.",
      zh: "两个项目已经关闭（MEXC Global Card 11 月 18 日停服、1inch Card 官方 FAQ 12 月 18 日更新为已终止），两个在 2026 年 12 月 31 日迎来硬截止（Offramp 平台与 DeCard Mastercard 项目），RedotPay 则已停日本新注册、存量服务将按未公布的时间表逐步限制并结束。真正的教训不在关停本身，而在余额回收路径：自动到账、人工申领，还是官方根本没公布兜底。",
    },
    relatedCards: [
      "redotpay",
      "metamask-card",
    ],
    sections: [
      {
        heading: {
          en: "Why December 2026 is a shutdown cluster, not isolated bad luck",
          zh: "为什么 2026 年 12 月是关停集群，而非孤立事件",
        },
        paragraphs: {
          en: [
            "Read one by one, each notice sounds like housekeeping. Read together, they show the same structural weak points of crypto cards: a third-party issuer can end a programme, a missing local registration can force a market exit, and a card scheme partnership can be wound down even while the brand continues. Every date and mechanism below was re-checked against the issuer's or platform's own page on 25 December 2026; where we could not reach an official text directly, we say so explicitly instead of repeating tracker summaries as fact.",
            "The five cases also form a useful ladder of exit quality. At the top, balances are returned automatically with no action needed. In the middle, money remains claimable for years but only through a manual process with the card provider. At the bottom, the platform simply closes on a fixed date and the official announcement publishes no recovery route afterwards. Knowing which rung your card sits on matters more than the headline cashback rate.",
          ],
          zh: [
            "逐条看，每份公告都像例行维护；放在一起看，暴露的是加密卡共同的结构性弱点：第三方发卡方可以终止一个项目，缺一张本地牌照就得退出一个市场，卡组织合作也可以在品牌继续运营时被单独关停。以下每个日期与机制都在 2026 年 12 月 25 日回官方页面复核过；没能直达官方原文的，我们会明确标注，而不是把追踪站的摘要当事实转述。",
            "这五个案例还构成一架很有用的「退出质量阶梯」。顶层是余额自动退回、无需用户操作；中间是钱多年内仍可申领，但必须走发卡服务商的人工流程；底层是平台在固定日期直接关闭，官方公告没有公布关闭后的回收路径。你的卡站在哪一级，比它宣传的返现率重要得多。",
          ],
        },
      },
      {
        heading: {
          en: "MEXC Global Card: closed 18 November, balances auto-credited to Spot",
          zh: "MEXC Global Card：11 月 18 日停服，余额自动退回现货账户",
        },
        paragraphs: {
          en: [
            "MEXC's official discontinuation notice states that, due to service adjustments by its third-party card issuer, MEXC Global Card services were discontinued on 18 November 2026 at 15:30 UTC; from that moment existing cards could no longer transact and new applications were suspended. Note the official wording: MEXC attributes the shutdown to the issuer, and the notice does not name that issuer or link the decision to any regulatory action — anything beyond that is media speculation and should be treated as unconfirmed.",
            "The recovery design is the cleanest of the five. Users were asked to withdraw card balances to their Fiat account before the cutoff and to move recurring payments. Anyone who did nothing was still covered: MEXC took a balance snapshot on 21 November 2026 at 15:30 UTC to let pending transactions settle, then credited the remainder to Spot accounts within three business days, no action required. Merchant refunds go to the Fiat account when received, pending cashback pays out as scheduled, Elite VVIP fee rebates were due back to Spot before 15 December 2026, and transaction history, card orders and cashback records stay accessible on the card page for three months after closure — save anything you need for taxes before that window ends.",
          ],
          zh: [
            "MEXC 官方停服公告写明：因第三方发卡方服务调整，MEXC Global Card 于 2026 年 11 月 18 日 15:30（UTC）终止服务；自该时点起存量卡不能再交易，新申请暂停。注意官方措辞：MEXC 把关停归因于发卡方，公告没有点名发卡方，也没有把决定与任何监管行动挂钩——超出这部分的内容都是媒体推测，应视为未确认。",
            "它的回收设计是五者中最干净的。用户被要求在截止前把卡余额提回法币账户、迁移周期性付款；什么都不做的人也有兜底：MEXC 于 2026 年 11 月 21 日 15:30（UTC）做余额快照以便待处理交易结算，剩余金额在三个工作日内自动记入现货账户，无需操作。商户退款到账后进法币账户，待发返现按计划发放，Elite VVIP 手续费返还应在 2026 年 12 月 15 日前退回现货账户；交易记录、卡订单与返现记录在停服后保留三个月——报税需要的材料请在窗口结束前保存。",
          ],
        },
      },
      {
        heading: {
          en: "1inch Card: programme discontinued, six-year manual redemption via Crypto Life",
          zh: "1inch Card：项目已终止，经 Crypto Life 六年内人工赎回",
        },
        paragraphs: {
          en: [
            "The 1inch Help Center FAQ, updated 18 December 2026, now states plainly that the 1inch Card programme has been discontinued, new sign-ups are closed, and card-account sign-in through card.1inch.com no longer works. Earlier guidance had asked holders to spend or withdraw balances by 18 December; 1inch itself notes it cannot confirm what still works, because card functionality and timelines are set by the issuer and provider, not by 1inch.",
            "Custody is the key detail. Accounts are managed by the card provider Crypto Life (CL), with funds held by Baanx.com Ltd in the UK and Frozen Time UNIPESSOAL LDA in the EU; CL also handles closure, card status, KYC and personal-data requests. Missing the December window does not forfeit the money: under Section 16 of the issuer's published card terms, remaining e-wallet funds can be redeemed for up to six years after an account closes, by contacting CL at 1inch@cl-cards.com. That is a long window, but it is a manual claim against a third party — keep account identifiers, balance screenshots and KYC documents, and do not wait years to start, because provider processes and fees can change.",
          ],
          zh: [
            "1inch 帮助中心 FAQ 已于 2026 年 12 月 18 日更新，明确写道 1inch Card 项目已经终止、新注册关闭、也不能再通过 card.1inch.com 登录卡账户。此前官方曾提示持卡人最迟在 12 月 18 日前消费或提走余额；1inch 自己也说明它无法确认现在还有什么功能可用，因为卡功能与时间线由发卡方和服务商决定，不由 1inch 决定。",
            "关键在托管结构。账户由发卡服务商 Crypto Life（CL）管理，资金在英国由 Baanx.com Ltd 持有、在欧盟由 Frozen Time UNIPESSOAL LDA 持有；关户、卡状态、KYC 与个人数据请求也都归 CL 处理。错过 12 月窗口并不等于钱没了：按发卡方公布的卡条款第 16 条，账户关闭后六年内仍可赎回电子钱包剩余资金，联系方式为 1inch@cl-cards.com。窗口虽长，却是对第三方的人工申领——请保存账户标识、余额截图与 KYC 材料，也不要拖上几年才开始，因为服务商流程与费用都可能变动。",
          ],
        },
      },
      {
        heading: {
          en: "Offramp: cards stopped in July, the whole platform closes 31 December",
          zh: "Offramp：卡 7 月已停，整个平台 12 月 31 日关闭",
        },
        paragraphs: {
          en: [
            "Offramp's official wind-down announcement, dated 1 July 2026, is a phased schedule that is now in its final week. Instant transfers and QR payments were disabled immediately; virtual accounts closed on 31 August; physical and virtual cards stopped working for spending on 31 July, with refunds and disputes supported only until 30 September; fiat rails and crypto deposits also ended on 31 July, and the mobile app stopped working the same day, leaving the web app as the only door.",
            "The last date is the hard one: crypto withdrawals are disabled on 31 December 2026, Savings and Investments fully close, and after that date the entire platform is fully closed. Unlike MEXC and 1inch, the announcement publishes no post-closure recovery route — no automatic credit destination and no multi-year claim window. If you still hold a balance, the only safe reading of the official text is to sell holdings and withdraw through the web app before 31 December, not on the day itself, and to export your history while access still exists. Do not send new crypto to an Offramp address; deposits have been disabled since July.",
          ],
          zh: [
            "Offramp 官方关停公告发布于 2026 年 7 月 1 日，是一张分阶段时间表，如今进入最后一周。即时转账与二维码支付当即停用；虚拟账户 8 月 31 日关闭；实体卡与虚拟卡 7 月 31 日起不能再消费，退款与争议只支持到 9 月 30 日；法币通道与加密充值同样在 7 月 31 日结束，移动 App 同日停用，只剩网页端一个入口。",
            "最后一个日期是最硬的：加密提现于 2026 年 12 月 31 日停用，Savings 与 Investments 全部关闭，此后整个平台完全关闭。与 MEXC、1inch 不同，这份公告没有公布关闭后的回收路径——没有自动到账去向，也没有多年申领窗口。如果你还有余额，对官方文本唯一安全的理解是：在 12 月 31 日之前（不要拖到当天）通过网页端卖出持仓并提现，并在还能登录时导出记录。不要再往 Offramp 地址充币，充值自 7 月起已经停用。",
          ],
        },
      },
      {
        heading: {
          en: "DeCard Mastercard ends 31 December; the notice covers one scheme only",
          zh: "DeCard Mastercard 12 月 31 日终止；公告只覆盖一个卡组织项目",
        },
        paragraphs: {
          en: [
            "DeCard's official site currently carries a banner: with effect from 31 December 2026, the DeCard Mastercard programme will be discontinued, and holders should review their balance status and required action. Read precisely, this is a scheme-level sunset, not a brand shutdown: the same page continues to market DeCard and DeCard Luminaries, describes acceptance in Visa terms, and lists eligibility for residents of Singapore, Australia, Japan, South Korea, Malaysia, the Philippines, Taiwan, Thailand and Vietnam. Mainland China is not on that eligibility list, and nothing in the banner creates a route for mainland-ID applicants.",
            "What the banner does not publish is equally important: no automatic migration to a Visa card, no balance-transfer date, and no refund mechanism is stated on the page we checked on 25 December. Mastercard holders should therefore treat 31 December as a spend-down or withdraw deadline, move saved-card and subscription payments before year-end, and confirm any migration offer inside the app or through official support rather than assuming the balance rolls over. Scheme-only closures are easy to misread as 'nothing changes' — for the card in your wallet, everything changes.",
          ],
          zh: [
            "DeCard 官方网站目前挂着一条横幅：自 2026 年 12 月 31 日起，DeCard Mastercard 项目将终止，持卡人应查看余额状态与所需操作。精确地读，这是一次卡组织层面的关停，不是品牌倒闭：同一页面仍在推广 DeCard 与 DeCard Luminaries、以 Visa 受理来描述产品，并列出可申请的居住地——新加坡、澳大利亚、日本、韩国、马来西亚、菲律宾、台湾、泰国与越南。中国大陆不在这份资格名单上，横幅也没有为大陆身份证申请人开任何通道。",
            "横幅没公布的东西同样重要：我们在 12 月 25 日核查的页面上，没有写自动迁移到 Visa 卡、没有余额转移日期、也没有退款机制。因此 Mastercard 持卡人应把 12 月 31 日当作消费清零或提现的截止日，年底前迁移已保存的卡片与订阅付款，任何迁移方案都到 App 内或官方客服确认，不要假设余额会自动结转。只关一个卡组织的项目最容易被误读成「什么都没变」——对你钱包里那张卡来说，一切都变了。",
          ],
        },
      },
      {
        heading: {
          en: "RedotPay in Japan: no local registration, phased exit with no end date",
          zh: "RedotPay 日本：无本地注册，无结束日期的分阶段退出",
        },
        paragraphs: {
          en: [
            "RedotPay's help-center notice to users in Japan (updated 18 December 2026) is the clearest compliance-driven exit of the set. The group states it has not obtained Japan's crypto-asset exchange registration or other required business registrations, and recognises that its current service for Japan residents does not meet Japanese regulatory requirements. New member registration in Japan has stopped, the app has been removed from the Japanese App Store and Google Play, and services for existing Japan-resident users will be gradually restricted and eventually ended, with details to follow.",
            "Two things are missing: a timetable and a balance plan. The notice gives no date for when cards stop working or how long withdrawals remain possible, and it does not announce an automatic transfer of balances. The stated path back is corporate, not automatic: RedotPay has acquired BTCBOX, a registered Japanese crypto-asset exchange founded in 2014 and registered in September 2017, which is preparing Japan-law-compliant services as part of the group, with no launch details yet. Users outside Japan are stated to be unaffected. Separately, RedotPay's official unsupported-regions list already excludes mainland China, so this Japan exit neither opens nor closes anything for mainland-ID users; do not use a Japanese address or another person's identity to keep or open an account.",
          ],
          zh: [
            "RedotPay 帮助中心给日本用户的通知（2026 年 12 月 18 日更新）是这一组里最典型的合规驱动退出。集团明确表示尚未取得日本加密资产交换业注册及其他所需业务注册，并承认其面向日本居民的现行服务不符合日本监管要求。日本新会员注册已经停止，App 已从日本 App Store 与 Google Play 下架，现有日本居民用户的服务将逐步限制并最终结束，细节另行通知。",
            "缺了两样东西：时间表和余额方案。通知没有给出卡何时停用、提现还能持续多久，也没有宣布余额自动转移。官方给出的回归路径是公司层面的，不是自动的：RedotPay 已收购 BTCBOX——一家 2014 年创立、2017 年 9 月取得注册的日本加密资产交易所——由其作为集团成员筹备符合日本法律的服务，尚无上线细节。通知称日本以外用户不受影响。另外，RedotPay 官方不支持地区名单本就包含中国大陆，这次日本退出对大陆身份证用户既不开门也不关门；不要用日本地址或他人身份维持或开设账户。",
          ],
        },
      },
      {
        heading: {
          en: "A watch item, not a confirmed fact: MetaMask Card in the US",
          zh: "一个观察项，而非已确认事实：MetaMask Card 美国市场",
        },
        paragraphs: {
          en: [
            "One widely repeated claim needs careful labelling. When we re-read MetaMask's official card page on 24 December, it said US sign-ups are temporarily paused and gave no reopening date; it did not state that existing US cards stop working. Several independent trackers report a US-only banner on the same page saying the card closes for US users on 31 December 2026 with wallets and funds unaffected, but that banner was not visible in our direct check, so we mark the 31 December US closure as unconfirmed rather than established.",
            "The prudent response does not depend on resolving that discrepancy today: US holders should check the app and their registered email for notices addressed to them, withdraw any card-side Credits balance if the option is shown, move subscriptions to a backup card, and revoke spending limits they no longer need. Self-custody wallet funds are a separate question from card-service continuity — a card programme can end without touching the wallet, which is precisely why the two should never be conflated in either direction.",
          ],
          zh: [
            "有一个流传很广的说法需要仔细标注。我们在 12 月 24 日复读 MetaMask 官方卡页面时，页面只写美国新申请暂时暂停、未给恢复日期，并没有说存量美国卡会停用。多家独立追踪站称同一页面对美国访客显示横幅，称该卡将于 2026 年 12 月 31 日对美国用户关闭、钱包与资金不受影响，但我们在直接核查中没有看到这条横幅，因此把「美国 12 月 31 日关闭」标注为未确认，而非既定事实。",
            "稳妥的应对并不依赖今天就澄清这一差异：美国持卡人应查看 App 与注册邮箱里发给自己的通知，如界面提供选项就提走卡侧 Credits 余额，把订阅迁到备用卡，并撤销不再需要的消费额度。自托管钱包资金与卡服务连续性是两个问题——卡项目可以终止而不触碰钱包，这正是两者在任何方向上都不该混为一谈的原因。",
          ],
        },
      },
      {
        heading: {
          en: "The year-end checklist: classify your card before the deadline classifies you",
          zh: "年末清单：在截止日替你分类之前，先给自己的卡分类",
        },
        paragraphs: {
          en: [
            "For any crypto card you hold, answer four questions from official text, not from social posts. Who is the actual issuer and who holds the balance — the brand, an exchange account, an e-money institution, or your own wallet? What is the published recovery route if the programme ends tomorrow: automatic credit, manual claim with a stated window, or nothing published? Which jurisdiction's registration covers you as a resident, and is that registration actually held? And what breaks operationally on day one — subscriptions, saved cards, Apple Pay or Google Pay tokens, ATM access, and records you need for taxes?",
            "Then act on the answers while you still can. Keep only working balances on prepaid-style cards, export statements quarterly, maintain a second payment method that does not share the same issuer, and treat any notice with phrases like 'gradually restricted', 'details to follow' or 'review your balance status' as a prompt to move first and ask questions second. None of the five programmes above promised deposit protection, and prepaid or e-money balances are not bank deposits; cashback is compensation for spending, not insurance against shutdown.",
          ],
          zh: [
            "对你持有的任何一张加密卡，用官方文本回答四个问题，不要用社交帖子。实际发卡方是谁、余额由谁持有——品牌方、交易所账户、电子货币机构，还是你自己的钱包？如果项目明天终止，官方公布的回收路径是什么：自动到账、有明确窗口的人工申领，还是什么都没公布？覆盖你居住地的注册或牌照是哪一国的、对方是否真的持有？第一天会坏掉什么——订阅、已保存卡片、Apple Pay 或 Google Pay 令牌、ATM，以及报税需要的记录？",
            "然后趁还能行动时按答案处理。预付式卡上只放周转余额，每季度导出对账单，备一张不共用同一发卡方的第二支付方式；看到「逐步限制」「细节另行通知」「查看余额状态」这类措辞，就先迁移、后提问。以上五个项目没有一个承诺存款保障，预付或电子货币余额也不是银行存款；返现是对消费的补偿，不是关停保险。",
          ],
        },
        bullets: {
          en: [
            "Automatic credit (best case): MEXC snapshot on 21 Nov 2026, Spot credit within three business days.",
            "Manual claim, long window: 1inch e-wallet funds redeemable for up to six years via Crypto Life.",
            "Hard platform closure, no published route: Offramp on 31 Dec 2026 — withdraw before, not on, the date.",
            "Scheme-only sunset: DeCard Mastercard ends 31 Dec 2026; no migration or refund mechanism published on the page checked.",
            "Dateless phased exit: RedotPay Japan — new sign-ups stopped, existing services to be restricted and ended, BTCBOX route still in preparation.",
          ],
          zh: [
            "自动到账（最优）：MEXC 2026 年 11 月 21 日快照，三个工作日内记入现货账户。",
            "人工申领、窗口长：1inch 电子钱包资金经 Crypto Life 六年内可赎回。",
            "平台硬关闭、无公布路径：Offramp 2026 年 12 月 31 日——在日期之前提现，不要拖到当天。",
            "只关一个卡组织：DeCard Mastercard 2026 年 12 月 31 日终止；核查页面未公布迁移或退款机制。",
            "无日期分阶段退出：RedotPay 日本——新注册已停，存量服务将限制并结束，BTCBOX 路径仍在筹备。",
          ],
        },
        callout: {
          en: "Risk note: prepaid and e-money card balances are not deposits and carry platform, issuer and freeze risk; fees, eligibility and programme status can change at any time. Verify your own account status in the official app before acting, and never share seed phrases or one-time codes with anyone claiming to restore a closed card.",
          zh: "风险提示：预付卡与电子货币余额不是存款，存在平台、发卡行停服与冻结风险；费率、资格与项目状态随时可能变动。行动前请在官方 App 内确认自己的账户状态，切勿把助记词或一次性验证码给任何声称能恢复已关停卡片的人。",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "My card programme closed and I still had a balance. Is the money automatically lost?",
          zh: "我的卡项目关停了，里面还有余额。钱就自动没了吗？",
        },
        a: {
          en: "Not necessarily — it depends on the published recovery route. MEXC auto-credited remaining Global Card balances to Spot accounts after a 21 November 2026 snapshot, and 1inch e-wallet funds remain redeemable for up to six years via Crypto Life under the issuer's terms. Offramp, by contrast, published no post-closure route before its 31 December 2026 platform shutdown. Check the official notice for your programme first, then contact the issuer or provider named there.",
          zh: "不一定，取决于官方公布的回收路径。MEXC 在 2026 年 11 月 21 日快照后把 Global Card 剩余余额自动记入现货账户；1inch 电子钱包资金按发卡方条款可经 Crypto Life 六年内赎回。相比之下，Offramp 在 2026 年 12 月 31 日平台关闭前没有公布关闭后的路径。先看你所用项目的官方公告，再联系其中指明的发卡方或服务商。",
        },
      },
      {
        q: {
          en: "Does the DeCard announcement mean DeCard is shutting down entirely?",
          zh: "DeCard 的公告意味着 DeCard 整体关停吗？",
        },
        a: {
          en: "No. The official banner covers the DeCard Mastercard programme only, discontinued with effect from 31 December 2026. The same site continues to market DeCard and DeCard Luminaries and lists nine eligible residence jurisdictions. However, no automatic migration or refund mechanism for Mastercard holders was published on the page checked on 25 December 2026, so holders should confirm their own required action in the app.",
          zh: "不是。官方横幅只覆盖 DeCard Mastercard 项目，自 2026 年 12 月 31 日起终止。同一网站仍在推广 DeCard 与 DeCard Luminaries，并列出九个可申请的居住地。但我们在 2026 年 12 月 25 日核查的页面上，没有公布 Mastercard 持卡人的自动迁移或退款机制，持卡人应在 App 内确认自己需要做什么。",
        },
      },
      {
        q: {
          en: "I live in Japan and use RedotPay. When exactly does my service end?",
          zh: "我住在日本并在使用 RedotPay。我的服务到底何时结束？",
        },
        a: {
          en: "RedotPay has not published an end date. Its notice says new registration in Japan has stopped, the app was removed from Japanese stores, and existing Japan-resident services will be gradually restricted and eventually ended, with details to follow; a compliant service via its acquired registered exchange BTCBOX is in preparation. Because no timetable or balance plan is published, reducing balances and keeping a backup payment method now is the prudent course.",
          zh: "RedotPay 没有公布结束日期。其通知称日本新注册已停止、App 已从日本商店下架，现有日本居民服务将逐步限制并最终结束，细节另行通知；通过其收购的持牌交易所 BTCBOX 提供合规服务仍在筹备。由于没有时间表也没有余额方案，现在就降低余额、备好备用支付方式是稳妥做法。",
        },
      },
      {
        q: {
          en: "Can mainland China ID holders use any of these exits as a new opening route?",
          zh: "中国大陆身份证持有者能借这些变动找到新的开卡通道吗？",
        },
        a: {
          en: "No. RedotPay's official unsupported-regions list includes mainland China, DeCard's eligibility list does not include mainland China, and the MEXC, 1inch and Offramp programmes discussed here are closed or closing rather than opening. We do not provide methods to bypass KYC, residency or regional restrictions; if a product does not support your residence, the correct conclusion is that it is not available to you.",
          zh: "不能。RedotPay 官方不支持地区名单包含中国大陆，DeCard 的资格名单不含中国大陆，而本文涉及的 MEXC、1inch、Offramp 项目都是已关或正在关停，并非新开。我们不提供绕过 KYC、居住地或地区限制的方法；如果某产品不支持你的居住地，正确结论就是它对你不可用。",
        },
      },
    ],
  },
  {
    slug: "crypto-card-infrastructure-2027-wirex-ethena-cryptocom-hongkong-security",
    category: "market-news",
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-26",
    readMinutes: 9,
    title: {
      en: "Crypto Cards in 2027 Will Be Won on Infrastructure, Not Cashback: Wirex Powers Ethena Pay Across the UK, Europe and APAC, Crypto.com Hong Kong Cards Hit a Dec 31 Cutoff, and Two Security Incidents Show Why the Processor Matters",
      zh: "2027 年 U 卡拼的不是返现，而是基础设施：Wirex 为 Ethena Pay 扩英国、欧洲与亚太，Crypto.com 香港卡 12 月 31 日截止，两起安全事件说明处理商为何重要",
    },
    description: {
      en: "Checked on 26 December 2026: Ethena Pay will use Wirex issuing and accounts for a Q1 2027 rollout with no fee schedule or country list published yet; Crypto.com Hong Kong Visa Prepaid balances must be spent or withdrawn by 31 Dec 23:59 HKT before cancellation on 4 Jan; YouHodler expects about two more weeks to restore deposits and withdrawals after a cyberattack; and Bybit Card processor Thredd exposed cardholder contact data, per notice emails reported in December.",
      zh: "2026 年 12 月 26 日核查：Ethena Pay 将借 Wirex 的发卡与账户基础设施于 2027 年一季度扩围，但费率表与首批国家名单尚未公布；Crypto.com 香港 Visa Prepaid 卡余额须在 12 月 31 日 23:59（香港时间）前花掉或提取，卡将于 1 月 4 日取消；YouHodler 遭网络攻击后预计还需约两周恢复充提；Bybit Card 处理商 Thredd 泄露持卡人联系信息，源于 12 月被报道的通知邮件。",
    },
    tldr: {
      en: "Three December stories point the same way. Expansion now runs through banking-as-a-service: Wirex will issue Ethena Pay cards and named USD/EUR/GBP accounts in the UK, Europe and Asia-Pacific from Q1 2027, while USDe stays in the user's Avalanche wallet until authorization — but eligibility countries and fees are still unpublished. Contraction runs through entities: Crypto.com's Malta entity ends Hong Kong app service on 1 Feb 2027, with the card cancelled 4 Jan. And security runs through processors: YouHodler is rebuilding transaction infrastructure after an attack, and Bybit cardholders' names, emails, phones and delivery addresses were exposed at Thredd. Judge a card by its issuer, entity, processor and residence list before its cashback.",
      zh: "12 月的三条线指向同一个结论。扩张走的是银行即服务：Wirex 将自 2027 年一季度为 Ethena Pay 在英国、欧洲与亚太发卡并提供 USD/EUR/GBP 具名账户，USDe 在授权前留在用户自己的 Avalanche 钱包——但可申请国家与费率仍未公布。收缩走的是实体：Crypto.com 的马耳他实体将于 2027 年 2 月 1 日结束香港 App 服务，卡在 1 月 4 日取消。安全走的是处理商：YouHodler 攻击后正在重建交易基础设施，Bybit 持卡人的姓名、邮箱、电话与寄卡地址则在 Thredd 被暴露。先看发卡方、实体、处理商与居住地名单，再看返现。",
    },
    relatedCards: [
      "wirex-one",
      "ethena-pay",
      "bybit-card",
    ],
    sections: [
      {
        heading: {
          en: "The pattern behind December's headlines",
          zh: "12 月头条背后的共同结构",
        },
        paragraphs: {
          en: [
            "A crypto card looks like one product, but it is at least four contracts stacked together: the brand you signed up with, the licensed entity that serves your residence, the issuer or banking-as-a-service provider that creates the card and accounts, and the processor that authorizes payments and stores delivery and contact data. December 2026 gave a clean example of each layer moving independently — an expansion powered by an infrastructure provider, a regional exit by one licensed entity, a platform rebuilding after a cyberattack, and a processor breach that never touched exchange balances. Every date below was checked on 26 December 2026; where the primary text is a company announcement reported by media rather than a page we could open directly, we label it as such.",
          ],
          zh: [
            "一张加密卡看似一个产品，实则至少叠着四层关系：你注册的品牌、服务你居住地的持牌实体、真正发卡与开户的发卡方或银行即服务商、以及负责支付授权并保存寄卡与联系信息的处理商。2026 年 12 月恰好每一层都单独动了一次——一次由基础设施商驱动的扩张、一次单一持牌实体的地区退出、一个平台攻击后重建、一次从未触及交易所余额的处理商泄露。以下每个日期都在 2026 年 12 月 26 日核查过；一手文本是媒体转述的公司公告、而非我们能直接打开的页面时，会明确标注。",
          ],
        },
      },
      {
        heading: {
          en: "Ethena Pay x Wirex: self-custodied USDe, someone else's rails, Q1 2027",
          zh: "Ethena Pay × Wirex：USDe 自托管，轨道借别人的，2027 年一季度落地",
        },
        paragraphs: {
          en: [
            "On 23 December 2026, Wirex and Ethena announced that Wirex will power Ethena Pay's expansion across the UK, Europe and Asia-Pacific, with Ethena Pay saying the first new geographies start in January 2027 and Wirex framing the broader rollout as Q1 2027. According to the companies' announcements as reported the same day, the integration covers virtual and physical cards with Apple Pay and Google Pay, named USD, EUR and GBP accounts with IBANs and local transfers, in-app fiat/stablecoin conversion, and USDe-funded payouts to eligible Visa and Mastercard cards. The custody design is the headline: USDe stays in the user's self-custodied Avalanche wallet, reportedly still earning Ethena Pay rewards, until a card payment is authorized; Wirex handles authorization, fraud controls, compliance and settlement.",
            "Two claims need discounting until documents appear. First, Wirex says local-currency cards can save up to 2% on card FX versus a USD-only card — that is a marketing comparison, not a fee schedule; no complete pricing for the Ethena Pay programme (issuance, monthly, FX, ATM, conversion spread) had been published as of 26 December, so treat every fee as unconfirmed. Second, neither announcement named the first-wave countries. Wirex's own developer page, checked 26 December, lists 72 BaaS card countries from its November 2026 docs — in Asia-Pacific: Australia, Hong Kong, Malaysia, New Zealand, Philippines, Taiwan and Thailand, plus Japan, Macao and South Korea elsewhere on the list — and states that country of residence decides what a user can open. That is Wirex's infrastructure footprint, not Ethena Pay's eligibility list, and mainland China is not on it. Do not assume a Hong Kong or Taiwan launch, and do not use another person's address or identity to appear eligible.",
          ],
          zh: [
            "2026 年 12 月 23 日，Wirex 与 Ethena 宣布 Wirex 将支撑 Ethena Pay 在英国、欧洲与亚太的扩张：Ethena Pay 称首批新地区 2027 年 1 月启动，Wirex 则把整体落地框定为 2027 年一季度。据两家公司同日公告的媒体转述，整合内容包括支持 Apple Pay 与 Google Pay 的虚拟卡和实体卡、带 IBAN 与本地转账的 USD/EUR/GBP 具名账户、App 内法币与稳定币兑换，以及用 USDe 向合资格 Visa/Mastercard 卡付款。托管设计是亮点：USDe 留在用户自托管的 Avalanche 钱包里，据称在卡支付授权前仍可赚 Ethena Pay 奖励；Wirex 负责授权、风控、合规与结算。",
            "有两点在文件出现前要打折。第一，Wirex 称本地币种卡相比纯美元卡最多可省 2% 换汇费——这是营销对比，不是费率表；截至 12 月 26 日，Ethena Pay 该项目的完整定价（开卡费、月费、换汇、ATM、兑换价差）尚未公布，所有费率都应视为未确认。第二，两份公告都没有点名首批国家。Wirex 开发者页面（12 月 26 日核查）按其 2026 年 11 月文档列出 72 个 BaaS 发卡国家——亚太包括澳大利亚、香港、马来西亚、新西兰、菲律宾、台湾、泰国，名单其他部分还有日本、澳门、韩国——并写明居住国决定用户能开什么。那是 Wirex 的基础设施版图，不是 Ethena Pay 的资格名单，中国大陆也不在其中。不要假设香港或台湾首发，更不要借他人地址或身份冒充资格。",
          ],
        },
      },
      {
        heading: {
          en: "Crypto.com Hong Kong: the entity leaves, the card dies first",
          zh: "Crypto.com 香港：实体退出，卡先终止",
        },
        paragraphs: {
          en: [
            "Crypto.com's official help-center notice (updated 9 December 2026, re-read 26 December) is precise about who is leaving: Foris DAX MT Limited, a Malta-incorporated, MFSA-authorised entity, will cease providing Crypto.com App services to users in Hong Kong effective 1 February 2027, due to regulatory changes. Crypto.com states it is not exiting Hong Kong and continues to pursue a VATP licence through Foris DAX HK Limited, a deemed-to-be-licensed applicant since June 2024 whose full licence is pending SFC approval. That distinction matters for headlines, but not for your card: the Hong Kong Visa Prepaid Card programme is cancelled effective 4 January 2027 regardless.",
            "The operative deadline is earlier: 31 December 2026 at 23:59 HKT is the last day to close positions, withdraw crypto and cash, convert dust, cancel subscriptions, and spend or withdraw the Visa Prepaid Card balance. Level Up benefits were already suspended on 1 December, with locked CRO released and annual subscribers refunded pro rata. On 4 January, trading and deposits stop, remaining-balance accounts go withdrawal-only, zero-balance accounts close, and the card is cancelled. After the withdrawal deadline, Crypto.com says it may convert remaining cash and card balances to crypto with written notice; from 1 February, app access is view-only and withdrawals go through customer support with screening that may take longer. The practical reading: empty the card and cancel recurring billing before 31 December, export records, and do not treat a pending local licence as a promise that this card programme returns.",
          ],
          zh: [
            "Crypto.com 官方帮助中心通知（2026 年 12 月 9 日更新，12 月 26 日复读）对「谁在退出」写得很精确：马耳他注册、受 MFSA 监管的 Foris DAX MT Limited 因监管变化，将于 2027 年 2 月 1 日起停止向香港用户提供 Crypto.com App 服务。Crypto.com 表示这不是退出香港，其仍通过 Foris DAX HK Limited 申请 VATP 牌照——该实体自 2024 年 6 月为被视为持牌的申请人，正式牌照待证监会批准。这个区别对新闻标题重要，对你的卡不重要：香港 Visa Prepaid 卡项目无论如何将于 2027 年 1 月 4 日取消。",
            "真正的操作截止更早：2026 年 12 月 31 日 23:59（香港时间）是平仓、提取加密与现金余额、转换粉尘、取消订阅、以及花掉或提取 Visa Prepaid 卡余额的最后一天。Level Up 权益已于 12 月 1 日暂停，锁定 CRO 已释放、年付用户按比例退款。1 月 4 日交易与充值停止，有余额账户转只提模式、零余额账户关闭、卡取消。提现截止后，Crypto.com 称可能在书面通知后把剩余现金与卡余额转换为加密资产；2 月 1 日起 App 只剩查看，提现须走客服并经审查、可能更慢。实际理解是：12 月 31 日前清空卡并取消周期扣款、导出记录，不要把待批的本地牌照当作该卡项目会回归的承诺。",
          ],
        },
      },
      {
        heading: {
          en: "YouHodler: view-only balances, two more weeks, old addresses are poison",
          zh: "YouHodler：只能看余额，再等约两周，旧地址勿用",
        },
        paragraphs: {
          en: [
            "YouHodler's official blog update of 25 December 2026 shows the other side of infrastructure risk. After a cyberattack on parts of its infrastructure and a full service suspension, users can sign in with email and password to view crypto, stablecoin and fiat balances; Google and Apple sign-in remain unavailable, and recent transactions plus funds locked as MultiHODL or loan collateral may not yet be reflected. Transaction history, Miner, the Loyalty Program and limited MultiHODL/Get Cash are slated to return in the coming days, pending-order funds are to be returned to wallets, and the company states nothing has been lost and all funds are accounted for — that is the company's own assurance, not an independently verified fact in the update.",
            "The timeline slipped: the company now expects about two weeks to restore crypto deposits and withdrawals while it reinforces transaction infrastructure and implements post-quantum cryptography standards. The user instructions are the transferable lesson for any card or platform outage: do not send funds to previously issued deposit addresses or saved QR codes, pause scheduled and recurring transfers, obtain new addresses only inside the official app when deposits reopen, keep the TxID and do not repeat a transfer already sent during the interruption, and never accept a 'replacement wallet' request — YouHodler states it will never ask for one. If your card top-ups auto-send to a saved address, an outage like this is exactly when that automation must be switched off.",
          ],
          zh: [
            "YouHodler 2026 年 12 月 25 日的官方博客更新展示了基础设施风险的另一面。基础设施部分遭网络攻击、服务全面暂停后，用户可用邮箱密码登录查看加密、稳定币与法币余额；Google 与 Apple 登录仍不可用，近期交易及锁定在 MultiHODL 或贷款抵押中的资金可能尚未反映。交易记录、Miner、忠诚计划与受限版 MultiHODL/Get Cash 将在未来数日回归，待处理订单资金将退回钱包；公司称无任何损失、所有资金均已核算——这是公司自己的保证，并非该更新中经独立核实的事实。",
            "时间线已经推迟：公司现预计还需约两周恢复加密充提，期间强化交易基础设施并实施后量子密码标准。对用户的指示是可迁移到任何卡或平台故障的教训：不要向旧充值地址或保存的二维码打款，暂停定时与周期转账，充值重开时只在官方 App 内获取新地址，保留 TxID 且不要重复发送中断期间已发出的转账，永不接受「替换钱包」要求——YouHodler 明说它绝不会这样要求。如果你的卡充值会自动打到保存地址，这类故障正是必须关掉该自动化的时刻。",
          ],
        },
      },
      {
        heading: {
          en: "Bybit Card and Thredd: balances safe, identities exposed",
          zh: "Bybit Card 与 Thredd：余额安全，身份信息暴露",
        },
        paragraphs: {
          en: [
            "The fourth case is a processor breach, and its sourcing needs care. In mid-December 2026, multiple outlets reported notice emails from Bybit to current and former Bybit Card holders stating that Thredd, a third-party payment processor supporting the card programme, had a security incident exposing personal information. Depending on the recipient, the fields included name, email address, phone number and the postal address used for physical card delivery. The notices reportedly said account passwords, user IDs, trading history and balance information were never shared with Thredd, and that assets on Bybit remain secure. As of our 26 December check, we found no public statement from Bybit or Thredd giving the number affected or when the access occurred, so scale and timing remain unconfirmed.",
            "The risk model is different from a fund hack: accurate name-plus-address-plus-phone data makes phishing, impersonation and SIM-targeted scams far more convincing, including for former cardholders who no longer use the product. Treat unexpected calls, messages or letters referencing your card as hostile until verified inside the official app; never disclose passwords, PINs or one-time codes; enable anti-phishing codes where offered; and review card transactions for small test charges. The deeper lesson is data minimization: every physical card you order deposits your delivery address with a processor you never chose, and closing the card does not necessarily delete that record.",
          ],
          zh: [
            "第四个案例是处理商泄露，来源需要谨慎。2026 年 12 月中旬，多家媒体报道 Bybit 向现任与前任 Bybit Card 持卡人发出的通知邮件，称支持该卡项目的第三方支付处理商 Thredd 发生安全事件，个人信息被暴露。视收件人不同，字段包括姓名、邮箱、电话及实体卡寄送的邮政地址。通知据称写明账户密码、用户 ID、交易记录与余额信息从未共享给 Thredd，Bybit 资产仍然安全。截至我们 12 月 26 日核查，未发现 Bybit 或 Thredd 公布受影响人数或入侵时间的公开声明，规模与时间仍属未确认。",
            "它的风险模型与资金被盗不同：准确的姓名加地址加电话让钓鱼、冒充与针对 SIM 卡的诈骗可信得多，连已不再使用该产品的前持卡人也包括在内。任何提及你卡片的意外来电、短信或信件，在官方 App 内核实前都按恶意处理；永不透露密码、PIN 或一次性验证码；开启平台提供的反钓鱼码；检查卡交易有无小额试探扣款。更深的教训是数据最小化：每订一张实体卡，你的寄送地址就存进一个你从未选择过的处理商，而销卡未必删除那条记录。",
          ],
        },
      },
      {
        heading: {
          en: "How to judge a card in 2027: four layers before cashback",
          zh: "2027 年如何判断一张卡：返现之前先看四层",
        },
        paragraphs: {
          en: [
            "Put the four stories together and a due-diligence order emerges. First, residence and entity: which licensed entity serves your country of residence, is that registration actually held, and what is the published wind-down if it exits — Crypto.com Hong Kong shows the answer can be a dated schedule, while other exits publish nothing. Second, issuer and infrastructure: who issues the card and accounts, and does the brand's expansion depend on a BaaS provider whose country list can change — the Ethena/Wirex deal is strong infrastructure, but until countries and fees are published it is a plan, not an offer you can price.",
            "Third, custody and recovery: does spending draw from your own wallet at authorization, an exchange balance, or a prepaid e-money account, and what happens to each if the programme ends? Fourth, processor and data: who authorizes payments and stores your contact and delivery data, what exactly was shared with them, and how will you be notified if they are breached? Only after those four should fees and cashback enter — and then with the official fee page, its verification date, and the caps and token lock-ups attached, because a headline rate without a schedule is advertising. Keep working balances small, maintain a second card on different infrastructure, export statements, and switch off saved-address auto top-ups during any incident.",
          ],
          zh: [
            "把四个故事放在一起，尽调顺序就出来了。第一，居住地与实体：哪个持牌实体服务你的居住国、该注册是否真实持有、若退出官方公布的善后是什么——Crypto.com 香港给的是带日期的时间表，其他退出则什么都不公布。第二，发卡方与基础设施：谁发卡与开户，品牌的扩张是否依赖一家国家名单可变的 BaaS 商——Ethena/Wirex 是强基础设施，但在国家与费率公布前，它是计划，不是你能定价的报价。",
            "第三，托管与回收：消费是在授权时从你自己的钱包扣、从交易所余额扣，还是从预付电子货币账户扣，项目终止时各自如何处理？第四，处理商与数据：谁授权支付并保存你的联系与寄卡数据、到底共享了什么、他们被攻破时你如何得知？这四层之后才轮到费率与返现——且要附官方费率页、核实日期、上限与代币锁定，因为没有时间表的头条费率只是广告。周转余额保持小额，备一张不同基础设施的第二张卡，导出对账单，任何事件期间关掉保存地址的自动充值。",
          ],
        },
        bullets: {
          en: [
            "Expansion via BaaS: Ethena Pay x Wirex announced 23 Dec 2026, first geographies January 2027, broader rollout Q1 2027; countries and fees unpublished as of 26 Dec.",
            "Residence decides: Wirex BaaS lists 72 card countries (Nov 2026 docs) including Hong Kong, Taiwan, Macao and Japan — mainland China is not listed, and the list is not Ethena Pay eligibility.",
            "Entity exit with dates: Crypto.com Hong Kong card balance out by 31 Dec 2026 23:59 HKT, card cancelled 4 Jan 2027, app service ends 1 Feb 2027 (Malta entity).",
            "Attack recovery: YouHodler view-only email login, about two weeks to restore deposits/withdrawals from 25 Dec; never reuse old deposit addresses.",
            "Processor breach: Bybit Card data exposed at Thredd per reported notice emails; affected count and timing unconfirmed, phishing risk is the main exposure.",
          ],
          zh: [
            "借 BaaS 扩张：Ethena Pay × Wirex 于 2026 年 12 月 23 日宣布，首批地区 2027 年 1 月、整体一季度落地；截至 12 月 26 日国家与费率未公布。",
            "居住地决定资格：Wirex BaaS 列 72 个发卡国家（2026 年 11 月文档），含香港、台湾、澳门、日本——中国大陆不在名单，该名单也不是 Ethena Pay 的资格表。",
            "带日期的实体退出：Crypto.com 香港卡余额 2026 年 12 月 31 日 23:59（香港时间）前处理完，卡 2027 年 1 月 4 日取消，App 服务 2 月 1 日结束（马耳他实体）。",
            "攻击后恢复：YouHodler 邮箱登录只看余额，自 12 月 25 日起约两周恢复充提；永不复用旧充值地址。",
            "处理商泄露：据报道的通知邮件，Bybit Card 数据在 Thredd 被暴露；受影响人数与时间未确认，主要风险是钓鱼。",
          ],
        },
        callout: {
          en: "Risk note: prepaid and e-money card balances are not bank deposits and carry platform, issuer, entity-exit and freeze risk; fees, eligibility and programme status can change at any time. Verify your own status in the official app, and never share seed phrases, passwords or one-time codes with anyone claiming to restore a card or move funds to a replacement wallet.",
          zh: "风险提示：预付卡与电子货币余额不是银行存款，存在平台、发卡行、实体退出与冻结风险；费率、资格与项目状态随时可能变动。请在官方 App 内确认自己的状态，切勿把助记词、密码或一次性验证码给任何声称能恢复卡片或把资金转到替换钱包的人。",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can I apply for the Ethena Pay Wirex card from Hong Kong, Taiwan or mainland China?",
          zh: "我能从香港、台湾或中国大陆申请 Ethena Pay 的 Wirex 卡吗？",
        },
        a: {
          en: "Not on published information as of 26 December 2026. Ethena and Wirex announced a UK, Europe and Asia-Pacific rollout from Q1 2027 without naming first-wave countries or fees. Wirex's BaaS card-country list includes Hong Kong and Taiwan but not mainland China, and that list describes Wirex infrastructure, not Ethena Pay eligibility. Wait for Ethena Pay's own country list and fee schedule, and do not use another person's address or identity to appear eligible.",
          zh: "按截至 2026 年 12 月 26 日公布的信息，不能确认。Ethena 与 Wirex 宣布 2027 年一季度在英国、欧洲与亚太落地，但未点名首批国家与费率。Wirex 的 BaaS 发卡国家名单含香港与台湾、不含中国大陆，且该名单描述的是 Wirex 基础设施，不是 Ethena Pay 的资格。等 Ethena Pay 自己的国家名单与费率表，不要借他人地址或身份冒充资格。",
        },
      },
      {
        q: {
          en: "I hold the Crypto.com Visa Prepaid Card in Hong Kong. What must I do, and by when?",
          zh: "我持有 Crypto.com 香港 Visa Prepaid 卡。必须做什么、期限何时？",
        },
        a: {
          en: "Spend or withdraw the card balance by 31 December 2026 at 23:59 HKT, cancel subscriptions and recurring billing, and withdraw crypto and cash balances by the same deadline, per Crypto.com's official notice. The card is cancelled on 4 January 2027; after the deadline remaining cash and card balances may be converted to crypto with written notice, and from 1 February 2027 withdrawals require customer support. This wind-down covers the Malta entity's app service; a separate Hong Kong VATP licence application remains pending.",
          zh: "按 Crypto.com 官方通知，在 2026 年 12 月 31 日 23:59（香港时间）前花掉或提取卡余额、取消订阅与周期扣款，并在同一期限前提取加密与现金余额。卡于 2027 年 1 月 4 日取消；期限后剩余现金与卡余额可能在书面通知后转换为加密资产，2027 年 2 月 1 日起提现须走客服。此次关停覆盖马耳他实体的 App 服务；另一实体的香港 VATP 牌照申请仍待批。",
        },
      },
      {
        q: {
          en: "YouHodler says funds are safe. Should I deposit or use saved addresses now?",
          zh: "YouHodler 说资金安全。现在能充值或用保存的地址吗？",
        },
        a: {
          en: "No. The 25 December 2026 update says deposits and withdrawals need about two more weeks, previously issued deposit addresses and saved QR codes must not be used, scheduled transfers should be paused, and new addresses will be issued inside the app before deposits reopen. 'Nothing has been lost' is the company's statement in that update. If you already sent funds during the interruption, keep the TxID and do not repeat the transfer.",
          zh: "不能。2026 年 12 月 25 日更新称充提还需约两周，旧充值地址与保存的二维码不得使用，定时转账应暂停，新地址将在充值重开前于 App 内发放。「无任何损失」是公司在该更新中的说法。若中断期间已打款，保留 TxID，不要重复发送。",
        },
      },
      {
        q: {
          en: "My Bybit Card was closed long ago. Does the Thredd breach still affect me?",
          zh: "我的 Bybit 卡早就销了。Thredd 泄露还影响我吗？",
        },
        a: {
          en: "Possibly. Reported notice emails went to current and former cardholders, and exposed fields could include name, email, phone and card delivery address. The notices reportedly said passwords, user IDs, trading history and balances were never shared with Thredd. The practical risk is targeted phishing and impersonation using accurate personal data, so verify any card-related contact inside the official app and never share codes or PINs. Affected count and breach timing were unconfirmed as of 26 December 2026.",
          zh: "有可能。据报道通知邮件发给了现任与前任持卡人，暴露字段可能包括姓名、邮箱、电话与寄卡地址。通知据称写明密码、用户 ID、交易记录与余额从未共享给 Thredd。实际风险是利用准确个人信息的定向钓鱼与冒充，任何与卡相关的联系都在官方 App 内核实，永不分享验证码或 PIN。截至 2026 年 12 月 26 日，受影响人数与泄露时间未确认。",
        },
      },
    ],
  },
  {
    slug: "crypto-card-cashback-gates-december-2026-solid-bleap-solflare-bitwala",
    category: "fee-audit",
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    readMinutes: 9,
    title: {
      en: "The Headline Cashback Rate Is Not the Cashback: Solid Halves Its 3% Band, Bleap Gates Withdrawals Behind EUR200 of Spend, Solflare Fees Beat Its Rewards, and Bitwala Hits a Dec 31 Deadline",
      zh: "头条返现率不等于到手返现：Solid 把 3% 档砍半、Bleap 提现要先花满 €200、Solflare 费用高于返现，Bitwala 12 月 31 日截止",
    },
    description: {
      en: "Checked on 27 December 2026: Solid cut its free Core 3% cashback band from the first $500 to $250 a month and raised USD-conversion FX to 2% from 22 Dec, with per-purchase and paid-tier caps tightening on 26 Dec and 21 Jan; Bleap now requires EUR200 of everyday spend in the last 30 days to withdraw cashback, which can expire; Solflare's new cashback pays up to 1.5% against a 2% fee on non-USD payments, capped at $50 a month; and Bitwala users face a 31 Dec DAC8 withdrawal deadline before the 1 Feb 2027 closure.",
      zh: "2026 年 12 月 27 日核查：Solid 自 12 月 22 日起把免费 Core 的 3% 返现档从每月首 $500 砍到 $250、美元换汇费升至 2%，单笔与付费档上限又在 12 月 26 日和 1 月 21 日收紧；Bleap 提现返现如今要求近 30 天日常消费满 €200，未提现返现会过期；Solflare 新返现非美元最高 1.5%，对应费用却是 2%，月上限 $50；Bitwala 用户则面对 12 月 31 日 DAC8 提现截止与 2027 年 2 月 1 日关停。",
    },
    tldr: {
      en: "December's cashback changes kept the advertised percentages and shrank everything around them. Solid still says 3%, but only on the first $250 a month at Core, with 2% FX on converted spend. Bleap still pays 1% everyday and 20% on AI and streaming, but you cannot withdraw any of it without EUR200 of everyday spend in a rolling 30 days, and unwithdrawn cashback expires. Solflare launched cashback that is smaller than its own payment fee on every transaction type. The audit rule for 2027: multiply the rate by the band, subtract the fee on the same purchase, then check the withdrawal gate and expiry. Separately, Bitwala's shutdown reaches its first hard deadline on 31 December.",
      zh: "12 月的返现调整保留了广告里的百分比，收缩的是它周围的一切。Solid 仍写 3%，但 Core 只覆盖每月首 $250，换汇消费还要付 2%。Bleap 日常仍返 1%、AI 与流媒体仍返 20%，但近 30 天日常消费不满 €200 就一分都提不出，未提现返现还会过期。Solflare 上线的返现，在每种交易类型下都小于它自己的支付费用。2027 年的审计规则是：费率乘以覆盖额度，减去同一笔消费的费用，再查提现门槛与过期规则。另外，Bitwala 关停的第一个硬截止是 12 月 31 日。",
    },
    relatedCards: [
      "bleap-card",
      "solid-prime",
      "wirex-one",
    ],
    sections: [
      {
        heading: {
          en: "Four ways to cut cashback without cutting the rate",
          zh: "不降费率也能砍返现的四种方式",
        },
        paragraphs: {
          en: [
            "A cashback percentage is only one of five numbers that decide what you keep: the rate, the monthly spend band it applies to, the fee charged on the same purchase, the conditions for withdrawing the reward, and the date it expires. In December 2026, four programmes moved four different numbers while leaving the headline rate untouched or newly launched. Solid shrank the band and raised the fee. Bleap added a withdrawal gate and an expiry clock. Solflare introduced a reward that starts below its own fee. Bitwala, closing entirely, is the reminder that every balance and reward ultimately depends on the programme existing. All figures below were checked on 27 December 2026; Solid's changes are reported consistently by several trackers citing its official fees overview updated 22 December, which we could not open directly, and are labelled as such.",
          ],
          zh: [
            "返现百分比只是决定到手金额的五个数字之一：费率、它覆盖的月消费额度、同一笔消费收取的费用、提取奖励的条件、以及过期日期。2026 年 12 月，四个项目分别动了四个不同的数字，头条费率却原样保留或刚刚上线。Solid 缩小额度并提高费用。Bleap 加了提现门槛和过期时钟。Solflare 推出的奖励一开始就低于自己的费用。彻底关停的 Bitwala 则提醒我们：所有余额与奖励最终都取决于项目还存在。以下数字均于 2026 年 12 月 27 日核查；Solid 的调整由多家追踪站一致转述其 12 月 22 日更新的官方费率概览，我们未能直接打开该页，文中会明确标注。",
          ],
        },
      },
      {
        heading: {
          en: "Solid: 3% now covers $250, converted spend pays 2% FX",
          zh: "Solid：3% 只覆盖 $250，换汇消费付 2%",
        },
        paragraphs: {
          en: [
            "From 22 December 2026, Solid's free Core tier earns 3% on the first $250 of eligible monthly spend, down from $500, and 1% on everything above with no monthly cap. The arithmetic is unglamorous: $500 of monthly spend now earns $10 instead of $15, and $1,000 earns $15 instead of $20, before payout-asset discounts — cashback pays 100% in FUSE by default, or 90% of value in USD, EUR or Bitcoin. On the same day, the Core fee for purchases converted from a USD balance on Wirex-issued cards rose from 1.5% to 2%, built into the exchange rate; Prime stays at 0.75% and Ultra at zero, and spending a currency you already hold, such as euros from a euro balance, avoids the fee. Inside the band, converted Core spend nets roughly 1% before any card-network rate difference; past $250, 1% cashback against a 2% fee is a net loss on every converted purchase.",
            "Two more tightenings are already dated. From 26 December, regular cashback is calculated on only the first $500 of each purchase (€500 on euro cards), with members who paid or locked FUSE before that date exempt until renewal. From 21 January 2027, Prime's 4% band falls from $2,000 to $1,250 a month and Ultra's 5% band from $4,000 to $3,000, and Prime's in-app swap fee rises from 0.25% to 0.5%. Trackers also note Solid's own card page still showed the old $500 band and 1.5% FX after the change, which is exactly why the dated fees overview, not the marketing page, is the document to check. Solid lists about 69 supported countries with US sign-ups paused, per its help centre as reported in November; we did not re-verify the full country list on 27 December, so mainland-China eligibility is unconfirmed — do not assume it, and do not use another person's identity or address to appear eligible.",
          ],
          zh: [
            "自 2026 年 12 月 22 日起，Solid 免费 Core 档对每月首 $250 合资格消费返 3%，此前是 $500，超出部分返 1% 且无月上限。算术并不好看：月消费 $500 现在返 $10 而非 $15，$1,000 返 $15 而非 $20，这还没算支付资产折扣——返现默认 100% 以 FUSE 支付，选 USD、EUR 或比特币只得 90% 价值。同一天，Wirex 发行卡上从美元余额换汇消费的 Core 费用从 1.5% 升至 2%，内含在汇率中；Prime 保持 0.75%、Ultra 为零，花自己已持有的币种（如用欧元余额付欧元）可免此费。在额度内，换汇消费净得约 1%（未计卡组织汇率差）；超过 $250 后，1% 返现对 2% 费用，每笔换汇消费都是净亏。",
            "还有两次收紧已经定日期。自 12 月 26 日起，常规返现只按每笔消费的首 $500 计算（欧元卡 €500），此前已付费或锁 FUSE 的会员在续期前豁免。自 2027 年 1 月 21 日起，Prime 的 4% 额度从每月 $2,000 降至 $1,250，Ultra 的 5% 额度从 $4,000 降至 $3,000，Prime 的 App 内兑换费从 0.25% 升至 0.5%。追踪站还指出，调整后 Solid 自己的卡页面仍显示旧的 $500 额度与 1.5% 换汇费——这正是要查带日期的费率概览、而非营销页的原因。据 11 月转述的其帮助中心，Solid 支持约 69 个国家、美国新注册暂停；我们 12 月 27 日未复核完整国家名单，中国大陆资格属未确认——不要假设可用，更不要借他人身份或地址冒充资格。",
          ],
        },
      },
      {
        heading: {
          en: "Bleap: the cashback is real, withdrawing it is conditional",
          zh: "Bleap：返现是真的，提现是有条件的",
        },
        paragraphs: {
          en: [
            "Bleap's official help centre, updated 17 December 2026, states the new rule plainly: to withdraw cashback you need at least €200 of everyday card spending in the last 30 days, on a rolling window. The rule applied to new joiners from 10 November and to existing users from 10 December, including cashback earned before that date. Only purchases earning the standard 1% everyday rate count toward the €200 — rides, food delivery, subscriptions with their own rates, ATM withdrawals, transfers, refunds and pending payments do not, per Bleap's card page. You can withdraw at most five times in any 30 days, with no minimum amount once the gate is met.",
            "The rates themselves are unchanged and, on paper, generous: 1% everyday on up to €600 per transaction and €3,000 a month, 3% on rides and food delivery with small per-service caps, and 20% on streaming, AI and gaming subscriptions with monthly caps in the €5–€35 range per service, paid in USDC. The catch is the clock. If you fall below €200, a 7-day grace period keeps withdrawals open, then a 30-day countdown blocks them, and when the countdown ends unwithdrawn cashback is removed and cannot be restored; refunds that drop you below €200 start the grace period too. A user who mainly buys AI subscriptions — the 20% category — but spends little on everyday merchants can now earn cashback they cannot withdraw and eventually lose. Bleap is an EEA and Swiss-resident product; it is not a mainland-China opening route.",
          ],
          zh: [
            "Bleap 官方帮助中心（2026 年 12 月 17 日更新）把新规说得很直白：提现返现需要在近 30 天有至少 €200 日常卡消费，按滚动窗口计算。该规则对 11 月 10 日起的新用户、12 月 10 日起的老用户生效，且包括此前已赚的返现。据 Bleap 卡页面，只有赚标准 1% 日常费率的消费计入这 €200——出行、外卖、自有费率的订阅、ATM 取现、转账、退款与待处理付款都不算。任意 30 天最多提现 5 次，达标后无最低金额。",
            "费率本身未变，纸面上也大方：日常 1%，单笔上限 €600、每月 €3,000；出行与外卖 3%，各服务有小额上限；流媒体、AI 与游戏订阅 20%，每服务月上限在 €5–€35 区间，以 USDC 支付。问题在时钟。跌破 €200 后，先有 7 天宽限期仍可提现，接着 30 天倒计时封锁提现，倒计时结束时未提现返现被删除且不可恢复；退款导致跌破 €200 也会启动宽限期。一个主要买 AI 订阅（20% 类目）、日常商户消费很少的用户，现在可能赚到提不出、最终被清掉的返现。Bleap 是面向欧洲经济区与瑞士居民的产品，不是中国大陆的开卡通道。",
          ],
        },
      },
      {
        heading: {
          en: "Solflare: cashback below the fee, by the issuer's own example",
          zh: "Solflare：返现低于费用，官方例子自己算给你看",
        },
        paragraphs: {
          en: [
            "Solflare's official blog, published 7 December and updated 16 December 2026, launched cashback on its relaunched virtual Visa, issued through Rain and spending USDC directly from the user's Solana wallet with no top-up. The rates are up to 1.5% on non-USD payments and up to 1% on USD payments, capped at $50 per month in total, paid in USDC, with December eligibility limited to residents of 14 listed countries including Germany, France, Spain, Japan, Singapore and the UK. Rates and the cap are reviewed monthly, and accumulated cashback can be claimed from $3, per the official help centre.",
            "What makes Solflare the cleanest fee-audit case of the month is that the same official page publishes the fee next to the reward: non-USD payments carry a 2% fee (1% Visa cross-border plus 1% Solflare) and USD payments a 1% Visa cross-border fee. Solflare's own example: on a $100 payment in another currency the fee is $2 and cashback is up to $1.50; on $100 in USD the fee is $1 and cashback up to $1. In other words the best case is breaking even on USD spend and losing 0.5% on everything else, before any exchange-rate difference — the cashback is a partial fee rebate, not income. The card's real selling point remains self-custody, not rewards. Card availability is EEA and UK residents per the official FAQ, cashback countries are narrower still, and mainland China is on neither list.",
          ],
          zh: [
            "Solflare 官方博客（2026 年 12 月 7 日发布、12 月 16 日更新）为其重启的虚拟 Visa 上线了返现：该卡通过 Rain 发行，直接花用户 Solana 钱包里的 USDC，无需充值。费率是非美元付款最高 1.5%、美元付款最高 1%，合计月上限 $50，以 USDC 支付，12 月资格限于名单内 14 国居民，包括德国、法国、西班牙、日本、新加坡与英国。据官方帮助中心，费率与上限每月复审，累计返现满 $3 可领取。",
            "Solflare 成为本月最干净的费用审计案例，是因为同一官方页面把费用写在奖励旁边：非美元付款费用 2%（Visa 跨境费 1% 加 Solflare 1%），美元付款费用 1%（Visa 跨境费）。官方自己的例子：$100 的其他币种付款，费用 $2、返现最高 $1.50；$100 美元付款，费用 $1、返现最高 $1。换言之，最好情况是美元消费打平、其他消费亏 0.5%，还没算汇率差——这份返现是费用的部分返还，不是收入。这张卡真正的卖点仍是自托管，不是奖励。据官方 FAQ，卡面向欧洲经济区与英国居民，返现国家更窄，中国大陆两个名单都不在。",
          ],
        },
      },
      {
        heading: {
          en: "Bitwala: a Dec 31 deadline inside a Feb 1 closure",
          zh: "Bitwala：2 月 1 日关停里藏着 12 月 31 日截止",
        },
        paragraphs: {
          en: [
            "Bitwala's official closing notice, re-read on 27 December 2026, is a model of dated wind-down disclosure. The app may stop working after 24 December, with Lightspark's backup app as the route to the account. 31 December 2026 is the last day to withdraw a Lightspark balance without completing DAC8 reporting. The Lightspark account and the Wallester-issued card can be used through 31 January 2027 and close on 1 February 2027, when the user agreement also ends. New accounts and cards are already impossible, and official Bitwala support ended on 30 November, leaving Lightspark for the account and Wallester for the card. Crypto Vaults remain under the user's own keys, recoverable through BitGo's tool for Bitcoin or by importing the seed phrase for Ethereum.",
            "The transferable lesson is to read shutdowns as a stack of deadlines, not one date: an app-reliability date, a tax-reporting date, a last-use date and a legal-termination date, each with a different consequence and a different counterparty. The same stacking applies to cashback: earn date, withdrawal gate, grace period, expiry. Before the year ends, run one audit across every card you hold — rate times band, minus same-purchase fees, minus payout-asset discounts, checked against withdrawal gates and expiry clocks, with balances on closing programmes moved first. Keep working balances small, keep a second card on different infrastructure, and verify every figure on the issuer's dated fee page rather than a comparison site, including this one.",
          ],
          zh: [
            "Bitwala 官方关停通知（2026 年 12 月 27 日复读）是带日期善后披露的范本。App 在 12 月 24 日后可能停用，Lightspark 备用 App 是进入账户的通道。2026 年 12 月 31 日是不完成 DAC8 申报提取 Lightspark 余额的最后一天。Lightspark 账户与 Wallester 发行的卡可用至 2027 年 1 月 31 日，2 月 1 日关闭，用户协议同时终止。新账户与新卡已经停开，Bitwala 官方客服已于 11 月 30 日结束，账户找 Lightspark、卡找 Wallester。Crypto Vaults 仍在用户自己的密钥下，比特币可用 BitGo 工具恢复、以太坊可导入助记词。",
            "可迁移的教训是：把关停读成一叠截止日，而非一个日期——App 可靠性日期、税务申报日期、最后可用日期、法律终止日期，各自后果不同、对手方也不同。返现同理：赚取日、提现门槛、宽限期、过期日。年末前对你持有的每张卡做一次审计——费率乘额度，减同一笔费用，减支付资产折扣，再核对提现门槛与过期时钟，关停项目上的余额先移走。周转余额保持小额，备一张不同基础设施的第二张卡，每个数字都去发卡方带日期的费率页核对，而不是比价站，包括本站。",
          ],
        },
        bullets: {
          en: [
            "Solid Core from 22 Dec 2026: 3% on first $250/month (was $500), then 1%; USD-conversion FX 2% (was 1.5%) on Wirex cards; per-purchase cashback capped at first $500 from 26 Dec; Prime/Ultra bands shrink 21 Jan 2027.",
            "Bleap: withdraw cashback only with EUR200+ everyday spend in rolling 30 days (existing users from 10 Dec, including old balance); 7-day grace, 30-day countdown, then unwithdrawn cashback expires; everyday 1%, AI/streaming 20% with small caps, paid in USDC.",
            "Solflare: cashback up to 1.5% non-USD / 1% USD, $50/month cap, 14 eligible countries in December; fees 2% / 1% respectively — net negative or break-even before FX differences.",
            "Bitwala: app unreliable after 24 Dec 2026, withdraw without DAC8 by 31 Dec, account and Wallester card usable through 31 Jan 2027, closed 1 Feb 2027; support already ended 30 Nov.",
            "Audit formula: rate x band - same-purchase fee - payout discount, then check withdrawal gate, expiry and programme status, on the issuer's dated fee page.",
          ],
          zh: [
            "Solid Core 自 2026 年 12 月 22 日：每月首 $250 返 3%（原 $500），其后 1%；Wirex 卡美元换汇费 2%（原 1.5%）；12 月 26 日起单笔返现只计首 $500；Prime/Ultra 额度 2027 年 1 月 21 日收缩。",
            "Bleap：滚动 30 天日常消费满 €200 才能提现返现（老用户 12 月 10 日起，含旧余额）；7 天宽限、30 天倒计时，其后未提现返现过期；日常 1%、AI/流媒体 20% 小额上限，USDC 支付。",
            "Solflare：非美元返现最高 1.5%、美元最高 1%，月上限 $50，12 月 14 个资格国家；费用分别为 2%/1%——未计汇率差已是净亏或打平。",
            "Bitwala：App 2026 年 12 月 24 日后不可靠，12 月 31 日前可免 DAC8 提现，账户与 Wallester 卡可用至 2027 年 1 月 31 日，2 月 1 日关闭；客服已于 11 月 30 日结束。",
            "审计公式：费率 × 额度 − 同一笔费用 − 支付折扣，再查提现门槛、过期与项目状态，且以发卡方带日期的费率页为准。",
          ],
        },
        callout: {
          en: "Risk note: prepaid and e-money card balances and unwithdrawn cashback are not bank deposits; they carry platform, issuer, programme-shutdown and freeze risk, and fees, bands, gates and eligibility can change at any time. Cashback paid in a token or stablecoin is not guaranteed income. Verify your own status and figures in the official app and dated fee pages before spending to chase a reward.",
          zh: "风险提示：预付卡与电子货币余额、未提现返现都不是银行存款，存在平台、发卡行、项目关停与冻结风险；费率、额度、门槛与资格随时可能变动。以代币或稳定币支付的返现不是保证收入。为追奖励而消费前，先在官方 App 与带日期的费率页核对自己的状态与数字。",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Solid still advertises 3% cashback. What do I actually earn on $1,000 a month?",
          zh: "Solid 还宣传 3% 返现。我月花 $1,000 实际得多少？",
        },
        a: {
          en: "On the Core terms reported from Solid's 22 December 2026 fees overview, $1,000 of eligible spend earns 3% on the first $250 and 1% on the remaining $750, which is $15 in total, down from $20 under the old $500 band. Paid in FUSE that is the full $15 of value at the time of calculation; choosing USD, EUR or Bitcoin pays 90%, or $13.50. If the spend was converted from a USD balance on a Wirex-issued card, the 2% conversion fee is $20, more than the cashback. Spending a currency you already hold avoids that fee.",
          zh: "按多家追踪站转述的 Solid 2026 年 12 月 22 日费率概览，Core 档 $1,000 合资格消费在首 $250 返 3%、其余 $750 返 1%，合计 $15，低于旧 $500 额度下的 $20。以 FUSE 支付是计算时 $15 全额价值；选 USD、EUR 或比特币只得 90%，即 $13.50。若这笔消费在 Wirex 发行卡上从美元余额换汇，2% 费用是 $20，比返现还多。花自己已持有的币种可免此费。",
        },
      },
      {
        q: {
          en: "I earn Bleap's 20% AI cashback but spend little on everyday merchants. What happens?",
          zh: "我赚 Bleap 的 20% AI 返现，但日常消费很少。会怎样？",
        },
        a: {
          en: "Under Bleap's official help centre updated 17 December 2026, AI subscription spend does not count toward the EUR200 everyday-spend requirement, because only purchases earning the standard 1% rate qualify. Without EUR200 of everyday spend in the last 30 days you cannot withdraw any cashback, including the AI portion. After a 7-day grace period and a 30-day countdown, unwithdrawn cashback expires and cannot be restored. Either route at least EUR200 of genuine everyday spend through the card each rolling 30 days, or treat the 20% headline as unreachable.",
          zh: "按 Bleap 2026 年 12 月 17 日更新的官方帮助中心，AI 订阅消费不计入 €200 日常消费要求，因为只有赚标准 1% 费率的消费才算。近 30 天日常消费不满 €200，就提不出任何返现，包括 AI 部分。经 7 天宽限与 30 天倒计时后，未提现返现过期且不可恢复。要么每滚动 30 天把至少 €200 真实日常消费走这张卡，要么把 20% 头条视为够不着。",
        },
      },
      {
        q: {
          en: "Can mainland China residents open any of these four cards?",
          zh: "中国大陆居民能开这四张卡中的任何一张吗？",
        },
        a: {
          en: "Not on published information checked on 27 December 2026. Bleap serves EEA and Swiss residents, Solflare's card is for EEA and UK residents with cashback in 14 listed countries, Bitwala is closing and takes no new accounts, and Solid's full country list was not re-verified today so mainland eligibility is unconfirmed. We do not provide methods to bypass KYC, residency or regional restrictions; if a product does not support your residence, it is not available to you.",
          zh: "按 2026 年 12 月 27 日核查的公布信息，不能。Bleap 服务欧洲经济区与瑞士居民，Solflare 卡面向欧洲经济区与英国居民、返现限 14 国，Bitwala 正在关停且不收新账户，Solid 的完整国家名单今日未复核、大陆资格未确认。我们不提供绕过 KYC、居住地或地区限制的方法；产品不支持你的居住地，就是对你不可用。",
        },
      },
    ],
  },
  {
    slug: "crypto-card-issuer-migration-december-2026-metamask-ledger-plutus-mosta",
    category: "market-news",
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-28",
    readMinutes: 9,
    title: {
      en: "Changing Issuer Is Not Closing, and a Live Marketing Page Is Not Proof of Life: MetaMask UK Legacy Cards Stop Dec 29, Ledger US Cards Move Issuer Dec 31, Plutus's Parent Is in Compulsory Liquidation, and Mosta Business Cards Reach for 160 Countries",
      zh: "换发卡方不等于关停，营销页还在不等于没清算：MetaMask 英国旧卡 12 月 29 日停用、Ledger 美国卡 12 月 31 日换发卡行、Plutus 母公司强制清算、Mosta 企业卡扩至 160 国",
    },
    description: {
      en: "Checked on 28 December 2026: MetaMask's official UK migration guide says UK Virtual and Metal cards issued before 28 September 2026 stop working on 29 December, replaced by a virtual-only Immersve card spending USDC on Base after re-verification with UK ID and proof of address; Ledger and CL Card's official FAQs say US CL Cards move from Cross River Bank to Connect Financial, with the current card working until 31 December or until the new card is issued, balances staying with Coinme and platform withdrawals currently unavailable; UK records reported by multiple insolvency trackers show Plutus operator Block Code Ltd (09674279) entered compulsory liquidation on 9 December under the Official Receiver; and Mosta's 15 December announcement says its Reap-powered business cards will reach 160 countries by year-end, with fees and country list unpublished.",
      zh: "2026 年 12 月 28 日核查：MetaMask 官方英国迁移指南称，2026 年 9 月 28 日前发行的英国虚拟卡与 Metal 卡将于 12 月 29 日停用，持卡人凭英国身份证件与住址证明重新认证后，换成仅虚拟、通过 Immersve 发行、在 Base 上花 USDC 的新卡；Ledger 与 CL Card 官方 FAQ 称，美国 CL 卡从 Cross River Bank 迁往 Connect Financial，现卡可用至 12 月 31 日或新卡发行时（以先到为准），余额留在 Coinme、平台提现目前不可用；多家破产记录追踪站转述的英国记录显示，Plutus 运营方 Block Code Ltd（09674279）已于 12 月 9 日进入强制清算、由 Official Receiver 接管；Mosta 12 月 15 日公告称，其由 Reap 支撑的企业卡将在年底覆盖 160 国，但费率与国家名单未公布。",
    },
    tldr: {
      en: "Year-end card news mixes three different events that demand three different actions. An issuer migration (MetaMask UK, Ledger US) keeps your money reachable but kills the old card number on a fixed date: re-verify, accept new terms, and update every subscription and wallet token. A liquidation (Plutus's parent) is not a migration: stop funding, preserve records, and follow the Official Receiver and the actual account provider, not the marketing page. An expansion announcement (Mosta and Reap) is a target, not eligibility: 160 countries by year-end means nothing for your business until the country list, fees and onboarding requirements are published. Read the dated official notice, identify which of the three you are looking at, and act on that — not on the headline.",
      zh: "年末的卡新闻混着三类完全不同的事件，需要三种完全不同的动作。发卡方迁移（MetaMask 英国、Ledger 美国）保住资金可达性，但旧卡号在固定日期失效：重新认证、接受新条款、更新每个订阅与钱包令牌。清算（Plutus 母公司）不是迁移：停止充值、保存记录、跟 Official Receiver 与实际账户服务商走，不要跟营销页走。扩张公告（Mosta 与 Reap）是目标，不是资格：在国家名单、费率与开户要求公布前，160 国对你的企业毫无意义。读带日期的官方通知，先分清你面对的是哪一类，再按那一类行动——不要按标题行动。",
    },
    relatedCards: [
      "metamask-card",
      "ledger-cl-card",
      "plutus-card",
    ],
    sections: [
      {
        heading: {
          en: "Three events, three playbooks",
          zh: "三类事件，三套打法",
        },
        paragraphs: {
          en: [
            "December 2026 has produced shutdowns, fee changes and cashback cuts, and the last week of the year adds a quieter category: the issuer or provider behind a card changing while the brand stays the same. That is easy to misread in both directions. Treating a migration as a closure makes users abandon balances they could keep spending. Treating a liquidation as a migration makes users keep funding a company a court has already wound up. And treating an expansion press release as live eligibility makes businesses plan around countries and fees that have not been published. This article works through one verified example of each, all checked on 28 December 2026, with the two hard deadlines falling on 29 and 31 December.",
            "The common thread is that the brand on the card is rarely the entity holding your money or issuing the card. MetaMask's UK card is moving to Immersve. Ledger's CL Card is provided by Baanx, issued in the US by Cross River Bank until now and by Connect Financial next, with balances held at Coinme. Plutus was operated by Block Code Ltd, whose fate is now a UK insolvency record. Mosta's business cards run on Reap, which Payward — Kraken's parent — acquired in 2026. In every case the useful question is not what the app is called, but who issues, who holds, who is solvent, and what date applies to you.",
          ],
          zh: [
            "2026 年 12 月已经有停服、费率调整与返现收缩，年末最后一周又添一类更安静的变化：卡背后的发卡方或服务商在换，品牌却不变。这类变化两个方向都容易误读。把迁移当关停，用户会放弃本可继续花的余额；把清算当迁移，用户会继续给一家已被法院清盘的公司充值；把扩张新闻稿当现行资格，企业会围着尚未公布的国家与费率做计划。本文逐一拆解每类一个已核实案例，全部于 2026 年 12 月 28 日核查，两个硬截止分别落在 12 月 29 日与 31 日。",
            "共同点是：卡面上的品牌很少是持有你资金或发行卡片的实体。MetaMask 英国卡迁往 Immersve。Ledger 的 CL 卡由 Baanx 提供，美国此前由 Cross River Bank 发行、接下来换 Connect Financial，余额留在 Coinme。Plutus 由 Block Code Ltd 运营，其命运如今是一条英国破产记录。Mosta 的企业卡跑在 Reap 之上，而 Reap 已于 2026 年被 Kraken 母公司 Payward 收购。每一例里有用的问题都不是 App 叫什么，而是谁发行、谁持有、谁还有偿付能力、哪个日期适用于你。",
          ],
        },
      },
      {
        heading: {
          en: "MetaMask UK: legacy cards stop Dec 29, Metal is not reissued",
          zh: "MetaMask 英国：旧卡 12 月 29 日停用，Metal 不补发",
        },
        paragraphs: {
          en: [
            "MetaMask's official UK card migration guide, re-read on 28 December 2026, applies to active UK cardholders issued a Virtual or Metal card before 28 September 2026. MetaMask now partners with Immersve in the UK, and those holders must be issued a new card through the new provider. The previously issued card stops working on 29 December 2026. Metal cards are no longer available and will not work after that date; Metal holders are migrated to a virtual-only card with no annual fee, and there is no Metal replacement at this time. This is a provider swap with re-issuance, not a UK exit — but the old number, and anything billed to it, dies on schedule regardless.",
            "The migration steps matter because they are not automatic. You open MetaMask Mobile version 8.13 or later, start from the card prompt or notifications, enter email, phone and the MetaMask account to link, then re-verify identity with an ID and proof of address of residency in the UK. The new card is managed entirely in MetaMask Mobile and spends USDC on Base, so you need ETH on Base for gas covering conversion, account delegation and spending; the flow offers to swap your old balance into USDC on Base, with network fees, or to skip that step. Only then do you receive a new number, expiry and CVV to add to Apple Pay or Google Pay. Anyone whose UK residency proof has lapsed, or who cannot pass re-verification, should treat 29 December as a hard stop and move funds accordingly. Mainland China residents are not part of this programme: it requires UK residency, and we do not provide ways around residency or KYC checks. Separately, claims that MetaMask Card closes in the US on 31 December remain tracker-reported banners, not an official dated announcement we could verify; the official position we have repeatedly read is that US sign-ups are temporarily paused.",
          ],
          zh: [
            "MetaMask 官方英国卡迁移指南（2026 年 12 月 28 日复读）适用于 2026 年 9 月 28 日前获发虚拟卡或 Metal 卡的现行英国持卡人。MetaMask 如今在英国与 Immersve 合作，这些持卡人必须通过新服务商获发新卡。此前发行的卡将于 2026 年 12 月 29 日停用。Metal 卡已不再提供、该日后不可用；Metal 持卡人迁往仅虚拟、无年费的新卡，目前没有 Metal 补发。这是带重新发卡的服务商更换，不是退出英国——但旧卡号及绑在它上面的所有扣款，都会如期失效。",
            "迁移步骤重要，因为它不是自动完成的。你要打开 MetaMask Mobile 8.13 或更高版本，从卡片提示或通知进入，填写邮箱、电话与要绑定的 MetaMask 账户，再凭身份证件与英国居住住址证明重新认证。新卡完全在 MetaMask Mobile 内管理、在 Base 上花 USDC，因此需要 Base 上的 ETH 付兑换、账户授权与消费的网络费；流程可把旧余额换成 Base 上的 USDC（收网络费），也可跳过。之后你才拿到新卡号、有效期与 CVV，再加入 Apple Pay 或 Google Pay。英国住址证明已失效、或无法通过重新认证的人，应把 12 月 29 日当硬停并相应转移资金。中国大陆居民不在此项目范围内：它要求英国居住，我们不提供绕过居住或 KYC 审查的方法。另外，MetaMask 卡将于 12 月 31 日在美国关闭的说法仍只是追踪站记录的横幅，不是我们能核实的官方带日期公告；我们反复读到的官方口径是美国新注册暂时暂停。",
          ],
        },
      },
      {
        heading: {
          en: "Ledger CL Card US: new issuer Dec 31, balance stays at Coinme, withdrawals unavailable",
          zh: "Ledger CL 卡美国：12 月 31 日换发卡行，余额留在 Coinme，提现不可用",
        },
        paragraphs: {
          en: [
            "Ledger's official CL Card FAQ, re-read on 28 December 2026, carries three notices at once: the CL Card section inside Ledger Wallet is temporarily unavailable due to provider-side maintenance, so balance checks and transactions go through card.withcl.com; US cardholders are being notified that their card is moving from Cross River Bank to a new card with Connect Financial; and an earlier incident involved unauthorised access to personal information of certain US users in the Baanx-operated programme, which Ledger says has been contained, with Ledger signers, wallet and systems unaffected. The dedicated CL Card migration FAQ adds the dates: the current card works for purchases and ATM withdrawals until 31 December 2026 or until the new card is issued, whichever comes first, and purchases made before it stops still settle normally.",
            "Two details decide how US holders should act. First, the balance stays with Coinme and can be used with the new card; nothing needs to be moved or withdrawn to migrate. Second, if you do not accept the new terms you receive no new card, the current card closes automatically on 31 December, and any remaining balance is returned by contacting support@cl-cards.com — because withdrawals are not currently available on the platform. You can still accept the terms after 31 December to get the new card, but the old card will not work in the meantime. In other words, declining is allowed but exits through a support ticket, not a self-service withdrawal, so decide before the deadline rather than after. Ledger lists the CL Card as available in the US except Vermont, Switzerland, the EEA, Argentina, Brazil, Australia, New Zealand and Canada, with 1% cashback in BTC or USDC in the US and BTC or USDT elsewhere; mainland China is not on the list. Full fees sit in the CL terms rather than the FAQ, so check the Platform Fees section for your region before assuming the migration is cost-neutral — the new issuer's fee schedule is the document that counts, and we did not verify it line by line on 28 December.",
          ],
          zh: [
            "Ledger 官方 CL 卡 FAQ（2026 年 12 月 28 日复读）同时挂着三条通知：Ledger Wallet 内的 CL 卡入口因服务商侧维护暂时不可用，查余额与交易改走 card.withcl.com；美国持卡人正收到通知，卡从 Cross River Bank 迁往 Connect Financial 的新卡；此前 Baanx 运营的项目发生过涉及部分美国用户个人信息的未授权访问，Ledger 称已控制，Ledger 签名设备、钱包与系统未受影响。CL 卡专用迁移 FAQ 补上日期：现卡可用于消费与 ATM 取现至 2026 年 12 月 31 日或新卡发行时，以先到为准，停用前的消费仍正常结算。",
            "两个细节决定美国持卡人该怎么做。第一，余额留在 Coinme，可与新卡一起使用；迁移不需要转移或提取任何东西。第二，不接受新条款就拿不到新卡，现卡于 12 月 31 日自动关闭，剩余余额通过联系 support@cl-cards.com 退回——因为平台提现目前不可用。12 月 31 日后仍可接受条款拿新卡，但期间旧卡不可用。换言之，拒绝是允许的，但出口是客服工单而非自助提现，所以要在截止前决定，不要拖到截止后。Ledger 列明 CL 卡在美国（佛蒙特州除外）、瑞士、欧洲经济区、阿根廷、巴西、澳大利亚、新西兰与加拿大可用，美国返现 1% 以 BTC 或 USDC 支付、其他地区为 BTC 或 USDT；中国大陆不在名单。完整费率在 CL 条款而非 FAQ 中，假设迁移零成本前先查你所在地区的 Platform Fees 章节——新发卡行的费率表才是算数的那份文件，我们 12 月 28 日未逐行核实它。",
          ],
        },
      },
      {
        heading: {
          en: "Plutus: the operator is in compulsory liquidation, whatever the homepage says",
          zh: "Plutus：运营方已强制清算，不管主页写什么",
        },
        paragraphs: {
          en: [
            "Plutus is the counterexample. Multiple UK insolvency trackers reporting Companies House and London Gazette records state that Block Code Ltd, company number 09674279 and the operator behind Plutus, entered compulsory liquidation on 9 December 2026 following a winding-up order, with the Official Receiver appointed and the Gazette notice published on 13 December; the winding-up petition had been presented in September and published in October. We could not open the primary Companies House insolvency page directly on 28 December, so treat the case details as consistently reported public-record data rather than a document we read at source — but no source we found disputes the liquidation itself, and reviews updated on 27 December likewise found no announcement that Plutus card spending, paused since a 2026 banking-partner move, had resumed, while the marketing site still advertised cashback.",
            "The action list for a liquidation is different from a migration. Do not top up, do not buy a subscription to unlock anything, and do not pay anyone who offers to release funds for a fee. Screenshot balances, rewards, transaction history and any support tickets while logins still work. Work out which entity actually holds each asset — a card programme's banking partner, an e-money account and a token balance can sit in three different places with three different claim routes — and follow the Official Receiver's creditor process for anything owed by Block Code Ltd itself, keeping proof of debt and identity documents ready. If you paid the company by credit card, ask your card provider about chargeback or, in the UK, Section 75 routes rather than assuming a liquidation dividend. Above all, a live homepage and an old cashback percentage are marketing artefacts, not evidence of solvency; the insolvency register outranks them.",
          ],
          zh: [
            "Plutus 是反例。多家转述 Companies House 与 London Gazette 记录的英国破产追踪站称，Plutus 背后的运营方 Block Code Ltd（公司号 09674279）已于 2026 年 12 月 9 日在清盘令后进入强制清算，由 Official Receiver 接管，Gazette 公告于 12 月 13 日发布；清盘呈请 9 月提出、10 月公布。我们 12 月 28 日未能直接打开 Companies House 破产原始页，因此案件细节应视为一致转述的公开记录数据，而非我们源头读过的文件——但我们找到的来源无一质疑清算本身，12 月 27 日更新的评测同样未找到 Plutus 卡消费（自 2026 年换银行伙伴起暂停）已恢复的公告，而营销站仍在宣传返现。",
            "清算的行动清单与迁移不同。不要充值，不要为解锁任何东西买订阅，不要向任何收费帮你放款的人付款。趁登录还能用，截图余额、奖励、交易记录与客服工单。弄清每项资产实际由哪个实体持有——卡项目的银行伙伴、电子货币账户与代币余额可能在三个地方、对应三条索赔路径——Block Code Ltd 本身欠你的部分走 Official Receiver 的债权人流程，备好债务证明与身份文件。若你曾用信用卡向该公司付款，向你的发卡行询问 chargeback 或英国的 Section 75 路径，不要指望清算分红。最重要的是：活着的主页与旧返现百分比是营销遗迹，不是偿付能力证据；破产登记的效力高于它们。",
          ],
        },
      },
      {
        heading: {
          en: "Mosta and Reap: 160 countries is a target, not a fee schedule",
          zh: "Mosta 与 Reap：160 国是目标，不是费率表",
        },
        paragraphs: {
          en: [
            "On the expansion side, Mosta's official announcement of 15 December 2026 says the AI-native business banking platform is partnering with Reap to expand its business cards, joining Reap's Agentic Payments Program as a design partner. The promised capabilities are cards in 160 countries under one platform and the same controls, domestic-currency switching starting with ten currencies, and Priority Pass lounge access with further rewards planned. Rollout is phased, with 160-country coverage expected by the end of 2026 and additional programmes by early 2027. Reap, headquartered in Hong Kong, was acquired by Payward in 2026, which is why a Kraken-group issuer now sits behind a growing list of third-party card brands.",
            "For a business reader, the gaps are the story. The announcement publishes no country list, so whether your company's incorporation or your team's residences are covered is unconfirmed; mainland-China eligibility for Mosta business accounts is likewise unconfirmed on published material. It publishes no card fees, FX margins, currency-switching costs, minimum balances or onboarding and KYC requirements, and the agentic-card work is a design-partner pilot ahead of wider release, not a product your finance team can issue to an AI agent today. None of that makes the partnership unimportant — issuer infrastructure consolidating under groups like Payward is the same force behind the migrations above — but a coverage target dated 31 December should be verified in January against the live country list and fee schedule before it enters a treasury plan. Consumer readers should also note this is a business card: it is not a personal U-card opening route.",
          ],
          zh: [
            "扩张一侧，Mosta 2026 年 12 月 15 日的官方公告称，这家 AI 原生企业银行平台与 Reap 合作扩张企业卡，并作为设计伙伴加入 Reap 的 Agentic Payments Program。承诺的能力包括：在同一平台与同一套控制下覆盖 160 国的卡、首批十种货币的本币切换、Priority Pass 贵宾厅权益及后续奖励计划。上线分阶段进行，160 国覆盖预计 2026 年底达成，更多项目在 2027 年初。Reap 总部在香港，2026 年被 Payward 收购，这正是 Kraken 集团的发卡基础设施如今站在越来越多第三方卡品牌背后的原因。",
            "对企业读者而言，空白才是重点。公告没有公布国家名单，你公司注册地或团队居住地是否覆盖属未确认；Mosta 企业账户对中国大陆的资格在公布材料中同样未确认。它没有公布卡费、汇兑差价、货币切换成本、最低余额或开户与 KYC 要求，智能体卡也只是面向更广泛发布的设计伙伴试点，不是财务团队今天就能发给 AI 智能体的产品。这不意味着合作不重要——发卡基础设施向 Payward 这类集团集中，正是上述迁移背后的同一股力量——但一个以 12 月 31 日为目标的覆盖承诺，应在 1 月对照现行国家名单与费率表核实后，再进入资金计划。个人读者也请注意：这是企业卡，不是个人 U 卡的开卡通道。",
          ],
        },
      },
      {
        heading: {
          en: "The year-end checklist: identify, then act",
          zh: "年末清单：先识别，再行动",
        },
        paragraphs: {
          en: [
            "Before 29 December, UK MetaMask holders issued cards before 28 September should complete the Immersve re-verification or move funds, then update Apple Pay, Google Pay, transit and every recurring charge to the new number. Before 31 December, US Ledger CL holders should either accept the Connect Financial terms or consciously choose the support-ticket exit, knowing platform withdrawals are unavailable; everyone else with a 31 December deadline from earlier notices — Crypto.com Hong Kong, DeCard Mastercard, Offramp, Bitwala's DAC8 date — should already be executing, not reading. Plutus users should stop funding and preserve records now. Businesses eyeing Mosta should ask for the country list and fee schedule in writing and treat anything unpublished as unconfirmed.",
            "The general rule for 2027 is to keep a one-line record for every card you hold: brand, issuer, balance holder, residence basis, and the next dated notice. Migrations, liquidations and expansions all arrive as brand-level headlines, but your money's fate is decided at the entity level underneath. Verify on the issuer's dated notice rather than a comparison site, including this one, keep working balances small enough that a frozen programme is an inconvenience rather than a crisis, and hold a second card on different infrastructure.",
          ],
          zh: [
            "12 月 29 日前，9 月 28 日前获发卡的英国 MetaMask 持卡人应完成 Immersve 重新认证或转移资金，再把 Apple Pay、Google Pay、交通与每个定期扣款更新到新卡号。12 月 31 日前，美国 Ledger CL 持卡人应接受 Connect Financial 条款，或明知平台提现不可用而主动选择客服工单出口；其他背着更早通知的 12 月 31 日截止的人——Crypto.com 香港、DeCard Mastercard、Offramp、Bitwala 的 DAC8 日期——应该已经在执行，而不是在阅读。Plutus 用户现在就应停止充值并保存记录。考虑 Mosta 的企业应书面索取国家名单与费率表，未公布的一律视为未确认。",
            "2027 年的通用规则是为你持有的每张卡留一行记录：品牌、发卡方、余额持有方、居住依据、下一条带日期的通知。迁移、清算与扩张都以品牌级标题到来，但你的钱的命运由底下的实体层决定。去发卡方带日期的通知核实，而不是比价站，包括本站；周转余额保持在小到项目冻结只是麻烦而非危机的程度；另备一张不同基础设施的第二张卡。",
          ],
        },
        bullets: {
          en: [
            "MetaMask UK: cards issued before 28 Sep 2026 stop 29 Dec 2026; re-verify with UK ID + proof of address in MetaMask Mobile 8.13+, new virtual-only Immersve card spends USDC on Base, no annual fee, Metal not reissued, Base ETH needed for gas.",
            "Ledger CL Card US: Cross River Bank to Connect Financial; current card works until 31 Dec 2026 or new-card issuance; balance stays at Coinme; declining means automatic closure and a support-arranged refund, as platform withdrawals are unavailable; Ledger Wallet card section under maintenance, use card.withcl.com.",
            "Plutus: operator Block Code Ltd (09674279) reported in compulsory liquidation from 9 Dec 2026 under the Official Receiver (Gazette notice 13 Dec); primary Companies House page not opened directly on 28 Dec, marketing page still live — stop funding, preserve records, claim through the proper entity.",
            "Mosta x Reap: business cards targeting 160 countries by end-2026, ten-currency domestic switching, Priority Pass, agentic-card design partnership; country list, fees, FX and onboarding requirements unpublished, mainland-China eligibility unconfirmed, business accounts only.",
            "MetaMask US 31 Dec closure claims remain tracker-reported, not officially confirmed; official position read repeatedly is US sign-ups temporarily paused.",
          ],
          zh: [
            "MetaMask 英国：2026 年 9 月 28 日前发行的卡 12 月 29 日停用；在 MetaMask Mobile 8.13+ 凭英国身份证件与住址证明重新认证，新卡仅虚拟、由 Immersve 发行、在 Base 花 USDC、无年费，Metal 不补发，需 Base ETH 付网络费。",
            "Ledger CL 卡美国：从 Cross River Bank 迁往 Connect Financial；现卡可用至 2026 年 12 月 31 日或新卡发行；余额留在 Coinme；拒绝条款即自动关闭并由客服安排退款，因平台提现不可用；Ledger Wallet 卡入口维护中，改用 card.withcl.com。",
            "Plutus：运营方 Block Code Ltd（09674279）据报自 2026 年 12 月 9 日进入强制清算、由 Official Receiver 接管（Gazette 公告 12 月 13 日）；12 月 28 日未直接打开 Companies House 原始页，营销页仍在——停止充值、保存记录、向正确实体索赔。",
            "Mosta × Reap：企业卡目标 2026 年底覆盖 160 国、十种货币本币切换、Priority Pass、智能体卡设计伙伴；国家名单、费率、汇兑与开户要求未公布，中国大陆资格未确认，仅企业账户。",
            "MetaMask 美国 12 月 31 日关闭的说法仍是追踪站转述、未经官方确认；反复读到的官方口径是美国新注册暂时暂停。",
          ],
        },
        callout: {
          en: "Risk note: prepaid and e-money card balances are not bank deposits and carry platform, issuer, programme-shutdown, liquidation and freeze risk; fees, eligibility and providers can change on dated notice. A migration preserves access only if you complete its steps, and a liquidation claim may recover little or nothing. Verify your own status in the official app and dated issuer notices, and never pay a third party to release your funds or share recovery phrases or one-time codes with anyone claiming to help.",
          zh: "风险提示：预付卡与电子货币余额不是银行存款，存在平台、发卡行、项目关停、清算与冻结风险；费率、资格与服务商可凭带日期的通知变更。迁移只有完成其步骤才保住可达性，清算索赔可能只收回很少或一无所获。在官方 App 与发卡方带日期的通知中核实自己的状态，绝不要付费给第三方帮你放款，也不要向任何声称帮忙的人透露助记词或一次性验证码。",
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "My MetaMask Metal card is UK-issued. Do I get a new Metal card?",
          zh: "我的 MetaMask Metal 卡是英国发行的。能换到新 Metal 卡吗？",
        },
        a: {
          en: "No. MetaMask's official UK migration guide says Metal cards are no longer available, will not work after 29 December 2026, and cannot be replaced at this time; UK Metal holders issued before 28 September 2026 are migrated to a virtual-only card with no annual fee through Immersve, spending USDC on Base, after re-verifying identity with UK ID and proof of address in MetaMask Mobile 8.13 or later. Update wallet tokens and recurring payments to the new number before the old one stops.",
          zh: "不能。MetaMask 官方英国迁移指南称，Metal 卡已不再提供、2026 年 12 月 29 日后不可用、目前无法补发；2026 年 9 月 28 日前获发卡的英国 Metal 持卡人，在 MetaMask Mobile 8.13 或更高版本凭英国身份证件与住址证明重新认证后，迁往 Immersve 发行的仅虚拟、无年费新卡，在 Base 上花 USDC。旧卡停用前，把钱包令牌与定期付款更新到新卡号。",
        },
      },
      {
        q: {
          en: "If I decline Ledger CL Card's new US terms, how do I get my balance back?",
          zh: "如果我拒绝 Ledger CL 卡美国新条款，余额怎么拿回？",
        },
        a: {
          en: "Per the official CL Card migration FAQ read on 28 December 2026, you receive no new card and your current card closes automatically on 31 December 2026. Your balance stays with Coinme, and because withdrawals are not currently available on the platform, you contact support@cl-cards.com to arrange a return of funds. You may still accept the new terms after 31 December to receive the Connect Financial card, but the old card will not work in the meantime. Screenshot your balance and history before deciding.",
          zh: "按 2026 年 12 月 28 日读到的 CL 卡官方迁移 FAQ，你拿不到新卡，现卡于 2026 年 12 月 31 日自动关闭。余额留在 Coinme，且因平台提现目前不可用，你需联系 support@cl-cards.com 安排退款。12 月 31 日后仍可接受新条款领取 Connect Financial 新卡，但期间旧卡不可用。决定前先截图余额与记录。",
        },
      },
      {
        q: {
          en: "Can mainland China residents use any of these four routes?",
          zh: "中国大陆居民能用这四条通道中的任何一条吗？",
        },
        a: {
          en: "Not on published information checked on 28 December 2026. The MetaMask migration requires UK residency with proof of address, Ledger's CL Card country list does not include mainland China, Plutus's operator is in compulsory liquidation and is not a route to anything, and Mosta is a business platform whose country list and mainland-China eligibility are unpublished and therefore unconfirmed. We do not provide methods to bypass KYC, residency or regional restrictions; if a product does not support your residence, it is not available to you.",
          zh: "按 2026 年 12 月 28 日核查的公布信息，不能。MetaMask 迁移要求英国居住及住址证明，Ledger CL 卡国家名单不含中国大陆，Plutus 运营方已强制清算、不是任何通道，Mosta 是企业平台，其国家名单与中国大陆资格未公布、属未确认。我们不提供绕过 KYC、居住地或地区限制的方法；产品不支持你的居住地，就是对你不可用。",
        },
      },
    ],
  },
  {
    slug: "stablecoin-card-infrastructure-december-2026-stripe-moonpay-volume",
    category: "market-news",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    readMinutes: 9,
    title: {
      en: "In 2027 Crypto Cards Compete on Issuing Infrastructure: Stripe and MoonPay Race to Run Other Brands' Cards, KAST's Weekly Volume Passes ether.fi for the First Time in 12 Weeks, and RedotPay's Dubai Approval Is Only In-Principle",
      zh: "2027 年 U 卡拼的是发卡基础设施：Stripe 与 MoonPay 抢着替别人运营卡项目、KAST 周交易量 12 周来首超 ether.fi、RedotPay 迪拜拿到的只是原则批准",
    },
    description: {
      en: "Checked on 29 December 2026: Stripe's official 2 December announcement offers neobanks and fintechs branded virtual stablecoin cards usable in more than 30 markets, with the business keeping 100% of collected interchange on eligible purchases and Stripe handling KYC, processing, fraud and support, but no published programme or cardholder fee schedule; MoonPay announced on 21 December a competing end-to-end Visa programme for wallets, fintechs, remittance and payroll firms rolling out from January 2027, issued in the US by Lead Bank, with MoonPay taking a share of interchange instead; SpendNode's onchain measurement for the week ending 27 December puts measured spend across 14 programmes at $110.44 million, with KAST settlement of $33.49 million just ahead of ether.fi's $33.04 million and RedotPay account funding of $110.14 million shown separately as a top-up proxy, not spend; and RedotPay's 22 December announcement says its UAE entity received VARA in-principle approval for broker-dealer and lending/borrowing licences, explicitly not a licence and not yet operating in or from Dubai.",
      zh: "2026 年 12 月 29 日核查：Stripe 12 月 2 日官方公告向 neobank 与金融科技公司提供品牌虚拟稳定币卡，可在 30 多个市场使用，商家保留合资格消费的 100% 已收交换费，Stripe 负责 KYC、处理、欺诈与客服，但未公布项目或持卡人费率表；MoonPay 12 月 21 日宣布竞争性的端到端 Visa 项目，面向钱包、金融科技、汇款与薪资平台，2027 年 1 月起上线，美国由 Lead Bank 发行，MoonPay 改为分成交换费；SpendNode 对截至 12 月 27 日一周的链上测算显示，14 个项目的可测消费为 1.1044 亿美元，KAST 结算 3,349 万美元、略超 ether.fi 的 3,304 万美元，RedotPay 账户入金 1.1014 亿美元单列为充值代理指标、不是消费；RedotPay 12 月 22 日公告称其阿联酋实体获 VARA 针对经纪交易与借贷牌照的原则批准，并明示这不是牌照、尚未在迪拜或从迪拜运营。",
    },
    tldr: {
      en: "The card you hold is increasingly a brand skin over someone else's issuing stack. Stripe (2 December) and MoonPay (21 December) both now sell the whole programme — issuer bank, KYC, processing, fraud, disputes — to any wallet or fintech that wants its logo on a stablecoin card, differing mainly in who keeps the interchange: Stripe passes 100% of collected interchange on eligible purchases to the business, MoonPay takes a share. That economics is what funds headline cashback, and neither announcement publishes what the end cardholder will pay, so eligibility and fees remain per-programme and unconfirmed until each partner launches. Meanwhile SpendNode's week ending 27 December shows real usage concentrating at the top — KAST $33.49M of settlement edging ether.fi's $33.04M, RedotPay funding $110.14M as a separate proxy — and RedotPay's Dubai news is an in-principle approval, not a licence. For holders the 2027 skill is reading past the logo: who issues, who holds the balance, who keeps the interchange, and which licence actually exists today.",
      zh: "你手里的卡，越来越只是别人发卡基础设施上的一层品牌皮肤。Stripe（12 月 2 日）与 MoonPay（12 月 21 日）如今都向任何想把 logo 印上稳定币卡的钱包或金融科技公司出售整套项目——发卡行、KYC、处理、欺诈、争议——主要差别在谁保留交换费：Stripe 把合资格消费的 100% 已收交换费给商家，MoonPay 则分一杯羹。这套经济模型正是头条返现的资金来源，而两份公告都没公布最终持卡人要付多少，所以资格与费率仍逐项目而定、在各合作方上线前属未确认。与此同时，SpendNode 截至 12 月 27 日一周的数据显示真实使用向头部集中——KAST 结算 3,349 万美元、略超 ether.fi 的 3,304 万美元，RedotPay 入金 1.1014 亿美元为单列代理指标——而 RedotPay 的迪拜消息只是原则批准、不是牌照。对持卡人而言，2027 年的技能是看穿 logo：谁发行、谁持有余额、谁保留交换费、今天实际存在的是哪张牌照。",
    },
    relatedCards: [
      "kast-card",
      "etherfi-cash",
      "redotpay",
      "plasma-one",
    ],
    sections: [
      {
        heading: {
          en: "Why everyone suddenly wants to run other people's cards",
          zh: "为什么所有人突然都想替别人运营卡项目",
        },
        paragraphs: {
          en: [
            "Visa's fiscal fourth-quarter 2026 earnings call on 27 October 2026 put numbers on the shift: more than 225 stablecoin-linked card programmes, up over 70% year over year, with volume up more than 150% across about 5 million cards in more than 50 countries, and a stablecoin settlement run rate above $25 billion annualised. Those figures come from Visa's own call as reported by multiple outlets, and the settlement figure is a run rate, not a settled total. Even discounted, they explain December's two infrastructure launches: when hundreds of brands want a card and few can run one, selling the programme itself becomes the business.",
            "Running a card programme means an issuing bank or e-money licence in each market, KYC and sanctions screening, authorisation processing, fraud scoring, dispute handling, cardholder support and network compliance. That fixed cost is why smaller crypto cards kept dying or migrating issuers through 2026, as our recent shutdown and migration coverage documented. A managed programme converts that fixed cost into a revenue share, which is precisely the trade Stripe and MoonPay are now offering — and it changes what a cardholder should check, because the brand taking your deposit may operate almost none of the stack underneath.",
          ],
          zh: [
            "Visa 2026 财年第四季度财报电话会（2026 年 10 月 27 日）给这场转变标了数字：稳定币关联卡项目超过 225 个、同比增长 70% 以上，约 500 万张卡、覆盖 50 多国，交易量增长 150% 以上，稳定币结算年化运行率超过 250 亿美元。这些数字来自 Visa 自己的电话会、多家媒体转述，且结算数字是运行率、不是已结算总额。即便打折看，它们也解释了 12 月的两个基础设施发布：当数百个品牌都想要一张卡、却很少有谁运营得起时，出售项目本身就成了生意。",
            "运营一个卡项目意味着每个市场的发卡行或电子货币牌照、KYC 与制裁筛查、授权处理、欺诈评分、争议处理、持卡人客服与卡组织合规。这笔固定成本正是 2026 年小加密卡不断关停或迁移发卡方的原因，我们近期的关停与迁移报道已逐一记录。托管项目把这笔固定成本换成收入分成，这正是 Stripe 与 MoonPay 现在提供的交易——它也改变了持卡人该查的东西，因为收你存款的品牌可能几乎不运营底下任何一层。",
          ],
        },
      },
      {
        heading: {
          en: "Stripe: 100% of interchange to the business, no public fee schedule",
          zh: "Stripe：交换费 100% 给商家，未公布费率表",
        },
        paragraphs: {
          en: [
            "Stripe's official blog post of 2 December 2026, re-read on 29 December, introduces a managed stablecoin card programme: businesses offer branded virtual cards linked to customers' stablecoin balances, customers in more than 30 markets can use them for everyday purchases including Apple Pay and Google Pay, funds convert to fiat automatically at purchase, and the business earns 100% of collected interchange revenue on eligible purchases. Stripe provides prebuilt components for identity verification, card access, transaction history and balances, runs its own KYC process, and handles card creation and processing on Stripe Issuing — which Stripe says has issued more than 400 million cards — plus Radar fraud scoring and managed cardholder support for frozen or lost cards, complaints and disputes. Named early users are Artisan Cash, a neobank, and Contra, a freelance platform adding cards so freelancers can spend earnings.",
            "What the announcement does not publish decides what it means for you. There is no programme pricing for businesses, no cardholder fee schedule, no market list behind the 'more than 30 markets' line, and no supported-stablecoin list in the post; access is through contacting Stripe's team. Secondary reporting on Stripe's documentation describes public-preview status and cardholder issuance in more than 60 countries approved programme by programme, which is a different number from the blog's 30-plus usage markets — issuance eligibility and acceptance are not the same thing, and neither figure tells a mainland China resident whether a future partner card will accept their documents. Treat any specific country, fee or cashback claim for a Stripe-run card as unconfirmed until that partner publishes its own terms; the interchange pass-through funds the partner's economics, it does not guarantee the cardholder sees any of it.",
          ],
          zh: [
            "Stripe 2026 年 12 月 2 日的官方博客（12 月 29 日复读）推出托管稳定币卡项目：商家提供与客户稳定币余额挂钩的品牌虚拟卡，30 多个市场的客户可用于日常消费、含 Apple Pay 与 Google Pay，资金在消费时自动换成法币，商家赚取合资格消费 100% 的已收交换费。Stripe 提供身份验证、卡片访问、交易记录与余额的预制组件，运行自己的 KYC 流程，并在 Stripe Issuing 上处理发卡与交易——Stripe 称其已发行超过 4 亿张卡——另加 Radar 欺诈评分与针对冻结/丢失卡、投诉与争议的托管客服。点名的早期用户是 neobank Artisan Cash 与自由职业平台 Contra，后者加卡是让自由职业者花掉收入。",
            "公告没公布的东西，决定它对你的意义。没有面向商家的项目定价、没有持卡人费率表、没有「30 多个市场」背后的名单、博文里也没有支持的稳定币清单；接入要联系 Stripe 团队。关于 Stripe 文档的二手报道称其为公开预览状态、持卡人可在 60 多国发行且逐项目批准，这与博文的 30 多个使用市场是两个数字——发行资格与受理不是一回事，两个数字也都不能告诉中国大陆居民未来的合作方卡是否接受其证件。在合作方公布自己的条款前，任何关于 Stripe 运营卡的具体国家、费率或返现说法都属未确认；交换费全额转交资助的是合作方的经济模型，不保证持卡人能分到一分。",
          ],
        },
      },
      {
        heading: {
          en: "MoonPay: same end-to-end pitch, but it keeps a share",
          zh: "MoonPay：同样的端到端方案，但它要分成交换费",
        },
        paragraphs: {
          en: [
            "Nineteen days later, on 21 December 2026, MoonPay announced MoonPay Cards, a business-to-business stablecoin Visa debit programme rolling out from January 2027 for crypto wallets, fintechs, remittance companies and payroll platforms. Multiple reports of the announcement and of MoonPay's card-services lead describe the same shape as Stripe's offer with one economic difference: Lead Bank issues the cards in the United States, MoonPay manages programmes end to end — contracting, partner-bank approvals, fraud monitoring, disputes and escalations — partners provide first-line support, and MoonPay earns a share of interchange rather than passing through all of it. Launch partners named are Flutterwave with technology partner Nuvion, corporate expense platform Mesh Payments, and SquareFi, with more businesses waitlisted through 2027.",
            "The product details reported so far: virtual and physical Visa cards with Apple Pay and Google Pay, initial stablecoins USDC, USDT and PYUSD on Solana and EVM networks, and two funding models — a MoonPay-managed topped-up balance or spending directly from the user's own wallet. Eligibility depends on where the user lives and on identity and financial-crime checks; the programme is open to eligible US businesses that can offer US-issued cards to users in select international markets, with EU issuance planned but undated. No partner fee schedule was published, so what a cardholder pays — issuance, FX, top-up, ATM — is unconfirmed for every future MoonPay-run card, and mainland China eligibility is likewise unconfirmed; this is infrastructure sold to businesses, not a consumer card you can apply for today. MoonPay's own disclosure that digital assets are not deposits and are not FDIC insured is worth keeping attached to any partner marketing that follows.",
          ],
          zh: [
            "19 天后，2026 年 12 月 21 日，MoonPay 宣布 MoonPay Cards：面向加密钱包、金融科技、汇款公司与薪资平台的 B2B 稳定币 Visa 借记卡项目，2027 年 1 月起上线。多家对公告及 MoonPay 卡业务负责人的报道描述了与 Stripe 相同的形态，只有一个经济差别：美国由 Lead Bank 发行，MoonPay 端到端管理项目——签约、合作银行批准、欺诈监控、争议与升级——合作方提供一线客服，而 MoonPay 分成交换费、不是全额转交。点名的首批合作方是 Flutterwave 与其技术伙伴 Nuvion、企业支出平台 Mesh Payments 与 SquareFi，更多商家在 2027 年的候补名单上。",
            "目前报道的产品细节：虚拟与实体 Visa 卡、支持 Apple Pay 与 Google Pay，首批稳定币为 Solana 与 EVM 网络上的 USDC、USDT 与 PYUSD，两种资金模式——MoonPay 管理的充值余额，或直接从用户自己的钱包消费。资格取决于用户居住地及身份与金融犯罪审查；项目面向合资格的美国企业，它们可向选定国际市场的用户提供美国发行的卡，欧盟发行在计划中但无日期。没有公布合作方费率表，因此持卡人要付多少——开卡、汇兑、充值、ATM——对每张未来的 MoonPay 运营卡都属未确认，中国大陆资格同样未确认；这是卖给企业的基础设施，不是你今天能申请的个人卡。MoonPay 自己披露的「数字资产不是存款、不受 FDIC 保险」值得贴在后续任何合作方营销旁边。",
          ],
        },
      },
      {
        heading: {
          en: "The volume check: KAST edges ether.fi, RedotPay funding is not spend",
          zh: "交易量核查：KAST 略超 ether.fi，RedotPay 入金不是消费",
        },
        paragraphs: {
          en: [
            "Infrastructure pitches are claims about the future; SpendNode's onchain measurement for the week of 21 to 27 December 2026, published 28 December and re-read on 29 December, is a check on the present. It tracked $110.44 million of measured spend and settlement across 14 programmes, up 11.2% for the 13 returning programmes, plus $110.14 million of RedotPay account funding shown separately. KAST took first place with $33,491,002 of settlement-based spend, up 40.1%, ending a 12-week run at the top for ether.fi, which recorded $33,040,921 across 454,660 payments — a margin of only $450,080. Karta was third at $13.78 million, then Plasma One at $10.23 million across 14,440 wallets and Wirex One at $8.90 million; Ethena Pay entered the ranking eighth at $1.64 million of gross authorisation-time wallet debits.",
            "Read the methodology before quoting the ranking. KAST's figure is seven issuer settlements, averaging $4.78 million, with several days of purchases potentially bundled into one transfer, so it cannot show how much was Christmas shopping; ether.fi's is payment-level, with the average payment falling from $80.05 to $72.67. Ethena Pay's debits are counted at authorisation, so reversals can leave it above what merchants received. And RedotPay's $110.14 million is observed top-ups across nine chains — 153,908 deposits, average up from $618 to $716, with Tron carrying $54.93 million of it — explicitly a funding proxy excluded from the spend ranking: money entering accounts is not money spent. The honest conclusion is concentration, not a coronation: the top two measured programmes are roughly 60% of measured spend, and the largest funding flow sits outside the spend table entirely, which is exactly why programme-level economics, not brand counts, will decide which cards survive 2027.",
          ],
          zh: [
            "基础设施方案是对未来的宣称；SpendNode 对 2026 年 12 月 21 至 27 日一周的链上测算（12 月 28 日发布、29 日复读）是对当下的核查。它追踪到 14 个项目共 1.1044 亿美元可测消费与结算，13 个延续项目增长 11.2%，另有单列的 RedotPay 账户入金 1.1014 亿美元。KAST 以 33,491,002 美元的结算型消费居首、增长 40.1%，终结 ether.fi 连续 12 周的第一，后者录得 33,040,921 美元、454,660 笔支付——差距只有 450,080 美元。Karta 以 1,378 万美元第三，其后 Plasma One 1,023 万美元、14,440 个钱包，Wirex One 890 万美元；Ethena Pay 以 164 万美元的授权时钱包扣款总额新进榜单第八。",
            "引用排名前先读方法。KAST 的数字是 7 笔发卡方结算、平均 478 万美元，多日消费可能打包在一笔转账里，因此看不出多少是圣诞购物；ether.fi 是支付级数据，平均每笔从 80.05 美元降至 72.67 美元。Ethena Pay 的扣款在授权时计数，冲正会让它高于商家实际收到的金额。而 RedotPay 的 1.1014 亿美元是九条链上观测到的充值——153,908 笔入金，平均从 618 美元升至 716 美元，其中 Tron 承载 5,493 万美元——明确是被排除在消费排名外的入金代理指标：进账户的钱不是花掉的钱。诚实的结论是集中、不是加冕：前两名可测项目约占可测消费的 60%，而最大的入金流完全在消费表之外，这正是为什么项目级经济模型、而非品牌数量，将决定哪些卡活过 2027 年。",
          ],
        },
      },
      {
        heading: {
          en: "Licences and local rails: an IPA is not a licence, a peso rail is not a fee table",
          zh: "牌照与本地通道：原则批准不是牌照，比索通道不是费率表",
        },
        paragraphs: {
          en: [
            "Two RedotPay items from the same week show the other two ways card brands grow. On 22 December 2026 RedotPay announced that RedotX Oasis FZE, a group entity, received In-Principle Approval from Dubai's Virtual Assets Regulatory Authority relating to licence applications for broker-dealer services and lending and borrowing services. RedotPay's own disclaimer, in the announcement, is unambiguous: in-principle approval is not a licence, and the entity does not yet offer services in or from Dubai; the approval lets it continue through VARA's process toward full VASP licences, with no timeline given. Any headline calling this a Dubai licence or a UAE card launch overstates it, and it changes nothing about current eligibility — RedotPay's official unsupported-countries list, checked earlier this month, still names mainland China, so mainland residents cannot complete KYC or use the service.",
            "Separately, on 21 December RedotPay announced local Argentine peso bank transfers to buy crypto in-app, and its 16 December Latin America post describes building on local rails — SPEI in Mexico, Bre-B in Colombia, local bank transfer in Argentina, scan-to-pay QR in Argentina, Bolivia and Peru. No ARS fee schedule, limits or settlement times were published in the announcement, so the cost of the peso on-ramp is unconfirmed until checked in-app. The same pattern appeared at ether.fi on 23 December: ZCHF deposits from Ethereum and Base via rhino.fi bridging, pairing with 0% FX markup on Swiss-franc-billed purchases live since 16 November, while the exact bridging fee and minimum for the new routes had not yet appeared in the help-centre table — check the deposit screen before sending. Local rails and local licences are real moats, but each announcement still has to be read for what is live, what is conditional, and what is merely priced later.",
          ],
          zh: [
            "同一周的两条 RedotPay 消息展示了卡品牌增长的另外两条路。2026 年 12 月 22 日，RedotPay 宣布集团实体 RedotX Oasis FZE 获迪拜虚拟资产监管局（VARA）的原则批准，涉及其经纪交易服务与借贷服务的牌照申请。公告中 RedotPay 自己的免责声明毫不含糊：原则批准不是牌照，该实体尚未在迪拜或从迪拜提供服务；批准只是让它继续走 VARA 流程、朝完整 VASP 牌照前进，且未给出时间表。任何称之为迪拜牌照或阿联酋发卡上线的标题都夸大了它，它也不改变当前资格——RedotPay 官方不支持地区名单（本月早些时候核查）仍点名中国大陆，大陆居民无法完成 KYC 或使用服务。",
            "另外，12 月 21 日 RedotPay 宣布阿根廷比索本地银行转账在 App 内买加密资产，其 12 月 16 日的拉美博文描述了建在本地通道之上的布局——墨西哥 SPEI、哥伦比亚 Bre-B、阿根廷本地银行转账，阿根廷、玻利维亚与秘鲁的扫码支付。公告未公布比索通道的费率表、限额或结算时间，因此其成本在 App 内核查前属未确认。同样的模式 12 月 23 日出现在 ether.fi：经 rhino.fi 跨链从以太坊与 Base 存入 ZCHF，配合 11 月 16 日起生效的瑞郎账单消费 0% 汇兑加价，而新通道的确切跨链费与最低额尚未出现在帮助中心表格中——发送前先看存款界面。本地通道与本地牌照是真护城河，但每份公告仍要分清什么已上线、什么有条件、什么只是日后定价。",
          ],
        },
      },
      {
        heading: {
          en: "What to check before your next card, whoever's logo is on it",
          zh: "下一张卡之前查什么，不管上面是谁的 logo",
        },
        paragraphs: {
          en: [
            "The practical consequence of managed issuing is that two cards with different brands can share an issuer, a KYC vendor and a dispute queue, while two cards from the same brand in different countries can sit on entirely different stacks. Before funding any 2027 launch — Stripe-run, MoonPay-run or otherwise — identify five things from dated official terms, not launch posts: the issuing bank or e-money institution and its regulator; who holds your balance between top-up and purchase, and whether it is segregated; the full fee schedule including FX markup over which reference rate, top-up and ATM fees; the residence and document list that decides your eligibility, stated for your country rather than a market count; and the wind-down terms if the brand or the programme manager exits, including how balances are returned and over what period.",
            "Keep the risk frame attached. Prepaid and debit crypto cards are not bank deposits, balances are generally not deposit-insured, programmes can be frozen or terminated by an issuer or manager you have never heard of, interchange-funded cashback can be cut when economics change, and fees and eligibility change with little notice. Hold working balances sized so a frozen programme is an inconvenience, keep a second card on different infrastructure, and never use borrowed identities, fabricated address proof or other people's documents to pass KYC or regional checks — if a programme does not support your residence, it is not available to you, and infrastructure announcements do not change that until a partner publishes terms naming your country.",
          ],
          zh: [
            "托管发卡的实际后果是：两个不同品牌的卡可以共享同一发卡行、同一 KYC 供应商与同一争议队列，而同一品牌在不同国家的两张卡可以坐在完全不同的基础设施上。在给任何 2027 年新卡充值前——无论 Stripe 运营、MoonPay 运营还是其他——从带日期的官方条款而非上线帖中确认五件事：发卡银行或电子货币机构及其监管者；充值与消费之间谁持有你的余额、是否隔离；完整费率表，包括汇兑加价相对于哪个参考汇率、充值与 ATM 费；决定你资格的居住地与证件名单，要针对你的国家而非市场计数；以及品牌或项目管理方退出时的收尾条款，包括余额如何退还、多久退还。",
            "把风险框架贴牢。预付与借记加密卡不是银行存款，余额通常不受存款保险，项目可能被你从未听说过的发卡方或管理方冻结或终止，交换费资助的返现会在经济模型变化时被削减，费率与资格也可能在很少通知下改变。周转余额保持在项目冻结只是麻烦的规模，另备一张不同基础设施的第二张卡，绝不用借用身份、伪造住址证明或他人证件通过 KYC 或地区审查——项目不支持你的居住地，就是对你不可用，基础设施公告在合作方公布点名你国家的条款前改变不了这一点。",
          ],
        },
        bullets: {
          en: [
            "Stripe (official, 2 Dec 2026): branded virtual stablecoin cards, usable in 30+ markets incl. Apple/Google Pay, business keeps 100% of collected interchange on eligible purchases, Stripe runs KYC/processing/fraud/support; programme pricing, cardholder fees, market list and stablecoin list unpublished — per-partner terms unconfirmed.",
            "MoonPay Cards (announced 21 Dec 2026, rollout from Jan 2027): B2B Visa debit for wallets/fintechs/remittance/payroll, US issuer Lead Bank, MoonPay manages end to end and takes a share of interchange; USDC/USDT/PYUSD, virtual + physical; partner fees and mainland-China eligibility unconfirmed, not a consumer application route today.",
            "SpendNode week ending 27 Dec 2026: measured spend $110.44M across 14 programmes; KAST settlement $33,491,002 (+40.1%, seven settlements) just ahead of ether.fi $33,040,921 (454,660 payments); RedotPay funding $110.14M is a top-up proxy, excluded from spend — do not quote it as card spend.",
            "RedotPay Dubai (22 Dec 2026): VARA in-principle approval for broker-dealer and lending/borrowing licence applications — explicitly not a licence, not yet operating in/from Dubai, no timeline; mainland China remains on RedotPay's official unsupported list.",
            "Local rails without price tags: RedotPay ARS bank transfers (21 Dec) publish no fees/limits; ether.fi ZCHF deposits from Ethereum/Base via rhino.fi (23 Dec) pair with 0% CHF FX markup since 16 Nov, bridging fee/minimum for new routes not yet in the help-centre table — verify in-app before sending.",
          ],
          zh: [
            "Stripe（官方，2026 年 12 月 2 日）：品牌虚拟稳定币卡，可在 30 多个市场使用、含 Apple/Google Pay，商家保留合资格消费 100% 已收交换费，Stripe 负责 KYC/处理/欺诈/客服；项目定价、持卡人费率、市场名单与稳定币名单未公布——各合作方条款未确认。",
            "MoonPay Cards（2026 年 12 月 21 日宣布，2027 年 1 月起上线）：面向钱包/金融科技/汇款/薪资的 B2B Visa 借记卡，美国发卡行 Lead Bank，MoonPay 端到端管理并分成交换费；USDC/USDT/PYUSD，虚拟+实体；合作方费率与中国大陆资格未确认，今天不是个人申请通道。",
            "SpendNode 截至 2026 年 12 月 27 日一周：14 个项目可测消费 1.1044 亿美元；KAST 结算 33,491,002 美元（+40.1%，7 笔结算）略超 ether.fi 的 33,040,921 美元（454,660 笔支付）；RedotPay 入金 1.1014 亿美元是充值代理指标、已排除在消费外——不要把它引作卡消费。",
            "RedotPay 迪拜（2026 年 12 月 22 日）：VARA 针对经纪交易与借贷牌照申请的原则批准——明示不是牌照、尚未在迪拜或从迪拜运营、无时间表；中国大陆仍在 RedotPay 官方不支持名单上。",
            "没有价签的本地通道：RedotPay 阿根廷比索银行转账（12 月 21 日）未公布费率/限额；ether.fi 经 rhino.fi 从以太坊/Base 存 ZCHF（12 月 23 日）配合 11 月 16 日起的瑞郎 0% 汇兑加价，新通道跨链费/最低额尚未进帮助中心表格——发送前在 App 内核实。",
          ],
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can I apply for a Stripe or MoonPay stablecoin card directly?",
          zh: "我能直接申请 Stripe 或 MoonPay 的稳定币卡吗？",
        },
        a: {
          en: "No, not on the announcements checked on 29 December 2026. Both are business-to-business programmes: Stripe sells managed issuing to neobanks and fintechs, MoonPay manages Visa programmes for wallets, fintechs, remittance and payroll firms from January 2027. You would apply to a partner brand when it launches, under that partner's published eligibility, KYC and fee terms — none of which exist yet for future partners, so country eligibility including mainland China is unconfirmed.",
          zh: "不能，按 2026 年 12 月 29 日核查的公告不能。两者都是 B2B 项目：Stripe 向 neobank 与金融科技公司出售托管发卡，MoonPay 自 2027 年 1 月起为钱包、金融科技、汇款与薪资公司管理 Visa 项目。你将来是向合作品牌申请、按该合作方公布的资格、KYC 与费率条款——这些对未来合作方尚不存在，因此包括中国大陆在内的国家资格属未确认。",
        },
      },
      {
        q: {
          en: "If Stripe gives businesses 100% of interchange, does that mean free cards and high cashback?",
          zh: "Stripe 把交换费 100% 给商家，意味着免年费和高返现吗？",
        },
        a: {
          en: "Not necessarily. Interchange is the merchant-side fee paid to the issuer on each purchase; passing 100% of collected interchange on eligible purchases to the business funds that business's economics, but Stripe published no programme pricing and no cardholder fee schedule on 2 December 2026, and the partner decides how much becomes cashback versus margin, FX markup or other fees. MoonPay's model, taking a share of interchange, leaves the partner less. Judge each launched card on its own dated fee table, not on the infrastructure announcement.",
          zh: "不必然。交换费是商家侧在每笔消费中付给发卡方的费用；把合资格消费的 100% 已收交换费转交商家，资助的是该商家的经济模型，但 Stripe 2026 年 12 月 2 日未公布项目定价与持卡人费率表，多少变成返现、多少变成利润、汇兑加价或其他费用由合作方决定。MoonPay 分成交换费的模式留给合作方的更少。按每张已上线卡自己的带日期费率表判断，不要按基础设施公告判断。",
        },
      },
      {
        q: {
          en: "Is KAST now bigger than ether.fi, and is RedotPay bigger than both?",
          zh: "KAST 现在比 ether.fi 大了吗？RedotPay 比两者都大吗？",
        },
        a: {
          en: "On SpendNode's measurement for the week ending 27 December 2026, KAST's settlement-based spend of $33,491,002 edged ether.fi's measured $33,040,921 by $450,080, ending ether.fi's 12-week run — but KAST's figure is seven bundled issuer settlements while ether.fi's is 454,660 individual payments, so one week and different measurement stages do not settle the question. RedotPay's $110.14 million that week was account funding across nine chains, a top-up proxy SpendNode explicitly excludes from spend; it shows money entering RedotPay accounts, not card purchases, and must not be compared with spend figures.",
          zh: "按 SpendNode 对截至 2026 年 12 月 27 日一周的测算，KAST 结算型消费 33,491,002 美元以 450,080 美元之差略超 ether.fi 可测的 33,040,921 美元，终结 ether.fi 连续 12 周第一——但 KAST 的数字是 7 笔打包的发卡方结算，ether.fi 是 454,660 笔单笔支付，一周与不同测算阶段定不了这个问题。RedotPay 当周 1.1014 亿美元是九条链上的账户入金，是 SpendNode 明示排除在消费外的充值代理指标；它显示钱进入 RedotPay 账户，不是卡消费，不得与消费数字比较。",
        },
      },
    ],
  },
  {
    slug: "who-touches-the-money-crypto-cards-december-2026-metaplanet-panews-wield",
    category: "market-news",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    readMinutes: 9,
    title: {
      en: "Who Touches the Money Decides the Risk: Metaplanet's Japan Card Splits Issuer, Rewards and Exchange, a PANews Legal Analysis Maps the 'Second Clearing' Trap for U-Card Platforms, and Wield's Wirex Card Tests Self-Custody Spending",
      zh: "谁碰钱，谁担风险：Metaplanet 日本卡把发卡、奖励与交易所拆开，PANews 法律分析拆解 U 卡平台的「二清」陷阱，Wield 的 Wirex 卡闭测自托管消费",
    },
    description: {
      en: "Checked on 30 December 2026: Metaplanet opened pre-registration on 29 December for a planned Nudge-issued Visa credit card for Japan residents aged 18 and over, funding Bitcoin rewards in yen while an unnamed registered crypto exchange will distribute the Bitcoin, with repayment by bank debit, Seven Bank ATM, bank transfer or the yen stablecoin JPYC; the reward rate, annual fee, caps, excluded transactions and formal application date are all unannounced. The same day, PANews published a lawyer's analysis arguing that for crypto U-card and VCC platforms the decisive legal question in China is not the Visa or Mastercard clearing downstream but whether the platform itself pools user funds upstream — the so-called second-clearing problem. And Wirex-powered Wield Card remains in closed beta spending from a self-custodial portfolio, with regions, fees and a public launch date undisclosed. Three different answers to one question: who actually holds and moves your money?",
      zh: "2026 年 12 月 30 日核查：Metaplanet 12 月 29 日为计划中的 Nudge 发行 Visa 信用卡开放预注册，面向 18 岁以上日本居民，奖励由 Metaplanet 以日元出资、由一家尚未点名的注册加密资产交易所发放比特币，还款可用银行自动扣款、Seven Bank ATM、银行转账或日元稳定币 JPYC；奖励率、年费、上限、排除类目与正式申请日期均未公布。同日，PANews 发表律师分析指出，对加密 U 卡与 VCC 平台而言，中国法律下决定性的问题不在下游 Visa 或 Mastercard 清算，而在平台自己是否在上游归集用户资金——即所谓「二清」问题。而 Wirex 支撑的 Wield Card 仍在闭测、从自托管组合消费，地区、费率与公开上线日期均未披露。三种答案，回答同一个问题：到底谁持有并移动你的钱？",
    },
    tldr: {
      en: "December's card news keeps returning to fund-flow architecture. Metaplanet's planned Japan card deliberately separates roles: Nudge issues the credit card, Metaplanet funds rewards in yen, a registered exchange (unnamed) delivers Bitcoin, and JPYC is only a repayment rail — neither Metaplanet nor Nudge will buy, sell or hold crypto for customers, and pre-registration guarantees neither a card nor a rate. A PANews legal analysis published 29 December makes the mirror-image point for U-card platforms serving mainland users: downstream clearing by Visa/Mastercard and settlement by a licensed issuer do not cure an upstream model where the platform itself receives USDT, converts it, pools dollars and instructs the issuer by API — that pooling is where a payment-settlement charge would focus, and overseas licences plus licensed partners do not by themselves authorise serving mainland residents. Wield Card, powered by Wirex and in closed beta, tests the third architecture: spend from a self-custodial portfolio without first loading a card balance, but with no published regions, fees or launch date. For holders, the due-diligence question for 2027 is not the cashback headline; it is tracing every hop your money makes and asking which licensed entity, if any, stands at each hop.",
      zh: "12 月的卡新闻不断回到资金流架构。Metaplanet 计划中的日本卡刻意拆分角色：Nudge 发行信用卡，Metaplanet 以日元出资奖励，一家注册交易所（未点名）发放比特币，JPYC 只是还款通道——Metaplanet 与 Nudge 都不会为客户买卖或持有加密资产，预注册也不保证发卡或奖励率。PANews 12 月 29 日发表的法律分析对服务大陆用户的 U 卡平台提出镜像观点：下游 Visa/Mastercard 清算与持牌发卡方结算，治不好上游模式——平台自己接收 USDT、兑换、归集美元、再用 API 指令发卡方充值——这种归集正是支付结算类指控会聚焦之处，海外牌照加持牌伙伴本身也不构成向大陆居民提供服务的授权。Wirex 支撑、闭测中的 Wield Card 测试第三种架构：不先给卡充值、直接从自托管组合消费，但地区、费率与上线日期均未公布。对持卡人而言，2027 年的尽调问题不是返现头条，而是追踪你的钱走的每一跳，并问每一跳站着哪家持牌机构——如果有的话。",
    },
    relatedCards: [
      "wirex-one",
      "metamask-card",
      "redotpay",
    ],
    sections: [
      {
        heading: {
          en: "Metaplanet Card: a credit card first, Bitcoin only at the edges",
          zh: "Metaplanet 卡：先是信用卡，比特币只在边缘",
        },
        paragraphs: {
          en: [
            "On 29 December 2026 Metaplanet, the Tokyo-listed Bitcoin treasury company (3350), announced agreements to invest in Japanese card issuer Nudge through its wholly owned subsidiary Metaplanet Ventures, a memorandum of understanding on a capital and business alliance, and pre-registration for the planned METAPLANET Card. As reported consistently from the company's notices on 30 December, Nudge will issue the card under the planned Visa brand, applications will run through a dedicated smartphone app after credit review, and eligibility is framed for residents of Japan aged 18 and over. This is a credit card in the ordinary Japanese sense — spend now, repay monthly — not a prepaid U-card loaded with stablecoins, and that distinction drives everything else in the design.",
            "The crypto parts are deliberately pushed to the edges. Metaplanet will fund the rewards in Japanese yen; a registered crypto asset exchange service provider in Japan, not yet named, will distribute Bitcoin to cardholders, who are expected to need an account with that exchange and to pass its screening. Neither Metaplanet nor Nudge is registered as a crypto exchange in Japan, and the announcement states neither will buy, sell or hold crypto for customers. Repayment can be by monthly automatic bank withdrawal, bank transfer, Seven Bank ATMs, or on-demand repayment in JPYC, the yen-pegged stablecoin — a rail Nudge has accepted since October 2025, before launching a Web3 wallet-linked stablecoin-rewards card in November 2025. In other words, yen in, yen-funded rewards, Bitcoin delivered by the licensed exchange, stablecoin accepted only to settle the bill.",
          ],
          zh: [
            "2026 年 12 月 29 日，东京上市的比特币财库公司 Metaplanet（3350）宣布通过全资子公司 Metaplanet Ventures 投资日本发卡机构 Nudge 的协议、资本与业务联盟备忘录，并为计划中的 METAPLANET Card 开放预注册。据 12 月 30 日对公司公告的一致转述，Nudge 将以计划中的 Visa 品牌发行该卡，申请经专用手机 App、在信用审查后进行，资格面向 18 岁以上日本居民。这是普通日本意义上的信用卡——先消费、月还款——不是用稳定币充值的预付 U 卡，这一区别决定了设计的一切其他部分。",
            "加密部分被刻意推到边缘。Metaplanet 以日元出资奖励；一家尚未点名的日本注册加密资产交易所将向持卡人发放比特币，持卡人预计需在该交易所开户并通过其审查。Metaplanet 与 Nudge 都不是日本注册加密交易所，公告称两者都不会为客户买卖或持有加密资产。还款可用每月银行自动扣款、银行转账、Seven Bank ATM，或用日元锚定稳定币 JPYC 随时还款——Nudge 自 2025 年 10 月起接受这一通道，其后于 2025 年 11 月推出与 Web3 钱包挂钩的稳定币奖励卡。换言之：日元进、日元出资奖励、比特币由持牌交易所发放、稳定币只用于结清账单。",
          ],
        },
      },
      {
        heading: {
          en: "What Metaplanet has not announced is the product",
          zh: "Metaplanet 没公布的，才是产品本身",
        },
        paragraphs: {
          en: [
            "Every number a cardholder would price is still missing. As of 30 December 2026 the reward rate, any cap, excluded transaction categories, the annual fee, credit limits, the partner exchange's identity and the formal application start date are all unannounced; pre-registration does not guarantee issuance or any particular rate, and the sign-up page reportedly warns the rate could later be cut or rewards ended. Context cuts both ways: reporting on the announcement notes Metaplanet floated roughly 1.6% Bitcoin rewards for a shareholder-only card starting in summer in a March post, and that the December notice drops the rate, the date and the shareholder restriction altogether — so quoting 1.6% today would be quoting a superseded idea, not a term. Nudge's existing HashPort card reportedly returns 0.3% in JPYC, which shows how far a sustainable rate can sit from a teaser.",
            "Eligibility is equally concrete: Japan residents aged 18 and over, credit approval by Nudge, and likely an account at the unnamed exchange. Nothing in the announcement opens the card to mainland China residents or to non-residents, and there is no virtual-card or stablecoin top-up route to evaluate — fees, FX and limits for overseas spending are unconfirmed until Nudge publishes card terms. The investment itself is undisclosed in size, the card partnership rests on an MOU rather than a launched programme, and Metaplanet expects only a minor impact on results for the fiscal year ending 31 December 2026. Treat this as a well-structured announcement, not a card you can compare yet: the architecture is the news, the economics do not exist in public.",
          ],
          zh: [
            "持卡人会用来定价的每个数字都还缺席。截至 2026 年 12 月 30 日，奖励率、上限、排除交易类目、年费、信用额度、合作交易所身份与正式申请开始日期均未公布；预注册不保证发卡或任何特定奖励率，注册页据报还提示奖励率日后可能下调或奖励终止。背景信息双向切割：对公告的报道指出，Metaplanet 曾在 3 月的帖子中提出面向股东、夏季开始、约 1.6% 比特币奖励的想法，而 12 月公告把奖励率、日期与股东限制全部拿掉——今天引用 1.6% 是在引用一个已被取代的想法，不是条款。Nudge 现有的 HashPort 卡据报返 0.3% JPYC，显示可持续费率与预告数字可以差多远。",
            "资格同样具体：18 岁以上日本居民、Nudge 信用批准、很可能还需在未点名交易所开户。公告没有任何内容向中国大陆居民或非居民开放该卡，也没有虚拟卡或稳定币充值通道可评估——境外消费的费率、汇兑与限额在 Nudge 公布卡条款前属未确认。投资规模未披露，卡合作建立在备忘录而非已上线项目之上，Metaplanet 预计对截至 2026 年 12 月 31 日财年业绩影响轻微。把这看作结构良好的公告、不是一张可比较的卡：架构是新闻，经济条款尚不存在于公开领域。",
          ],
        },
      },
      {
        heading: {
          en: "The PANews analysis: downstream licences do not cure upstream pooling",
          zh: "PANews 分析：下游牌照治不好上游归集",
        },
        paragraphs: {
          en: [
            "The same day, 29 December 2026, PANews published a legal analysis by lawyer Shao Shiwei's team on U-card and VCC virtual-credit-card platforms facing a payment-settlement illegal-business charge in China. It is a defence-oriented analysis, not a court ruling and not legal advice, and it names no specific case — but its fund-flow anatomy is the clearest public map of where risk sits. For overseas spending, the typical chain runs: user sends USDT to the platform's on-chain address; the platform converts it to dollars through an exchange or OTC channel into its own overseas corporate bank account; the platform instructs the issuer by API to credit a card; then Visa or Mastercard clearing and issuer settlement handle the purchase, and the merchant simply sees a card payment. For domestic spending through a foreign card bound to a wallet, the second conversion is done by the licensed acquirer — again, the merchant sees an ordinary payment.",
            "The analysis argues the exposure is upstream. Clearing is done by Visa or Mastercard and settlement by the issuing institution; neither is the platform. The question is what the platform does before that: if it receives user USDT, converts it, manages balances and controls issuer top-ups by API, it has inserted itself between user and issuer and actually controls the flow of funds without a payment licence — the second-clearing pattern. It distinguishes three architectures: the platform pooling funds in its own bank account and allocating them (the strongest basis for a charge); the platform never touching money, with a licensed virtual-asset provider converting and fiat landing directly in the issuer's system while the platform only provides interface and support (a technology-service argument); and the common grey middle, where the platform receives USDT on-chain because issuers cannot, but fiat moves quickly to the issuer, so how much control, for how long, becomes the factual dispute. Bank records, back-office data and issuer agreements, not marketing pages, would decide which architecture a given platform really runs.",
          ],
          zh: [
            "同日，2026 年 12 月 29 日，PANews 发表邵诗巍律师团队关于加密 U 卡与 VCC 虚拟信用卡平台面临支付结算类非法经营罪指控的法律分析。这是面向辩护的分析，不是法院裁决、也不是法律意见，且未点名具体案件——但其资金流解剖是风险落点最清晰的公开地图。对境外消费，典型链条是：用户把 USDT 发到平台链上地址；平台经交易所或场外渠道换成美元、进入自己境外对公银行账户；平台用 API 指令发卡机构给某张卡充值；然后 Visa 或 Mastercard 清算与发卡机构结算处理消费，商家只看到一笔卡支付。对绑定钱包的外卡境内消费，第二次兑换由持牌收单机构完成——商家同样只看到普通付款。",
            "分析认为风险在上游。清算由 Visa 或 Mastercard 完成、结算由发卡机构完成，两者都不是平台。问题是平台在此之前做了什么：如果它接收用户 USDT、兑换、管理余额、用 API 控制发卡方充值，它就把自己插进用户与发卡方之间、实际控制资金流向却没有支付牌照——即「二清」模式。分析区分三种架构：平台在自己银行账户归集资金并分配（指控基础最强）；平台从不碰钱，由持牌虚拟资产服务商兑换、法币直接进入发卡机构体系，平台只提供界面与客服（技术服务主张）；以及常见的灰色中间型——平台因发卡机构无法链上收款而接收 USDT，但法币很快转入发卡机构，于是控制多少、控制多久成为事实争议。银行流水、后台数据与发卡合作协议——不是营销页——将决定某平台实际运行的是哪种架构。",
          ],
        },
      },
      {
        heading: {
          en: "Overseas licences, amounts and why holders should care about platform architecture",
          zh: "海外牌照、涉案金额，以及持卡人为何该关心平台架构",
        },
        paragraphs: {
          en: [
            "Two further points in the analysis matter beyond courtrooms. First, compliance effort is treated as evidence about intent, not as a permit: an overseas licence such as a US MSB, formal issuer agreements, KYC/AML processes and training may show a founder invested in compliance and misjudged the boundary, which the analysis distinguishes from operating with no licences at all — but it also states the complete compliant path it observes at large licensed issuers is overseas licences plus not serving mainland China users, citing the 2021 ten-ministry notice that overseas virtual-currency exchanges providing services to mainland residents over the internet is illegal financial activity. Many platforms, it says, did the first half and ignored the second. Second, even the amount in dispute is contestable: declined or reversed authorisations, hotel pre-authorisation holds versus settled sums, performance deposits mixed into issuer transfers, flows from before a pooling feature launched, sampling methods, and USDT-versus-dollar conversion rates can each move the total — a reminder that platform order tables are not settled money.",
            "For cardholders the practical translation is not legal strategy; it is counterparty selection. A platform that pools your USDT, converts it in its own accounts and only then credits a card is a custodian of your funds at the exact hop where it may have no licence covering you, and its shutdown, freeze or investigation risk is your balance risk. A structure where a licensed provider converts and the issuer holds the balance, or where you spend from self-custody, removes some hops but adds others — issuer terms, regional eligibility and conversion pricing still decide. What never helps is disguising residence or documents to pass KYC or regional checks: if a programme does not support your residence, it is not available to you, and using borrowed identities or fabricated address proof converts a product limitation into personal legal exposure. Ask instead, in writing, who receives your crypto, who converts it, whose bank account the dollars sit in, who the issuer of record is, and what happens to balances if the platform stops.",
          ],
          zh: [
            "分析中另外两点的影响超出法庭。第一，合规投入被视为关于主观故意的证据、不是许可证：美国 MSB 等海外牌照、正式发卡合作协议、KYC/AML 流程与培训，可能显示创始人投入了合规、误判了边界，分析将其与完全无牌运营区分——但它也指出，其在大持牌发卡方观察到的完整合规路径是海外牌照加不向中国大陆用户提供服务，并引用 2021 年十部委通知：境外虚拟货币交易所通过互联网向境内居民提供服务属于非法金融活动。许多平台做了前半段、忽略了后半段。第二，连涉案金额都可争议：被拒或冲正的授权、酒店预授权冻结额与实际结算额、混入发卡方转账的履约保证金、归集功能上线前的流水、抽样方法、USDT 与美元的折算汇率，每一项都能移动总额——提醒人们平台订单表不是已结算的钱。",
            "对持卡人而言，实际转化不是法律策略，而是对手方选择。一个归集你的 USDT、在自己账户兑换、然后才给卡充值的平台，恰好在它可能没有覆盖你的牌照的那一跳成为你资金的托管者，它的停服、冻结或调查风险就是你的余额风险。由持牌服务商兑换、发卡方持有余额的结构，或从自托管消费，移除了一些跳、也增加了另一些——发卡条款、地区资格与兑换定价仍然决定一切。永远无益的是伪装居住地或证件通过 KYC 或地区审查：项目不支持你的居住地，就是对你不可用，借用身份或伪造住址证明会把产品限制变成个人法律风险。应该改为书面询问：谁接收你的加密资产、谁兑换、美元坐在谁的银行账户、备案发卡方是谁、平台停运时余额怎么办。",
          ],
        },
      },
      {
        heading: {
          en: "Wield Card: the third architecture, still behind a beta gate",
          zh: "Wield Card：第三种架构，仍在闭测门后",
        },
        paragraphs: {
          en: [
            "Wirex-powered Wield Card, covered in trade reporting from 21 December 2026 and still in closed beta with selected testers as of this 30 December check, tests the opposite answer to pooling: spend directly from a self-custodial Wield Money portfolio (formerly Folks Mobile) without first transferring assets into a separate card balance. The programme is reported as Visa-approved, with eligible users spending digital assets at Visa merchants, Wirex providing the payment stack on stablecoin rails through a single integration plus an additional yield source on idle stablecoin balances alongside Wield's own DeFi offering. Wirex's own posts put the waitlist above 30,000 and describe spending portfolio yield while retaining custody of assets; planned phases expand regions gradually before a public launch, with membership plans, referrals, real-world-asset access, lending and an AI assistant mentioned as roadmap items, not live terms.",
            "What is missing is again the price list. Reporting consistently notes Wield did not disclose launch regions, card fees or a public release date; a card tracker summarising its terms says citizens and residents of the US, Canada and Georgia are excluded, with updates also excluding the UK, and that Apple Pay and Google Pay are planned — treat that exclusion list as tracker-reported until Wield publishes eligibility, and mainland China eligibility as unconfirmed and not listed. Yield figures in launch posts are marketing for a DeFi product, not a card term, and carry smart-contract and market risk separate from card spending. Self-custody removes the pooled-balance hop, but it does not remove the issuer, the conversion at authorisation, or regional licensing: someone still issues the Visa credential, converts at a rate, and decides which residents may hold it. Until regions, fees, FX markup, limits and the issuer of record are published, Wield belongs on a watchlist, not in a wallet.",
          ],
          zh: [
            "Wirex 支撑的 Wield Card 自 2026 年 12 月 21 日起见于行业报道，截至本次 12 月 30 日核查仍与选定测试者闭测，它测试与归集相反的答案：直接从自托管 Wield Money 组合（原 Folks Mobile）消费，不先把资产转入单独的卡余额。该项目据报已获 Visa 批准，合资格用户可在 Visa 商家消费数字资产，Wirex 通过单次集成在稳定币轨道上提供支付栈，并在 Wield 自有 DeFi 产品之外为闲置稳定币余额提供额外收益来源。Wirex 自己的帖子称候补名单超过 30,000 人，并描述在保留资产托管的同时消费组合收益；计划阶段在公开上线前逐步扩大地区，会员计划、推荐、真实世界资产入口、借贷与 AI 助手被提及为路线图项目，不是现行条款。",
            "缺席的同样是价签。报道一致指出 Wield 未披露上线地区、卡费率或公开日期；一家总结其条款的卡追踪站称美国、加拿大与格鲁吉亚公民和居民被排除，更新还排除英国，Apple Pay 与 Google Pay 在计划中——在 Wield 公布资格前把该排除名单视为追踪站转述，中国大陆资格属未确认且未列明。上线帖中的收益数字是 DeFi 产品的营销、不是卡条款，带有与卡消费分开的智能合约与市场风险。自托管移除了归集余额那一跳，但没有移除发卡方、授权时兑换或地区牌照：仍有人发行 Visa 凭证、按某个汇率兑换、决定哪些居民可持有。在地区、费率、汇兑加价、限额与备案发卡方公布前，Wield 属于观察名单，不属于钱包。",
          ],
        },
        bullets: {
          en: [
            "Metaplanet Card (announced 29 Dec 2026, checked 30 Dec): planned Nudge-issued Visa credit card, pre-registration open for Japan residents 18+, credit review via app; Metaplanet funds rewards in yen, an unnamed registered Japanese exchange will distribute Bitcoin, neither Metaplanet nor Nudge will hold crypto for customers; repayment by bank debit/transfer, Seven Bank ATM or JPYC. Reward rate, cap, annual fee, exclusions, exchange identity and application date unannounced — the March 1.6% idea is superseded, do not quote it as a term.",
            "PANews legal analysis (29 Dec 2026, Shao Shiwei team): defence-oriented, no named case, not legal advice. Core distinction is upstream architecture — platform pooling USDT, converting in its own accounts and instructing the issuer by API ('second clearing') versus never touching funds versus brief on-chain receipt; downstream Visa/Mastercard clearing and licensed issuer settlement do not cure upstream pooling, and overseas licences do not by themselves authorise serving mainland residents.",
            "Wield Card (Wirex-powered, closed beta at 30 Dec check): Visa-approved programme reported, spend from self-custodial portfolio without pre-loading a card balance, waitlist reported above 30,000; launch regions, card fees, FX, limits, issuer of record and public date undisclosed; tracker-reported exclusions include US/Canada/Georgia and possibly UK; mainland China eligibility unconfirmed, not listed.",
            "Holder checklist for any 2027 card: who receives your crypto, who converts it and at what rate, whose bank account holds the fiat, who is issuer of record, which residents are eligible in dated terms, full fee schedule, and the wind-down path for balances. Prepaid/debit crypto cards are not deposits and are generally not deposit-insured; programmes can freeze or terminate, fees and eligibility change, and rewards paid in volatile tokens are not cash.",
          ],
          zh: [
            "Metaplanet 卡（2026 年 12 月 29 日宣布，12 月 30 日核查）：计划中的 Nudge 发行 Visa 信用卡，面向 18 岁以上日本居民开放预注册、经 App 信用审查；Metaplanet 以日元出资奖励，一家未点名的日本注册交易所将发放比特币，Metaplanet 与 Nudge 都不会为客户持有加密资产；还款可用银行扣款/转账、Seven Bank ATM 或 JPYC。奖励率、上限、年费、排除类目、交易所身份与申请日期未公布——3 月的 1.6% 想法已被取代，不要引作条款。",
            "PANews 法律分析（2026 年 12 月 29 日，邵诗巍团队）：面向辩护、未点名案件、不是法律意见。核心区分在上游架构——平台归集 USDT、在自己账户兑换、用 API 指令发卡方（「二清」）对比从不碰资金对比短暂链上接收；下游 Visa/Mastercard 清算与持牌发卡方结算治不好上游归集，海外牌照本身不构成向大陆居民提供服务的授权。",
            "Wield Card（Wirex 支撑，12 月 30 日核查时闭测）：据报 Visa 已批准项目，从自托管组合消费、无需预充卡余额，候补名单据报超过 30,000；上线地区、卡费率、汇兑、限额、备案发卡方与公开日期未披露；追踪站转述的排除含美国/加拿大/格鲁吉亚、可能含英国；中国大陆资格未确认、未列明。",
            "任何 2027 年卡的持卡人清单：谁接收你的加密资产、谁按什么汇率兑换、法币在谁的银行账户、备案发卡方是谁、带日期条款中哪些居民合资格、完整费率表、余额收尾路径。预付/借记加密卡不是存款、通常不受存款保险；项目可能冻结或终止，费率与资格会变，以波动代币支付的奖励不是现金。",
          ],
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can mainland China residents get the Metaplanet Card or the Wield Card?",
          zh: "中国大陆居民能办 Metaplanet 卡或 Wield 卡吗？",
        },
        a: {
          en: "Not on anything published as of 30 December 2026. Metaplanet's planned card is framed for residents of Japan aged 18 and over, with Nudge credit approval and likely an account at the unnamed partner exchange; no non-resident route is announced. Wield Card is in closed beta with launch regions undisclosed and mainland China not listed, so eligibility is unconfirmed. Do not use borrowed identities, fabricated address proof or other people's documents to pass KYC or regional checks for either product.",
          zh: "按截至 2026 年 12 月 30 日公布的任何内容，不能。Metaplanet 计划中的卡面向 18 岁以上日本居民，需 Nudge 信用批准、很可能还需在未点名合作交易所开户；未宣布非居民通道。Wield Card 在闭测、上线地区未披露且中国大陆未列明，资格属未确认。不要用借用身份、伪造住址证明或他人证件为任一产品通过 KYC 或地区审查。",
        },
      },
      {
        q: {
          en: "Does a licensed issuer and Visa clearing make a U-card platform compliant?",
          zh: "有持牌发卡方和 Visa 清算，U 卡平台就合规了吗？",
        },
        a: {
          en: "Not by itself, according to the PANews analysis of 29 December 2026. It argues clearing by Visa/Mastercard and settlement by a licensed issuer are downstream steps the platform does not perform; the exposure is upstream, if the platform itself receives USDT, converts it in its own accounts, pools balances and instructs the issuer by API without a payment licence covering that activity. It also notes overseas licences and licensed partners do not by themselves authorise serving mainland residents. That is a lawyer's defence-oriented analysis, not a ruling or legal advice — but for holders it is a useful map of which hop to question.",
          zh: "仅凭这些不能，按 PANews 2026 年 12 月 29 日的分析。它认为 Visa/Mastercard 清算与持牌发卡方结算是平台不执行的下游步骤；风险在上游——如果平台自己接收 USDT、在自己账户兑换、归集余额、用 API 指令发卡方，却没有覆盖该活动的支付牌照。它还指出海外牌照与持牌伙伴本身不构成向大陆居民提供服务的授权。这是律师面向辩护的分析，不是裁决或法律意见——但对持卡人而言，它是该质疑哪一跳的有用地图。",
        },
      },
      {
        q: {
          en: "Is spending from self-custody, like Wield, automatically safer than a prepaid U-card?",
          zh: "像 Wield 那样从自托管消费，自动比预付 U 卡更安全吗？",
        },
        a: {
          en: "It removes one specific risk — a pooled platform balance you must recover if the platform stops — but not the others. A Visa credential still has an issuer of record, conversion still happens at authorisation at some rate, regional eligibility still applies, and any yield on idle balances is a separate DeFi risk, not a card guarantee. For Wield specifically, regions, fees, FX, limits and issuer were undisclosed at our 30 December 2026 check and the card is in closed beta, so there is no published term sheet to call safer yet. Compare dated official terms hop by hop, and keep balances sized so a frozen programme is an inconvenience, not a loss event.",
          zh: "它移除一个特定风险——平台停运时你必须追回的归集平台余额——但不移除其他风险。Visa 凭证仍有备案发卡方，兑换仍在授权时按某个汇率发生，地区资格仍适用，闲置余额的任何收益是分开的 DeFi 风险、不是卡的保证。具体到 Wield，地区、费率、汇兑、限额与发卡方在我们 2026 年 12 月 30 日核查时未披露且卡在闭测，因此尚无已公布条款可称更安全。逐跳比较带日期的官方条款，并把余额保持在项目冻结只是麻烦、不是损失事件的规模。",
        },
      },
    ],
  },
  {
    slug: "crypto-card-january-2027-effective-dates-tria-cashi-zen-kast",
    category: "fee-audit",
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    readMinutes: 9,
    title: {
      en: "The January 2027 Effective-Date Calendar: Tria's New Cashback Terms Start 1 January but Claims Wait Until May and June, Cashi's Free Card Upgrade Ends 31 January, ZEN Moves Its Crypto Margin Into a Visible Fee on 15 February, and KAST Points Are Already Gone",
      zh: "2027 年 1 月生效日历：Tria 新返现条款 1 月 1 日生效、领取却要等到 5 月和 6 月，Cashi 免费换卡 1 月 31 日截止，ZEN 2 月 15 日把加密价差挪进可见费率，KAST 积分已经结束",
    },
    description: {
      en: "Checked on 31 December 2026 against official pages: Tria's updated card rewards page (28 December 2026) takes effect for purchases on or after 1 January 2027 UTC, keeping Lite 1.5% on the first $1,000 a month, Pro 4.5% on the first $1,000 and Max 6% on the first $2,000, but cashback on September 2026 to February 2027 spending is only expected to be claimable on or before 30 June 2027, in a 30-day window, with an active card and membership. Cashi holders can upgrade to its new card free until 31 January 2027; old cards are deactivated for payments on 1 February and a new card then costs $5, while non-USD conversion is 1% and the new monthly limit can be set up to $20,000. ZEN.COM says that from 15 February 2027 the margin previously built into crypto top-up and transfer exchange rates becomes a separately shown payment fee, and its new individual pricing is effective 13 February 2027. KAST Points earning already ended on 30 November 2026, leaving USD cashback of 1.5% to 3% by tier. The lesson for 2027 is to price the effective date, the claim date and the expiry date, not just the headline rate.",
      zh: "2026 年 12 月 31 日对照官方页面核查：Tria 更新后的卡奖励页（2026 年 12 月 28 日）对 2027 年 1 月 1 日 UTC 起的消费生效，Lite 每月首 $1,000 返 1.5%、Pro 首 $1,000 返 4.5%、Max 首 $2,000 返 6% 不变，但 2026 年 9 月至 2027 年 2 月消费的返现预计最迟 2027 年 6 月 30 日才开放领取、窗口 30 天，且领取时须有有效卡与会员。Cashi 持卡人可在 2027 年 1 月 31 日前免费升级新卡；旧卡 2 月 1 日起停付，之后新卡 $5，非美元兑换费 1%，新卡月限额最高可设 $20,000。ZEN.COM 称 2027 年 2 月 15 日起，此前藏在加密充值与转账汇率里的价差将变成单独显示的支付费，其新个人费率表 2027 年 2 月 13 日生效。KAST 积分赚取已于 2026 年 11 月 30 日结束，只剩按档 1.5% 至 3% 的美元返现。2027 年的教训是：给生效日、领取日与到期日定价，不只给头条费率定价。",
    },
    tldr: {
      en: "Four dated changes frame the first weeks of 2027. Tria: new cashback terms from 1 January 2027 UTC, rates unchanged at the top line (Lite 1.5%/$1,000, Pro 4.5%/$1,000, Max 6%/$2,000 a month, then 0.5% to 1% above the cap), but payout is deferred and conditional — June to August 2026 spending claimable on or before 31 May 2027, September 2026 to February 2027 on or before 30 June 2027, each in an expected 30-day window, unclaimed cashback lapses, and dates are expressly tentative and may move even for cashback already earned. Cashi: free upgrade to the new card until 31 January 2027, old card deactivated 1 February, $5 thereafter, balance untouched, refunds to balance, 1% non-USD conversion, up to five cards at $5 per extra card, monthly limit up to $20,000. ZEN.COM: new individual pricing effective 13 February 2027, and from 15 February the crypto margin moves out of the exchange rate into a separately shown payment fee — trackers reading the official price list put crypto top-up at 2.5% on Good and 2% on other plans from that date, versus 1% and 0.5% plus an undisclosed in-rate margin before; ZEN's own help page confirms the mechanism and date, so compare total cost, not the fee line alone. KAST: Points earning ended 30 November 2026 and its membership page no longer lists Points; USD cashback remains 1.5% on the first $2,000 (Standard, free), 2% on the first $10,000 (Premium, $1,000 a year) and 3% on the first $40,000 (Private, $10,000 a year) per multiple consistent readings of KAST pages. None of this confirms mainland China eligibility for any of the four — treat that as unconfirmed unless dated official terms for your residence say otherwise.",
      zh: "四个带日期的变化框定 2027 年最初几周。Tria：新返现条款 2027 年 1 月 1 日 UTC 起生效，头条费率不变（Lite 1.5%/$1,000、Pro 4.5%/$1,000、Max 6%/$2,000 每月，超上限后 0.5% 至 1%），但发放被推迟且附条件——2026 年 6 至 8 月消费最迟 2027 年 5 月 31 日开放领取，2026 年 9 月至 2027 年 2 月最迟 2027 年 6 月 30 日，各为预计 30 天窗口，未领取返现作废，且日期明示为暂定、即使已赚返现也可变动。Cashi：2027 年 1 月 31 日前免费升级新卡，旧卡 2 月 1 日停付，之后 $5，余额不动，退款回余额，非美元兑换 1%，最多五张卡、额外每张 $5，月限额最高 $20,000。ZEN.COM：新个人费率表 2027 年 2 月 13 日生效，2 月 15 日起加密价差从汇率中移出、变成单独显示的支付费——读取官方价目表的追踪站称该日起加密充值 Good 档 2.5%、其他档 2%，此前为 1% 与 0.5% 加未披露的汇率内价差；ZEN 自己的帮助页确认机制与日期，因此比较总成本、不要只看费率行。KAST：积分赚取 2026 年 11 月 30 日结束，会员页已不再列积分；美元返现仍为首 $2,000 返 1.5%（Standard，免费）、首 $10,000 返 2%（Premium，$1,000/年）、首 $40,000 返 3%（Private，$10,000/年），据对 KAST 页面的多家一致读取。这四项都不确认中国大陆资格——除非针对你居住地的带日期官方条款另有说明，否则视为未确认。",
    },
    relatedCards: [
      "tria-signature",
      "cashi-card",
      "kast-card",
    ],
    sections: [
      {
        heading: {
          en: "Tria: the rate survives 1 January, the money does not arrive until mid-2027",
          zh: "Tria：费率熬过 1 月 1 日，钱却要到 2027 年年中才来",
        },
        paragraphs: {
          en: [
            "Tria's card rewards page, last updated 28 December 2026 and effective from 1 January 2027 at 00:00 UTC, is the cleanest example of why an effective date is a price term. Purchases before that instant stay under the previous cashback terms (last updated 18 November 2026); purchases on or after it fall under the new page, for all users. The headline rates are unchanged: Lite earns 1.5% on eligible spend up to a $1,000 monthly base cap and 0.5% above it, Pro 4.5% up to $1,000 then 1%, Max 6% up to $2,000 then 1%, with trading badges and offers able to lift the total to at most 10%, and Tria Travel bookings other than flights earning the tier rate outside the monthly cap. All dates are UTC and the purchase date is the day you use the card, even if the merchant processes it later — a New Year's Eve purchase in a timezone ahead of UTC can therefore sit in a different terms regime from the one your receipt suggests.",
            "The payout calendar is where the economics change. Cashback on 1 June to 31 August 2026 purchases is expected to be ready to claim on or before 31 May 2027; 1 September 2026 to 28 February 2027 on or before 30 June 2027; missed Season 2 cashback (February to May 2026, eligible users) also on or before 30 June 2027; and 1 March to 31 August 2027 spending on or before 30 December 2027. Each payout is expected to stay open 30 days, you must hold an active card and an active membership when you claim, unclaimed cashback lapses, and it is counted in US dollars and paid as card balance or USD stablecoins as shown in the app. Tria's 28 December roadmap adds three extra months of membership for existing active members and anyone joining or renewing on or before 31 January 2027, with dates and extensions to appear in the app between 28 December 2026 and 10 January 2027 — helpful, but it also means the claim condition is partly a retention condition. A 6% rate claimed four to ten months later, only if you are still a member and catch a 30-day window, is not the same product as 6% credited at settlement, and should not be compared as if it were.",
          ],
          zh: [
            "Tria 的卡奖励页最后更新于 2026 年 12 月 28 日、自 2027 年 1 月 1 日 00:00 UTC 起生效，是「生效日就是价格条款」最干净的例子。此刻之前的消费留在旧返现条款下（最后更新 2026 年 11 月 18 日）；此刻起的消费适用新页，对所有用户。头条费率不变：Lite 合资格消费每月基础上限 $1,000 内返 1.5%、超出后 0.5%，Pro $1,000 内 4.5%、其后 1%，Max $2,000 内 6%、其后 1%，交易徽章与活动可把总费率最高抬到 10%，机票以外的 Tria Travel 预订按档位费率返现且不占月上限。所有日期为 UTC，消费日是你用卡那天、即使商家晚些处理——因此在 UTC 以东时区的除夕消费，可能落在与收据暗示不同的条款 regime 里。",
            "发放日历才是经济性改变之处。2026 年 6 月 1 日至 8 月 31 日消费的返现预计最迟 2027 年 5 月 31 日开放领取；2026 年 9 月 1 日至 2027 年 2 月 28 日最迟 2027 年 6 月 30 日；错过的 Season 2 返现（2026 年 2 至 5 月，合资格用户）同样最迟 2027 年 6 月 30 日；2027 年 3 月 1 日至 8 月 31 日消费最迟 2027 年 12 月 30 日。每轮发放预计开放 30 天，领取时须持有有效卡与有效会员，未领取返现作废，返现以美元计、按 App 显示以卡余额或美元稳定币发放。Tria 12 月 28 日路线图还为现有活跃会员及 2027 年 1 月 31 日前加入或续费者加三个月会员，日期与延期将于 2026 年 12 月 28 日至 2027 年 1 月 10 日间出现在 App 中——有帮助，但也意味着领取条件部分是留存条件。四到十个月后、仅当你仍是会员并赶上 30 天窗口才领取的 6%，与结算时入账的 6% 不是同一产品，不应等同比较。",
          ],
        },
      },
      {
        heading: {
          en: "Tentative dates are a term, not a footnote",
          zh: "暂定日期是条款，不是脚注",
        },
        paragraphs: {
          en: [
            "Read the small print as part of the offer. Tria's page states the expected claim dates are tentative and may change, that final dates will be shown on the platform, and that payout dates may change at any time, including for cashback already earned; rate and limit changes, by contrast, apply only to purchases on or after the change date. That asymmetry — your earning rate is fixed at purchase, their payment date is not — is the single most important sentence in the document for anyone valuing accrued rewards. It does not make the programme dishonest; it makes accrued-but-unclaimed cashback a receivable from a private company, with counterparty and policy risk, not a balance. Size it accordingly, set a reminder for each expected window rather than trusting notifications, and check the app in January for the reflected dates Tria promised by 10 January 2027.",
            "Eligibility needs the same discipline. Tria's help centre lists identity documents by country, including Chinese documents, but a document table is not a statement that residents of mainland China can open or keep a card, and we found no dated official eligibility list confirming that on 31 December 2026; treat mainland eligibility as unconfirmed and verify in the app's own KYC flow and terms for your residence before funding anything. The same caution applies in reverse to membership pricing: the rewards page sets rates and caps but the membership fee you pay to earn them lives elsewhere, so the net return on Pro or Max cannot be computed from the rewards page alone. Never use borrowed identities, fabricated address proof or another person's documents to pass KYC or regional checks — a deferred reward is never worth converting a product limitation into personal legal exposure.",
          ],
          zh: [
            "把小字当作报价的一部分读。Tria 页面称预计领取日期为暂定、可能变动，最终日期将在平台显示，且发放日期可随时变动、包括已赚返现；相比之下，费率与上限变更只适用于变更日及之后的消费。这种不对称——你的赚取费率在消费时锁定、他们的付款日不锁定——是整份文件对任何给已累积奖励估值的人最重要的一句。它不使项目不诚实；它使已累积未领取返现成为对一家私人公司的应收款，带对手方与政策风险，不是余额。据此控制规模，为每个预计窗口设提醒、不要只信通知，并在 1 月检查 App 中 Tria 承诺 2027 年 1 月 10 日前反映的日期。",
            "资格需要同样的纪律。Tria 帮助中心按国家列身份文件、包括中国文件，但文件表不是中国大陆居民可开卡或保卡的声明，我们在 2026 年 12 月 31 日未找到确认此事的带日期官方资格名单；把大陆资格视为未确认，入金前在 App 自己的 KYC 流程与针对你居住地的条款中核实。同样的谨慎反向适用于会员定价：奖励页定费率与上限，但你为赚取它们支付的会员费在别处，因此 Pro 或 Max 的净回报无法仅从奖励页算出。永远不要用借用身份、伪造住址证明或他人证件通过 KYC 或地区审查——一笔延期奖励永远不值得把产品限制变成个人法律风险。",
          ],
        },
      },
      {
        heading: {
          en: "Cashi: a free upgrade with a hard stop on 1 February",
          zh: "Cashi：免费升级，2 月 1 日硬停",
        },
        paragraphs: {
          en: [
            "Cashi's deadline is operational rather than financial, which makes it easier to miss. Its help centre (upgrade article updated 27 November 2026, fees article updated 9 December 2026, both read 31 December 2026) says existing cardholders can upgrade to the new Cashi card free until 31 January 2027 by tapping the upgrade message in the app and updating a few details; first-time customers get the new card straight away. The new card has a new number, expiry and CVV, the old details stop working as soon as the new card is ready, and the balance does not move. If you do not upgrade, on 1 February 2027 Cashi deactivates the old card for payments — only card payments stop — refunds from old-card purchases still land in your Cashi balance, and from 1 February a new card costs $5. Every saved subscription, wallet token and merchant credential therefore needs updating at upgrade, not at the deadline, and anyone travelling in late January should upgrade early enough to test the new details.",
            "The fee sheet around that deadline is refreshingly short: no monthly or inactivity fee, no minimum balance to keep the card but $5 in cash balance to activate, 0% conversion on USD spending and 1% when paying in another currency, up to five cards with each extra card $5 and the $5 spending credit returned only on the first card, a self-set monthly spending limit on the new card up to $20,000, and a $50 dispute fee — asking the merchant for a refund is free, which is the right order of operations. Two gaps matter. First, the public help pages do not name the issuing partner, so the issuer of record and its jurisdiction remain unconfirmed from official public pages. Second, eligibility: Cashi's USD-account article (updated 23 December 2026) lists China among countries where that account does not work for residents, which is an account rule, not by itself a card-eligibility statement; we found no dated official card-eligibility list confirming mainland China residents on 31 December 2026, so treat card eligibility there as unconfirmed rather than inferring it either way.",
          ],
          zh: [
            "Cashi 的截止日是运营性的而非财务性的，因此更容易错过。其帮助中心（升级文 2026 年 11 月 27 日更新、费率文 12 月 9 日更新，均于 12 月 31 日读取）称现有持卡人可在 2027 年 1 月 31 日前在 App 点升级提示、更新几项信息免费升级新卡；首次客户直接拿到新卡。新卡有新卡号、有效期与 CVV，新卡就绪后旧信息立即停用，余额不动。若不升级，2027 年 2 月 1 日 Cashi 停用旧卡支付——只停卡支付——旧卡消费退款仍进 Cashi 余额，2 月 1 日起新卡 $5。因此每个已保存订阅、钱包令牌与商家凭证都要在升级时更新、不是在截止日，1 月下旬出行的人应提前升级并测试新信息。",
            "该截止日周围的费率表难得简短：无月费或不活跃费，保卡无最低余额但激活需现金余额 $5，美元消费兑换 0%、其他币种支付 1%，最多五张卡、额外每张 $5 且 $5 消费抵扣只返首卡，新卡自设月消费限额最高 $20,000，争议费 $50——向商家要退款免费，这是正确的操作顺序。两个缺口重要。第一，公开帮助页未点名发卡伙伴，因此备案发卡方及其司法辖区从官方公开页仍属未确认。第二，资格：Cashi 的美元账户文（2026 年 12 月 23 日更新）把中国列入该账户对居民不可用的国家，这是账户规则、本身不是卡资格声明；我们在 2026 年 12 月 31 日未找到确认中国大陆居民卡资格的带日期官方名单，因此把那里卡资格视为未确认、不要双向推断。",
          ],
        },
      },
      {
        heading: {
          en: "ZEN.COM: the margin moves into the open on 15 February — compare totals",
          zh: "ZEN.COM：价差 2 月 15 日走到明处——比较总成本",
        },
        paragraphs: {
          en: [
            "ZEN.COM's change is the mirror image of Tria's: not a later payment, but a more visible price. Its EU help centre article on the 15 December 2026 terms and pricing email, read 31 December 2026, states that until now ZEN's margin on crypto top-ups and transfers was included in the exchange rate, and from 15 February 2027 it becomes part of the payment fee and is shown as a separate amount, so the exchange rate no longer includes the margin; before confirming, the app shows ZEN's payment fee and the crypto service provider's exchange rate with their fee next to the rate, and the exact fee depends on asset, network and account terms, with the new fees in the updated pricing. The new individual pricing document itself is effective 13 February 2027. Trackers reading that official price list report crypto top-up moving to 2.5% on the free Good plan and 2% on Better, Best and Zen from 15 February, versus 1% and 0.5% before plus the undisclosed in-rate margin, and crypto transfers out rising into a 1.5% to 4% range; treat those percentages as tracker-read from the official schedule until you see them in your own app, because ZEN prices by entity and plan.",
            "The analytical point is that a fee line can rise while total cost falls, stays flat or rises — you cannot tell from the line alone, because the old comparator hid part of its price in the rate. The correct test from 15 February is a like-for-like quote: same asset, same amount, same minute, comparing fiat credited per unit of crypto across ZEN and alternatives, including provider fee and network. ZEN also adds, in the same update round, a single-use card for unfamiliar online shops (free on Better, Best and Zen, with plan-specific refresh counts), higher weekday fee-free exchange allowances on Good (€1,400 a month, from €1,000) and Better (€4,000, from €3,000) from 15 December 2026, and a €2.99 monthly inactive-account fee after 12 months without activity on no-fee plans such as Good, capped at the balance and waived at zero balance, with 30 days' warning. Entity matters for eligibility: the crypto features and pricing above are the Lithuanian e-money institution's (UAB ZEN.COM) world, the UK and Singapore entities operate separately, and nothing in the pages read confirms mainland China residence eligibility — unconfirmed, verify for your residence and entity before relying on any figure here.",
          ],
          zh: [
            "ZEN.COM 的变化是 Tria 的镜像：不是更晚付款，而是更可见的价格。其欧盟帮助中心关于 2026 年 12 月 15 日条款与定价邮件的文章（12 月 31 日读取）称，此前 ZEN 在加密充值与转账上的价差包含在汇率里，2027 年 2 月 15 日起它成为支付费的一部分、单独显示，汇率不再包含价差；确认前，App 显示 ZEN 的支付费与加密服务商汇率及其费率旁的费用，确切费用取决于资产、网络与账户条款，新费用在更新定价中。新个人定价文件本身 2027 年 2 月 13 日生效。读取该官方价目表的追踪站称，2 月 15 日起加密充值免费 Good 档升至 2.5%、Better、Best 与 Zen 档 2%，此前为 1% 与 0.5% 加未披露的汇率内价差，加密转出升入 1.5% 至 4% 区间；把这些百分比视为追踪站从官方表读取，直到你在自己 App 看到，因为 ZEN 按实体与套餐定价。",
            "分析要点是：费率行可以上升而总成本下降、持平或上升——仅从该行看不出，因为旧对照把部分价格藏在汇率里。2 月 15 日起正确的测试是同类报价：同一资产、同一金额、同一分钟，比较 ZEN 与替代方案每单位加密资产到账法币，含服务商费与网络费。ZEN 在同一轮更新中还增加面向不熟悉网店的一次性卡（Better、Best 与 Zen 免费，刷新次数按套餐）、2026 年 12 月 15 日起 Good（每月 €1,400，原 €1,000）与 Better（€4,000，原 €3,000）工作日免额外兑换费额度提高，以及 Good 等无费套餐 12 个月无活动后每月 €2.99 不活跃账户费、上限为余额、零余额免收、提前 30 天提醒。实体对资格重要：上述加密功能与定价是立陶宛电子货币机构（UAB ZEN.COM）的世界，英国与新加坡实体分开运营，所读页面没有任何内容确认中国大陆居住资格——未确认，依赖此处任何数字前按你的居住地与实体核实。",
          ],
        },
      },
      {
        heading: {
          en: "KAST after Points, and the 2027 calendar to actually keep",
          zh: "积分之后的 KAST，以及真正该留的 2027 日历",
        },
        paragraphs: {
          en: [
            "KAST is the control case: the change already happened. Points earning ended on 30 November 2026, and by a 30 December 2026 reading its membership page lists USD cashback with no KAST Points — if any comparison table still adds a Points percentage on top of KAST cashback, it is quoting a dead term. What remains, on multiple consistent readings of KAST's own pages in late 2026, is tiered USD cashback on eligible spend: Standard free at 1.5% on the first $2,000 a month, Premium at $1,000 a year for 2% on the first $10,000, Private at $10,000 a year for 3% on the first $40,000, with spending above the cap earning no further cashback at that tier. The break-even arithmetic is unforgiving: Standard's ceiling is $30 a month, so a paid tier must be justified by spend far above the free cap, by non-cashback benefits you actually use, or not at all — and non-USD spending fees, reported in a 0.5% to 1.75% range, can consume a Standard holder's entire 1.5% before any conversion spread. Mainland China eligibility was not confirmed from dated official KAST terms in this check; unconfirmed.",
            "Put together, the first quarter of 2027 asks holders to keep four kinds of date, not one rate: effective dates (Tria terms 1 January, ZEN pricing 13 February and margin display 15 February), action deadlines (Cashi free upgrade and Tria membership extension eligibility both 31 January), deactivation dates (Cashi old cards 1 February), and claim windows (Tria in May and June, each expected to last 30 days, dates tentative). Write them into a calendar with the source page and the date you checked it, re-read the official page a week before each one because programmes revise, and keep balances sized so that a frozen programme, a missed window or a moved payout date is an inconvenience rather than a loss. Prepaid and e-money card balances are not bank deposits and are generally not deposit-insured; issuers and platforms can freeze or terminate programmes, fees and eligibility change, rewards in tokens or points are not cash, and no headline rate here is a promise of return. The cheapest card in 2027 will often be the one whose dates you actually met.",
          ],
          zh: [
            "KAST 是对照案例：变化已经发生。积分赚取 2026 年 11 月 30 日结束，到 2026 年 12 月 30 日读取时其会员页列美元返现、无 KAST 积分——若任何对比表仍在 KAST 返现之上加积分百分比，它在引用已死条款。剩下的是，据 2026 年末对 KAST 自有页面的多家一致读取，按合资格消费分档的美元返现：Standard 免费、每月首 $2,000 返 1.5%，Premium $1,000/年、首 $10,000 返 2%，Private $10,000/年、首 $40,000 返 3%，超上限消费在该档不再赚返现。盈亏平衡算术毫不留情：Standard 上限每月 $30，因此付费档必须由远超免费上限的消费、你真正使用的非返现权益来证明，否则不值得——而据报 0.5% 至 1.75% 区间的非美元消费费，在任何兑换价差之前就能吃掉 Standard 持卡人全部 1.5%。本次核查未从带日期官方 KAST 条款确认中国大陆资格；未确认。",
            "合起来，2027 年第一季度要求持卡人记四种日期、不是一个费率：生效日（Tria 条款 1 月 1 日、ZEN 定价 2 月 13 日与价差显示 2 月 15 日）、行动截止（Cashi 免费升级与 Tria 会员延期资格均为 1 月 31 日）、停用日（Cashi 旧卡 2 月 1 日）、领取窗口（Tria 在 5 月与 6 月，各预计 30 天，日期暂定）。把它们连同来源页与你核查日期写进日历，每个日期前一周重读官方页，因为项目会修订，并把余额保持在项目冻结、错过窗口或发放日移动只是麻烦而非损失的规模。预付与电子货币卡余额不是银行存款、通常不受存款保险；发卡方与平台可能冻结或终止项目，费率与资格会变，代币或积分奖励不是现金，此处任何头条费率都不是收益承诺。2027 年最便宜的卡，往往是你真正赶上其日期的那张。",
          ],
        },
        bullets: {
          en: [
            "Tria (official rewards page updated 28 Dec 2026, read 31 Dec): new terms for purchases from 1 Jan 2027 00:00 UTC; Lite 1.5% to $1,000/mo then 0.5%, Pro 4.5% to $1,000 then 1%, Max 6% to $2,000 then 1%, total cap 10% with badges/offers. Claim on or before 31 May 2027 (Jun–Aug 2026 spend) and 30 Jun 2027 (Sep 2026–Feb 2027 spend, plus missed Season 2), expected 30-day windows, active card + membership required, unclaimed lapses, dates tentative and may move even for earned cashback. Three extra membership months for active members and joiners/renewers by 31 Jan 2027.",
            "Cashi (official help centre, read 31 Dec 2026): free upgrade to new card until 31 Jan 2027, old card deactivated for payments 1 Feb 2027, new card $5 after that; balance untouched, refunds to balance, new number/expiry/CVV so update subscriptions. No monthly/inactivity fee, $5 activation balance, USD conversion 0%, non-USD 1%, up to 5 cards ($5 per extra), monthly limit up to $20,000, dispute $50. Issuer of record not named on public help pages; mainland card eligibility unconfirmed.",
            "ZEN.COM (official EU help centre, read 31 Dec 2026): from 15 Feb 2027 crypto top-up/transfer margin moves out of the exchange rate into a separately shown payment fee; new individual pricing effective 13 Feb 2027. Tracker-read from official schedule: top-up 2.5% Good / 2% other plans from 15 Feb, vs 1% / 0.5% plus undisclosed in-rate margin before — compare fiat credited, not the fee line. Also single-use card, higher weekday fee-free exchange (Good €1,400, Better €4,000 a month), €2.99/month inactive fee after 12 months on no-fee plans. Entity-specific (UAB ZEN.COM vs UK/Singapore); mainland eligibility unconfirmed.",
            "KAST (membership page read 30 Dec 2026, tiers per consistent late-2026 readings of KAST pages): Points earning ended 30 Nov 2026, no Points on membership page; USD cashback Standard free 1.5% on first $2,000/mo, Premium $1,000/yr 2% on first $10,000, Private $10,000/yr 3% on first $40,000. Standard ceiling is $30/month before non-USD fees. Mainland eligibility unconfirmed. Risk reminder: prepaid/e-money balances are not deposits, programmes can freeze or end, fees and eligibility change, points/token rewards are not cash.",
          ],
          zh: [
            "Tria（官方奖励页 2026 年 12 月 28 日更新，12 月 31 日读取）：2027 年 1 月 1 日 00:00 UTC 起消费适用新条款；Lite 每月 $1,000 内 1.5%、其后 0.5%，Pro $1,000 内 4.5%、其后 1%，Max $2,000 内 6%、其后 1%，含徽章/活动总上限 10%。最迟 2027 年 5 月 31 日领取（2026 年 6–8 月消费）与 6 月 30 日领取（2026 年 9 月–2027 年 2 月消费，及错过的 Season 2），预计 30 天窗口，需有效卡+会员，未领取作废，日期暂定且已赚返现也可移动。活跃会员及 2027 年 1 月 31 日前加入/续费者加三个月会员。",
            "Cashi（官方帮助中心，2026 年 12 月 31 日读取）：2027 年 1 月 31 日前免费升级新卡，旧卡 2027 年 2 月 1 日停付，之后新卡 $5；余额不动，退款回余额，新卡号/有效期/CVV 需更新订阅。无月费/不活跃费，激活余额 $5，美元兑换 0%，非美元 1%，最多 5 张卡（额外每张 $5），月限额最高 $20,000，争议 $50。公开帮助页未点名备案发卡方；大陆卡资格未确认。",
            "ZEN.COM（官方欧盟帮助中心，2026 年 12 月 31 日读取）：2027 年 2 月 15 日起加密充值/转账价差从汇率移出、变成单独显示的支付费；新个人定价 2027 年 2 月 13 日生效。追踪站从官方表读取：2 月 15 日起充值 Good 2.5%/其他档 2%，此前 1%/0.5% 加未披露汇率内价差——比较到账法币、不要只看费率行。另有一次性卡、工作日免额外兑换费额度提高（Good 每月 €1,400、Better €4,000）、无费套餐 12 个月后每月 €2.99 不活跃费。按实体区分（UAB ZEN.COM 对英国/新加坡）；大陆资格未确认。",
            "KAST（会员页 2026 年 12 月 30 日读取，档位据 2026 年末对 KAST 页面的一致读取）：积分赚取 2026 年 11 月 30 日结束，会员页无积分；美元返现 Standard 免费每月首 $2,000 返 1.5%，Premium $1,000/年首 $10,000 返 2%，Private $10,000/年首 $40,000 返 3%。Standard 上限在非美元费前每月 $30。大陆资格未确认。风险提示：预付/电子货币余额不是存款，项目可能冻结或结束，费率与资格会变，积分/代币奖励不是现金。",
          ],
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "If Tria still pays 6% on Max, why does the claim date matter?",
          zh: "Tria Max 还返 6%，为什么领取日期重要？",
        },
        a: {
          en: "Because under the terms effective 1 January 2027 the 6% applies only to the first $2,000 of eligible monthly spend (1% above), and cashback on September 2026 to February 2027 spending is only expected to be claimable on or before 30 June 2027, in an expected 30-day window, with an active card and membership, or it lapses — and Tria states payout dates are tentative and may change even for cashback already earned. That is a deferred, conditional receivable, not cashback at settlement, so value it with a delay and a chance of missing the window, and set your own reminder for May and June 2027.",
          zh: "因为 2027 年 1 月 1 日生效条款下，6% 只适用于每月合资格消费首 $2,000（超出 1%），且 2026 年 9 月至 2027 年 2 月消费返现预计最迟 2027 年 6 月 30 日才开放领取、预计 30 天窗口、需有效卡与会员，否则作废——且 Tria 称发放日期暂定、已赚返现也可变动。那是延期、附条件的应收款，不是结算时返现，因此估值时计入延迟与错过窗口的可能，并为 2027 年 5 月与 6 月设自己的提醒。",
        },
      },
      {
        q: {
          en: "What happens if I miss Cashi's 31 January 2027 upgrade deadline?",
          zh: "错过 Cashi 2027 年 1 月 31 日升级截止会怎样？",
        },
        a: {
          en: "On 1 February 2027 Cashi deactivates the old card for payments; your balance is not taken, deposits and sends are separate from card payments, and refunds from old-card purchases go to your Cashi balance. A new card from 1 February costs $5 instead of the free upgrade. Whenever you upgrade, the card number, expiry and CVV change and old details stop once the new card is ready, so update subscriptions and wallet tokens immediately and test a small payment before relying on it.",
          zh: "2027 年 2 月 1 日 Cashi 停用旧卡支付；你的余额不会被拿走，入金与发送与卡支付分开，旧卡消费退款进 Cashi 余额。2 月 1 日起新卡 $5、而非免费升级。无论何时升级，卡号、有效期与 CVV 都会变且新卡就绪后旧信息停用，因此立即更新订阅与钱包令牌，并在依赖前测试一笔小额支付。",
        },
      },
      {
        q: {
          en: "Does ZEN's higher visible crypto fee from 15 February 2027 mean ZEN got more expensive?",
          zh: "ZEN 2027 年 2 月 15 日起可见加密费更高，意味着 ZEN 变贵了吗？",
        },
        a: {
          en: "Not necessarily, and you cannot tell from the fee line alone. ZEN says its margin was previously included in the exchange rate and from 15 February 2027 becomes a separately shown payment fee, so the rate no longer includes the margin. Tracker readings of the official schedule put top-up at 2.5% on Good and 2% on other plans from that date versus 1% and 0.5% plus an undisclosed in-rate margin before. Compare like-for-like quotes — fiat credited per unit of crypto, same asset, amount and minute, including provider and network fees — before and after the change and against alternatives.",
          zh: "不一定，且仅从费率行看不出。ZEN 称其价差此前包含在汇率里，2027 年 2 月 15 日起变成单独显示的支付费，汇率不再包含价差。追踪站对官方表的读取称该日起充值 Good 2.5%、其他档 2%，此前 1% 与 0.5% 加未披露汇率内价差。比较同类报价——每单位加密资产到账法币，同一资产、金额与分钟，含服务商与网络费——在变化前后及与替代方案之间。",
        },
      },
      {
        q: {
          en: "Can mainland China residents open these four cards?",
          zh: "中国大陆居民能开这四张卡吗？",
        },
        a: {
          en: "None of the four was confirmed for mainland China residents from dated official terms in our 31 December 2026 check, so treat eligibility as unconfirmed for each: Tria's document table listing Chinese IDs is not a card-eligibility statement, Cashi's USD-account exclusion of China is an account rule rather than a card list, ZEN's crypto pricing is entity-specific (UAB ZEN.COM versus its UK and Singapore entities), and KAST's tiers do not by themselves confirm residence eligibility. Verify against the programme's current official terms for your actual residence before funding, and do not use borrowed identities, fabricated address proof or other people's documents to pass KYC or regional checks.",
          zh: "四者均未在我们 2026 年 12 月 31 日核查中从带日期官方条款确认中国大陆居民资格，因此每张都视为未确认：Tria 列中国证件的文件表不是卡资格声明，Cashi 美元账户排除中国是账户规则而非卡名单，ZEN 加密定价按实体区分（UAB ZEN.COM 对其英国与新加坡实体），KAST 档位本身不确认居住资格。入金前对照项目针对你实际居住地的现行官方条款核实，不要用借用身份、伪造住址证明或他人证件通过 KYC 或地区审查。",
        },
      },
    ],
  },
  {
    slug: "crypto-card-january-2027-carf-coin98-shutdown-security-recovery",
    category: "market-news",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    readMinutes: 9,
    title: {
      en: "1 January 2027 Is a Data-Collection Date, Not Just New Year's Day: Singapore and Hong Kong CARF Starts, Coin98 Fusion Card Ends 27 January With Refunds Only Through DeCard, and YouHodler and CEX.IO Show Two Different Security Recoveries",
      zh: "2027 年 1 月 1 日不只是元旦，还是数据采集日：新加坡与香港 CARF 启动，Coin98 Fusion Card 1 月 27 日停服、退款只走 DeCard，YouHodler 与 CEX.IO 呈现两种安全恢复",
    },
    description: {
      en: "Checked on 1 January 2027: Singapore's CARF regulations (S 551/2026) and Hong Kong's CARF provisions both come into operation on 1 January 2027, so reporting crypto-asset service providers there must collect tax-residence self-certifications from new users at onboarding and from pre-existing users during 2027, with first returns covering 2027 due in 2028 and first exchanges planned for 2028. Coin98 announced on 30 December 2026 that its Fusion Card stops at 15:59 UTC on 27 January 2027, with remaining-balance refunds handled only by DeCard (DCS) and no refund deadline or processing time announced. YouHodler said withdrawals and transfers would resume in stages from 30 December 2026 and full trading by 1 January 2027 after its 19 December attack, while CEX.IO restored deposits by 09:24 UTC and withdrawals by 11:37 UTC on 30 December after a precautionary pause. MetaMask's US card closing on 31 December 2026 remains tracker-logged from a US-only banner, not an official dated announcement we could open.",
      zh: "2027 年 1 月 1 日核查：新加坡 CARF 法规（S 551/2026）与香港 CARF 条款均于 2027 年 1 月 1 日生效，两地报告型加密资产服务商须在新用户开户时、存量用户于 2027 年内收集税务居民自我证明，覆盖 2027 年的首份申报 2028 年到期、首次交换计划在 2028 年。Coin98 2026 年 12 月 30 日宣布 Fusion Card 于 2027 年 1 月 27 日 15:59 UTC 停服，剩余余额退款只由 DeCard（DCS）处理，且未公布退款申请截止日或处理时长。YouHodler 称 12 月 19 日攻击后提现与转账自 2026 年 12 月 30 日分阶段恢复、全面交易 2027 年 1 月 1 日前恢复；CEX.IO 预防性暂停后于 12 月 30 日 09:24 UTC 前恢复入金、11:37 UTC 前恢复提现。MetaMask 美区卡 2026 年 12 月 31 日关闭仍是追踪站记录的美国专属横幅说法，我们未能打开官方带日期公告。",
    },
    tldr: {
      en: "Three clocks start or expire around New Year. First, tax-data collection: from 1 January 2027, Singapore and Hong Kong reporting crypto providers must obtain tax-residence self-certifications from new users and, during 2027, from pre-existing users; 2027 activity is first reported in 2028. That does not by itself make every card purchase reportable — CARF covers exchange transactions, transfers and retail payments above $50,000, and excludes specified e-money products — but the funding leg through a Singapore or Hong Kong provider is exactly the kind of activity in scope. Second, a hard card deadline: Coin98 Fusion Card ends 15:59 UTC on 27 January 2027; spend down or claim a refund only through DeCard (DCS), because Coin98 announced no refund deadline or timeline. Third, recovery is a process, not a headline: YouHodler phased withdrawals from 30 December with trading due by 1 January, CEX.IO restored in stages within about 27 hours, and both cases say funds were unaffected in the companies' own statements — verify in your own account before trusting either. Prepaid balances are not deposits; keep them small enough that a shutdown, freeze or missed refund window is an inconvenience, not a loss.",
      zh: "新年之交有三只时钟启动或到期。第一，税务数据采集：2027 年 1 月 1 日起，新加坡与香港报告型加密服务商须向新用户、并在 2027 年内向存量用户取得税务居民自我证明；2027 年活动 2028 年首次申报。这本身不使每笔刷卡都可报告——CARF 覆盖兑换交易、转账与超过 $50,000 的零售支付，并排除特定电子货币产品——但经新加坡或香港服务商的入金环节正是范围内活动。第二，硬性卡截止：Coin98 Fusion Card 2027 年 1 月 27 日 15:59 UTC 结束；花掉余额或只经 DeCard（DCS）申请退款，因为 Coin98 未公布退款截止日或时长。第三，恢复是过程、不是标题：YouHodler 提现 12 月 30 日起分阶段恢复、交易定于 1 月 1 日前恢复，CEX.IO 约 27 小时内分阶段恢复，两案均称资金未受影响、属公司自述——信任任何一方前先在自己账户核实。预付余额不是存款；把规模控制在停服、冻结或错过退款窗口只是麻烦而非损失的程度。",
    },
    relatedCards: [
      "metamask-card",
    ],
    sections: [
      {
        heading: {
          en: "CARF starts in Singapore and Hong Kong: collection first, exchange later",
          zh: "新加坡与香港 CARF 启动：先采集，后交换",
        },
        paragraphs: {
          en: [
            "The most consequential 1 January 2027 change for card users in Asia is not a fee; it is a form. Singapore's Income Tax (International Tax Compliance Agreements) (Crypto-Asset Reporting Framework) Regulations 2026, numbered S 551/2026, come into operation on 1 January 2027, and Hong Kong's CARF provisions under its 2026 amendment ordinance — enacted 13 November 2026 — take effect the same day. In both places the duty sits with the provider, defined functionally as a business that effectuates crypto-asset exchange transactions for customers, whether as counterparty, intermediary or platform. New users must give a tax-residence self-certification at onboarding; pre-existing users — in Singapore, relationships existing on 31 December 2026 — must be brought into compliance during 2027, with Singapore's guide setting 31 December 2027 for obtaining and checking the certification and, from 1 January 2028, a bar on effectuating relevant transactions for an existing user who still has not provided one. Hong Kong similarly gives providers about twelve months for existing users. Expect the question inside apps you already use, not in a press release.",
            "What gets reported is narrower than the headlines and broader than a trade blotter. Providers report, per reportable user and per type of relevant crypto-asset, aggregated amounts, units and transaction counts for crypto-to-fiat and crypto-to-crypto exchanges, transfers in and out — including transfers to wallets not known to belong to a provider or financial institution, whose addresses Singapore providers must retain for at least five years even though wallet addresses themselves are not reported — and retail payment transactions for goods or services above $50,000. Identity fields include name, address, tax-residence jurisdictions, tax identification numbers and, for individuals, date of birth. Central bank digital currencies and specified electronic money products are outside relevant crypto-assets, which matters for how a given stablecoin or e-money balance is classified by a specific provider; do not assume your token is in or out without that provider's classification. Singapore providers file 2027 returns by 31 May 2028 and IRAS intends to start exchanges with partner jurisdictions from September 2028; Hong Kong plans its first exchange in 2028. Collection in 2027, reporting in 2028, exchange after that — three different dates that marketing summaries routinely collapse into one.",
          ],
          zh: [
            "对亚洲卡用户而言，2027 年 1 月 1 日最重要的变化不是费率，是一张表。新加坡《所得税（国际税务合规协议）（加密资产报告框架）法规 2026》编号 S 551/2026，于 2027 年 1 月 1 日生效；香港 2026 年修订条例下的 CARF 条款——2026 年 11 月 13 日颁布——同日生效。两地义务都在服务商一方，其定义是功能性的：作为交易对手、中介或平台为客户促成加密资产兑换交易的业务。新用户开户时须提供税务居民自我证明；存量用户——在新加坡指 2026 年 12 月 31 日已存在的关系——须在 2027 年内补齐，新加坡指引把取得并核查证明的期限设为 2027 年 12 月 31 日，并自 2028 年 1 月 1 日起禁止为仍未提供的存量用户促成相关交易。香港同样给服务商约十二个月处理存量用户。预计这个问题会出现在你已在用的 App 里，而不是新闻稿里。",
            "报告范围比标题窄、比交易清单宽。服务商按每个可报告用户、每种相关加密资产，报告加密对法币与加密对加密兑换、转入转出的汇总金额、单位与交易笔数——包括转至不知属于服务商或金融机构的钱包，新加坡服务商须把这些地址保留至少五年，尽管钱包地址本身不报告——以及超过 $50,000 的商品或服务零售支付。身份字段含姓名、地址、税务居民辖区、税号，个人另含出生日期。央行数字货币与特定电子货币产品不在相关加密资产内，这关系到某稳定币或电子货币余额被具体服务商如何分类；不要在没有该服务商分类时假设你的代币在内或在外。新加坡服务商 2028 年 5 月 31 日前申报 2027 年数据，IRAS 拟自 2028 年 9 月起与伙伴辖区交换；香港计划 2028 年首次交换。2027 年采集、2028 年申报、其后交换——三个不同日期，营销摘要常把它们压成一个。",
          ],
        },
      },
      {
        heading: {
          en: "What CARF does and does not do to a crypto card",
          zh: "CARF 对加密卡做什么、不做什么",
        },
        paragraphs: {
          en: [
            "A card has at least two legs, and CARF treats them differently. The funding leg — selling crypto for fiat on a Singapore or Hong Kong reporting provider, swapping into a stablecoin there, or transferring assets out to a card programme's wallet — is exchange or transfer activity of exactly the kind the framework aggregates. The spending leg — a $40 coffee on a Visa or Mastercard prepaid card — is not, on its own, a reportable retail payment transaction under the $50,000 threshold, and the card issuer may sit in an entirely different jurisdiction from the exchange that funded it. That distinction cuts both ways: CARF does not turn every tap into a tax report, and a card issued offshore does not erase a reportable funding transaction at a reporting provider. Anyone selling a card on the claim that spending through it makes the underlying activity invisible is describing a product that, from 1 January 2027 in Singapore and Hong Kong, does not match how the reporting perimeter is drawn.",
            "Practical consequences are mundane, which is why they will catch people out. Self-certifications must be true: Hong Kong's law penalises knowingly or recklessly misleading self-certification, and Singapore's offence for failing to obtain one sits with the provider, which is precisely why providers will freeze the relationship rather than absorb the risk — from 2028 in Singapore, no valid certification from a pre-existing user means no relevant transactions until one arrives. Keep your tax-residence position consistent across the exchange, the card programme and your bank, because inconsistent answers are what due-diligence checks are designed to flag, and keep your own records of funding transactions, card top-ups and refunds so a 2028 report can be reconciled rather than reconstructed. None of this is tax advice for any individual; it is a description of a reporting system whose first data year started today. If your residence or filing position is unclear, that is a question for a qualified adviser in the relevant jurisdiction, not for a card comparison table — and never use a borrowed identity, fabricated address proof or another person's documents to answer a self-certification or a KYC check.",
          ],
          zh: [
            "一张卡至少有两条腿，CARF 对它们的待遇不同。入金腿——在新加坡或香港报告型服务商卖加密换法币、在那里换成稳定币、或把资产转出到卡项目钱包——正是该框架汇总的兑换或转账活动。消费腿——用 Visa 或 Mastercard 预付卡买一杯 $40 咖啡——本身不是 $50,000 门槛下的可报告零售支付，且发卡方可能与为它入金的交易所处于完全不同的辖区。这一区分双向成立：CARF 不把每次拍卡变成税务报告，离岸发行的卡也不抹掉报告型服务商处的可报告入金交易。任何以「经它消费就能让底层活动隐形」卖卡的人，描述的产品与 2027 年 1 月 1 日起新加坡和香港的报告边界并不相符。",
            "实际后果很平常，正因如此会让人措手不及。自我证明必须真实：香港法律处罚明知或罔顾后果的误导性自我证明，新加坡未取得证明的罪责在服务商一方，这正是服务商会冻结关系而非吸收风险的原因——2028 年起在新加坡，存量用户无有效证明即无相关交易，直到补齐为止。让你的税务居民立场在交易所、卡项目与银行之间一致，因为不一致答案正是尽职调查要标记的；保留自己的入金交易、卡充值与退款记录，使 2028 年报告可核对而非重建。以上不是针对任何个人的税务意见；它是对一个首个数据年今天开始的报告系统的描述。若你的居住或申报立场不清，那是相关辖区合格顾问的问题，不是卡对比表的问题——也永远不要用借用身份、伪造住址证明或他人证件回答自我证明或 KYC 审查。",
          ],
        },
      },
      {
        heading: {
          en: "Coin98 Fusion Card: a clean end date, an open refund question",
          zh: "Coin98 Fusion Card：结束日干净，退款问题敞开",
        },
        paragraphs: {
          en: [
            "Coin98's announcement, made on X on 30 December 2026 and consistently reported since, is a model of the first half of a shutdown notice and a warning about the second. The Fusion Card — a Visa card topped up with crypto from the Coin98 Super Wallet, launched in November 2025 with Singapore's DCS Card Centre — remains usable until 15:59 UTC on 27 January 2027, 23:59 Singapore time, after which card transactions, payments to the card and new applications are no longer supported. Coin98 says the Super Wallet, users' digital assets and all other Coin98 services are unaffected, advises moving recurring charges to another payment method and using remaining balances before the deadline, and states that refunds are handled only by the DeCard (DCS) team through the DeCard app or official website, warning users never to send funds to or share card details with third parties and that neither Coin98 nor DCS will ask for a password, PIN, one-time code or seed phrase. Mainland China and the United States were always outside this card's supported markets, which were nine Asia-Pacific jurisdictions including Singapore, Malaysia, Thailand, the Philippines, Vietnam, Japan, South Korea, Taiwan and Australia, per tracker readings of its terms.",
            "What the notice does not contain is the part that determines whether a leftover balance is money or a claim: no separate deadline for submitting a refund request, and no estimate of how long refunds take. Coverage of the card's terms has noted a clause under which, if DCS ends the programme, a holder with no other DCS card must ask for the balance back in writing within 30 days of being notified or risk losing the right to recover it; counted from 30 December that would land in late January, days after the card stops. Coin98 has not confirmed whether that clause applies here or which date starts any clock, so treat late January 2027 as the real deadline rather than assuming an open-ended window, and treat the clause itself as unconfirmed until DCS confirms it to you in writing. The operational order is the same either way: stop topping up money you cannot spend in four weeks, move subscriptions and saved-card credentials now while test payments still work, spend the balance down on planned purchases, and if a residue remains, open the refund through DeCard's own app or website — typed by you, not via a link in a message — and keep the case reference. A wallet balance you control and a card balance an issuer owes you are different assets; this shutdown is a clean illustration of the difference.",
          ],
          zh: [
            "Coin98 于 2026 年 12 月 30 日在 X 发布的公告、此后被一致报道，是停服通知前半段的范本、后半段的警告。Fusion Card——一张用 Coin98 Super Wallet 加密资产充值的 Visa 卡，2025 年 11 月与新加坡 DCS Card Centre 推出——可用至 2027 年 1 月 27 日 15:59 UTC（新加坡时间 23:59），此后卡交易、向卡付款与新申请不再支持。Coin98 称 Super Wallet、用户数字资产与所有其他 Coin98 服务不受影响，建议把定期扣款迁到其他支付方式、截止前用掉剩余余额，并称退款只由 DeCard（DCS）团队经 DeCard App 或官网处理，警告用户永不向第三方汇款或分享卡信息，且 Coin98 与 DCS 都不会索要密码、PIN、一次性验证码或助记词。中国大陆与美国始终不在该卡支持市场内，其市场据追踪站对条款的读取为九个亚太辖区，包括新加坡、马来西亚、泰国、菲律宾、越南、日本、韩国、台湾与澳大利亚。",
            "公告没有包含的部分，决定剩余余额是钱还是债权：没有单独的退款申请截止日，也没有退款时长估计。对该卡条款的报道提到一条：若 DCS 终止项目，无其他 DCS 卡的持卡人须在被通知后 30 天内书面要求返还余额，否则可能失去追回权利；从 12 月 30 日起算将落在 1 月下旬、卡停用后数日。Coin98 未确认该条是否适用于本次、任何时钟从哪天起算，因此把 2027 年 1 月下旬视为真正截止、不要假设窗口无限期，并把该条本身视为未确认、直到 DCS 书面确认给你。操作顺序无论如何相同：停止充值四周内花不掉的钱，现在趁测试支付还能工作迁走订阅与已保存卡凭证，把余额花在计划内消费上，若仍有剩余，经 DeCard 自己的 App 或官网——由你输入、不是消息里的链接——开启退款并保留案件编号。你控制的钱包余额与发卡方欠你的卡余额是不同资产；这次停服干净地说明了区别。",
          ],
        },
      },
      {
        heading: {
          en: "Two recoveries: YouHodler's phased return and CEX.IO's 27-hour pause",
          zh: "两种恢复：YouHodler 分阶段回归与 CEX.IO 27 小时暂停",
        },
        paragraphs: {
          en: [
            "Security incidents in the last week of December produced two different recovery shapes, and the difference is instructive for anyone whose card is funded from a platform balance. YouHodler, offline since a 19 December 2026 attack, said in its 29 December update that Yield Account and Miner were back with loyalty levels protected and rewards recalculated through each period's scheduled end, that withdrawals and transfers would resume in stages with additional security measures starting 30 December, and that full trading access would be restored by 1 January 2027; its 31 December post says attackers reached the systems that run the app within minutes, that the company shut the platform down, confirmed on 26 December that customer funds were safe in its own assessment, and expects all trading back after 1 January, with some customers waiting longer as withdrawals reopen in stages. Earlier guidance still stands in that account: do not reuse old deposit addresses or saved QR codes, pause recurring transfers, expect new addresses in the app, and keep transaction IDs. Whether the card itself is fully restored is a separate question from whether trading is — trackers still listed the card under review at year-end, so cardholders should verify card status in the app rather than inferring it from a trading headline.",
            "CEX.IO's incident was shorter and, on the company's account, different in kind. Its status page shows fiat and crypto transaction processing paused from 08:23 UTC on 29 December 2026 after unusual activity was detected; its 30 December blog post says this was a targeted attack on an internal system combining distributed denial of service with methods that likely involved AI tools, that deposits and withdrawals were paused as a precaution while trading remained available throughout, that queued requests were held rather than lost, and that processing resumed in stages — deposits by 09:24 UTC on 30 December, withdrawals and other services by 11:37 UTC — with no evidence so far that customer funds were affected and a post-incident review still under way. Users may need to sign in again, and some transactions may take longer while queues clear. Both companies' no-loss statements are their own; neither is an independent audit, and CEX.IO has not named the affected system or published a technical post-mortem as of this check. The holder's lesson is not to rank the two incidents but to notice what each recovery required of users: patience with staged access in one case, re-authentication and queue-checking in the other, and in both cases a funding balance that could not move on the user's schedule. Size platform and card balances so that a week of staged recovery is survivable without borrowing against it.",
          ],
          zh: [
            "12 月最后一周的安全事件产生两种恢复形态，差异对任何卡由平台余额入金的人都有启示。自 2026 年 12 月 19 日攻击起离线的 YouHodler，在 12 月 29 日更新中称 Yield Account 与 Miner 已恢复、忠诚等级受保护、奖励按每期预定结束重算，提现与转账自 12 月 30 日起带额外安全措施分阶段恢复，全面交易 2027 年 1 月 1 日前恢复；其 12 月 31 日文章称攻击者在数分钟内到达运行 App 的系统，公司关停平台，12 月 26 日确认按其自身评估客户资金安全，并预计 1 月 1 日后全部交易恢复，提现分阶段重开时部分客户等待更久。该叙述中早期指引仍成立：不要复用旧充值地址或已保存二维码，暂停定期转账，预计 App 内发新地址，保留交易 ID。卡本身是否完全恢复与交易是否恢复是分开的问题——追踪站年末仍把该卡列为审查中，因此持卡人应在 App 核实卡状态、不要从交易标题推断。",
            "CEX.IO 的事件更短，且按公司说法性质不同。其状态页显示 2026 年 12 月 29 日 08:23 UTC 起法币与加密交易处理因检测到异常活动暂停；其 12 月 30 日博客称这是针对内部系统的定向攻击，结合分布式拒绝服务与可能涉及 AI 工具的方法，入金与提现预防性暂停而交易全程可用，排队请求被保留而非丢失，处理分阶段恢复——12 月 30 日 09:24 UTC 前入金、11:37 UTC 前提现与其他服务——迄今无证据显示客户资金受影响，事后审查仍在进行。用户可能需重新登录，队列清理时部分交易可能更久。两家公司的无损失声明都是自述；都不是独立审计，截至本次核查 CEX.IO 未点名受影响系统、未发布技术复盘。持卡人的教训不是给两起事件排名，而是注意每种恢复对用户的要求：一例是耐心等待分阶段访问，另一例是重新认证与查队列，两例中入金余额都不能按用户的时间表移动。把平台与卡余额控制在为期一周的分阶段恢复无需借债也能承受的规模。",
          ],
        },
      },
      {
        heading: {
          en: "MetaMask US, and the January checklist that follows",
          zh: "MetaMask 美区，以及随之而来的 1 月清单",
        },
        paragraphs: {
          en: [
            "One year-end date remains in a different evidential category, and it should stay there until MetaMask publishes otherwise. Multiple independent trackers logged a banner shown to US visitors on MetaMask's card page stating that the MetaMask Card is closing for US users on 31 December 2026 and that wallets and funds are not affected, with the linked notice page returning 404; MetaMask's official card page as read in late December confirms US sign-ups are temporarily closed, and its help centre documents the separate UK migration — pre-28 September 2026 UK virtual and Metal cards stopped on 29 December, replaced by an Immersve-issued virtual-only card on Base spending USDC, with re-verification using UK identity and address documents. No official dated US closure announcement, reason, replacement or treatment of leftover Credits balances had been published as of 1 January 2027 in the pages we could open, so the US date is tracker-logged, not independently confirmed by us. The prudent holder actions do not depend on resolving that: withdraw any Credits balance via the card home screen, move subscriptions and saved-card payments, and revoke the card's spending limits in the wallet, because a self-custody card's safety property — the wallet is unaffected — only helps if the delegations pointing at it are also cleaned up.",
            "January therefore asks for four distinct habits. Answer data requests truthfully and consistently, because CARF self-certifications in Singapore and Hong Kong are now live documents with 2028 consequences, not onboarding decoration. Respect hard card deadlines over soft assurances, because Coin98's 27 January stop is dated to the minute while its refund window is not dated at all. Verify recovery in your own account — a withdrawal that lands, a card that authorises, a queue that clears — rather than from a company's all-clear, whether that is YouHodler's staged return or CEX.IO's 27-hour pause. And keep the evidential labels straight: official pages and dated announcements in one column, tracker-logged banners and unconfirmed clauses in another, with balances sized for the second column being wrong. Prepaid and e-money card balances are not bank deposits and are generally not deposit-insured; issuers and platforms can freeze, migrate or terminate programmes; fees, eligibility and reporting rules change; and no cashback rate or recovery statement in this article is a promise of return or safety. The cheapest card in January is the one whose dates, forms and refund routes you have already handled.",
          ],
          zh: [
            "一个年末日期仍在不同的证据类别里，在 MetaMask 另行发布前应留在那里。多家独立追踪站记录了 MetaMask 卡页面向美国访客显示的横幅，称 MetaMask Card 2026 年 12 月 31 日对美国用户关闭、钱包与资金不受影响，所链通知页返回 404；12 月下旬读取的 MetaMask 官方卡页确认美国新申请暂时关闭，其帮助中心记录了分开的英国迁移——2026 年 9 月 28 日前发行的英国虚拟与 Metal 卡 12 月 29 日停用，由 Immersve 发行的仅虚拟卡替代、在 Base 上消费 USDC，需用英国身份与住址文件重新认证。截至 2027 年 1 月 1 日，我们能打开的页面中未发布官方带日期的美国关闭公告、原因、替代方案或剩余 Credits 余额处理，因此美国日期是追踪站记录、未经我们独立确认。谨慎的持卡人行动不依赖解决这一点：经卡主页提现任何 Credits 余额，迁走订阅与已保存卡支付，在钱包撤销卡的消费限额，因为自托管卡的安全属性——钱包不受影响——只有在指向它的授权也被清理时才有帮助。",
            "因此 1 月要求四种不同习惯。真实一致地回答数据请求，因为新加坡与香港 CARF 自我证明现在是带 2028 年后果的活文件、不是开户装饰。尊重硬性卡截止胜过软性保证，因为 Coin98 的 1 月 27 日停服精确到分钟、其退款窗口却完全没有日期。在自己账户核实恢复——一笔到账的提现、一张能授权的卡、一条清理的队列——而不是靠公司全-clear，无论那是 YouHodler 分阶段回归还是 CEX.IO 27 小时暂停。并把证据标签分清：官方页面与带日期公告一栏，追踪站记录横幅与未确认条款另一栏，余额按第二栏可能出错来定规模。预付与电子货币卡余额不是银行存款、通常不受存款保险；发卡方与平台可能冻结、迁移或终止项目；费率、资格与报告规则会变；本文任何返现率或恢复声明都不是收益或安全承诺。1 月最便宜的卡，是其日期、表格与退款路径你已处理好的那张。",
          ],
        },
        bullets: {
          en: [
            "CARF (checked 1 Jan 2027): Singapore regulations S 551/2026 and Hong Kong CARF provisions both operate from 1 Jan 2027. New users self-certify tax residence at onboarding; pre-existing users during 2027 (Singapore: obtain and check by 31 Dec 2027, no relevant transactions from 1 Jan 2028 without one). Aggregated reporting per user and asset type for exchanges, transfers (including to unknown wallets, addresses retained 5+ years in Singapore, not themselves reported) and retail payments above $50,000; CBDCs and specified e-money excluded. Singapore 2027 returns by 31 May 2028, exchanges intended from Sep 2028; Hong Kong first exchange planned 2028.",
            "Coin98 Fusion Card (announced 30 Dec 2026): usable until 15:59 UTC 27 Jan 2027 (23:59 SGT), then transactions, card payments and new applications end; Super Wallet and on-chain assets unaffected. Refunds only via DeCard (DCS) app or official website; no refund deadline or processing time announced, and a reported 30-day written-claim clause in the terms is unconfirmed for this shutdown — treat late January as the deadline. Move subscriptions, stop topping up beyond four weeks of spend, spend down, keep refund case reference. Mainland China and US were never supported markets.",
            "YouHodler (official updates 29 and 31 Dec 2026): Yield Account and Miner back, loyalty protected; withdrawals/transfers resume in stages from 30 Dec 2026, full trading due by/after 1 Jan 2027; company says customer funds safe in its own assessment, attackers reached app systems on 19 Dec. Do not reuse old deposit addresses, pause recurring transfers, verify card status separately in the app — trackers still listed the card under review at year-end.",
            "CEX.IO (official status page and 30 Dec 2026 blog): processing paused 08:23 UTC 29 Dec after unusual activity; company calls it a targeted attack (DDoS plus likely AI-assisted methods), trading stayed up, queues held; deposits back by 09:24 UTC and withdrawals by 11:37 UTC on 30 Dec, no evidence so far of affected customer funds, post-incident review ongoing, re-sign-in may be required. MetaMask US card closing 31 Dec 2026 remains tracker-logged from a US-only banner (linked notice 404); official pages confirm US sign-ups closed and the UK Immersve migration, no dated US announcement opened as of 1 Jan 2027. Risk reminder: prepaid/e-money balances are not deposits, programmes can freeze or end, and company no-loss statements are not independent audits.",
          ],
          zh: [
            "CARF（2027 年 1 月 1 日核查）：新加坡法规 S 551/2026 与香港 CARF 条款均自 2027 年 1 月 1 日运行。新用户开户时自我证明税务居民；存量用户于 2027 年内（新加坡：2027 年 12 月 31 日前取得并核查，2028 年 1 月 1 日起无证明即无相关交易）。按用户与资产类型汇总报告兑换、转账（含转至未知钱包，地址在新加坡保留 5 年以上、本身不报告）与超过 $50,000 的零售支付；央行数字货币与特定电子货币排除。新加坡 2027 年申报 2028 年 5 月 31 日前，拟自 2028 年 9 月交换；香港首次交换计划 2028 年。",
            "Coin98 Fusion Card（2026 年 12 月 30 日宣布）：可用至 2027 年 1 月 27 日 15:59 UTC（23:59 SGT），此后交易、向卡付款与新申请结束；Super Wallet 与链上资产不受影响。退款只经 DeCard（DCS）App 或官网；未公布退款截止日或处理时长，报道的条款中 30 天书面索赔条对本次停服未确认——把 1 月下旬视为截止。迁走订阅，停止充值超过四周消费，花掉余额，保留退款案件编号。中国大陆与美国从未是支持市场。",
            "YouHodler（官方 2026 年 12 月 29 日与 31 日更新）：Yield Account 与 Miner 恢复，忠诚受保护；提现/转账自 2026 年 12 月 30 日分阶段恢复，全面交易定于 2027 年 1 月 1 日前/后；公司称按其自身评估客户资金安全，攻击者 12 月 19 日到达 App 系统。不要复用旧充值地址，暂停定期转账，在 App 分开核实卡状态——追踪站年末仍把该卡列为审查中。",
            "CEX.IO（官方状态页与 2026 年 12 月 30 日博客）：12 月 29 日 08:23 UTC 因异常活动暂停处理；公司称定向攻击（DDoS 加可能 AI 辅助方法），交易保持，队列保留；12 月 30 日 09:24 UTC 前入金恢复、11:37 UTC 前提现恢复，迄今无客户资金受影响证据，事后审查进行中，可能需重新登录。MetaMask 美区卡 2026 年 12 月 31 日关闭仍是追踪站记录的美国专属横幅（所链通知 404）；官方页面确认美国新申请关闭与英国 Immersve 迁移，截至 2027 年 1 月 1 日未打开带日期美国公告。风险提示：预付/电子货币余额不是存款，项目可能冻结或结束，公司无损失声明不是独立审计。",
          ],
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Does CARF mean my card purchases in Singapore or Hong Kong are now reported?",
          zh: "CARF 意味着我在新加坡或香港的刷卡现在被报告吗？",
        },
        a: {
          en: "Not each purchase. From 1 January 2027, reporting providers in Singapore and Hong Kong collect tax-residence self-certifications and will report aggregated exchanges, transfers and retail payment transactions above $50,000 per user and asset type, with 2027 data first filed in 2028. A small card purchase is not itself a reportable retail payment under that threshold, but funding activity at a reporting provider — selling crypto, swapping, transferring out to a card programme — is the kind of activity aggregated. Specified e-money products and CBDCs are excluded from relevant crypto-assets, so classification depends on the provider and product. This is general information about a reporting system, not tax advice.",
          zh: "不是每笔消费。2027 年 1 月 1 日起，新加坡与香港报告型服务商收集税务居民自我证明，并将按用户与资产类型汇总报告兑换、转账与超过 $50,000 的零售支付，2027 年数据 2028 年首次申报。小额刷卡本身在该门槛下不是可报告零售支付，但在报告型服务商的入金活动——卖加密、兑换、转出到卡项目——是被汇总的活动类型。特定电子货币产品与央行数字货币排除在相关加密资产外，因此分类取决于服务商与产品。这是关于报告系统的一般信息，不是税务意见。",
        },
      },
      {
        q: {
          en: "What should a Coin98 Fusion Card holder do before 27 January 2027?",
          zh: "Coin98 Fusion Card 持卡人在 2027 年 1 月 27 日前应做什么？",
        },
        a: {
          en: "Move recurring charges and saved-card credentials to another payment method now, stop topping up more than you can spend in four weeks, and spend the balance down before 15:59 UTC on 27 January 2027. If a balance remains, request a refund only through the DeCard (DCS) app or official website that you navigate to yourself, and keep the case reference. Coin98 announced no refund deadline or processing time, and a reported 30-day written-claim clause is unconfirmed for this shutdown, so do not assume an open-ended window — treat late January as the deadline and get DCS's position in writing.",
          zh: "现在把定期扣款与已保存卡凭证迁到其他支付方式，停止充值超过四周能花掉的金额，并在 2027 年 1 月 27 日 15:59 UTC 前花掉余额。若仍有余额，只经你自己导航到的 DeCard（DCS）App 或官网申请退款，并保留案件编号。Coin98 未公布退款截止日或处理时长，报道的 30 天书面索赔条对本次停服未确认，因此不要假设窗口无限期——把 1 月下旬视为截止，并取得 DCS 的书面立场。",
        },
      },
      {
        q: {
          en: "YouHodler and CEX.IO both say funds are safe. Is that verified?",
          zh: "YouHodler 与 CEX.IO 都称资金安全。核实了吗？",
        },
        a: {
          en: "Those are the companies' own statements, not independent audits. YouHodler said on 26 December 2026 that customer funds were safe in its assessment, restored Yield Account and Miner on 29 December, phased withdrawals from 30 December and targeted full trading by 1 January 2027. CEX.IO said its internal investigation found no evidence so far that customer funds were affected, restored deposits by 09:24 UTC and withdrawals by 11:37 UTC on 30 December, and continues a post-incident review without yet naming the affected system. Verify in your own account — a landed withdrawal, a cleared queue, a working card — and keep balances sized for staged recovery.",
          zh: "那是公司自述，不是独立审计。YouHodler 2026 年 12 月 26 日称按其评估客户资金安全，12 月 29 日恢复 Yield Account 与 Miner，12 月 30 日起分阶段提现，目标 2027 年 1 月 1 日前全面交易。CEX.IO 称内部调查迄今未发现客户资金受影响证据，12 月 30 日 09:24 UTC 前恢复入金、11:37 UTC 前恢复提现，事后审查继续且尚未点名受影响系统。在自己账户核实——到账的提现、清理的队列、能用的卡——并把余额控制在能承受分阶段恢复的规模。",
        },
      },
      {
        q: {
          en: "Did MetaMask Card definitely close for US users on 31 December 2026?",
          zh: "MetaMask Card 确定于 2026 年 12 月 31 日对美国用户关闭了吗？",
        },
        a: {
          en: "It is tracker-logged, not independently confirmed by us. Independent trackers recorded a US-only banner on MetaMask's card page stating the card closes for US users on 31 December 2026 with wallets and funds unaffected, and the linked notice returned 404. Official pages we could open as of 1 January 2027 confirm US sign-ups are temporarily closed and document the UK migration to Immersve, but contain no dated US closure announcement, reason, replacement or leftover-Credits treatment. US holders should still withdraw Credits, move subscriptions and revoke spending limits, and check the app for notices addressed to them.",
          zh: "它是追踪站记录，未经我们独立确认。独立追踪站记录了 MetaMask 卡页面美国专属横幅，称该卡 2026 年 12 月 31 日对美国用户关闭、钱包与资金不受影响，所链通知返回 404。截至 2027 年 1 月 1 日我们能打开的官方页面确认美国新申请暂时关闭并记录英国迁移至 Immersve，但不含带日期美国关闭公告、原因、替代方案或剩余 Credits 处理。美国持卡人仍应提现 Credits、迁走订阅、撤销消费限额，并检查 App 中针对自己的通知。",
        },
      },
    ],
  },
  {
    slug: "sykka-virtual-card-launch-january-2027-fees-kausd-china-excluded",
    category: "fee-audit",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    readMinutes: 9,
    title: {
      en: "Sykka's New Virtual Card, Audited on Launch Week: 1.5% Back on the Free Tier, but Rewards Are KaUSD You Cannot Withdraw, Non-USD Spending Costs the Same 1.5%, and Chinese Nationals Are Explicitly Excluded From Identity Verification",
      zh: "Sykka 新虚拟卡上线周审计：免费档 1.5% 返现，但奖励是不能提现的 KaUSD，非美元消费同样收 1.5%，且中国籍人士被明确排除在身份验证之外",
    },
    description: {
      en: "Checked on 2 January 2027 against Sykka's own help centre and its 1 January 2027 launch release: Sykka, developed by Hong Kong-incorporated Photon Dance Technology Limited, launched a USD-denominated virtual Mastercard funded by USDT (Ethereum and TRON) or USDC (Ethereum), with cards issued in Hong Kong, no monthly, annual or card-management fee, free USD transactions, a 1.5% foreign-exchange fee on non-USD transactions, a $0.20 small-transaction fee at $10 or below and a $0.50 fee for declines caused by insufficient balance. Membership is Go free with 1.5% back on the first $2,000 of eligible monthly spending, Pro at $599 a year with 2% on the first $5,000, and Max at $1,599 a year with 3% on the first $10,000 — paid in KaUSD, an internal rewards unit that cannot be withdrawn, redeemed for cash or used to pay fees, pending 14 days after settlement and then claimable for 30 days before it expires. Sykka's help centre, updated 30 December 2026, lists China among countries whose nationals cannot complete identity verification and where registration is restricted. The issuing institution, published spending limits and the stablecoin conversion rate or spread were not named in the official pages we opened. In the United States, the OCC confirmed on 14 December 2026 that payment stablecoin issuers must comply with the GENIUS Act from 18 January 2027, with applications and waiver requests now being accepted.",
      zh: "2027 年 1 月 2 日对照 Sykka 官方帮助中心与 2027 年 1 月 1 日上线新闻稿核查：由香港注册的 Photon Dance Technology Limited 开发的 Sykka 推出美元计价虚拟 Mastercard，以 USDT（以太坊与 TRON）或 USDC（以太坊）入金，卡在香港发行，无月费、年费或卡管理费，美元交易免费，非美元交易收 1.5% 外汇费，$10 及以下小额交易收 $0.20，因余额不足被拒收 $0.50。会员分三档：Go 免费、每月首 $2,000 合资格消费返 1.5%；Pro 年费 $599、首 $5,000 返 2%；Max 年费 $1,599、首 $10,000 返 3%——奖励以 KaUSD 支付，这是不能提现、不能兑现金、不能付费用的内部奖励单位，结算后待处理 14 天、之后 30 天内领取、逾期作废。Sykka 帮助中心 2026 年 12 月 30 日更新的页面把中国列入其国民无法完成身份验证、且注册受限的国家。我们打开的官方页面未点名发卡机构、未公布消费限额、未给出稳定币兑换汇率或价差。在美国，OCC 2026 年 12 月 14 日确认支付稳定币发行人须自 2027 年 1 月 18 日起遵守 GENIUS Act，申请与豁免请求现已接受。",
    },
    tldr: {
      en: "A new card launched on 1 January 2027 is a useful test of how to read any launch. Sykka's free Go tier is genuinely simple on the surface — one free virtual card, USD spending free of Sykka transaction fees, 1.5% back on the first $2,000 a month — but three qualifiers decide its real value. First, eligibility: Sykka's own help centre says nationals of China, among ten listed countries and regions, cannot complete identity verification, and registration from China is restricted, so a mainland-ID holder cannot treat this as an available option. Second, the reward is not cash: KaUSD can only be spent toward eligible purchases inside Sykka, arrives after a 14-day pending period, must be claimed within 30 days, and can be clawed back after refunds. Third, the fee schedule quietly cancels the headline for many users: non-USD spending costs 1.5%, exactly the free tier's reward rate, and purchases of $10 or less carry a flat $0.20. The paid tiers need roughly $4,000 a month of eligible spending for Pro to beat free Go, and roughly $5,442 a month for Max to beat Go, assuming KaUSD is worth face value to you and every dollar is eligible USD spending claimed on time. Prepaid and custodial balances are not deposits; the launch release itself says Sykka is not a bank and assets are not covered by government-backed deposit insurance.",
      zh: "一张 2027 年 1 月 1 日上线的新卡，是检验如何读任何上线公告的好样本。Sykka 免费 Go 档表面确实简单——一张免费虚拟卡，美元消费免 Sykka 交易费，每月首 $2,000 返 1.5%——但三个限定决定其真实价值。第一，资格：Sykka 官方帮助中心称，包括中国在内的十个所列国家和地区的国民无法完成身份验证，且来自中国的注册受限，因此大陆身份证持有者不能把它当作可用选项。第二，奖励不是现金：KaUSD 只能在 Sykka 内抵扣合资格消费，14 天待处理期后到达，须 30 天内领取，退款后可被追回。第三，费率表悄悄抵消许多用户的标题数字：非美元消费收 1.5%，恰等于免费档奖励率，$10 及以下消费另收固定 $0.20。付费档需要每月约 $4,000 合资格消费，Pro 才胜过免费 Go；Max 胜过 Go 需要每月约 $5,442，前提是 KaUSD 对你值面值、且每美元都是按时领取的合资格美元消费。预付与托管余额不是存款；上线新闻稿本身称 Sykka 不是银行、资产不受政府存款保险覆盖。",
    },
    relatedCards: [
      "redotpay",
      "kast-card",
    ],
    sections: [
      {
        heading: {
          en: "What launched, and what kind of evidence a launch is",
          zh: "上线了什么，以及上线公告是哪种证据",
        },
        paragraphs: {
          en: [
            "Sykka announced its virtual card on 1 January 2027 in a paid press release carried by CoinDesk, which states it was provided by Sykka and not written or endorsed by CoinDesk; that label matters, because a launch release is a company's own description, not independent verification. The product, as Sykka describes it and as its help centre corroborates in more detail, is a USD-denominated virtual Mastercard for online and cross-border purchases, funded from custodial USDT or USDC balances. Deposits are accepted in USDT on Ethereum and TRON and USDC on Ethereum, with a $1 minimum and no Sykka deposit fee, though the sending wallet or exchange may charge its own. Holders of both stablecoins choose a payment priority, and any KaUSD balance is spent first automatically. Cards are issued in Hong Kong, every card settles in USD with no HKD version, physical cards are listed as coming soon, Apple Pay is not currently supported, and the fee page mentions Google Pay without an additional Sykka fee. The app is downloadable in more than 130 countries and regions, but Sykka itself separates download availability from account registration, card issuance and card use, each subject to eligibility and geographic restrictions — the first place launch marketing and usable reality diverge.",
            "Two structural facts deserve more weight than the cashback headline. The first is custody: Sykka says deposited stablecoins are held separately from company assets in pooled custody wallets, with individual balances on internal ledgers reconciled against on-chain holdings, and that it is not a bank and user assets are not covered by government-backed deposit insurance. Pooled custody with an internal ledger is a normal model for card programmes, but it means your balance is a claim on Sykka's records and solvency, not coins in a wallet you control and not an insured deposit; the balance you keep there should be spending money, not savings. The second is what the official pages do not name. As of 2 January 2027, the help-centre pages we opened do not identify the issuing institution behind the Hong Kong-issued Mastercard, do not publish single-transaction, daily or monthly limits — the FAQ says limits are set by the issuing system, visible only in the app under Card, Limits, and cannot be adjusted by the user — and do not state the rate or spread at which USDT or USDC is converted when a USD card payment settles, beyond saying the app displays applicable fees and exchange rates before confirmation. There is also a small internal inconsistency worth noticing: the FAQ says each account has a single card for now, while the membership page prices two free virtual cards for Pro, five for Max and maximums of three, five and ten cards. None of this makes the card illegitimate; it makes the launch-week questions precise. Who issues it, what are the limits, and what conversion rate do you actually get are unconfirmed until Sykka publishes them or your own small test transaction shows them.",
          ],
          zh: [
            "Sykka 于 2027 年 1 月 1 日在一份由 CoinDesk 刊载的付费新闻稿中宣布其虚拟卡，CoinDesk 明示该稿由 Sykka 提供、非其撰写或背书；这个标签重要，因为上线新闻稿是公司自述，不是独立核实。该产品按 Sykka 描述、并经其帮助中心更详细印证，是一张美元计价虚拟 Mastercard，用于线上与跨境消费，由托管的 USDT 或 USDC 余额入金。充值接受以太坊与 TRON 上的 USDT、以太坊上的 USDC，最低 $1，Sykka 不收充值费，但发送钱包或交易所可能收费。两种稳定币都持有者选择支付优先级，任何 KaUSD 余额自动优先消费。卡在香港发行，每张卡以美元结算、无港元版，实体卡列为即将推出，目前不支持 Apple Pay，费率页提到 Google Pay 且 Sykka 不另收费。App 可在 130 多个国家和地区下载，但 Sykka 本身把下载可用性与账户注册、发卡、卡使用分开，各受资格与地理限制——这是上线营销与可用现实分叉的第一处。",
            "两个结构事实比返现标题更值得权重。第一是托管：Sykka 称存入的稳定币与公司资产分开、存放在集合托管钱包中，个人余额记在内部账本并与链上持有对账，且它不是银行、用户资产不受政府存款保险覆盖。集合托管加内部账本是卡项目的正常模式，但意味着你的余额是对 Sykka 记录与偿付能力的债权，不是你控制的钱包里的币，也不是受保存款；放在那里的余额应是消费钱、不是储蓄。第二是官方页面没有点名的东西。截至 2027 年 1 月 2 日，我们打开的帮助中心页面未指明香港发行 Mastercard 背后的发卡机构，未公布单笔、每日或每月限额——FAQ 称限额由发行系统设定、只能在 App 的卡、限额下查看、用户不能调整——也未说明美元卡支付结算时 USDT 或 USDC 的兑换汇率或价差，只称 App 在确认前显示适用费用与汇率。还有一处小的内部不一致值得注意：FAQ 称目前每账户一张卡，而会员页为 Pro 定价两张免费虚拟卡、Max 五张，最高分别为三、五、十张。这些都不使该卡不正当；它们使上线周的问题精确。谁发行、限额多少、你实际拿到什么兑换率，在 Sykka 公布或你自己的小额测试交易显示之前，都是未确认。",
          ],
        },
      },
      {
        heading: {
          en: "Eligibility first: China is on Sykka's own exclusion list",
          zh: "资格优先：中国在 Sykka 自己的排除名单上",
        },
        paragraphs: {
          en: [
            "For readers of this site, the decisive page is not the launch release but two help-centre articles updated on 30 December 2026. One, on countries and regions not supported for identity verification, lists Afghanistan, Belarus, Cuba, North Korea, Iran, Syria, Ukraine, China, Russia and Venezuela, and says that if you are a national of a listed country or region, Sykka is currently unable to complete your identity verification and therefore unable to provide a Sykka Card or other account-related services. The other lists the same ten, including China, as places from which new account registrations are not supported. Note the two different tests: nationality for identity verification, location for registration. A Chinese national living elsewhere is caught by the first wording; a person located in China is caught by the second. Sykka attributes the restrictions to external requirements including sanctions regulations, card-network rules and licensing conditions, and warns the list may change, sometimes without prior notice. Identity verification and a verified phone number are both required before a card can be opened, so there is no anonymous or light-KYC version of this product to fall back on.",
            "That puts Sykka in the same practical category for mainland-ID holders as RedotPay, whose official unsupported-regions page lists mainland China, and it is a useful reminder of a pattern this site has documented all December: a card can be marketed as global, downloadable in 130-plus countries and usable for cross-border purchases in far more, while the people who may actually pass KYC are a much smaller set defined by nationality and residence. Download counts and merchant-acceptance counts are not eligibility. Do not try to route around an exclusion list with a borrowed identity, someone else's documents, a fabricated address or a misrepresented nationality or residence; apart from the legal risk, a custodial balance in an account opened on false premises can be frozen at exactly the moment you need to withdraw it, and the refund and dispute rights in the terms belong to the verified holder. If your nationality and residence are genuinely eligible, the remaining questions are price and reward quality, which is where the fee schedule earns a close read.",
          ],
          zh: [
            "对本站读者而言，决定性页面不是上线新闻稿，而是两篇 2026 年 12 月 30 日更新的帮助中心文章。一篇关于不支持身份验证的国家和地区，列出阿富汗、白俄罗斯、古巴、朝鲜、伊朗、叙利亚、乌克兰、中国、俄罗斯与委内瑞拉，并称若你是所列国家或地区的国民，Sykka 目前无法完成你的身份验证，因此无法提供 Sykka Card 或其他账户相关服务。另一篇把同样的十个、包括中国，列为不支持新账户注册的地方。注意两个不同测试：身份验证看国籍，注册看所在地。居住在别处的中国国民被第一种措辞涵盖；位于中国的人被第二种涵盖。Sykka 把限制归因于外部要求，包括制裁法规、卡组织规则与牌照条件，并警告名单可能变化、有时不事先通知。开卡前身份验证与已验证手机号都必需，因此该产品没有匿名或轻 KYC 版本可退守。",
            "这使 Sykka 对大陆身份证持有者而言与 RedotPay 处于同一实际类别，后者官方不支持地区页列出中国大陆；这也是本站整个 12 月记录的模式的有用提醒：一张卡可以被营销为全球、130 多国可下载、跨境消费可用范围更广，而实际能通过 KYC 的人是由国籍与居住定义的更小集合。下载数与商户受理数不是资格。不要试图用借用身份、他人证件、伪造地址或虚报国籍、居住绕过排除名单；除法律风险外，以虚假前提开立账户中的托管余额可能恰在你需要提现时被冻结，条款中的退款与争议权利属于已验证持卡人。若你的国籍与居住真正合资格，剩下的问题是价格与奖励质量，这正是费率表值得细读之处。",
          ],
        },
      },
      {
        heading: {
          en: "The fee schedule cancels the headline for non-USD and small spending",
          zh: "费率表抵消非美元与小额消费的标题数字",
        },
        paragraphs: {
          en: [
            "Sykka's published transaction fees are short enough to memorise, which is to its credit. USD transactions are free of Sykka transaction fees. Non-USD transactions carry a 1.5% foreign-exchange fee on the transaction amount, and because every card settles in USD, that applies to a Hong Kong user paying in HKD just as much as to a traveller paying in euros; the FAQ makes the point explicitly that it is about currency, not location. Transactions of $10 or less carry a flat $0.20 small-transaction fee, and for a non-USD purchase at or below $10 both fees apply. A decline caused by insufficient balance in the payment-priority asset costs $0.50 per attempt, while other declines are free, which makes an underfunded subscription card a small recurring leak rather than a harmless failure. There are no card-management, monthly or annual card fees, additional virtual cards cost $10 each beyond the free allowance, and withdrawals cost a flat $2 on Ethereum for USDT or USDC and $4 for USDT on TRON, with a $10 minimum. Fees on a refunded purchase — the 1.5% and the $0.20 — are not returned, and a processing hold that a merchant neither completes nor cancels can take 7 to 30 days to release.",
            "Now set that schedule against the rewards. On the free Go tier, eligible USD spending above $10 earns 1.5% in KaUSD with no Sykka transaction fee, which is a genuinely clean proposition if the conversion rate from your stablecoin is fair — the unconfirmed variable. Eligible non-USD spending on Go earns 1.5% and pays 1.5%, netting zero before any conversion spread and before valuing KaUSD at less than cash. Small spending is worse: a $5 purchase pays $0.20, which is 4% of the transaction, to earn at most $0.075 of KaUSD on Go, so the card is structurally unsuited to the small-ticket, many-transaction pattern that subscription and app-store spending often takes, unless individual charges exceed $10. Pro's 2% and Max's 3% restore a margin over the 1.5% foreign-exchange fee — 0.5 and 1.5 percentage points respectively on eligible non-USD spending — but only after paying $599 or $1,599 a year, which is the calculation the next section does properly. The general lesson travels beyond Sykka: compare a card's reward rate with its own fee schedule in the currency you actually spend, at the ticket size you actually spend, not with the zero in its marketing.",
          ],
          zh: [
            "Sykka 公布的交易费用短到可以背下来，这值得肯定。美元交易免 Sykka 交易费。非美元交易按交易金额收 1.5% 外汇费，且因为每张卡以美元结算，这适用于以港元付款的香港用户，正如适用于以欧元付款的旅行者；FAQ 明确指出这是货币问题、不是地点问题。$10 及以下交易收固定 $0.20 小额交易费，非美元且 $10 及以下两者都收。因支付优先级资产余额不足被拒，每次 $0.50，其他拒绝免费，这使资金不足的订阅卡成为小额持续泄漏、而非无害失败。无卡管理、月或年卡费，免费额度外额外虚拟卡每张 $10，提现以太坊 USDT 或 USDC 固定 $2、TRON USDT $4，最低 $10。已退款消费的费用——1.5% 与 $0.20——不退还，商户既不完成也不取消的处理中冻结可能需 7 至 30 天释放。",
            "现在把该表与奖励对照。免费 Go 档，$10 以上合资格美元消费赚 1.5% KaUSD 且无 Sykka 交易费，若你的稳定币兑换率公平，这是真正干净的主张——兑换率是未确认变量。Go 档合资格非美元消费赚 1.5%、付 1.5%，在任何兑换价差之前、在把 KaUSD 估值低于现金之前，净额为零。小额消费更差：一笔 $5 消费付 $0.20，即交易额 4%，在 Go 上至多赚 $0.075 KaUSD，因此该卡结构上不适合订阅与应用商店消费常有的小额多笔模式，除非单笔超过 $10。Pro 的 2% 与 Max 的 3% 在 1.5% 外汇费之上恢复边际——合资格非美元消费分别 0.5 与 1.5 个百分点——但前提是先付年费 $599 或 $1,599，这是下一节正式做的计算。一般教训超出 Sykka：把卡的奖励率与它自己的费率表比较，在你实际消费的货币、实际消费的单笔规模下，而不是与营销中的零比较。",
          ],
        },
      },
      {
        heading: {
          en: "Membership mathematics: what Pro and Max must earn back",
          zh: "会员数学：Pro 与 Max 必须赚回什么",
        },
        paragraphs: {
          en: [
            "Rewards are where precision matters most, because KaUSD is not cashback in the ordinary sense. Sykka's rewards terms describe KaUSD as an internal rewards ledger unit: it can be used toward eligible purchases, it is spent before your own funds automatically, and it cannot be independently withdrawn, transferred, sold, exchanged for cash or used to pay fees. Only the portion of a purchase paid with your own funds earns rewards, so spending KaUSD does not itself generate more KaUSD. Excluded categories in the launch release include crypto purchases, e-wallet reloads, gambling, taxes, money transfers, utilities and digital games, and eligibility is ultimately determined by the merchant category code on the settled transaction, which can differ between two purchases at the same merchant. After settlement a reward sits pending for 14 calendar days, then must be manually claimed within 30 days or it expires, normally without reissue. A full refund cancels the whole reward and a partial refund recalculates it, and if a reward already claimed or used must be recovered and your KaUSD balance is insufficient, Sykka may recover from other assets in the account, valuing KaUSD at $0.99 for that clawback calculation. A $5 welcome KaUSD, valid 30 days, is credited on account creation and unlocked by completing verification and opening a card. Value KaUSD at face only if you will reliably claim it and spend it on purchases you would have made anyway.",
            "With that caveat, the arithmetic is straightforward and unforgiving. Go free earns at most $30 a month in KaUSD — 1.5% of the first $2,000 — or $360 a year at the cap every month. Pro at $599 a year earns at most $100 a month, 2% of the first $5,000; against Go, Pro's extra reward must cover $599, which at eligible monthly spending above $2,000 means 2% of spending minus Go's capped $30 must exceed about $49.92 a month, putting break-even at roughly $3,996 of eligible spending every month, sustained for a year, in categories that qualify, claimed on time. Max at $1,599 a year earns at most $300 a month, 3% of the first $10,000; against Go it breaks even at roughly $5,442 of eligible monthly spending, and against Pro at roughly $6,112, because above $5,000 Pro is capped at $100 while Max keeps earning 3%. Below those thresholds the paid tiers are a subscription you buy with rewards you have not yet earned, and the thresholds rise further if any spending is non-USD — where the 1.5% fee applies to all tiers equally and so does not change the comparison between tiers, but reduces the net value of every tier — or in excluded categories, or in transactions of $10 or less, or if a month's reward expires unclaimed. Membership models like this, also seen at KAST and Plasma One in December's coverage, are not inherently bad; they are a bet on your own future spending volume, and the house sets the cap.",
          ],
          zh: [
            "奖励是最需要精确之处，因为 KaUSD 不是通常意义的返现。Sykka 奖励条款把 KaUSD 描述为内部奖励账本单位：可抵扣合资格消费，自动在自有资金之前消费，不能独立提现、转让、出售、兑现金或付费用。只有以自有资金支付的部分赚奖励，因此花 KaUSD 本身不产生更多 KaUSD。上线新闻稿所列排除类目包括加密购买、电子钱包充值、赌博、税款、汇款、公用事业与数字游戏，资格最终由已结算交易的商户类目代码决定，同一商户两笔消费可能不同。结算后奖励待处理 14 个日历日，然后须 30 天内手动领取否则作废，通常不补发。全额退款取消全部奖励，部分退款重新计算，若已领取或使用的奖励须追回且 KaUSD 余额不足，Sykka 可从账户其他资产追回，该追回计算中 KaUSD 估值 $0.99。开户赠送 5 KaUSD，有效期 30 天，完成验证并开卡后解锁。只有当你会可靠领取并把它花在本来就会做的消费上，才按面值估值 KaUSD。",
            "在该限定下，算术直接且不留情。免费 Go 每月至多赚 $30 KaUSD——首 $2,000 的 1.5%——每月达上限则每年 $360。年费 $599 的 Pro 每月至多 $100，即首 $5,000 的 2%；相对 Go，Pro 的额外奖励须覆盖 $599，这在每月合资格消费超过 $2,000 时意味着消费的 2% 减 Go 上限 $30 须超过每月约 $49.92，盈亏平衡约为每月 $3,996 合资格消费，持续一年、在合资格类目、按时领取。年费 $1,599 的 Max 每月至多 $300，即首 $10,000 的 3%；相对 Go 约每月 $5,442 合资格消费平衡，相对 Pro 约 $6,112，因为 $5,000 以上 Pro 上限 $100 而 Max 继续赚 3%。低于这些门槛，付费档是你用尚未赚到的奖励买的订阅，且若任何消费是非美元——1.5% 费用对所有档相同、因此不改变档间比较，但降低每一档净价值——或在排除类目、或 $10 及以下交易、或某月奖励未领取作废，门槛进一步上升。这样的会员模式在 12 月报道的 KAST 与 Plasma One 也见，并非本质上不好；它是对你自己未来消费量的押注，而上限由庄家设定。",
          ],
        },
      },
      {
        heading: {
          en: "18 January in the United States, and a launch-week checklist",
          zh: "美国 1 月 18 日，与上线周清单",
        },
        paragraphs: {
          en: [
            "Sykka's choice to fund from both USDT and USDC lands in a month when the distinction between stablecoins acquires a federal legal meaning in the United States. The Office of the Comptroller of the Currency said in Bulletin 2026-65, dated 14 December 2026, that payment stablecoin issuers in the United States must comply with the GENIUS Act beginning 18 January 2027, that issuing a payment stablecoin in the United States without being approved as a permitted payment stablecoin issuer generally carries criminal penalties, and that it is now accepting applications and waiver requests, including from foreign payment stablecoin issuers and nonbank entities seeking to be federal qualified issuers. The Act has no built-in implementation process for existing issuers, but a regulator may waive requirements for up to twelve months from 18 January 2027 for certain applicants with a pending application on that date, and the OCC generally expects to grant waivers from the prior-approval requirement to existing issuers with a fully operational issuance business, while identifying no generally applicable reason to waive other requirements. What that means for any particular coin you hold — including whether its issuer has applied, been approved or received a waiver — is not stated in the bulletin and should not be assumed from a card's decision to accept it. A Hong Kong-issued card accepting USDT and USDC is not a US issuance, and acceptance is not a regulatory endorsement in either direction.",
            "For any new card, Sykka included, the launch-week checklist that follows from December's shutdowns, migrations and fee changes is short. Confirm eligibility from the issuer's own nationality and residence lists before depositing anything, and treat download availability as no evidence at all. Identify the issuing institution and the custody model, and size the balance as an uninsured claim on a platform, not as a deposit. Read the full fee schedule in your spending currency and ticket size, including small-transaction, declined-transaction, withdrawal and refund-fee rules, and test the conversion rate with a small transaction before funding a month of spending. Value rewards at what they can actually become — cash, a withdrawable asset, or an internal unit with a claim window — and do the membership break-even on your last three months of real spending, not your intended spending. Finally, remember the standing risks this site repeats because December kept proving them: prepaid and e-money balances are not deposits, platforms and issuers can freeze, migrate or terminate programmes, fees and eligibility change with little notice, and no launch release, however clean its fee table, is a promise that any of today's terms survive the year. Sykka's free tier, for an eligible user spending in USD above $10 a transaction, is a reasonable product on paper; for a Chinese national, on Sykka's own current rules, it is not an available one, and that sentence should come before any discussion of its cashback.",
          ],
          zh: [
            "Sykka 选择同时以 USDT 与 USDC 入金，落在一个稳定币之间的区别在美国获得联邦法律意义的月份。货币监理署在 2026 年 12 月 14 日的 2026-65 号公报中称，美国支付稳定币发行人须自 2027 年 1 月 18 日起遵守 GENIUS Act，未获批为许可支付稳定币发行人而在美国发行支付稳定币通常带刑事处罚，且它现接受申请与豁免请求，包括来自外国支付稳定币发行人与寻求成为联邦合格发行人的非银行实体。该法没有为现有发行人内置实施流程，但监管者可为该日有待决申请的某些申请人豁免要求最长十二个月、自 2027 年 1 月 18 日起，OCC 通常预计向有完全运营发行业务的现有发行人授予事先批准要求豁免，同时未发现豁免其他要求的普遍适用理由。这对你持有的任何特定币意味着什么——包括其发行人是否已申请、获批或收到豁免——公报未说明，不应从一张卡决定接受它推断。接受 USDT 与 USDC 的香港发行卡不是美国发行，接受也不是任一方向的监管背书。",
            "对任何新卡、包括 Sykka，由 12 月停服、迁移与费率变化得出的上线周清单很短。存入任何东西前，从发卡方自己的国籍与居住名单确认资格，把下载可用性视为毫无证据。识别发卡机构与托管模式，把余额按对平台的无保险债权定规模、不是存款。按你的消费货币与单笔规模读完整费率表，包括小额交易、拒绝交易、提现与退款费用规则，入金一个月消费前用小额交易测试兑换率。按奖励实际能变成什么估值——现金、可提现资产、或带领取窗口的内部单位——并按你过去三个月真实消费做会员盈亏平衡、不是打算的消费。最后，记住本站重复的常设风险，因为 12 月不断证明它们：预付与电子货币余额不是存款，平台与发卡方可能冻结、迁移或终止项目，费率与资格变化通知很少，任何上线新闻稿、无论费率表多干净，都不承诺今日条款能活过今年。Sykka 免费档对合资格用户、以美元消费且单笔超过 $10，纸面上是合理产品；对中国国民，按 Sykka 自己现行规则，它不是可用产品，而这句话应在其返现讨论之前。",
          ],
        },
        bullets: {
          en: [
            "Sykka launch (1 Jan 2027 paid press release via CoinDesk, provided by Sykka, not CoinDesk-endorsed; help centre checked 2 Jan 2027): USD virtual Mastercard, cards issued in Hong Kong, developed by Hong Kong-incorporated Photon Dance Technology Limited; USDT on Ethereum/TRON and USDC on Ethereum, $1 minimum deposit, no Sykka deposit fee; custodial pooled wallets, internal-ledger balances, not a bank, no government-backed deposit insurance; physical card coming soon, Apple Pay not currently supported. Issuing institution, published spending limits and stablecoin conversion rate/spread not named in official pages opened — unconfirmed.",
            "Eligibility (help centre updated 30 Dec 2026): nationals of Afghanistan, Belarus, Cuba, North Korea, Iran, Syria, Ukraine, China, Russia and Venezuela cannot complete identity verification and cannot be provided a Sykka Card or other account services; registration from the same ten, including China, is restricted. Verified phone number and identity verification both required before opening a card. Download availability in 130+ countries is not eligibility; never use borrowed identity, others' documents or fabricated address/nationality/residence to circumvent an exclusion list.",
            "Fees (official fee schedule, checked 2 Jan 2027): USD transactions free; non-USD 1.5% foreign-exchange fee (all cards settle in USD, no HKD version); $0.20 on transactions of $10 or less, both fees together on non-USD at or below $10; $0.50 per decline caused by insufficient balance, other declines free; no card-management/monthly/annual card fee; extra virtual cards $10 each; withdrawals $2 (USDT/USDC on Ethereum) or $4 (USDT on TRON), $10 minimum; original fees not returned on refunds; merchant holds may take 7–30 days to release.",
            "Rewards and membership (official terms): Go free, 1.5% on first $2,000 eligible monthly spending (max $30/month); Pro $599/year, 2% on first $5,000 (max $100/month); Max $1,599/year, 3% on first $10,000 (max $300/month). Paid in KaUSD, an internal unit that cannot be withdrawn, transferred, sold, exchanged for cash or used to pay fees; only own-fund portion earns; excluded categories include crypto purchases, e-wallet reloads, gambling, taxes, transfers, utilities and digital games; 14-day pending after settlement, then 30 days to claim or it expires; refunds cancel or recalculate rewards, clawback may reach other account assets valuing KaUSD at $0.99. Break-even versus free Go, assuming face-value KaUSD and fully eligible claimed spending: Pro about $3,996/month, Max about $5,442/month (Max versus Pro about $6,112/month).",
            "GENIUS Act (OCC Bulletin 2026-65, 14 Dec 2026): US payment stablecoin issuers must comply from 18 Jan 2027; issuing in the US without permitted-issuer approval generally carries criminal penalties; OCC accepting applications and waiver requests, including from foreign issuers; waivers up to 12 months possible for certain pending applicants, generally expected for the prior-approval requirement for fully operational existing issuers. Any specific coin's application, approval or waiver status is not stated in the bulletin — unconfirmed; a card accepting a stablecoin is not a regulatory endorsement. Risk reminder: prepaid/custodial balances are not deposits, programmes can freeze, migrate or end, and fees and eligibility can change.",
          ],
          zh: [
            "Sykka 上线（2027 年 1 月 1 日经 CoinDesk 的付费新闻稿，由 Sykka 提供、非 CoinDesk 背书；帮助中心 2027 年 1 月 2 日核查）：美元虚拟 Mastercard，卡在香港发行，由香港注册 Photon Dance Technology Limited 开发；以太坊/TRON USDT 与以太坊 USDC，最低充值 $1，Sykka 不收充值费；托管集合钱包、内部账本余额，不是银行，无政府存款保险；实体卡即将推出，目前不支持 Apple Pay。发卡机构、公布的消费限额与稳定币兑换汇率/价差在打开的官方页面未点名——未确认。",
            "资格（帮助中心 2026 年 12 月 30 日更新）：阿富汗、白俄罗斯、古巴、朝鲜、伊朗、叙利亚、乌克兰、中国、俄罗斯与委内瑞拉国民无法完成身份验证、无法获提供 Sykka Card 或其他账户服务；来自同样十个、包括中国的注册受限。开卡前已验证手机号与身份验证都必需。130 多国可下载不是资格；永不用借用身份、他人证件或伪造地址/国籍/居住绕过排除名单。",
            "费用（官方费率表，2027 年 1 月 2 日核查）：美元交易免费；非美元 1.5% 外汇费（所有卡以美元结算，无港元版）；$10 及以下 $0.20，非美元且 $10 及以下两费同收；因余额不足被拒每次 $0.50，其他拒绝免费；无卡管理/月/年卡费；额外虚拟卡每张 $10；提现 $2（以太坊 USDT/USDC）或 $4（TRON USDT），最低 $10；退款不退原始费用；商户冻结可能需 7–30 天释放。",
            "奖励与会员（官方条款）：Go 免费，首 $2,000 合资格月消费返 1.5%（最高 $30/月）；Pro 年费 $599，首 $5,000 返 2%（最高 $100/月）；Max 年费 $1,599，首 $10,000 返 3%（最高 $300/月）。以 KaUSD 支付，内部单位不能提现、转让、出售、兑现金或付费用；只有自有资金部分赚奖励；排除类目包括加密购买、电子钱包充值、赌博、税款、汇款、公用事业与数字游戏；结算后待处理 14 天，然后 30 天领取否则作废；退款取消或重算奖励，追回可及账户其他资产、KaUSD 估值 $0.99。相对免费 Go 的盈亏平衡，假设 KaUSD 面值且消费完全合资格并领取：Pro 约 $3,996/月，Max 约 $5,442/月（Max 相对 Pro 约 $6,112/月）。",
            "GENIUS Act（OCC 2026-65 号公报，2026 年 12 月 14 日）：美国支付稳定币发行人须自 2027 年 1 月 18 日遵守；在美国未获许可发行人批准而发行通常带刑事处罚；OCC 接受申请与豁免请求，包括外国发行人；某些待决申请人可能获最长 12 个月豁免，通常预计针对完全运营现有发行人的事先批准要求。任何特定币的申请、批准或豁免状态公报未说明——未确认；卡接受某稳定币不是监管背书。风险提示：预付/托管余额不是存款，项目可能冻结、迁移或结束，费率与资格可能变化。",
          ],
        },
      },
    ],
    faqs: [
      {
        q: {
          en: "Can a mainland Chinese ID holder open a Sykka card?",
          zh: "大陆身份证持有者能开 Sykka 卡吗？",
        },
        a: {
          en: "On Sykka's current official rules, no. Its help centre, updated 30 December 2026, lists China among the countries whose nationals cannot complete identity verification, and says Sykka therefore cannot provide them a Sykka Card or other account-related services; registration from China is also restricted. Both identity verification and a verified phone number are required before opening a card, and app download availability in more than 130 countries does not change eligibility. Do not use a borrowed identity, another person's documents or a fabricated address, nationality or residence to get around the list — a custodial balance in such an account can be frozen, and the terms' refund and dispute rights belong to the verified holder.",
          zh: "按 Sykka 现行官方规则，不能。其帮助中心 2026 年 12 月 30 日更新，把中国列入其国民无法完成身份验证的国家，并称 Sykka 因此无法向他们提供 Sykka Card 或其他账户相关服务；来自中国的注册也受限。开卡前身份验证与已验证手机号都必需，App 在 130 多国可下载不改变资格。不要用借用身份、他人证件或伪造地址、国籍、居住绕过名单——此类账户中的托管余额可能被冻结，条款的退款与争议权利属于已验证持卡人。",
        },
      },
      {
        q: {
          en: "Is Sykka's 1.5% to 3% cashback paid in cash?",
          zh: "Sykka 的 1.5% 至 3% 返现以现金支付吗？",
        },
        a: {
          en: "No. Rewards are paid in KaUSD, which Sykka's terms describe as an internal rewards ledger unit. KaUSD can be used toward eligible purchases and is spent before your own funds automatically, but it cannot be independently withdrawn, transferred, sold, exchanged for cash or used to pay fees. Only the portion of a purchase paid with your own funds earns rewards, excluded categories include crypto purchases, e-wallet reloads, gambling, taxes, money transfers, utilities and digital games, and eligibility follows the settled transaction's merchant category code. A reward is pending for 14 days after settlement and must then be claimed within 30 days or it expires; refunds cancel or recalculate it, and recovery of an already-used reward can reach other assets in your account with KaUSD valued at $0.99.",
          zh: "不是。奖励以 KaUSD 支付，Sykka 条款将其描述为内部奖励账本单位。KaUSD 可抵扣合资格消费并自动在自有资金之前消费，但不能独立提现、转让、出售、兑现金或付费用。只有以自有资金支付的部分赚奖励，排除类目包括加密购买、电子钱包充值、赌博、税款、汇款、公用事业与数字游戏，资格依已结算交易的商户类目代码。奖励结算后待处理 14 天，然后须 30 天内领取否则作废；退款取消或重算它，追回已使用奖励可及账户其他资产、KaUSD 估值 $0.99。",
        },
      },
      {
        q: {
          en: "What does Sykka actually charge to spend?",
          zh: "Sykka 消费实际收什么费？",
        },
        a: {
          en: "Per its official fee schedule checked on 2 January 2027: USD transactions are free of Sykka transaction fees; non-USD transactions carry a 1.5% foreign-exchange fee, and since every card settles in USD with no HKD version, that includes HKD spending in Hong Kong; transactions of $10 or less carry a flat $0.20, with both fees applying to non-USD purchases at or below $10; a decline caused by insufficient balance costs $0.50, while other declines are free. There is no card-management, monthly or annual card fee, additional virtual cards cost $10 each, and withdrawals cost $2 on Ethereum or $4 for USDT on TRON with a $10 minimum. Original fees are not returned on refunds. The rate or spread at which USDT or USDC converts for a USD payment was not stated in the official pages we opened, so test it with a small transaction.",
          zh: "按其官方费率表、2027 年 1 月 2 日核查：美元交易免 Sykka 交易费；非美元交易收 1.5% 外汇费，且因每张卡以美元结算、无港元版，这包括在香港以港元消费；$10 及以下交易收固定 $0.20，非美元且 $10 及以下两费同收；因余额不足被拒收 $0.50，其他拒绝免费。无卡管理、月或年卡费，额外虚拟卡每张 $10，提现以太坊 $2 或 TRON USDT $4、最低 $10。退款不退原始费用。USDT 或 USDC 为美元支付兑换的汇率或价差在我们打开的官方页面未说明，因此用小额交易测试。",
        },
      },
      {
        q: {
          en: "Is Pro or Max worth paying for?",
          zh: "Pro 或 Max 值得付费吗？",
        },
        a: {
          en: "Only at sustained high eligible spending, on the published numbers. Go is free and earns 1.5% on the first $2,000 a month, at most $30 of KaUSD monthly. Pro costs $599 a year for 2% on the first $5,000, at most $100 monthly, and breaks even against Go at roughly $3,996 of eligible spending every month. Max costs $1,599 a year for 3% on the first $10,000, at most $300 monthly, breaking even against Go at roughly $5,442 a month and against Pro at roughly $6,112 a month. Those thresholds assume KaUSD is worth face value to you, every dollar is in an eligible category, rewards are claimed within the 30-day window after the 14-day pending period, and no reward is clawed back after a refund. Run the calculation on your last three months of actual spending, not planned spending.",
          zh: "按公布数字，只有持续高合资格消费才值得。Go 免费，首 $2,000/月返 1.5%，每月至多 $30 KaUSD。Pro 年费 $599，首 $5,000 返 2%，每月至多 $100，相对 Go 约每月 $3,996 合资格消费平衡。Max 年费 $1,599，首 $10,000 返 3%，每月至多 $300，相对 Go 约每月 $5,442 平衡、相对 Pro 约 $6,112。这些门槛假设 KaUSD 对你值面值、每美元在合资格类目、奖励在 14 天待处理后的 30 天窗口内领取、且无奖励因退款被追回。按你过去三个月实际消费计算、不是计划消费。",
        },
      },
      {
        q: {
          en: "What changes for stablecoins in the US on 18 January 2027?",
          zh: "2027 年 1 月 18 日美国稳定币有什么变化？",
        },
        a: {
          en: "The OCC's Bulletin 2026-65 of 14 December 2026 says payment stablecoin issuers in the United States must comply with the GENIUS Act beginning 18 January 2027, that issuing a payment stablecoin in the US without permitted-issuer approval generally carries criminal penalties, and that the OCC is accepting applications and waiver requests, including from foreign issuers. Waivers of up to twelve months are possible for certain applicants with an application pending on 18 January, and the OCC generally expects to grant waivers from the prior-approval requirement to fully operational existing issuers. The bulletin does not state any particular coin's application, approval or waiver status, so do not infer it from a card accepting that coin; Sykka's card is issued in Hong Kong and accepting USDT and USDC is not a US regulatory endorsement.",
          zh: "OCC 2026 年 12 月 14 日 2026-65 号公报称，美国支付稳定币发行人须自 2027 年 1 月 18 日起遵守 GENIUS Act，未获许可发行人批准在美国发行支付稳定币通常带刑事处罚，且 OCC 接受申请与豁免请求，包括外国发行人。1 月 18 日有待决申请的某些申请人可能获最长十二个月豁免，OCC 通常预计向完全运营的现有发行人授予事先批准要求豁免。公报未说明任何特定币的申请、批准或豁免状态，因此不要从卡接受该币推断；Sykka 的卡在香港发行，接受 USDT 与 USDC 不是美国监管背书。",
        },
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((g) => g.slug === slug);
}
