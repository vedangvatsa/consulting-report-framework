import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderCarouselsToPdf } from '../../styles/carousels/carousels-engine.mjs';
import {
  renderCoverSlide,
  renderHubSpokeDiagram,
  renderMarginSlide,
  renderSplitSlide,
  renderBooktabsTable,
  renderBarChart,
  renderPipelineDiagram,
  renderRuleBox,
  renderOutlineBox,
  renderChecklist,
} from '../../styles/carousels/carousels-components.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateReport() {
  const totalSlides = 8;
  const runningTitle = 'SEO and AI Agent Readiness';
  const handle = 'Vedang Vatsa · @hashtagweb3';

  const slides = [
    renderCoverSlide({
      titleHtml: '<span class="hl-yellow">SEO</span> and <span class="hl-mint">AI Agent</span><br/>Readiness',
      author: 'Vedang Vatsa · Hashtag Web3',
      edition: 'A field guide, 2027 edition',
      diagramHtml: renderHubSpokeDiagram({
        topLabel: 'Site signals',
        topNodes: [
          { label: 'SSR HTML', bottomBar: true },
          { label: 'robots.txt', bottomBar: true },
          { label: 'JSON-LD', bottomBar: true },
          { label: 'Markdown', bottomBar: true },
          { label: 'MCP tools', bottomBar: true },
        ],
        centerTitle: 'Machine-readable site',
        centerSubtitle: 'server-rendered facts, clean citations, and executable endpoints',
        bottomNodes: [
          { label: 'AI Overviews', bottomBar: true },
          { label: 'Search bots', bottomBar: true },
          { label: 'Coding tools', bottomBar: true },
          { label: 'Buying bots', bottomBar: true },
          { label: '4.4x conv', bottomBar: true },
        ],
        bottomLabel: 'Discovery & action',
        caption: 'Figure 0.1 Preparing one web stack for both answer engines and autonomous agents.',
      }),
      introParagraphs: [
        'Search traffic is splitting in two. Ahrefs data shows Google AI Overviews cut #1 position clicks by 58%, yet Semrush finds visitors arriving via AI search convert 4.4x better than regular organic visits.',
        'At the same time, most sites stay invisible to standalone AI fetchers. Bots like OAI-SearchBot and ClaudeBot skip heavy client-side JavaScript, reading raw HTML instead.',
        'Standards like robots.txt bot segmentation, Markdown negotiation, llms.txt for coding tools, and Princeton GEO evidence tactics now decide which sites get read and cited.',
        'This field guide collects the 2024-2026 citation studies, crawler mechanics, and server tests web teams need.',
      ],
      tocTitle: 'Contents',
      tocItems: [
        { num: 1, title: 'Click loss vs AI citation conversion lift', page: 2 },
        { num: 2, title: 'Where AI answers actually pull sources', page: 3 },
        { num: 3, title: 'Princeton GEO tests: +40.9% citation lift', page: 4 },
        { num: 4, title: 'JavaScript render gap and robots.txt controls', page: 5 },
        { num: 5, title: 'llms.txt, edge Markdown, and token savings', page: 6 },
        { num: 6, title: 'From readable pages to agent actions (MCP)', page: 7 },
        { num: 7, title: 'Mistakes, checklist, and sources', page: 8 },
      ],
      handle: '@hashtagweb3',
      totalSlides,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 2,
      totalSlides,
      chapterNum: '1',
      titleHtml: 'Click drops vs <mark>4.4x AI conversion</mark>',
      mainHtml: `
        <p class="c-p">Broad informational queries now resolve directly inside the answer box. Seer Interactive measured millions of impressions across 2025 and Q1 2026: organic CTR fell 61% in late 2025 on AI Overview queries before rebounding partially in early 2026. <mark>Pages cited inside the answer box earned 35% to 120% higher CTR than uncited organic links.</mark></p>
        ${renderBarChart({
          bars: [
            { label: 'Cited AIO CTR vs uncited (up to)', pct: 95, valueLabel: '+120% max', variant: 'yellow' },
            { label: 'AIO zero-click rise (SSRN)', pct: 34.5, valueLabel: '+34.5%', variant: 'solid' },
            { label: 'AIO #1 CTR change (Ahrefs)', pct: 58, valueLabel: '-58.0%', variant: '' },
            { label: 'Sep 2025 AIO CTR change (Seer)', pct: 61, valueLabel: '-61.0%', variant: '' },
          ],
          caption: 'Figure 1.1 Measured click-rate changes and citation lifts across 2025-2026 search studies.',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 1.1 Three audiences every modern web page now serves',
          headers: ['Audience', 'How it reads', 'Primary goal'],
          highlightRowIndex: 1,
          rows: [
            ['Human browsers', 'Rendered DOM, CSS, JS', 'Scan visual proof and buy'],
            ['AI search engines', 'Top-ranked text + UGC snippets', 'Extract concise cited answers'],
            ['Autonomous agents', 'Raw HTML, Markdown, MCP APIs', 'Verify stock, price, and execute'],
          ],
        })}
        <h3 class="c-h2">1.1 Why fewer visits can still grow revenue</h3>
        <p class="c-p">Semrush tracked AI referral cohorts across 2025-2026 and found AI-search visitors convert roughly 4.4x better than standard organic search users. Buyers already asked Perplexity or ChatGPT to filter price, specs, and alternatives before clicking through.</p>
      `,
      marginNotes: [
        '<strong>2026 CTR rebound.</strong> Seer Interactive v3 (Apr 2026, 2.43B impressions) noted AIO organic CTR recovered from ~1.3% in Dec 2025 to ~2.4% in Feb 2026.',
        '<strong>Field test proof.</strong> Agarwal & Sen (SSRN) measured a 39.8% drop in organic outbound clicks alongside a 34.5% jump in zero-click sessions.',
        '<strong>Measure differently.</strong> Track AI brand mentions and direct/assisted signups alongside raw Google sessions.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Stop judging informational pages by raw session volume alone. Track citation share inside answers.',
        }),
      ],
      exerciseHtml: 'Segment your Search Console queries that trigger AI Overviews vs non-AIO queries and compare assisted conversion value.',
      handle,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 3,
      totalSlides,
      chapterNum: '2',
      titleHtml: 'Where AI answers <mark>pull citations</mark>',
      mainHtml: `
        <p class="c-p">Google AI Overviews do not cite only the top organic result. Ahrefs parsing shows only 38% of AIO-cited URLs sit in the organic Top 10, meaning deeper product docs, niche blogs, and community threads regularly win citations.</p>
        ${renderBarChart({
          bars: [
            { label: 'Top-10 rank overlap (Ahrefs)', pct: 38, valueLabel: '38.0%', variant: 'solid' },
            { label: 'YouTube AIO share (Brand Radar)', pct: 24.5, valueLabel: '24.5%', variant: 'yellow' },
            { label: 'Reddit AIO share (Brand Radar)', pct: 18.1, valueLabel: '18.1%', variant: 'yellow' },
            { label: 'Updated <=12mo (Seer Q4 2026)', pct: 75, valueLabel: '75.0%', variant: 'solid' },
          ],
          caption: 'Figure 2.1 Domain shares, ranking overlap, and content recency in AI search citations.',
        })}
        <p class="c-p">YouTube and Reddit dominate informational citations because transcripts provide clear step-by-step answers and community threads show real buyer problems without sales copy. Freshness matters just as much: Seer Interactive found 75% of cited URLs were updated within the past year.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 2.1 Page formats matching what buyer prompts actually ask',
          headers: ['User question', 'Winning format', 'Extraction requirement'],
          rows: [
            ['Does X integrate with Y?', 'Dedicated integration page', 'Exact API names and limits in HTML'],
            ['X vs competitor?', 'Honest comparison table', 'Clear criteria naming where each wins'],
            ['How much does X cost?', 'Public pricing page', 'Plain tier numbers without gated forms'],
            ['Real customer friction?', 'YouTube walkthrough + docs', 'Transcripts, steps, and clear error codes'],
          ],
        })}
        <h3 class="c-h2">2.1 Real recency vs fake date edits</h3>
        <p class="c-p">Changing the publish date alone fails audits. Have an engineer or content agent verify quarterly that old prices, deprecated API flags, and discontinued SKUs match live product reality.</p>
      `,
      marginNotes: [
        '<strong>Video transcripts.</strong> Even a plain screen recording answering one narrow buyer question can earn YouTube citations when text blogs miss.',
        '<strong>Page-two strike zone.</strong> Look at Search Console queries ranking 11-20 with high impressions; improving facts there often lifts AI citation odds quickly.',
        '<strong>Schema reality.</strong> Ahrefs found adding JSON-LD alone produces almost zero citation lift unless the visible copy carries clear facts.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Write direct, self-contained answer blocks and keep timestamps, pricing, and examples current within 12 months.',
        }),
      ],
      exerciseHtml: 'Run 25 real buyer questions through ChatGPT Search, Perplexity, and Google AIO. Record which external sites keep getting cited.',
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 4,
      totalSlides,
      eyebrow: 'SECTION 03 · EMPIRICAL CONTENT EVIDENCE (AGGARWAL ET AL., ACM KDD 2024)',
      titleHtml: 'Princeton GEO tests: <span class="hl-yellow">+40.9% visibility</span>',
      leftHtml: `
        <p class="c-p">Princeton, Georgia Tech, Allen AI, and IIT Delhi tested nine content optimization edits across 10,000 queries in <strong>GEO-bench</strong> (Aggarwal et al., ACM KDD 2024). Specific, verifiable writing beat traditional SEO tricks cleanly.</p>
        ${renderBarChart({
          bars: [
            { label: 'Quotation addition', pct: 82, valueLabel: '+40.9%', variant: 'yellow' },
            { label: 'Statistics addition', pct: 61, valueLabel: '+30.6%', variant: 'solid' },
            { label: 'Cite external sources', pct: 55, valueLabel: '+27.5%', variant: 'solid' },
            { label: 'Keyword stuffing', pct: 16, valueLabel: '-8.0% drop', variant: '' },
          ],
          caption: 'Figure 3.1 Relative word-count visibility changes tested across GEO-bench (KDD 2024).',
        })}
        <p class="c-p"><strong>The rank-5 underdog boost.</strong> Lower-ranked domains gained most. Adding credible citations lifted visibility by <strong>+115.1%</strong> for pages starting at rank 5, leveling the field against big incumbents.</p>
      `,
      rightHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 3.1 High-impact edits vs failing legacy tactics',
          headers: ['Edit tactic', 'Impression lift', 'Why LLMs pick it'],
          highlightRowIndex: 0,
          rows: [
            ['Quotation addition', '+28.0% (+40.9% vis)', 'Ready-made attributed expert blocks'],
            ['Statistics addition', '+22.8% (+30.6% vis)', 'Hard numbers replace vague adjectives'],
            ['Cite primary sources', '+13.5% (+27.5% vis)', 'Explicit evidence chain in RAG scoring'],
            ['Fluency cleanup', '~+28% gain', 'Crisp claims extract without ambiguity'],
            ['Keyword stuffing', '-8% penalty', 'Reduces factual density and triggers filters'],
          ],
        })}
        ${renderRuleBox({
          kicker: 'WRITING RULE',
          text: 'Swap generic phrases like "many teams struggle" for exact counts, dates, named studies, and attributed quotes inside every core section.',
        })}
        <p class="c-p" style="margin-top: 6px;"><strong>Extractability first.</strong> Answer engines chunk headings and paragraphs independently. State the conclusion and the supporting number inside the first two sentences under every subheading.</p>
      `,
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 5,
      totalSlides,
      eyebrow: 'SECTION 04 · RENDERING AND BOT ACCESS CONTROL',
      titleHtml: 'Closing the <span class="hl-pink">JS render gap</span> and bot access',
      leftHtml: `
        <p class="c-p">A split exists between Googlebot and external AI fetchers. Google runs an evergreen Chromium renderer in two waves (crawl, render, index). Standalone bots like <strong>GPTBot</strong>, <strong>OAI-SearchBot</strong>, and <strong>ClaudeBot</strong> mostly fetch raw server HTML without running JavaScript.</p>
        ${renderPipelineDiagram({
          steps: [
            { title: '1. SSR / SSG HTML', sub: 'Full text on first byte', highlight: true },
            { title: '2. JSON-LD Twin', sub: 'Matches visible copy' },
            { title: '3. Bot Access', sub: 'Search bots allowed' },
          ],
          caption: 'Figure 4.1 Baseline architecture so non-JS AI crawlers never read empty shells.',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 4.1 Rendering parity across crawlers',
          headers: ['Render mode', 'Google AIO', 'ChatGPT / Claude bots'],
          highlightRowIndex: 0,
          rows: [
            ['SSR / SSG / ISR', 'Indexed cleanly', 'Reads full H1, copy, links'],
            ['Client-side SPA (CSR)', 'Delayed second wave', 'Sees blank HTML (&lt;div id="app"&gt;)'],
          ],
        })}
      `,
      rightHtml: `
        <p class="c-p"><strong>Stop blanket blocking AI bots.</strong> Publishers now split model training from live search indexing in <code>robots.txt</code>. Blocking training crawlers while allowing search fetchers keeps answers accurate without giving away raw corpora indiscriminately.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 4.2 Bot segmentation in modern robots.txt configurations',
          headers: ['User-agent', 'Owner', 'Function'],
          rows: [
            ['OAI-SearchBot', 'OpenAI', 'Live ChatGPT Search indexing'],
            ['GPTBot', 'OpenAI', 'Model training corpus crawls'],
            ['Claude-SearchBot / -User', 'Anthropic', 'Search & user-initiated fetches'],
            ['ClaudeBot', 'Anthropic', 'Model development crawls'],
            ['PerplexityBot / -User', 'Perplexity', 'Answer engine index & live fetch'],
          ],
        })}
        ${renderRuleBox({
          kicker: 'VISIBLE HTML TWIN RULE',
          text: 'Every price, stock count, spec, or FAQ answer written inside JSON-LD schema must appear identically in visible rendered HTML.',
        })}
      `,
      handle,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 6,
      totalSlides,
      chapterNum: '5',
      titleHtml: '<mark>llms.txt</mark>, edge Markdown, and tokens',
      mainHtml: `
        <p class="c-p">Raw web HTML wraps 2KB of real content inside megabytes of navigation bars, ads, and hydration scripts. Two lightweight text conventions now help agents ingest pages cleanly, though they serve completely different bots.</p>
        ${renderPipelineDiagram({
          steps: [
            { title: '1. Accept Header', sub: 'text/markdown request' },
            { title: '2. Edge Convert', sub: '-80% to -99% tokens', highlight: true },
            { title: '3. Signal Headers', sub: 'Token budget + permissions' },
          ],
          caption: 'Figure 5.1 Cloudflare Markdown for Agents negotiates clean Markdown on the fly.',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 5.1 AI search crawlers vs coding tools: real-world behavior',
          headers: ['Standard', 'Adoption / stats', 'Who actually uses it'],
          highlightRowIndex: 1,
          rows: [
            ['llms.txt / llms-full.txt', '~10%-15% top domains', 'Coding agents (Claude Code, Cursor, OpenCode)'],
            ['Cloudflare Markdown', '80%-99% token reduction', 'RAG pipelines, fetchers supporting Accept headers'],
            ['Content-Signal header', 'ai-train / search / ai-input', 'Machine-readable permission enforcement'],
          ],
        })}
        <h3 class="c-h2">5.1 Don't confuse llms.txt with SEO ranking</h3>
        <p class="c-p">Google explicitly ignores <code>llms.txt</code> for search ranking, and server-log audits confirm mainstream bots (<code>GPTBot</code>, <code>PerplexityBot</code>) rarely fetch it unprompted. Ship <code>llms.txt</code> for developer docs and coding tools, not as a substitute for clean HTML.</p>
      `,
      marginNotes: [
        '<strong>Why HTML fails agents.</strong> A typical React retail page ships ~2.5 MB of markup and JS vs ~4 KB of structured JSON or Markdown.',
        '<strong>x-markdown-tokens.</strong> Cloudflare edge responses attach estimated token counts so calling agents can budget context windows.',
        '<strong>Append /index.md.</strong> Some modern doc hosts (e.g., Mintlify, GitBook) auto-serve Markdown twins per URL path automatically.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Treat robots.txt as access control and edge-rendered Markdown + clean HTML as the performance layer.',
        }),
      ],
      exerciseHtml: 'Run curl -s -H "Accept: text/markdown" against your docs or product pages to inspect token bloat vs raw HTML.',
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 7,
      totalSlides,
      eyebrow: 'SECTION 06 · FROM PASSIVE READING TO SOFTWARE ACTIONS',
      titleHtml: 'Making sites <span class="hl-blue">agent-executable</span>',
      leftHtml: `
        <p class="c-p">Reading a page answers questions; executing a workflow completes transactions. Agents fail passive storefronts in Tool-Lab and VisualWebArena benchmarks (16.4%-32.1% completion vs 86.8% on structured MCP APIs) due to dropdown ambiguity and anti-bot popups.</p>
        ${renderOutlineBox({
          kicker: 'READ-TO-EXECUTE UPGRADE STEPS',
          items: [
            'Expose machine-readable availability, shipping fees, and return windows in JSON-LD + APIs.',
            'Add Model Context Protocol (MCP) or browser-native WebMCP tools for search, stock check, and cart state.',
            'Allowlist cryptographically signed agent requests (RFC 9421 / Visa TAP) at WAF edge.',
            'Enforce RFC 7231 Idempotency-Key locks on state-changing APIs so agent retries never duplicate orders.',
          ],
        })}
        <p class="c-p"><strong>Bandwidth and compute gain.</strong> Cashfree's WebMCP checkout cut browser agent token consumption by 40%, while server MCP endpoints reduce merchant origin payload by up to 99%.</p>
      `,
      rightHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 6.1 30-day technical audit plan for web and SEO teams',
          headers: ['Week', 'Engineering check', 'Pass gate'],
          highlightRowIndex: 0,
          rows: [
            ['Week 1', 'Curl core pages (JS disabled)', 'All H1s, copy, prices visible in raw HTML'],
            ['Week 2', 'Audit WAF & robots.txt rules', 'Allow OAI-SearchBot & Claude-SearchBot'],
            ['Week 3', 'Rewrite top pages with KDD GEO edits', 'Hard stats, citations, quotes in top fold'],
            ['Week 4', 'Publish llms.txt + Edge Markdown / MCP', '80%+ token drop & JSON parity verified'],
          ],
        })}
        ${renderRuleBox({
          kicker: 'ARCHITECTURE RULE',
          text: 'Stop returning HTTP 403 to every automated header. Separate unverified scrapers from signed user assistants and route verified bots to cached JSON or Markdown.',
        })}
        <p class="c-p" style="margin-top: 6px;"><strong>Google URL Inspection check.</strong> Always confirm inside Google Search Console Live Test that dynamic reviews, pricing tables, and internal links finish rendering within Googlebot's viewport window.</p>
      `,
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 8,
      totalSlides,
      eyebrow: 'SECTION 07 · MISTAKES, CHECKLIST AND SOURCES',
      titleHtml: 'Mistakes, Checklist and Sources',
      leftHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 7.1 Common SEO and agent-readiness mistakes',
          headers: ['Mistake', 'Fix'],
          rows: [
            ['Relying on CSR React/Vue SPAs', 'Render core text, links, prices via SSR/SSG'],
            ['Treating llms.txt as AI SEO', 'Use llms.txt for dev docs; fix HTML for search'],
            ['Blanket Disallow in robots.txt', 'Allow OAI-SearchBot/Claude-SearchBot cleanly'],
            ['Hidden JSON-LD price mismatch', 'Keep schema 100% synced with visible HTML'],
            ['Vague qualitative product claims', 'Cite numbers, dates, quotes (Princeton GEO)'],
            ['Serving 2.5MB HTML to bots', 'Enable Accept: text/markdown & cached JSON'],
          ],
        })}
        <div class="c-eyebrow" style="margin-top: 8px; margin-bottom: 4px;">THE FINAL CHECKLIST</div>
        ${renderChecklist([
          'Raw curl HTML contains H1, main prose, pricing, and links.',
          'robots.txt cleanly separates training crawlers from live search bots.',
          'Top pages include verifiable numbers, timestamps (<=12mo), and citations.',
          'Structured Markdown or MCP endpoints cut agent payload by 80%-99%.',
          'YouTube walkthroughs and community Q&As cover real product comparisons.',
        ])}
      `,
      rightHtml: `
        ${renderRuleBox({
          kicker: 'THE RULES, IN ONE PLACE',
          text: 'Server-render every core fact. Cite concrete numbers and primary sources over vague adjectives. Separate search bots from training bots in robots.txt. Publish Markdown and MCP paths for coding and buying agents. Keep visible HTML and JSON-LD identical.',
        })}
        <div class="c-eyebrow" style="margin-top: 12px; margin-bottom: 6px;">SOURCES</div>
        <div class="c-sources-list">
          <p>1. <a href="https://www.seerinteractive.com">Seer Interactive</a> (2025 &amp; Apr 2026 v3, 2.43B impressions; Q4 2026): -61% Sep 2025 CTR, 35%-120% cited lift, 75% recency (&lt;=12mo).</p>
          <p>2. <a href="https://ahrefs.com">Ahrefs</a> &amp; Brand Radar (2025-2026): -58% #1 CTR, 38% Top-10 overlap, YouTube (24.5%) &amp; Reddit (18.1%) citation share.</p>
          <p>3. Aggarwal et al. (<a href="https://arxiv.org">ACM KDD 2024</a>, GEO-bench): +40.9% quotes, +30.6% stats, +27.5% citations (+115.1% rank-5), -8% keyword stuffing.</p>
          <p>4. <a href="https://www.semrush.com">Semrush</a> &amp; Agarwal &amp; Sen (SSRN): 4.4x higher conversion from AI search visitors; -39.8% organic clicks / +34.5% zero-click.</p>
          <p>5. <a href="https://www.cloudflare.com">Cloudflare</a> (Markdown for Agents) &amp; <a href="https://llmstxt.org">Answer.AI llms.txt</a>: 80%-99% token savings via Accept: text/markdown, Content-Signal.</p>
          <p>6. <a href="https://webarena.dev">Tool-Lab MCP &amp; VisualWebArena</a>: 86.8% MCP completion vs 32.1% raw scraping &amp; 16.4% visual.</p>
        </div>
        <div style="border-top: 2.5px solid #111111; width: 44px; margin: 14px auto 8px auto;"></div>
        <div style="text-align: center; font-family: var(--font-serif); font-size: 13px; color: var(--c-ink);">
          Server-render facts, cite evidence. <em>Expose clean tools.</em>
        </div>
      `,
      handle: 'Vedang Vatsa · @hashtagweb3',
    }),
  ];

  const outputPath = path.resolve(__dirname, 'seo-ai-agent-readiness-carousels.pdf');
  await renderCarouselsToPdf({
    slidesHtml: slides,
    outputPath,
    generatePreviews: true,
    previewDir: path.resolve(__dirname, 'previews'),
  });
  console.log('✓ Generated 8-slide SEO & AI Agent Readiness carousel deck:', outputPath);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateReport().catch(console.error);
}
