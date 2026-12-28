import { insights, insightsIntro } from "../content/insights.js";
import { featuredNews, newsItems } from "../content/news.js";
import { pricingIntroLines, pricePlans, monthlyModelPoints, projectNotes } from "../content/pricing.js";
import { companyInfo } from "../content/company.js";
import { conceptIdeas } from "../content/concept.js";
import { salesFollowUpExample, serviceSummaries } from "../content/serviceSummaries.js";
import { contactIntro } from "../content/contact.js";

export const SITE_NAME = "GAMI";
export const SITE_LEGAL_NAME = "株式会社Gami";
export const SITE_URL = "https://ai.gami.jp";
export const SITE_LOCALE = "ja_JP";
export const DEFAULT_THEME_COLOR = "#04050d";
export const DEFAULT_OG_IMAGE_WIDTH = 1200;
export const DEFAULT_OG_IMAGE_HEIGHT = 630;

export function toAbsoluteUrl(path = "/") {
  if (!path) {
    return SITE_URL;
  }

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return new URL(path, SITE_URL).toString();
}

export function toCanonicalUrl(path = "/") {
  const url = new URL(toAbsoluteUrl(path));

  if (url.origin === SITE_URL && url.pathname !== "/" && !url.pathname.endsWith("/")) {
    url.pathname = `${url.pathname}/`;
  }

  return url.toString();
}

function createBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toCanonicalUrl(item.path),
    })),
  };
}

function createBaseWebPageSchema({ path, title, description, type = "WebPage" }) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name: title,
    description,
    url: toCanonicalUrl(path),
    inLanguage: "ja-JP",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    about: {
      "@type": "Organization",
      name: SITE_LEGAL_NAME,
      alternateName: SITE_NAME,
      url: SITE_URL,
    },
  };
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_LEGAL_NAME,
  alternateName: SITE_NAME,
  url: SITE_URL,
  image: toAbsoluteUrl("/og/home.png"),
  description:
    "中小企業向けの生成AI導入支援、RAG構築、AIエージェント導入支援、AI開発、AIマーケティング、AI Web制作までをAI基準で再設計する開発パートナーです。",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "ja-JP",
  description:
    "生成AI導入支援、AIエージェント導入支援、RAG構築、AI開発会社、AIマーケティング、AI Web制作の相談窓口となるGAMIのコーポレートサイト。",
  publisher: {
    "@type": "Organization",
    name: SITE_LEGAL_NAME,
    url: SITE_URL,
  },
};

const serviceCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "GAMI Services",
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  numberOfItems: 3,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      url: toCanonicalUrl("/services/ai-saas"),
      item: {
        "@type": "Service",
        name: "AI × SaaS / AI × DX",
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      url: toCanonicalUrl("/services/ai-marketing"),
      item: {
        "@type": "Service",
        name: "AI × Growth / AI × Support",
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      url: toCanonicalUrl("/services/ai-web"),
      item: {
        "@type": "Service",
        name: "AI × Brand / AI × Site",
      },
    },
  ],
};

const priceCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "GAMI Pricing",
  url: toCanonicalUrl("/price"),
  itemListElement: [
    {
      "@type": "Offer",
      priceCurrency: "JPY",
      price: "300000",
      category: "Monthly",
      itemOffered: {
        "@type": "Service",
        name: "AI × SaaS / AI × DX（AI導入支援・RAG・業務システム開発）",
      },
    },
    {
      "@type": "Offer",
      priceCurrency: "JPY",
      price: "20000",
      category: "Monthly",
      itemOffered: {
        "@type": "Service",
        name: "AI × Growth / AI × Support（AIマーケティング・AIエージェント導入支援）",
      },
    },
    {
      "@type": "Offer",
      priceCurrency: "JPY",
      price: "300000",
      category: "Monthly",
      itemOffered: {
        "@type": "Service",
        name: "AI × Brand / AI × Site（AI Web制作・LP制作）",
      },
    },
  ],
};

const aiImplementationFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "AI導入支援は月2万円から相談できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "相談テーマを絞ったヒアリング、プロンプト改善、テンプレート整備、使い方の整理、定例相談は月2万円〜を目安に始められます。実装や運用代行が必要な場合は範囲を分けて見積もります。",
      },
    },
    {
      "@type": "Question",
      name: "ChatGPTやClaudeをすでに使っている状態でも相談できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "既存のChatGPT、Claude、Geminiなどの利用状況を前提に、業務で使えるプロンプト、テンプレート、確認手順、活用ルールを整えます。",
      },
    },
    {
      "@type": "Question",
      name: "AIエージェントやRAG構築まで依頼できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "AI導入支援で効果が見えた業務は、AIエージェント導入支援、RAG構築、業務システム開発へ段階的に広げられます。",
      },
    },
  ],
};

const aiAgentFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "AIエージェント導入支援では何から始めますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "営業、広報、問い合わせ対応、社内事務などから、AIに任せる業務、任せない判断、権限、レビュー体制、停止条件を整理するところから始めます。",
      },
    },
    {
      "@type": "Question",
      name: "AIエージェント導入支援は月2万円から相談できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "小さな業務設計、プロンプト、運用ルール、レビュー導線の整理は月2万円〜を目安に始められます。外部ツール連携や自動実行は個別見積もりです。",
      },
    },
    {
      "@type": "Question",
      name: "AIエージェントを社外返信や公開作業に使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "使えますが、社外送信や公開前に人間が確認する条件、AIが止まる条件、ログ確認の方法を先に設計します。",
      },
    },
  ],
};

const ragChatbotFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "RAG構築では最初に何を整理しますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "社内マニュアル、FAQ、規程、議事録、対応履歴などから、AIに読ませる資料、読ませない資料、答える質問、答えない質問を整理します。",
      },
    },
    {
      "@type": "Question",
      name: "社内AIチャットボットは月2万円から相談できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "RAG構築前の資料棚卸し、質問範囲の整理、回答ルール設計は月2万円〜を目安に始められます。実装や社内システム連携は個別見積もりです。",
      },
    },
    {
      "@type": "Question",
      name: "RAGで回答できない質問はどう扱いますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "推測で回答しないように、参照元表示、回答保留、担当者確認、エスカレーション条件を設計します。",
      },
    },
  ],
};

const newsListSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "GAMI News",
  url: toCanonicalUrl("/news"),
  hasPart: newsItems.map((news) => ({
    "@type": news.href ? "Article" : "NewsArticle",
    headline: news.title,
    datePublished: news.publishedAt,
    articleSection: news.category,
    url: toCanonicalUrl(news.href ?? `/news#news-${news.id}`),
  })),
};

const featuredNewsSections = featuredNews.map((news) => ({
  title: news.title,
  body: news.description,
  href: news.href,
}));

const insightsShareImage = {
  image: "/og/insights.png",
  imageAlt: "仕事でAIを使うための記事とテンプレート | GAMI",
};

const insightsListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "GAMI Insights",
  itemListOrder: "https://schema.org/ItemListOrderDescending",
  numberOfItems: insights.length,
  itemListElement: insights.map((insight, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: toCanonicalUrl(insight.path),
    name: insight.title,
  })),
};

function createInsightSchemas(insight) {
  const articleImages = insight.sections
    .filter((section) => section.image)
    .map((section) => toAbsoluteUrl(section.image.src));

  return [
    organizationSchema,
    createBaseWebPageSchema({
      path: insight.path,
      title: insight.title,
      description: insight.description,
    }),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: insight.title,
      description: insight.description,
      datePublished: insight.publishedAt,
      dateModified: insight.updatedAt,
      articleSection: insight.category,
      inLanguage: "ja-JP",
      mainEntityOfPage: toCanonicalUrl(insight.path),
      ...(articleImages.length ? { image: articleImages } : {}),
      author: {
        "@type": "Organization",
        name: SITE_LEGAL_NAME,
        url: SITE_URL,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_LEGAL_NAME,
        url: SITE_URL,
      },
    },
    createBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Insights", path: "/insights" },
      { name: insight.title, path: insight.path },
    ]),
  ];
}

