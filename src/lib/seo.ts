import type { Metadata } from "next";
import type { CryptoCard, Locale, MerchantSupport } from "@/types/card";
import { SITE_CONFIG } from "@/config/site";
import type { GuideArticle } from "@/data/guides";
import { isFieldUnverified } from "@/lib/card-catalog";

const ZH_MERCHANT_STATUS: Record<MerchantSupport, string> = {
  verified: "记录支持",
  partial: "部分可用（视卡段而定）",
  blocked: "易风控拒付",
  untested: "待实测",
};

const ORG_ID = `${SITE_CONFIG.siteUrl}/#organization`;

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  type = "website",
  publishedTime,
  modifiedTime,
  ogImage,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  ogImage?: string;
}): Metadata {
  const cleanPath = path === "/" ? "" : path;
  const enUrl = cleanPath
    ? `${SITE_CONFIG.siteUrl}${cleanPath}`
    : `${SITE_CONFIG.siteUrl}/`;
  const zhUrl = `${SITE_CONFIG.siteUrl}/zh${cleanPath}`;
  const canonicalUrl = locale === "zh" ? zhUrl : enUrl;
  const resolvedImage = ogImage
    ? ogImage.startsWith("http")
      ? ogImage
      : `${SITE_CONFIG.siteUrl}${ogImage}`
    : `${SITE_CONFIG.siteUrl}/opengraph-image`;

  return {
    metadataBase: new URL(SITE_CONFIG.siteUrl),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        zh: zhUrl,
        "x-default": enUrl,
      },
      types: {
        "application/rss+xml": [
          {
            url: `${SITE_CONFIG.siteUrl}/radar-${locale}.xml`,
            title:
              locale === "zh"
                ? "CardFilter 卡片目录动态 RSS"
                : "CardFilter Catalog Updates RSS",
          },
        ],
      },
    },
    openGraph: {
      type,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      title,
      description,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      alternateLocale: locale === "zh" ? ["en_US"] : ["zh_CN"],
      ...(resolvedImage
        ? { images: [{ url: resolvedImage, width: 1200, height: 630, alt: title }] }
        : {}),
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: SITE_CONFIG.twitterHandle,
      title,
      description,
      ...(resolvedImage ? { images: [resolvedImage] } : {}),
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.siteUrl}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_CONFIG.siteUrl}/apple-icon`,
      width: 180,
      height: 180,
    },
    sameAs: [
      `https://x.com/${SITE_CONFIG.twitterHandle.replace("@", "")}`,
      SITE_CONFIG.repoUrl,
    ],
    publishingPrinciples: `${SITE_CONFIG.siteUrl}/trust`,
    description: SITE_CONFIG.description.en,
  };
}

