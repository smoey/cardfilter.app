import type { Metadata } from "next";
import type { CryptoCard, Locale, MerchantSupport } from "@/types/card";
import { SITE_CONFIG } from "@/config/site";
import type { GuideArticle } from "@/data/guides";

const ZH_MERCHANT_STATUS: Record<MerchantSupport, string> = {
  verified: "记录支持",
  partial: "部分可用（视卡段而定）",
  blocked: "易风控拒付",
  untested: "待实测",
};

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
  const enUrl = cleanPath ? `${SITE_CONFIG.siteUrl}${cleanPath}` : SITE_CONFIG.siteUrl;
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
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/apple-icon`,
    sameAs: [`https://x.com/${SITE_CONFIG.twitterHandle.replace("@", "")}`],
    description: SITE_CONFIG.description.en,
  };
}

export function buildWebsiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.brandName,
    url: locale === "zh" ? `${SITE_CONFIG.siteUrl}/zh` : SITE_CONFIG.siteUrl,
    inLanguage: locale === "zh" ? "zh-CN" : "en-US",
    description: SITE_CONFIG.description[locale],
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${locale === "zh" ? `${SITE_CONFIG.siteUrl}/zh` : SITE_CONFIG.siteUrl}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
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
  const combinedFee = (
    card.fees.cryptoConversionPct + card.fees.fxNonUsdPct
  ).toFixed(1);
  if (locale === "zh") {
    return [
      {
        q: `${card.name} 的真实兑换与换汇费率是多少？`,
        a: `${card.name} 的加密货币兑换费为 ${card.fees.cryptoConversionPct}%，美元消费换汇费为 ${card.fees.fxUsdPct}%，非美元外币换汇费为 ${card.fees.fxNonUsdPct}%（综合最高约 ${combinedFee}%）。虚拟卡开卡费为 ${card.fees.virtualIssuanceUsd === 0 ? "免费" : `$${card.fees.virtualIssuanceUsd}`}，年费为 ${card.fees.annualFeeUsd === 0 ? "免费" : `$${card.fees.annualFeeUsd}/年`}。`,
      },
      {
        q: `${card.name} 的返现比例与封顶规则是什么？`,
        a: `${card.name} 基础档返现为 ${card.rewards.baseCashbackPct}%（最高可达 ${card.rewards.maxCashbackPct}%），以 ${card.rewards.rewardToken} 结算。${card.rewards.note.zh}`,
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

  return [
    {
      q: `What are the true conversion and FX fees on ${card.name}?`,
      a: `${card.name} charges ${card.fees.cryptoConversionPct}% crypto conversion, ${card.fees.fxUsdPct}% USD FX, and ${card.fees.fxNonUsdPct}% non-USD FX (${combinedFee}% combined on non-USD spend). Virtual card issuance is ${card.fees.virtualIssuanceUsd === 0 ? "free" : `$${card.fees.virtualIssuanceUsd}`}, and the annual fee is ${card.fees.annualFeeUsd === 0 ? "free" : `$${card.fees.annualFeeUsd}/year`}.`,
    },
    {
      q: `How does ${card.name} cashback work?`,
      a: `${card.name} offers ${card.rewards.baseCashbackPct}% base cashback (up to ${card.rewards.maxCashbackPct}% on higher tiers), paid in ${card.rewards.rewardToken}. ${card.rewards.note.en}`,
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

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: card.name,
    description: card.summary[locale],
    url,
    brand: {
      "@type": "Brand",
      name: card.issuer,
    },
    provider: {
      "@type": "Organization",
      name: card.issuer,
    },
    feesAndCommissionsSpecification: `Virtual Issuance: $${card.fees.virtualIssuanceUsd}; Annual Fee: $${card.fees.annualFeeUsd}; Crypto Conversion: ${card.fees.cryptoConversionPct}%; Non-USD FX: ${card.fees.fxNonUsdPct}%`,
    dateModified: card.verifiedAt,
  };

  const faqSchema = buildFaqSchema(faqs);
  return { productSchema, faqSchema, faqs };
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
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[locale],
    description: article.description[locale],
    url,
    inLanguage: locale === "zh" ? "zh-CN" : "en-US",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: `${SITE_CONFIG.brandName} Research Desk`,
      url: SITE_CONFIG.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  const faqSchema = buildFaqSchema(
    article.faqs.map((f) => ({ q: f.q[locale], a: f.a[locale] }))
  );

  return { articleSchema, faqSchema };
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
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
  };
}
