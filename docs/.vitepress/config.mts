import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitepress";

// GitHub Pages project sites are served under `/<repo>/`. The deploy workflow
// sets VITEPRESS_BASE from the repo name; local preview uses the root path.
const base = process.env.VITEPRESS_BASE || "/";
const siteUrl = "https://opendocbot.com";
const organizationId = `${siteUrl}/#organization`;
const organizationSameAs = [
  "https://github.com/OpenDocBot",
  "https://www.linkedin.com/company/opendocbot",
  "https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview",
];
const blogDir = fileURLToPath(new URL("../blog", import.meta.url));

function readFrontmatter(source: string) {
  return source.match(/^---\s*\n([\s\S]*?)\n---/)?.[1] ?? "";
}

function readFrontmatterValue(frontmatter: string, key: string) {
  const match = frontmatter.match(
    new RegExp(`^${key}:\\s*(?:"([^"]*)"|'([^']*)'|(.+?))\\s*$`, "m"),
  );
  return (match?.[1] ?? match?.[2] ?? match?.[3] ?? "").trim();
}

function readBlogEntries() {
  return fs
    .readdirSync(blogDir)
    .filter((file) => file.endsWith(".md") && file !== "index.md")
    .map((file) => {
      const frontmatter = readFrontmatter(
        fs.readFileSync(`${blogDir}/${file}`, "utf8"),
      );
      const slug = file.replace(/\.md$/, "");
      return {
        title: readFrontmatterValue(frontmatter, "title"),
        description: readFrontmatterValue(frontmatter, "description"),
        date: readFrontmatterValue(frontmatter, "date"),
        updated: readFrontmatterValue(frontmatter, "updated") || undefined,
        path: `/blog/${slug}`,
        url: `${siteUrl}/blog/${slug}`,
      };
    })
    .filter((entry) => entry.title && entry.description && entry.date)
    .sort((a, b) => b.date.localeCompare(a.date));
}

const blogEntries = readBlogEntries();
const blogLastmod = new Map<string, string>();
for (const entry of blogEntries) {
  blogLastmod.set(entry.path, entry.updated ?? entry.date);
}
const latestBlogDate = blogEntries.reduce(
  (latest, entry) => {
    const candidate = entry.updated ?? entry.date;
    return candidate > latest ? candidate : latest;
  },
  "",
);
if (latestBlogDate) {
  blogLastmod.set("/blog/", latestBlogDate);
}

function escapeXml(value: string) {
  return value.replace(/[<>&'"]/g, (character) => {
    switch (character) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      default:
        return "&quot;";
    }
  });
}

function toRfc822(date: string) {
  return new Date(`${date}T00:00:00Z`).toUTCString();
}

function writeFeed(outDir: string) {
  const latest = latestBlogDate || new Date().toISOString().slice(0, 10);
  const items = blogEntries
    .map(
      (entry) => `    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${escapeXml(entry.url)}</link>
      <guid isPermaLink="true">${escapeXml(entry.url)}</guid>
      <pubDate>${toRfc822(entry.date)}</pubDate>
      <description>${escapeXml(entry.description)}</description>
    </item>`,
    )
    .join("\n");
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>OpenDocBot Blog</title>
    <link>${siteUrl}/blog/</link>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Practical guides, compliance deep-dives, migration runbooks, and workflow benchmarks for agentic AI in Microsoft Word, Excel, and PowerPoint.</description>
    <language>en-US</language>
    <lastBuildDate>${toRfc822(latest)}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  fs.writeFileSync(`${outDir}/feed.xml`, feed);
}

const sitemapPriorities: Record<string, number> = {
  "/": 1,
  "/enterprise": 0.9,
  "/docs/quickstart": 0.9,
  "/blog/": 0.8,
  "/docs/compatibility": 0.8,
  "/docs/configuration": 0.8,
  "/docs/providers/": 0.8,
  "/docs/features": 0.7,
  "/docs/selfhosting": 0.7,
  "/docs/license": 0.3,
  "/privacy": 0.3,
  "/privacy/changelog": 0.2,
  "/terms": 0.3,
  "/support": 0.3,
};

function sitemapPath(url: string) {
  return "/" + url.replace(/^\/+/, "");
}

