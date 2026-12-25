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
    relatedCards: ["etherfi-cash", "gnosis-pay", "bleap-card", "crypto-com-visa"],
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
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((g) => g.slug === slug);
}