export const pageSeoByPath = {
  "/": {
    path: "/",
    lastModified: "2026-10-08",
    fallbackHeading: "AI速度、人間品質。",
    fallbackSections: [
      ...["ai-saas", "ai-marketing", "ai-web"].map((slug) => {
        const service = serviceSummaries[slug];
        return {
          title: service.titleLines.join(" / "),
          body: service.homeDescriptionLines.join(""),
          items: service.homeBullets,
          link: { label: "More", href: service.path },
        };
      }),
      ...featuredNewsSections,
    ],
    title: "GAMI | AI導入支援・生成AI導入支援・AI開発会社",
    description:
      "中小企業向けのAI導入支援・AI開発会社GAMI。月2万円〜の生成AI導入支援、RAG構築、AIエージェント導入支援、AIマーケティング、AI Web制作までをAI基準で再設計します。",
    keywords:
      "AI導入支援,AIエージェント導入支援,RAG構築,社内AIチャットボット,AI開発会社,AI開発,AIシステム開発,AIマーケティング,AI Web制作",
    image: "/og/home.png",
    imageAlt: "GAMI home open graph image",
    ogType: "website",
    schemas: [
      organizationSchema,
      websiteSchema,
      createBaseWebPageSchema({
        path: "/",
        title: "GAMI",
        description:
          "中小企業向けの生成AI導入支援、AIエージェント導入支援、RAG構築、AI開発、AIマーケティング、AI Web制作までをAI基準で再設計する開発パートナーです。",
      }),
      serviceCatalogSchema,
    ],
  },
  "/concept": {
    path: "/concept",
    lastModified: "2026-12-10",
    fallbackHeading: "AI Base, Human Craft.",
    fallbackSections: conceptIdeas.map(({ title, description }) => ({ title, body: description })),
    title: "Concept | 生成AI導入支援とAI開発の進め方 | GAMI",
    description:
      "AI Base, Human Craft. を軸に、生成AI導入支援、AI開発、AI Web制作をどうAI基準で進めるかを整理したGAMIの開発思想ページです。",
    keywords: "AI導入支援,AI開発,生成AI導入支援,AI開発思想,AI Base,Human Craft",
    image: "/og/concept.png",
    imageAlt: "Concept page open graph image",
    ogType: "website",
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/concept",
        title: "Concept | GAMI",
        description:
          "生成AI導入支援とAI開発をAI基準で進めるためのGAMIの開発思想。",
      type: "WebPage",
      }),
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Concept", path: "/concept" },
      ]),
    ],
  },
  "/services": {
    path: "/services",
    lastModified: "2026-12-28",
    fallbackHeading: "生成AI導入支援・AI開発サービス",
    fallbackSections: Object.values(serviceSummaries).map((service) => ({
      title: service.titleLines.join(" / "),
      body: service.listDescription ?? service.overviewDescription,
      items: service.homeBullets,
      link: { label: service.detailLinkLabel, href: service.path },
    })),
    title: "Services | 生成AI導入支援・AI開発サービス一覧 | GAMI",
    description:
      "GAMIが提供する生成AI導入支援・AI開発サービス一覧。AI × SaaS / DX、AI × Growth / Support、AI × Brand / Site の3カテゴリごとに、AI導入支援、RAG構築、AIエージェント、AIライティング、AI Web制作の進め方を整理しています。",
    keywords: "AI導入支援,生成AI導入支援,AIエージェント導入支援,RAG構築,社内AIチャットボット,AI開発,AIシステム開発,AIマーケティング,AI Web制作",
    image: "/og/services.png",
    imageAlt: "Services page open graph image",
    ogType: "website",
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/services",
        title: "Services | GAMI",
        description:
          "GAMIが提供する生成AI導入支援・AI開発サービスを3カテゴリで紹介するページです。",
        type: "CollectionPage",
      }),
      serviceCatalogSchema,
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
    ],
  },
  "/services/ai-implementation": {
    path: "/services/ai-implementation",
    title: "AI導入支援 月2万円〜 | 中小企業向け生成AI活用支援 | GAMI",
    description:
      "中小企業向けAI導入支援。ChatGPT、Claude、Geminiなどの生成AIを業務でどう使うかをヒアリングし、月2万円〜でプロンプト、テンプレート、運用ルールを整えます。",
    keywords:
      "AI導入支援,生成AI導入支援,中小企業 AI導入支援,AI導入支援 月額,AI導入支援 料金,ChatGPT 導入支援,AI活用支援",
    image: "/og/services.png",
    imageAlt: "AI implementation support service open graph image",
    ogType: "website",
    fallbackLabel: "AI × SaaS / DX MENU",
    fallbackSections: [
      {
        title: "AI導入支援で最初に決めること",
        body:
          "AI導入支援は、ツールを選ぶページではなく、現場のどの業務に生成AIを入れるか、どこまでAIに任せるか、人間が何を確認するかを決める相談メニューです。",
        items: [
          "対象業務、作業頻度、利用者を初回ヒアリングで整理",
          "ChatGPT、Claude、Geminiを業務で使うプロンプトとテンプレートを整備",
          "AIエージェントやRAG構築へ進む前に、導入範囲と運用ルールを確認",
        ],
      },
      {
        title: "月2万円〜で始める範囲",
        body:
          "月2万円〜の範囲では、大きなシステム開発ではなく、生成AIの使い方、確認手順、禁止事項、改善サイクルを小さく整えます。効果が見えた業務だけ次の実装へ広げます。",
        items: [
          "小さな相談、プロンプト改善、業務活用の整理",
          "確認者、入力データ、出力品質のチェック条件",
          "定着後に広げる候補業務の優先順位づけ",
        ],
      },
    ],
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/services/ai-implementation",
        title: "AI導入支援 月2万円〜 | GAMI",
        description:
          "中小企業向けに、生成AIを業務へどう導入するかをヒアリングから整理するAI導入支援サービスです。",
      }),
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "AI導入支援 月2万円〜",
        serviceType: "生成AI導入支援",
        category: "AI × SaaS / AI × DX",
        provider: {
          "@type": "Organization",
          name: SITE_LEGAL_NAME,
          url: SITE_URL,
        },
        areaServed: {
          "@type": "Country",
          name: "Japan",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "JPY",
          price: "20000",
          category: "Monthly",
          availability: "https://schema.org/InStock",
        },
        url: toCanonicalUrl("/services/ai-implementation"),
        description:
          "ChatGPT、Claude、Geminiなどの生成AIを業務で使える形に整える、中小企業向けAI導入支援です。",
      },
      aiImplementationFaqSchema,
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "AI × SaaS / AI × DX", path: "/services/ai-saas" },
        { name: "AI導入支援 月2万円〜", path: "/services/ai-implementation" },
      ]),
    ],
  },
  "/services/ai-agent": {
    path: "/services/ai-agent",
    title: "AIエージェント導入支援 | 業務自動化・AI活用支援 | GAMI",
    description:
      "AIエージェント導入支援。営業、広報、問い合わせ対応、社内事務などで、AIに任せる業務範囲、権限、レビュー体制、停止条件を設計します。月2万円〜の小さな業務設計から相談できます。",
    keywords:
      "AIエージェント導入支援,AIエージェント 業務自動化,AI業務自動化,AI秘書,AI活用支援,生成AI導入支援",
    image: "/og/services.png",
    imageAlt: "AI agent implementation support open graph image",
    ogType: "website",
    fallbackLabel: "AI × Growth / Support MENU",
    fallbackSections: [
      {
        title: "AIエージェント導入支援で設計すること",
        body:
          "AIエージェント導入支援は、AIに何でも任せるページではなく、営業、広報、問い合わせ対応、社内事務の中でAIが進めてよい作業と人間が止める条件を分ける相談メニューです。",
        items: [
          "AIに任せる業務、任せない判断、確認者を定義",
          "社外送信、公開、顧客返信の前に止める条件を設計",
          "小さな反復業務から試し、効果が出た範囲だけ広げる",
        ],
      },
      {
        title: "導入前に必要な権限とレビュー",
        body:
          "AIエージェントは、プロンプトだけでは安定しません。参照できる情報、出力してよい内容、ログ確認、承認フローを先に決めることで、安全に回る業務自動化へ近づけます。",
        items: [
          "参照してよい社内情報と使ってはいけない情報の整理",
          "レビュー体制、ログ確認、停止条件の明文化",
          "RAG構築や業務システム連携へ広げる条件の整理",
        ],
      },
    ],
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/services/ai-agent",
        title: "AIエージェント導入支援 | GAMI",
        description:
          "AIに任せる業務範囲、権限、レビュー体制、停止条件を整理するAIエージェント導入支援サービスです。",
      }),
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "AIエージェント導入支援",
        serviceType: "AI業務自動化支援",
        category: "AI × Growth / AI × Support",
        provider: {
          "@type": "Organization",
          name: SITE_LEGAL_NAME,
          url: SITE_URL,
        },
        areaServed: {
          "@type": "Country",
          name: "Japan",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "JPY",
          price: "20000",
          category: "Monthly",
          availability: "https://schema.org/InStock",
        },
        url: toCanonicalUrl("/services/ai-agent"),
        description:
          "営業、広報、問い合わせ対応、社内事務などの反復業務にAIエージェントを導入するための設計支援です。",
      },
      aiAgentFaqSchema,
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "AI × Growth / AI × Support", path: "/services/ai-marketing" },
        { name: "AIエージェント導入支援", path: "/services/ai-agent" },
      ]),
    ],
  },
  "/services/rag-chatbot": {
    path: "/services/rag-chatbot",
    title: "RAG構築・社内AIチャットボット導入支援 | GAMI",
    description:
      "RAG構築・社内AIチャットボット導入支援。社内マニュアル、FAQ、規程、議事録、対応履歴をAIで探せる状態にするため、資料整理、回答範囲、参照元表示、エスカレーション条件を設計します。",
    keywords:
      "RAG構築,社内AIチャットボット,社内マニュアル AI検索,生成AI 社内ナレッジ,AIチャットボット 導入支援,AI導入支援",
    image: "/og/services.png",
    imageAlt: "RAG and internal AI chatbot support open graph image",
    ogType: "website",
    fallbackLabel: "AI × SaaS / DX MENU",
    fallbackSections: [
      {
        title: "RAG構築で最初に整理すること",
        body:
          "RAG構築・社内AIチャットボットは、検索システムを作るだけのページではなく、AIに読ませる資料、答える質問、答えてはいけない質問を先に決める相談メニューです。",
        items: [
          "社内マニュアル、FAQ、規程、議事録、過去対応履歴を棚卸し",
          "AIに参照させる資料と除外する資料を分ける",
          "回答範囲、参照元表示、保留条件を決める",
        ],
      },
      {
        title: "社内AIチャットボットの回答品質を保つ条件",
        body:
          "RAGでは、正しい回答を返すことだけでなく、根拠を示すこと、分からない時に推測で答えないこと、質問ログから改善することまで設計します。",
        items: [
          "対象部署と質問カテゴリを絞った小さな検証",
          "回答できない時の担当者確認とエスカレーション",
          "質問ログを使った資料整理、検索対象、回答ルールの改善",
        ],
      },
    ],
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/services/rag-chatbot",
        title: "RAG構築・社内AIチャットボット導入支援 | GAMI",
        description:
          "社内マニュアルやFAQをAIで探せる状態にするRAG構築・社内AIチャットボット導入支援サービスです。",
      }),
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "RAG構築・社内AIチャットボット導入支援",
        serviceType: "RAG構築・社内ナレッジ検索",
        category: "AI × SaaS / AI × DX",
        provider: {
          "@type": "Organization",
          name: SITE_LEGAL_NAME,
          url: SITE_URL,
        },
        areaServed: {
          "@type": "Country",
          name: "Japan",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "JPY",
          price: "20000",
          category: "Monthly",
          availability: "https://schema.org/InStock",
        },
        url: toCanonicalUrl("/services/rag-chatbot"),
        description:
          "社内資料をAIで検索・回答できる状態にするためのRAG構築と社内AIチャットボット導入支援です。",
      },
      ragChatbotFaqSchema,
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "AI × SaaS / AI × DX", path: "/services/ai-saas" },
        { name: "RAG構築・社内AIチャットボット", path: "/services/rag-chatbot" },
      ]),
    ],
  },
  "/services/ai-saas": {
    path: "/services/ai-saas",
    lastModified: "2026-12-26",
    fallbackHeading: "AI導入支援から業務システム開発まで",
    title: "AI × SaaS / AI × DX | AI導入支援・RAG・業務システム開発 | GAMI",
    description:
      "月2万円〜のAI導入支援から、RAG構築、社内AIチャットボット、業務システム開発まで、AI × SaaS / DXで扱う導入アプローチを整理します。",
    keywords: "AI導入支援,生成AI導入支援,RAG構築,社内AIチャットボット,AIシステム開発,業務システム開発,基幹システム開発,SaaS開発,AI DX",
    image: "/og/service-ai-saas.png",
    imageAlt: "AI SaaS and AI DX service open graph image",
    ogType: "website",
    fallbackLabel: "AI × SaaS / DX APPROACH",
    fallbackSections: [
      {
        title: "月2万円〜のAI導入支援から始める",
        body:
          "ChatGPT、Claude、Geminiをどの業務に入れるべきかをヒアリングし、月2万円〜のAI導入支援をこのカテゴリの入口として扱います。",
        items: [
          "業務棚卸しとAIに任せる範囲の決定",
          "プロンプト、テンプレート、確認手順の整備",
          "RAGや業務システム開発へ広げる条件の整理",
        ],
        links: [
          {
            label: "AI導入前に整理する5項目を見る",
            href: "/insights/ai-introduction-support/",
          },
          {
            label: "AIで社内手順書を作る作業メモを見る",
            href: "/insights/ai-work-procedure-template/",
          },
        ],
      },
      {
        title: "RAG・社内AIチャットボットへつなぐ",
        body:
          "社内マニュアル、FAQ、規程、議事録、問い合わせ履歴をAIで探せる状態にする前に、資料、質問範囲、権限、回答ルールを整理します。",
        items: [
          "AIに読ませる資料と除外する資料の整理",
          "回答範囲、参照元表示、保留条件の設計",
          "社内AIチャットボットや業務補助への段階的拡張",
        ],
        link: {
          label: "社内資料の棚卸しチェックリストを見る",
          href: "/insights/rag-document-inventory-checklist/",
        },
      },
      {
        title: "業務システム開発・AI機能組み込みへ進める",
        body:
          "効果が見えた業務は、自社専用の管理画面、承認フロー、データ基盤、AI機能を持つ業務システムとして実装します。",
        items: [
          "既存SaaSで足りる範囲と独自開発すべき範囲の切り分け",
          "権限、承認、ログ、データ連携を含む運用基盤の設計",
          "使える最小構成から立ち上げて段階的に拡張",
        ],
        links: [
          {
            label: "既存SaaSと独自開発を比べる6つの欄を見る",
            href: "/insights/saas-or-custom-system-checklist/",
          },
          {
            label: "AIの試作から本番に進む条件を見る",
            href: "/insights/ai-prototype-acceptance-checklist/",
          },
        ],
        link: {
          label: "「育つ見積」の開発事例を見る",
          href: "/insights/sodatsu-mitsumori-case-study/",
        },
      },
    ],
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/services/ai-saas",
        title: "AI × SaaS / AI × DX | GAMI",
        description:
          "AI導入支援、RAG構築、社内AIチャットボット、業務システム開発をAI × SaaS / DXとして整理するサービス紹介ページです。",
      }),
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "AI × SaaS / AI × DX",
        serviceType: "AI業務基盤開発",
        provider: {
          "@type": "Organization",
          name: SITE_LEGAL_NAME,
          url: SITE_URL,
        },
        areaServed: {
          "@type": "Country",
          name: "Japan",
        },
        url: toCanonicalUrl("/services/ai-saas"),
        description:
          "月2万円〜のAI導入支援、RAG構築、社内AIチャットボット、業務システム開発を、AI × SaaS / DXの導入アプローチとして整理するサービスです。",
      },
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "AI × SaaS / AI × DX", path: "/services/ai-saas" },
      ]),
    ],
  },
  "/services/ai-marketing": {
    path: "/services/ai-marketing",
    fallbackHeading: "AIマーケティングとAIサポート",
    lastModified: "2026-12-29",
    title: "AI × Growth / AI × Support | AIマーケティング・AIエージェント導入支援 | GAMI",
    description:
      "AIマーケティング、AIライティング、SEO記事作成、AIエージェント導入支援、問い合わせ対応、AI検索対策を、発信と対応を軽くする導入アプローチとして整理します。",
    keywords: "AIマーケティング,AIライティング,SEO記事作成,AI SEO記事作成,AIエージェント導入支援,AIサポート,AI検索対策,LLMO,問い合わせ対応 AI",
    image: "/og/service-ai-growth.png",
    imageAlt: "AI Growth and AI Writing service open graph image",
    ogType: "website",
    fallbackLabel: "AI × Growth / Support APPROACH",
    fallbackSections: [
      {
        title: "AIライティング・SEO記事作成を運用に落とす",
        body:
          "AIライティング、SEO記事作成、AI検索対策を、単発の原稿作成ではなく、公開後も反応を見ながら続けられる運用へ整えます。",
        items: [
          "読者が知りたいことと既存ページを踏まえたテーマ設計",
          "AIで構成案と下書きを作り、人間が事実確認と表現を調整",
          "公開後の表示回数、クリック、問い合わせ導線を見て改善",
        ],
        link: {
          label: "AI記事の事実確認に使う4つの欄を見る",
          href: "/insights/ai-article-fact-check-template/",
        },
      },
      {
        title: "問い合わせ対応・営業下書きをAIエージェント化する",
        paragraphs: [
          "AIエージェント導入支援は独立した料金商品ではなく、発信・対応業務の中でAIに任せる範囲、レビュー、停止条件を決めるアプローチとして扱います。",
          salesFollowUpExample,
        ],
        items: [
          "問い合わせ一次整理、営業メール、FAQ回答の下書き化",
          "社外送信や公開前に人間が確認する条件の設計",
          "ログと失敗例を使ったプロンプト・権限・運用ルールの改善",
        ],
        links: [
          {
            label: "問い合わせ返信のテンプレートを見る",
            href: "/insights/ai-customer-reply-template/",
          },
          {
            label: "問い合わせの分類基準シートを見る",
            href: "/insights/ai-inquiry-classification-checklist/",
          },
        ],
      },
      {
        title: "AI検索対策・LLMOの土台を整える",
        body:
          "AI検索対策は過剰に言い切らず、会社情報、サービス情報、FAQ、実績、料金を整理し、検索エンジンにもAIにも理解されやすい構造にします。",
        items: [
          "サービスカテゴリごとの役割、料金、対象業務を明確化",
          "FAQ、構造化データ、内部リンクで文脈を補強",
          "曖昧な流行語より、実際に相談される業務語を優先",
        ],
      },
    ],
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/services/ai-marketing",
        title: "AI × Growth / AI × Support | GAMI",
        description:
          "AIマーケティング、AIライティング、AIエージェント導入支援、AI検索対策で発信・対応・改善を回すサービス紹介ページです。",
      }),
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "AI × Growth / AI × Support",
        serviceType: "AIマーケティング・AIサポート導入支援",
        provider: {
          "@type": "Organization",
          name: SITE_LEGAL_NAME,
          url: SITE_URL,
        },
        areaServed: {
          "@type": "Country",
          name: "Japan",
        },
        url: toCanonicalUrl("/services/ai-marketing"),
        description:
          "SEO記事作成、SNS運用、問い合わせ対応、AIエージェント導入支援、AI検索対策の下書きと改善を回すAI導入支援サービスです。",
      },
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "AI × Growth / AI × Support", path: "/services/ai-marketing" },
      ]),
    ],
  },
  "/services/ai-web": {
    path: "/services/ai-web",
    fallbackHeading: "AI Web制作で速く、美しく",
    lastModified: "2026-11-08",
    title: "AI × Brand / AI × Site | AI Web制作・LP制作・コーポレートサイト制作 | GAMI",
    description:
      "AI Web制作でLP制作やコーポレートサイト制作を高速立ち上げ。サービスカテゴリ設計、SEO導線、公開後改善まで、AI時代のWeb制作アプローチを整理します。",
    keywords: "AI Web制作,LP制作,コーポレートサイト制作,Webサイト制作,AIサイト開発,サービスページ SEO,SEO導線改善",
    image: "/og/service-ai-brand.png",
    imageAlt: "AI Brand and AI Site service open graph image",
    ogType: "website",
    fallbackLabel: "AI × Brand / Site APPROACH",
    fallbackSections: [
      {
        title: "LP・コーポレートサイトをAIで早く公開する",
        body:
          "AI Web制作は、企画、構成、原稿、実装の待ち時間を圧縮し、まず公開できるラインまで持っていくアプローチです。",
        items: [
          "目的、ターゲット、必要ページ、問い合わせ導線を先に整理",
          "AIで初期構成と実装の土台を作り、公開までの時間を短縮",
          "公開後に実データを見ながら足りないページや表現を追加",
        ],
        link: {
          label: "公開前に確認する6項目を見る",
          href: "/insights/ai-website-launch-checklist/",
        },
      },
      {
        title: "サービスごとの役割をページ設計に落とす",
        body:
          "複数のページが同じ説明を繰り返さないよう、料金、相談範囲、次に進む導線を分けて設計します。",
        items: [
          "カテゴリページで主要アプローチを整理",
          "個別ページでは、そのページだけで分かる具体的な内容を用意",
          "ページ名、要約、内部リンク、構造化データを同時に調整",
        ],
        link: {
          label: "サイト制作の依頼をまとめる5つの欄を見る",
          href: "/insights/ai-website-brief-template/",
        },
      },
      {
        title: "公開後の反応と問い合わせ導線で改善する",
        body:
          "サイトは公開して終わりではなく、表示回数、クリック、問い合わせ、離脱の情報を見ながら、ページ構造と訴求を継続的に更新します。",
        items: [
          "表示回数とクリックから、伝わりにくいページを確認",
          "問い合わせにつながる見出し、FAQ、CTAを継続改善",
          "必要になった時点で記事、事例、用途別ページを増やす",
        ],
        link: {
          label: "AIで作ったサイトの修正依頼メモを見る",
          href: "/insights/ai-website-change-request-template/",
        },
      },
    ],
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/services/ai-web",
        title: "AI × Brand / AI × Site | GAMI",
        description:
          "AI Web制作でLPやコーポレートサイトを高速立ち上げし、サービスカテゴリ設計とSEO導線改善まで扱うサービス紹介ページです。",
      }),
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "AI × Brand / AI × Site",
        serviceType: "AI Web開発",
        provider: {
          "@type": "Organization",
          name: SITE_LEGAL_NAME,
          url: SITE_URL,
        },
        areaServed: {
          "@type": "Country",
          name: "Japan",
        },
        url: toCanonicalUrl("/services/ai-web"),
        description:
          "LP制作やコーポレートサイト制作をAI基準のフローで高速立ち上げするサービスです。",
      },
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "AI × Brand / AI × Site", path: "/services/ai-web" },
      ]),
    ],
  },
  "/price": {
    path: "/price",
    lastModified: "2026-12-23",
    fallbackHeading: "AI導入支援・AI開発の料金",
    fallbackDescription: pricingIntroLines.join(""),
    fallbackLabel: "PRICE",
    fallbackSections: [
      ...pricePlans.map((plan) => {
        const servicePath = `/services/${plan.slug}`;
        const service = serviceCatalogSchema.itemListElement.find(
          (item) => item.url === toCanonicalUrl(servicePath),
        );

        return {
          title: service.item.name,
          paragraphs: [plan.fee, plan.lead, plan.description],
          items: plan.approachItems,
          link: { label: serviceSummaries[plan.slug].detailLinkLabel, href: `${servicePath}/` },
        };
      }),
      ...monthlyModelPoints.map((point) => ({
        title: point.title,
        body: point.description,
      })),
      ...projectNotes.map((note) => ({
        title: note.title,
        body: note.body,
        link: note.link,
      })),
    ],
    title: "AI導入支援の料金 | 月2万円〜・AI開発費用 | GAMI",
    description:
      "GAMIのAI導入支援料金とAI開発費用。月2万円〜の生成AI導入支援から、RAG構築、AIシステム開発、AIマーケティング、AI Web制作の価格目安まで整理しています。",
    keywords: "AI導入支援 料金,AI導入支援 月額,生成AI導入支援 料金,AI開発 料金,AIシステム開発 費用,AI Web制作 料金,AIマーケティング 料金",
    image: "/og/price.png",
    imageAlt: "Price page open graph image",
    ogType: "website",
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/price",
        title: "Price | GAMI",
        description: "GAMIのAI導入支援料金、生成AI導入支援の月額目安、AI開発費用と月単位契約の考え方を整理したページです。",
        type: "CollectionPage",
      }),
      priceCatalogSchema,
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Price", path: "/price" },
      ]),
    ],
  },
  "/news": {
    path: "/news",
    lastModified: "2026-10-05",
    fallbackHeading: "AI導入支援のお知らせ",
    fallbackSections: newsItems.map((news) => ({
      id: `news-${news.id}`,
      title: news.title,
      body: news.description,
      href: news.href,
    })),
    title: "News | 生成AI導入支援・AI開発のお知らせ | GAMI",
    description:
      "GAMIの生成AI導入支援、AI開発、AIマーケティング、AI Web制作に関する最新情報、お知らせ、サービスアップデートを掲載しています。",
    keywords: "AI導入支援,AI開発,お知らせ,サービス更新,GAMI",
    image: "/og/news.png",
    imageAlt: "News page open graph image",
    ogType: "website",
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/news",
        title: "News | GAMI",
        description: "GAMIの生成AI導入支援・AI開発に関する最新情報とサービス更新を掲載するニュース一覧ページです。",
        type: "CollectionPage",
      }),
      newsListSchema,
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "News", path: "/news" },
      ]),
    ],
  },
  "/about": {
    path: "/about",
    lastModified: "2026-10-23",
    fallbackHeading: "AI導入支援会社 GAMIについて",
    title: "About | AI導入支援会社・AI開発会社 GAMIについて",
    description:
      "生成AI導入支援とAI開発を通じて、AIで前に進む会社を増やす。AI導入支援会社GAMIの考え方、価値観、会社情報を紹介します。",
    keywords: "AI導入支援 会社,生成AI導入支援 会社,AI開発会社,AI実装パートナー,GAMI,会社情報",
    image: "/og/about.png",
    imageAlt: "About page open graph image",
    ogType: "website",
    fallbackSections: [
      { title: "会社名", body: companyInfo.name },
      { title: "代表取締役", body: companyInfo.representative },
      { title: "設立", body: companyInfo.established },
      { title: "所在地", paragraphs: companyInfo.address },
      { title: "事業内容", items: companyInfo.services, link: companyInfo.caseStudy },
    ],
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/about",
        title: "About | GAMI",
        description: "AI導入支援会社・AI開発会社GAMIの考え方、価値観、会社情報を紹介するページです。",
        type: "AboutPage",
      }),
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  },
  "/contact": {
    path: "/contact",
    lastModified: "2026-12-22",
    fallbackHeading: "AI導入・AI開発のご相談",
    title: "Contact | AI導入相談・AI開発相談 | GAMI",
    description:
      "生成AI導入支援、RAG構築、AIエージェント導入支援、AI開発、AI Web制作のご相談はこちら。どこにAIを入れるべきか、現場の導線から整理します。",
    keywords: "AI導入相談,生成AI導入相談,AI開発相談,RAG構築 相談,AIエージェント 導入相談,AI Web制作 相談",
    image: "/og/contact.png",
    imageAlt: "Contact page open graph image",
    ogType: "website",
    fallbackSections: [
      {
        title: contactIntro.titleLines.join(""),
        body: contactIntro.description,
      },
    ],
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/contact",
        title: "Contact | GAMI",
        description: "GAMIへのAI導入相談、生成AI導入支援、AI開発相談のお問い合わせページです。",
        type: "ContactPage",
      }),
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  },
  "/contact/thanks": {
    path: "/contact/thanks",
    title: "送信完了 | Contact | GAMI",
    description:
      "お問い合わせフォームからのお問い合わせを受け付けました。担当者よりご連絡いたします。",
    keywords: "お問い合わせ 送信完了,AI導入支援 お問い合わせ,AI開発 お問い合わせ,GAMI",
    image: "/og/contact.png",
    imageAlt: "Contact thanks page open graph image",
    ogType: "website",
    noindex: true,
    schemas: [
      organizationSchema,
      createBaseWebPageSchema({
        path: "/contact/thanks",
        title: "送信完了 | GAMI",
        description:
          "GAMIへのお問い合わせを受け付けた後のサンクスページです。折り返しご連絡いたします。",
        type: "WebPage",
      }),
      createBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
        { name: "Thanks", path: "/contact/thanks" },
      ]),
    ],
  },
};

