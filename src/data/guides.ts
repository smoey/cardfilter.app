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
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((g) => g.slug === slug);
}