export default defineConfig({
  title: "OpenDocBot",
  titleTemplate: ":title | OpenDocBot",
  description: "AI add-in for Word, Excel and PowerPoint. Bring your own AI key.",
  lang: "en-US",
  base,
  cleanUrls: true,
  srcExclude: ["README.md"],
  sitemap: {
    hostname: siteUrl,
    transformItems(items) {
      return items
        .filter((item) => {
          const path = sitemapPath(item.url);
          return (
            path !== "/README" &&
            path !== "/404" &&
            !path.startsWith("/privacy/archive/")
          );
        })
        .map((item) => {
          const path = sitemapPath(item.url);
          const lastmod = blogLastmod.get(path);
          return {
            ...item,
            priority:
              sitemapPriorities[path] ??
              (path.startsWith("/docs/providers/") || path.startsWith("/blog/")
                ? 0.7
                : 0.6),
            ...(lastmod ? { lastmod } : {}),
          };
        });
    },
  },
  // Dark mode only: no light/dark switcher.
  appearance: "force-dark",
  head: [
    ["link", { rel: "icon", href: `${base}favicon.svg` }],
    [
      "link",
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "OpenDocBot Blog",
        href: `${base}feed.xml`,
      },
    ],
    ["meta", { name: "theme-color", content: "#0f0f0f" }],
    ["meta", { name: "robots", content: "index, follow" }],
  ],

  transformPageData(pageData) {
    if (pageData.title?.includes("OpenDocBot")) {
      pageData.titleTemplate = false;
    }
  },

  transformHead({ pageData }) {
    const rel = pageData.relativePath;
    if (!rel || rel === "404.md" || rel === "README.md") return;
    const path = (
      "/" +
      rel.replace(/\.md$/, "").replace(/(^|\/)index$/, "$1")
    ).replace(/\/{2,}/g, "/");

    const host = siteUrl;
    const url = `${host}${path}`;
    const frontmatter = pageData.frontmatter ?? {};
    const imagePath =
      typeof frontmatter.ogImage === "string" ? frontmatter.ogImage : "/og-image.png";
    const image = imagePath.startsWith("http") ? imagePath : `${host}${imagePath}`;
    const imageAlt =
      typeof frontmatter.ogImageAlt === "string"
        ? frontmatter.ogImageAlt
        : "OpenDocBot: AI add-in for Word, Excel and PowerPoint";
    const isHome = rel === "index.md" || rel === "";
    const isBlogPost = rel.startsWith("blog/") && rel !== "blog/index.md";
    const title = isHome
      ? "OpenDocBot: AI add-in for Word, Excel and PowerPoint"
      : pageData.title;
    const description = pageData.description;

    const head: any[] = [
      ["link", { rel: "canonical", href: url }],
      ["meta", { property: "og:type", content: isBlogPost ? "article" : "website" }],
      ["meta", { property: "og:site_name", content: "OpenDocBot" }],
      ["meta", { property: "og:locale", content: "en_US" }],
      ["meta", { property: "og:url", content: url }],
      ["meta", { property: "og:title", content: title }],
      ["meta", { property: "og:description", content: description }],
      ["meta", { property: "og:image", content: image }],
      ["meta", { property: "og:image:type", content: "image/png" }],
      ["meta", { property: "og:image:width", content: "1200" }],
      ["meta", { property: "og:image:height", content: "630" }],
      ["meta", { property: "og:image:alt", content: imageAlt }],
      ["meta", { name: "twitter:card", content: "summary_large_image" }],
      ["meta", { name: "twitter:title", content: title }],
      ["meta", { name: "twitter:description", content: description }],
      ["meta", { name: "twitter:image", content: image }],
    ];

    if (isBlogPost) {
      const published =
        typeof frontmatter.date === "string" ? frontmatter.date : undefined;
      const updated =
        typeof frontmatter.updated === "string" ? frontmatter.updated : published;

      if (published) {
        head.push(["meta", { property: "article:published_time", content: published }]);
        head.push(["meta", { property: "article:author", content: "OpenDocBot" }]);
      }
      if (updated && updated !== published) {
        head.push([
          "meta",
          { property: "article:modified_time", content: updated },
        ]);
      }

      const jsonLd: Record<string, unknown> = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: title,
        description,
        image,
        url,
        inLanguage: "en-US",
        isPartOf: {
          "@type": "Blog",
          name: "OpenDocBot Blog",
          url: `${host}/blog/`,
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        author: {
          "@type": "Organization",
          "@id": organizationId,
          name: "OpenDocBot",
          url: host,
        },
        publisher: {
          "@type": "Organization",
          "@id": organizationId,
          name: "OpenDocBot",
          url: host,
          logo: { "@type": "ImageObject", url: `${host}/logo.svg` },
        },
      };

      if (published) {
        jsonLd.datePublished = published;
        jsonLd.dateModified = updated ?? published;
      }

      head.push(["script", { type: "application/ld+json" }, JSON.stringify(jsonLd)]);

      const breadcrumb = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${host}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${host}/blog/`,
          },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      };
      head.push([
        "script",
        { type: "application/ld+json" },
        JSON.stringify(breadcrumb),
      ]);
    }

    if (isHome) {
      const organization = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": organizationId,
        name: "OpenDocBot",
        url: host,
        logo: { "@type": "ImageObject", url: `${host}/logo.svg` },
        sameAs: organizationSameAs,
      };
      const website = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${host}/#website`,
        name: "OpenDocBot",
        url: host,
        inLanguage: "en-US",
        publisher: { "@id": organizationId },
      };
      head.push([
        "script",
        { type: "application/ld+json" },
        JSON.stringify(organization),
      ]);
      head.push([
        "script",
        { type: "application/ld+json" },
        JSON.stringify(website),
      ]);
    }

    return head;
  },

  buildEnd(siteConfig) {
    writeFeed(siteConfig.outDir);
  },

  themeConfig: {
    logo: { src: "/logo-mark.svg", alt: "OpenDocBot" },
    // Hide the "OpenDocBot" title text next to the nav logo (mark only).
    siteTitle: false,
    nav: [
      { text: "Docs", link: "/docs/quickstart" },
      { text: "Blog", link: "/blog/" },
      { text: "Enterprise", link: "/enterprise" },
      { text: "GitHub", link: "https://github.com/opendocbot/opendocbot" },
    ],

    sidebar: [
      {
        text: "Docs",
        items: [
          { text: "Quickstart", link: "/docs/quickstart" },
          { text: "Compatibility", link: "/docs/compatibility" },
          { text: "Configuration", link: "/docs/configuration" },
          {
            text: "Providers",
            link: "/docs/providers/",
            collapsed: false,
            items: [
              { text: "OpenAI", link: "/docs/providers/openai" },
              { text: "Anthropic Claude", link: "/docs/providers/anthropic" },
              { text: "Google Gemini", link: "/docs/providers/gemini" },
              { text: "DeepSeek", link: "/docs/providers/deepseek" },
              { text: "Amazon Bedrock", link: "/docs/providers/bedrock" },
              { text: "Microsoft Foundry", link: "/docs/providers/foundry" },
              { text: "Ollama", link: "/docs/providers/ollama" },
              { text: "OpenRouter", link: "/docs/providers/openrouter" },
              { text: "Custom (any provider)", link: "/docs/providers/custom" },
              { text: "OpenCode", link: "/docs/providers/opencode" },
            ],
          },
          { text: "Self-hosting", link: "/docs/selfhosting" },
          {
            text: "Team Features",
            collapsed: false,
            items: [
              {
                text: "Single Sign-On",
                link: "/docs/enterprise/sso",
                collapsed: false,
                items: [
                  { text: "Microsoft Entra ID", link: "/docs/enterprise/entra-id" },
                ],
              },
              {
                text: "Managed configuration",
                link: "/docs/enterprise/managed-configuration",
              },
            ],
          },
          { text: "Features", link: "/docs/features" },
          { text: "Skills", link: "/docs/skills" },
          { text: "MCP", link: "/docs/mcp" },
          { text: "Troubleshooting", link: "/docs/troubleshooting" },
          { text: "License", link: "/docs/license" },
        ],
      },
    ],

    outline: { label: "On this page", level: [2, 3, 4] },
    search: {
      provider: "local",
      options: {
        translations: {
          button: { buttonText: "Search docs", buttonAriaLabel: "Search docs" },
        },
      },
    },

    docFooter: { prev: "Previous", next: "Next" },

    returnToTopLabel: "Back to top",
    sidebarMenuLabel: "Menu",
  },

  markdown: {
    theme: "vitesse-dark",
    lineNumbers: true,
  },
});
