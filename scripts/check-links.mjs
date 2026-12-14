// Crawls a running site and reports broken links. Checks every page in the
// sitemap, redirects, page anchors, social images, and links to MirrorNeuron's
// own docs and GitHub repositories. Other external sites are not checked.
//
// Usage: npm run check:links -- [base URL]   (default http://localhost:3000)
import nextConfig from '../next.config.ts';
import { siteConfig } from '../src/lib/site.ts';

const base = new URL(process.argv[2] ?? 'http://localhost:3000');
const production = new URL(siteConfig.siteUrl);
const ownedPrefixes = [
  siteConfig.docsUrl,
  'https://github.com/MirrorNeuronLab/',
];
const concurrency = 6;

const problems = [];
const warnings = [];
const pages = new Map();
const sources = new Map();

function addLink(url, source) {
  const found = sources.get(url) ?? new Set();
  found.add(source);
  sources.set(url, found);
}

// Canonical URLs point at production; check them on the site under test.
function toLocal(value, from = base) {
  const url = new URL(value, from);
  return url.origin === production.origin
    ? new URL(url.pathname + url.search + url.hash, base)
    : url;
}

async function forEachLimited(items, task) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (queue.length > 0) {
        await task(queue.shift());
      }
    }),
  );
}

async function loadPage(url) {
  const response = await fetch(url);
  const isHtml = response.headers.get('content-type')?.includes('text/html');
  const page = {
    status: response.status,
    html: isHtml ? await response.text() : '',
  };

  if (!isHtml) {
    await response.body?.cancel();
  }

  pages.set(url, page);
  return page;
}

const decode = (value) => value.replaceAll('&amp;', '&');

const sitemapResponse = await fetch(new URL('/sitemap.xml', base));
const sitemap = await sitemapResponse.text();
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, url]) => toLocal(decode(url)).href,
);

if (sitemapUrls.length === 0) {
  console.error(`No pages found in ${base.origin}/sitemap.xml`);
  process.exit(1);
}

await forEachLimited(sitemapUrls, async (pageUrl) => {
  const { status, html } = await loadPage(pageUrl);

  if (status !== 200) {
    problems.push(`${status} ${pageUrl} (listed in sitemap.xml)`);
    return;
  }

  const links = [
    ...html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g),
    ...html.matchAll(/<link\b[^>]*?\shref="([^"]+)"/g),
    ...html.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g),
    ...html.matchAll(
      /<meta\b[^>]*?(?:og:image|twitter:image)"[^>]*?\scontent="(https?:[^"]+)"/g,
    ),
  ];

  if (!html.includes('property="og:image"')) {
    problems.push(`No og:image on ${pageUrl}`);
  }

  for (const [, value] of links) {
    const url = toLocal(decode(value), pageUrl);

    if (
      url.origin === base.origin ||
      ownedPrefixes.some((prefix) => url.href.startsWith(prefix))
    ) {
      addLink(url.href, new URL(pageUrl).pathname);
    }
  }
});

for (const { source, destination } of await nextConfig.redirects()) {
  addLink(new URL(source, base).href, 'redirects in next.config.ts');
  addLink(new URL(destination, base).href, 'redirects in next.config.ts');
}

await forEachLimited(sources.keys(), async (link) => {
  const url = new URL(link);
  const anchor = decodeURIComponent(url.hash.slice(1));
  url.hash = '';

  const from = [...sources.get(link)].slice(0, 3).join(', ');

  try {
    const { status, html } = pages.get(url.href) ?? (await loadPage(url.href));

    if (status === 404 || status === 410 || (status >= 400 && url.origin === base.origin)) {
      problems.push(`${status} ${link} (from ${from})`);
    } else if (status >= 400) {
      warnings.push(`${status} ${link} (from ${from})`);
    } else if (
      anchor &&
      url.origin === base.origin &&
      !html.includes(`id="${anchor}"`)
    ) {
      problems.push(`Missing anchor ${link} (from ${from})`);
    }
  } catch (error) {
    const message = `${link} could not be loaded: ${error.message} (from ${from})`;
    (url.origin === base.origin ? problems : warnings).push(message);
  }
});

warnings.forEach((warning) => console.warn(`warning  ${warning}`));
problems.forEach((problem) => console.error(`broken   ${problem}`));
console.log(
  `Checked ${sitemapUrls.length} pages and ${sources.size} links: ` +
    `${problems.length} broken, ${warnings.length} warnings.`,
);
process.exit(problems.length > 0 ? 1 : 0);