pageSeoByPath["/insights"] = {
  path: "/insights",
  fallbackHeading: "AI導入を、わかりやすく。",
  fallbackLabel: "INSIGHTS",
  fallbackDescription: insightsIntro,
  lastModified: insights.map((insight) => insight.updatedAt).sort().at(-1),
  title: "Insights | AI導入・生成AI活用の実践ガイド | GAMI",
  description:
    "中小企業のAI導入、生成AI活用、RAG、AIエージェント、AI Web制作について、仕事で使うための考え方と手順を短く具体的に紹介します。",
  ...insightsShareImage,
  ogType: "website",
  fallbackSections: insights.map((insight) => ({
    title: insight.title,
    body: insight.description,
    href: `${insight.path}/`,
    publishedAt: insight.publishedAt,
    dateLabel: insight.dateLabel,
    category: insight.category,
  })),
  schemas: [
    organizationSchema,
    createBaseWebPageSchema({
      path: "/insights",
      title: "Insights | GAMI",
      description: "AI導入と生成AI活用を仕事で進めるための実践ガイドです。",
      type: "CollectionPage",
    }),
    insightsListSchema,
    createBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Insights", path: "/insights" },
    ]),
  ],
};

for (const insight of insights) {
  pageSeoByPath[insight.path] = {
    path: insight.path,
    fallbackHeading: insight.title,
    fallbackDescription: insight.lead,
    fallbackLabel: `INSIGHTS / ${insight.category}`,
    lastModified: insight.updatedAt,
    title: `${insight.title} | GAMI`,
    description: insight.description,
    ...insightsShareImage,
    ogType: "article",
    publishedAt: insight.publishedAt,
    updatedAt: insight.updatedAt,
    category: insight.category,
    fallbackSections: insight.sections.map((section) => ({
      title: section.title,
      paragraphs: section.paragraphs,
      items: section.items,
      ordered: section.ordered,
      image: section.image,
      link: section.link,
      links: section.links,
    })),
    schemas: createInsightSchemas(insight),
  };
}

pageSeoByPath["/404"] = {
  path: "/404",
  fallbackHeading: "404",
  fallbackLabel: "PAGE NOT FOUND",
  title: "404 | GAMI",
  description: "お探しのページは見つかりませんでした。",
  image: "/og/home.png",
  imageAlt: "404 page open graph image",
  ogType: "website",
  noindex: true,
  canonical: null,
  schemas: [],
};

const retiredSeoPaths = new Set([
  "/services/ai-implementation",
  "/services/ai-agent",
  "/services/rag-chatbot",
]);

export const staticSeoEntries = Object.values(pageSeoByPath).filter(
  (entry) => !retiredSeoPaths.has(entry.path),
);

export function getSeoEntry(path) {
  const pathname = String(path || "/").split(/[?#]/, 1)[0];
  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  return pageSeoByPath[normalizedPath];
}