export function buildWebsiteSchema(locale: Locale) {
  const homeUrl =
    locale === "zh" ? `${SITE_CONFIG.siteUrl}/zh` : `${SITE_CONFIG.siteUrl}/`;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${homeUrl}#website`,
    name: SITE_CONFIG.brandName,
    url: homeUrl,
    inLanguage: locale === "zh" ? "zh-CN" : "en-US",
    description: SITE_CONFIG.description[locale],
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${homeUrl}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildDatasetSchema(
  locale: Locale,
  {
    totalCards,
    activeCards,
    totalIssuers,
    lastUpdated,
  }: {
    totalCards: number;
    activeCards: number;
    totalIssuers: number;
    lastUpdated: string;
  }
) {
  const zh = locale === "zh";
  const base = SITE_CONFIG.siteUrl;
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${base}/#catalog-dataset`,
    name: zh
      ? `CardFilter 全球 ${totalCards}+ 加密卡、U 卡与数字银行费率目录`
      : `CardFilter Global Crypto Card, Stablecoin U-Card & Neobank Fee Directory (${totalCards}+ Cards)`,
    description: zh
      ? `收录 ${totalIssuers} 家发行方共 ${totalCards} 张卡片（其中 ${activeCards} 张活跃），包含兑换费、非美元换汇费、基础与封顶返现、托管模式、地区资格及 ChatGPT/Claude/Apple Pay 支付兼容性记录。`
      : `Structured directory of ${totalCards} global crypto cards, stablecoin U-cards, neobanks, HK banks, and brokerage cards across ${totalIssuers} issuers (${activeCards} active), covering conversion spreads, FX fees, cashback caps, custody models, KYC eligibility, and AI SaaS billing records.`,
    url: zh ? `${base}/zh` : `${base}/`,
    inLanguage: zh ? ["zh-CN", "en-US"] : ["en-US", "zh-CN"],
    isAccessibleForFree: true,
    dateModified: lastUpdated,
    creator: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    measurementTechnique: `${base}${zh ? "/zh" : ""}/trust`,
    keywords: [
      "crypto card fees",
      "stablecoin U-card",
      "zero FX travel card",
      "ChatGPT Claude billing card",
      "self-custody crypto card",
      "加密卡费率",
      "U卡返现对比",
    ],
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "text/plain",
        contentUrl: `${base}/llms-full.txt`,
        name: "Complete Markdown Dataset (llms-full.txt)",
      },
      {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${base}/compare-index.json`,
        name: "Structured Comparison Catalog (JSON)",
      },
      {
        "@type": "DataDownload",
        encodingFormat: "application/rss+xml",
        contentUrl: `${base}/radar-${locale}.xml`,
        name: zh ? "卡片目录变更 RSS" : "Catalog Changelog RSS Feed",
      },
    ],
  };
}

export function buildItemListSchema({
  name,
  description,
  url,
  items,
}: {
  name: string;
  description?: string;
  url: string;
  items: { name: string; url: string }[];
}) {
  const fullUrl = url.startsWith("http") ? url : `${SITE_CONFIG.siteUrl}${url}`;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    ...(description ? { description } : {}),
    url: fullUrl,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url.startsWith("http")
        ? item.url
        : `${SITE_CONFIG.siteUrl}${item.url}`,
    })),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http")
        ? item.url
        : `${SITE_CONFIG.siteUrl}${item.url}`,
    })),
  };
}

export function buildCardFaqs(card: CryptoCard, locale: Locale) {
  const fxUnv = isFieldUnverified(card, "fx");
  const issUnv = isFieldUnverified(card, "issuance");
  const annUnv = isFieldUnverified(card, "annualFee");
  const cbUnv = isFieldUnverified(card, "cashback");
  const combinedFee = (
    card.fees.cryptoConversionPct + card.fees.fxNonUsdPct
  ).toFixed(1);

  if (locale === "zh") {
    const feeText = fxUnv
      ? `${card.name} 的兑换与非美元换汇费率目前标为待核验，请以发卡方最新费率页为准。`
      : `${card.name} 的加密货币兑换费为 ${card.fees.cryptoConversionPct}%，美元消费换汇费为 ${card.fees.fxUsdPct}%，非美元外币换汇费为 ${card.fees.fxNonUsdPct}%（非美消费综合约 ${combinedFee}%）。`;
    const fixedText = `虚拟卡开卡费${issUnv ? "待核验" : card.fees.virtualIssuanceUsd === 0 ? "免费" : `为 $${card.fees.virtualIssuanceUsd}`}，年费${annUnv ? "待核验" : card.fees.annualFeeUsd === 0 ? "免费" : `为 $${card.fees.annualFeeUsd}/年`}。`;
    const cashbackText = cbUnv
      ? `${card.name} 的返现比例目前标为待核验。${card.rewards.note.zh}`
      : `${card.name} 基础档返现为 ${card.rewards.baseCashbackPct}%（最高可达 ${card.rewards.maxCashbackPct}%），以 ${card.rewards.rewardToken} 结算。${card.rewards.note.zh}`;

    return [
      {
        q: `${card.name} 的真实兑换与换汇费率是多少？`,
        a: `${feeText}${fixedText}`,
      },
      {
        q: `${card.name} 的返现比例与封顶规则是什么？`,
        a: cashbackText,
      },
      {
        q: `${card.name} 支持 ChatGPT、Claude 和 Apple Pay 吗？`,
        a: `根据 CardFilter 收录资料，${card.name} 对 ChatGPT/OpenAI 状态为「${ZH_MERCHANT_STATUS[card.aiSaasMatrix.chatgpt]}」，Claude 状态为「${ZH_MERCHANT_STATUS[card.aiSaasMatrix.claude]}」，Apple Pay 支持状态为「${card.wallets.applePay == null ? "待核验" : card.wallets.applePay ? "支持" : "暂不支持"}」，微信/支付宝绑卡状态为「${ZH_MERCHANT_STATUS[card.wallets.alipayWechat]}」。`,
      },
      {
        q: `中国大陆身份或护照可以申请 ${card.name} 吗？`,
        a: `${card.eligibility.cnKycNote.zh} 当前覆盖地区：${card.eligibility.regionSummary.zh}（${card.eligibility.regionsCount}+ 地区）。`,
      },
    ];
  }

  const feeText = fxUnv
    ? `Conversion and non-USD FX fees for ${card.name} are currently unverified; confirm the latest schedule with ${card.issuer}. `
    : `${card.name} charges ${card.fees.cryptoConversionPct}% crypto conversion, ${card.fees.fxUsdPct}% USD FX, and ${card.fees.fxNonUsdPct}% non-USD FX (${combinedFee}% combined on non-USD spend). `;
  const fixedText = `Virtual card issuance is ${issUnv ? "unverified" : card.fees.virtualIssuanceUsd === 0 ? "free" : `$${card.fees.virtualIssuanceUsd}`}, and the annual fee is ${annUnv ? "unverified" : card.fees.annualFeeUsd === 0 ? "free" : `$${card.fees.annualFeeUsd}/year`}.`;
  const cashbackText = cbUnv
    ? `Cashback rates for ${card.name} are currently unverified. ${card.rewards.note.en}`
    : `${card.name} offers ${card.rewards.baseCashbackPct}% base cashback (up to ${card.rewards.maxCashbackPct}% on higher tiers), paid in ${card.rewards.rewardToken}. ${card.rewards.note.en}`;

  return [
    {
      q: `What are the true conversion and FX fees on ${card.name}?`,
      a: `${feeText}${fixedText}`,
    },
    {
      q: `How does ${card.name} cashback work?`,
      a: cashbackText,
    },
    {
      q: `Does ${card.name} work with ChatGPT, Claude, and Apple Pay?`,
      a: `According to catalog records, ${card.name} is "${card.aiSaasMatrix.chatgpt}" for ChatGPT/OpenAI, "${card.aiSaasMatrix.claude}" for Claude, ${card.wallets.applePay == null ? "has unknown Apple Pay support" : card.wallets.applePay ? "supports Apple Pay" : "does not currently support Apple Pay"}, and is "${card.wallets.alipayWechat}" for Alipay/WeChat Pay.`,
    },
    {
      q: `Who is eligible for ${card.name} and what is the KYC requirement?`,
      a: `${card.eligibility.cnKycNote.en} Supported coverage: ${card.eligibility.regionSummary.en} (${card.eligibility.regionsCount}+ regions).`,
    },
  ];
}

export function buildCardSchemas(card: CryptoCard, locale: Locale) {
  const url = `${SITE_CONFIG.siteUrl}${locale === "zh" ? "/zh" : ""}/cards/${card.slug}`;
  const faqs = buildCardFaqs(card, locale);
  const fxUnv = isFieldUnverified(card, "fx");
  const issUnv = isFieldUnverified(card, "issuance");
  const annUnv = isFieldUnverified(card, "annualFee");
  const cbUnv = isFieldUnverified(card, "cashback");

  const feeSpecParts = [
    `Virtual Issuance: ${issUnv ? "Unverified" : `$${card.fees.virtualIssuanceUsd}`}`,
    `Annual Fee: ${annUnv ? "Unverified" : `$${card.fees.annualFeeUsd}`}`,
    `Crypto Conversion: ${fxUnv ? "Unverified" : `${card.fees.cryptoConversionPct}%`}`,
    `Non-USD FX: ${fxUnv ? "Unverified" : `${card.fees.fxNonUsdPct}%`}`,
  ];

  const additionalProperty = [
    { "@type": "PropertyValue", name: "Card Network", value: card.network },
    { "@type": "PropertyValue", name: "Card Type", value: card.cardType },
    { "@type": "PropertyValue", name: "Custody Model", value: card.custody },
    { "@type": "PropertyValue", name: "Status", value: card.status },
    {
      "@type": "PropertyValue",
      name: "Base Cashback",
      value: cbUnv ? "Unverified" : `${card.rewards.baseCashbackPct}%`,
    },
    {
      "@type": "PropertyValue",
      name: "Max Cashback",
      value: cbUnv ? "Unverified" : `${card.rewards.maxCashbackPct}%`,
    },
    {
      "@type": "PropertyValue",
      name: "ChatGPT Billing Status",
      value: card.aiSaasMatrix.chatgpt,
    },
    {
      "@type": "PropertyValue",
      name: "Claude Billing Status",
      value: card.aiSaasMatrix.claude,
    },
    {
      "@type": "PropertyValue",
      name: "Apple Pay",
      value:
        card.wallets.applePay == null
          ? "Unknown"
          : card.wallets.applePay
            ? "Supported"
            : "Not Supported",
    },
    {
      "@type": "PropertyValue",
      name: "CN Eligibility",
      value: card.eligibility.cnEligibility,
    },
  ];

  const refs = [card.pricingUrl, card.termsUrl].filter(
    (u): u is string => Boolean(u)
  );

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: card.name,
    description: card.summary[locale],
    url,
    inLanguage: locale === "zh" ? "zh-CN" : "en-US",
    category: card.category ?? "crypto",
    image: `${SITE_CONFIG.siteUrl}/api/og?type=card&slug=${encodeURIComponent(card.slug)}&locale=${locale}`,
    brand: {
      "@type": "Brand",
      name: card.issuer,
    },
    provider: {
      "@type": "Organization",
      name: card.issuer,
    },
    feesAndCommissionsSpecification: feeSpecParts.join("; "),
    additionalProperty,
    ...(refs.length > 0 ? { sameAs: refs } : {}),
    ...(card.verifiedAt ? { dateModified: card.verifiedAt } : {}),
  };

  const faqSchema = buildFaqSchema(faqs);
  return { productSchema, faqSchema, faqs };
}

export function buildComparePairSummary(
  cardA: CryptoCard,
  cardB: CryptoCard,
  locale: Locale
) {
  const zh = locale === "zh";
  const fxAUnv = isFieldUnverified(cardA, "fx");
  const fxBUnv = isFieldUnverified(cardB, "fx");
  const cbAUnv = isFieldUnverified(cardA, "cashback");
  const cbBUnv = isFieldUnverified(cardB, "cashback");
  const feeA = cardA.fees.cryptoConversionPct + cardA.fees.fxNonUsdPct;
  const feeB = cardB.fees.cryptoConversionPct + cardB.fees.fxNonUsdPct;

  const feeSentence =
    fxAUnv || fxBUnv
      ? zh
        ? `两张卡中至少有一张的兑换或换汇费率标为待核验，建议查看下方明细表并核对官网条款。`
        : `At least one card has unverified conversion or FX fees; check the detailed breakdown below and confirm on the issuer's fee page.`
      : feeA === feeB
        ? zh
          ? `非美元综合费率（兑换+换汇）相同，均为 ${feeA.toFixed(1)}%。`
          : `Both cards carry the same combined conversion + non-USD FX fee (${feeA.toFixed(1)}%).`
        : feeA < feeB
          ? zh
            ? `费率方面，${cardA.name} 综合兑换+换汇更低（${feeA.toFixed(1)}% 对比 ${feeB.toFixed(1)}%）。`
            : `On fees, ${cardA.name} has lower combined conversion + non-USD FX cost (${feeA.toFixed(1)}% vs ${feeB.toFixed(1)}%).`
          : zh
            ? `费率方面，${cardB.name} 综合兑换+换汇更低（${feeB.toFixed(1)}% 对比 ${feeA.toFixed(1)}%）。`
            : `On fees, ${cardB.name} has lower combined conversion + non-USD FX cost (${feeB.toFixed(1)}% vs ${feeA.toFixed(1)}%).`;

  const cashbackSentence =
    cbAUnv || cbBUnv
      ? zh
        ? `返现方面存在待核验字段，请以已核验条款为准。`
        : `Cashback rates include an unverified entry; verify current tiers directly with the issuer.`
      : cardA.rewards.baseCashbackPct === cardB.rewards.baseCashbackPct
        ? zh
          ? `基础返现比例相同（${cardA.rewards.baseCashbackPct}%），最高档分别为 ${cardA.rewards.maxCashbackPct}% 与 ${cardB.rewards.maxCashbackPct}%。`
          : `Both start at ${cardA.rewards.baseCashbackPct}% base cashback (max ${cardA.rewards.maxCashbackPct}% vs ${cardB.rewards.maxCashbackPct}%).`
        : cardA.rewards.baseCashbackPct > cardB.rewards.baseCashbackPct
          ? zh
            ? `基础返现方面，${cardA.name} 更高（${cardA.rewards.baseCashbackPct}% 对比 ${cardB.rewards.baseCashbackPct}%）。`
            : `On rewards, ${cardA.name} pays higher base cashback (${cardA.rewards.baseCashbackPct}% vs ${cardB.rewards.baseCashbackPct}%).`
          : zh
            ? `基础返现方面，${cardB.name} 更高（${cardB.rewards.baseCashbackPct}% 对比 ${cardA.rewards.baseCashbackPct}%）。`
            : `On rewards, ${cardB.name} pays higher base cashback (${cardB.rewards.baseCashbackPct}% vs ${cardA.rewards.baseCashbackPct}%).`;

  const verdict = `${feeSentence} ${cashbackSentence}`;

  const faqs = zh
    ? [
        {
          q: `${cardA.name} 和 ${cardB.name} 哪张费用更低？`,
          a: `${feeSentence} 虚拟卡开卡费：${cardA.name} ${isFieldUnverified(cardA, "issuance") ? "待核验" : cardA.fees.virtualIssuanceUsd === 0 ? "免费" : `$${cardA.fees.virtualIssuanceUsd}`}，${cardB.name} ${isFieldUnverified(cardB, "issuance") ? "待核验" : cardB.fees.virtualIssuanceUsd === 0 ? "免费" : `$${cardB.fees.virtualIssuanceUsd}`}；年费分别为 ${isFieldUnverified(cardA, "annualFee") ? "待核验" : `$${cardA.fees.annualFeeUsd}`} 与 ${isFieldUnverified(cardB, "annualFee") ? "待核验" : `$${cardB.fees.annualFeeUsd}`}。`,
        },
        {
          q: `${cardA.name} 和 ${cardB.name} 哪张返现更高？`,
          a: `${cashbackSentence} 结算币种分别为 ${cardA.rewards.rewardToken} 与 ${cardB.rewards.rewardToken}。`,
        },
        {
          q: `${cardA.name} 与 ${cardB.name} 在 ChatGPT/Claude 与托管模式上有何区别？`,
          a: `${cardA.name} 为 ${cardA.custody} 模式，ChatGPT/Claude 状态为「${ZH_MERCHANT_STATUS[cardA.aiSaasMatrix.chatgpt]} / ${ZH_MERCHANT_STATUS[cardA.aiSaasMatrix.claude]}」；${cardB.name} 为 ${cardB.custody} 模式，ChatGPT/Claude 状态为「${ZH_MERCHANT_STATUS[cardB.aiSaasMatrix.chatgpt]} / ${ZH_MERCHANT_STATUS[cardB.aiSaasMatrix.claude]}」。`,
        },
      ]
    : [
        {
          q: `Which has lower fees, ${cardA.name} or ${cardB.name}?`,
          a: `${feeSentence} Virtual issuance is ${isFieldUnverified(cardA, "issuance") ? "unverified" : cardA.fees.virtualIssuanceUsd === 0 ? "free" : `$${cardA.fees.virtualIssuanceUsd}`} on ${cardA.name} vs ${isFieldUnverified(cardB, "issuance") ? "unverified" : cardB.fees.virtualIssuanceUsd === 0 ? "free" : `$${cardB.fees.virtualIssuanceUsd}`} on ${cardB.name}; annual fees are ${isFieldUnverified(cardA, "annualFee") ? "unverified" : `$${cardA.fees.annualFeeUsd}`} vs ${isFieldUnverified(cardB, "annualFee") ? "unverified" : `$${cardB.fees.annualFeeUsd}`}.`,
        },
        {
          q: `Which pays higher cashback, ${cardA.name} or ${cardB.name}?`,
          a: `${cashbackSentence} Rewards settle in ${cardA.rewards.rewardToken} and ${cardB.rewards.rewardToken}, respectively.`,
        },
        {
          q: `How do ${cardA.name} and ${cardB.name} compare on custody and AI billing?`,
          a: `${cardA.name} uses a ${cardA.custody} model (ChatGPT: ${cardA.aiSaasMatrix.chatgpt}, Claude: ${cardA.aiSaasMatrix.claude}), while ${cardB.name} uses a ${cardB.custody} model (ChatGPT: ${cardB.aiSaasMatrix.chatgpt}, Claude: ${cardB.aiSaasMatrix.claude}).`,
        },
      ];

  return { verdict, faqs };
}

export function buildHomeFaqs(
  locale: Locale,
  stats: { totalCards: number; activeCards: number; totalIssuers: number; selfCustodyCount: number }
) {
  if (locale === "zh") {
    return [
      {
        q: "CardFilter 如何计算加密卡和 U 卡的真实损耗与净收益？",
        a: "CardFilter 采用统一的首年测算口径：净收益 = 受月封顶约束的基础返现 −（开卡费 + 年费/月费 + 加密资产兑换点差 + 非美元外币换汇费）。已停发、锁仓门槛过高或关键费率标为待核验的卡片会自动从收益榜单排除，佣金不参与排名。",
      },
      {
        q: "目前收录了多少张卡片？覆盖哪些类型？",
        a: `目录共收录来自 ${stats.totalIssuers} 家发行方的 ${stats.totalCards} 张卡片（其中 ${stats.activeCards} 张活跃、${stats.selfCustodyCount} 张链上自托管卡），涵盖加密卡 / U 卡、数字银行与境外信用卡、香港银行卡以及券商借记卡。`,
      },
      {
        q: "哪些卡更适合绑定 ChatGPT、Claude 或 Cursor 订阅？",
        a: "建议优先查看「商户兼容性」下的 ChatGPT 与 Claude 专题页，或使用智能选卡助手筛选已记录支持且非美元/美元损耗更低的卡片。实际扣费仍受卡段 BIN、账单地址与发卡行风控影响。",
      },
      {
        q: "如何验证数据来源和最新政策变动？",
        a: "每张卡片详情页都会标明核验日期、发卡方官方费率/条款参考链接，以及待核验字段标注；全站目录字段改动会自动汇总在「卡片动态（Radar）」页面及 RSS 订阅源中。",
      },
    ];
  }

  return [
    {
      q: "How does CardFilter calculate true crypto card fees and net return?",
      a: "CardFilter models first-year economics as: Net Return = base cashback (subject to monthly reward caps) minus issuance fees, annual/monthly recurring fees, crypto conversion spread, and non-USD FX fees. Discontinued cards, high token-lockup tiers, and unverified fee records are excluded from rankings, and affiliate commissions never affect order.",
    },
    {
      q: "How many cards and issuers does CardFilter track?",
      a: `CardFilter tracks ${stats.totalCards} cards across ${stats.totalIssuers} issuers (${stats.activeCards} active, including ${stats.selfCustodyCount} self-custody cards), spanning crypto/stablecoin U-cards, global neobanks, Hong Kong banks, and brokerage debit cards.`,
    },
    {
      q: "Which crypto cards work best for ChatGPT, Claude, and Cursor billing?",
      a: "Use the Merchant Checker pages for ChatGPT, Claude, and Cursor/GitHub—or the Find My Card matcher—to filter cards with recorded billing support and low USD/FX conversion friction. Final authorization can still depend on BIN and billing region.",
    },
    {
      q: "How are CardFilter records verified and updated?",
      a: "Each card profile displays its review date, direct references to issuer pricing/terms pages, and explicit badges whenever a field is unverified. Catalog edits are published continuously in the Card Radar changelog and RSS feeds.",
    },
  ];
}

export function buildFaqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildArticleSchemas(article: GuideArticle, locale: Locale) {
  const url = `${SITE_CONFIG.siteUrl}${locale === "zh" ? "/zh" : ""}/guides/${article.slug}`;
  const ogUrl = `${SITE_CONFIG.siteUrl}/api/og?type=guide&slug=${encodeURIComponent(article.slug)}&locale=${locale}`;
  const textParts = [
    article.tldr[locale],
    ...article.sections.flatMap((s) => [
      s.heading[locale],
      ...s.paragraphs[locale],
      ...(s.bullets ? s.bullets[locale] : []),
    ]),
  ];
  const combined = textParts.join(" ");
  const wordCount =
    locale === "zh"
      ? combined.replace(/\s+/g, "").length
      : combined.trim().split(/\s+/).filter(Boolean).length;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[locale],
    description: article.description[locale],
    abstract: article.tldr[locale],
    url,
    image: {
      "@type": "ImageObject",
      url: ogUrl,
      width: 1200,
      height: 630,
    },
    inLanguage: locale === "zh" ? "zh-CN" : "en-US",
    articleSection: article.category,
    wordCount,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: `${SITE_CONFIG.brandName} Research Desk`,
      url: `${SITE_CONFIG.siteUrl}/trust`,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.siteUrl}/apple-icon`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".aeo-tldr"],
    },
    ...(article.relatedCards.length > 0
      ? {
          mentions: article.relatedCards.map((slug) => ({
            "@type": "FinancialProduct",
            url: `${SITE_CONFIG.siteUrl}${locale === "zh" ? "/zh" : ""}/cards/${slug}`,
          })),
        }
      : {}),
  };

  const faqSchema = buildFaqSchema(
    article.faqs.map((f) => ({ q: f.q[locale], a: f.a[locale] }))
  );

  return { articleSchema, faqSchema };
}

export function buildDataFeedSchema(
  locale: Locale,
  entries: { date: string; slug: string; name: string; label: string; from: string; to: string }[]
) {
  const zh = locale === "zh";
  const base = SITE_CONFIG.siteUrl;
  return {
    "@context": "https://schema.org",
    "@type": "DataFeed",
    name: zh ? "CardFilter 卡片目录变更动态" : "CardFilter Card Catalog Changelog",
    description: zh
      ? "追踪全球加密卡、U 卡与数字银行目录的费率、返现、状态与申请资格更新记录。"
      : "Chronological log of fee, reward, status, and eligibility updates across the CardFilter catalog.",
    url: `${base}${zh ? "/zh" : ""}/radar`,
    inLanguage: zh ? "zh-CN" : "en-US",
    publisher: { "@id": ORG_ID },
    dataFeedElement: entries.slice(0, 20).map((e) => ({
      "@type": "DataFeedItem",
      dateModified: e.date,
      item: {
        "@type": "FinancialProduct",
        name: e.name,
        url: `${base}${zh ? "/zh" : ""}/cards/${e.slug}`,
        description: `${e.label}: ${e.from} → ${e.to}`,
      },
    })),
  };
}

export function buildToolSchema({
  name,
  description,
  url,
  locale,
}: {
  name: string;
  description: string;
  url: string;
  locale: Locale;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: url.startsWith("http") ? url : `${SITE_CONFIG.siteUrl}${url}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    inLanguage: locale === "zh" ? "zh-CN" : "en-US",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    provider: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.siteUrl}/`,
    },
  };
}
