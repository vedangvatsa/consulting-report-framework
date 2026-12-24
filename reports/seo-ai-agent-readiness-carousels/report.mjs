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
  renderCompareDiagram,
  renderRuleBox,
  renderOutlineBox,
  renderChecklist,
} from '../../styles/carousels/carousels-components.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateReport() {
  const totalSlides = 8;
  const runningTitle = 'SEO and AI Agent Readiness';
  const handle = 'Vedang Vatsa · @vedangvatsa';

  const slides = [
    renderCoverSlide({
      titleHtml: '<span class="hl-yellow">SEO</span> and <span class="hl-mint">AI Agent</span><br/>Readiness',
      author: 'Vedang Vatsa · @vedangvatsa',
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
        centerSubtitle: 'server-rendered facts, clean citations, and working endpoints',
        bottomNodes: [
          { label: 'AI Overviews', bottomBar: true },
          { label: 'Search bots', bottomBar: true },
          { label: 'Coding tools', bottomBar: true },
          { label: 'Buying bots', bottomBar: true },
          { label: '4.4x conv', bottomBar: true },
        ],
        bottomLabel: 'Discovery & action',
        caption: 'Figure 0.1 Five technical inputs turn passive sites into readable and actionable sources.',
      }),
      introParagraphs: [
        'Search traffic is splitting into two groups. Ahrefs found Google AI Overviews cut #1 organic position clicks by 58%, yet Semrush measured visitors arriving from AI search converting roughly 4.4x better than standard organic traffic.',
        'Most sites stay unreadable to standalone AI fetchers. Bots like OAI-SearchBot and ClaudeBot skip heavy client-side JavaScript and read only raw server HTML.',
        'Teams now configure separate robots.txt access for search bots, serve edge Markdown for lower token cost, add llms.txt for coding assistants, and follow evidence-based GEO writing rules.',
        'This field guide compiles the 2024-2026 empirical studies, bot rules, and HTML checks web teams need.',
      ],
      tocTitle: 'Contents',
      tocItems: [
        { num: 1, title: 'Click drops vs AI citation conversion lift', page: 2 },
        { num: 2, title: 'Where AI answers pull their citations', page: 3 },
        { num: 3, title: 'Princeton GEO tests: +40.9% visibility lift', page: 4 },
        { num: 4, title: 'JavaScript render gap and robots.txt rules', page: 5 },
        { num: 5, title: 'llms.txt vs Cloudflare edge Markdown', page: 6 },
        { num: 6, title: 'Moving from readable pages to MCP actions', page: 7 },
        { num: 7, title: 'Mistakes, checklist, and primary sources', page: 8 },
      ],
      handle: '@vedangvatsa',
      totalSlides,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 2,
      totalSlides,
      chapterNum: '1',
      titleHtml: 'Click drops vs <mark>4.4x AI conversion</mark>',
      mainHtml: `
        <p class="c-p">Broad informational queries now resolve inside search answer boxes. Across millions of impressions in 2025 and Q1 2026, Seer Interactive saw average organic CTR drop 61% (1.76% down to 0.61%) on AI Overview queries by September 2025. <mark>Brands cited inside the AI box earned 35% to 120% higher organic CTR than uncited links.</mark></p>
        ${renderCompareDiagram({
          leftTitle: 'Uncited Organic Result',
          leftRows: [
            { text: '-61% CTR drop (Seer, Sep 2025)', bg: '#ffffff' },
            { text: '-58% #1 rank CTR (Ahrefs)', bg: '#ffffff' },
            { text: '-39.8% outbound clicks (SSRN)', bg: '#ffffff' },
          ],
          rightTitle: 'Cited in AI Answer Box',
          rightRows: [
            { text: '+35% to +120% CTR vs uncited', bg: '#fef08a', bold: true },
            { text: 'Rebound: 1.3% -> 2.4% (Q1 2026)', bg: '#ffffff' },
            { text: '4.4x higher conversion (Semrush)', bg: '#fef08a', bold: true },
          ],
          caption: 'Figure 1.1 Uncited organic clicks fall while cited AI referrals convert at 4.4x (2025-2026).',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 1.1 Three readers every modern web page serves',
          headers: ['Reader', 'What it parses', 'Primary action'],
          highlightRowIndex: 1,
          rows: [
            ['Human browsers', 'Styled DOM, CSS, client JS', 'Inspect visual proof and buy'],
            ['AI search engines', 'Top text + UGC threads', 'Quote concise factual answers'],
            ['Autonomous agents', 'Raw HTML, Markdown, MCP', 'Verify stock, price, and transact'],
          ],
        })}
        <h3 class="c-h2">1.1 Pre-qualified visitors replace volume</h3>
        <p class="c-p">Semrush tracked AI referrals and found buyers convert roughly 4.4x higher than standard search traffic because they already compared specs, prices, and alternatives inside ChatGPT or Perplexity before clicking.</p>
      `,
      marginNotes: [
        '<strong>2026 rebound.</strong> Seer v3 (Apr 2026, 2.43B impressions) saw AIO CTR recover from ~1.3% (Dec 2025) to ~2.4% (Feb 2026).',
        '<strong>Controlled test.</strong> Agarwal &amp; Sen (SSRN) measured a 39.8% drop in outbound clicks and +34.5% zero-click searches.',
        '<strong>Attribution gap.</strong> Measure brand citations and assisted signups instead of judging blogs by clicks alone.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Winning a source link inside an answer box outperforms ranking #1 below it uncited.',
        }),
      ],
      exerciseHtml: 'Compare assisted signups for Search Console queries that trigger AI Overviews vs non-AIO terms.',
      handle,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 3,
      totalSlides,
      chapterNum: '2',
      titleHtml: 'Where AI answers <mark>pull citations</mark>',
      mainHtml: `
        <p class="c-p">AI answers rarely cite only the #1 blue link. Ahrefs parsing found just 38% of AI Overview sources rank in the organic Top 10, while 62% pull from deeper product docs, niche guides, and community forums.</p>
        ${renderBarChart({
          bars: [
            { label: 'Updated <=12 mo (Seer Q4 26)', pct: 75, valueLabel: '75.0%', variant: 'yellow' },
            { label: 'Top-10 overlap (Ahrefs)', pct: 38, valueLabel: '38.0%', variant: 'solid' },
            { label: 'YouTube share (Brand Radar)', pct: 24.5, valueLabel: '24.5%', variant: '' },
            { label: 'Reddit share (Brand Radar)', pct: 18.1, valueLabel: '18.1%', variant: '' },
          ],
          caption: 'Figure 2.1 Citation recency, Top-10 overlap, and UGC domain share (Ahrefs & Seer 2026).',
        })}
        <p class="c-p">YouTube (24.5% Brand Radar share; 22.9% in Ahrefs Sep 2026 top-50 tracking) and Reddit (18.1%–18.5%) lead citations because video transcripts walk through tasks step by step and forum replies capture unfiltered product tradeoffs.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 2.1 Page types matching what buyers prompt AI tools',
          headers: ['Buyer question', 'Winning asset', 'Key detail to expose'],
          highlightRowIndex: 0,
          rows: [
            ['Does X work with Y?', 'Integration page', 'Exact API names, versions, limits'],
            ['X vs competitor?', 'Comparison table', 'Where competitor actually wins too'],
            ['How much does X cost?', 'Public pricing page', 'Clear tiers with zero sales gating'],
            ['Common setup error?', 'YouTube walkthrough', 'Clear spoken steps for transcripts'],
          ],
        })}
        <h3 class="c-h2">2.1 Freshness requires factual edits</h3>
        <p class="c-p">Seer Interactive (Q4 2026) found 75% of AI-cited pages were updated within the past year. Bumping publish dates alone fails; refresh outdated pricing tiers, screenshots, and deprecated flags quarterly.</p>
      `,
      marginNotes: [
        '<strong>Rank 11-20 opportunity.</strong> Pages sitting on Google page 2 can win AI citations directly when they answer specific factual sub-questions.',
        '<strong>JSON-LD alone.</strong> Ahrefs found adding Schema.org markup creates minimal citation lift unless visible body copy states clear facts.',
        '<strong>Plain screen videos.</strong> Short technical demos on YouTube earn citations faster than generic SEO blog summaries.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Write self-contained factual answers and refresh real numbers within 12 months.',
        }),
      ],
      exerciseHtml: 'Ask ChatGPT Search, Perplexity, and Google AIO 25 buyer questions and list which third-party domains appear most often.',
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 4,
      totalSlides,
      chapterNum: '3',
      titleHtml: 'Princeton GEO tests: <span class="hl-yellow">+40.9% visibility</span>',
      leftHtml: `
        <p class="c-p">Researchers at Princeton, Georgia Tech, Allen AI, and IIT Delhi (Aggarwal et al., ACM KDD 2024) evaluated nine content edits across 10,000 queries in <strong>GEO-bench</strong>. Specific evidence beat keyword repetition cleanly.</p>
        ${renderBarChart({
          bars: [
            { label: 'Quotation addition', pct: 82, valueLabel: '+40.9%', variant: 'yellow' },
            { label: 'Statistics addition', pct: 61, valueLabel: '+30.6%', variant: 'solid' },
            { label: 'Cite primary sources', pct: 55, valueLabel: '+27.5%', variant: 'solid' },
            { label: 'Keyword stuffing', pct: 16, valueLabel: '-8.0%', variant: '' },
          ],
          caption: 'Figure 3.1 Word-count visibility change vs unoptimized baseline (KDD 2024).',
        })}
        <p class="c-p"><strong>The rank-5 underdog boost.</strong> Adding external citations raised visibility by <strong>+115.1%</strong> for sources originally ranked fifth in traditional results, helping smaller publishers beat entrenched leaders.</p>
        <p class="c-p"><strong>Why stuffing fails.</strong> Repeating target phrases cuts factual density per token, hurting visibility by 8% compared to leaving the draft untouched.</p>
      `,
      rightHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 3.1 Content edits ranked by impression lift (Aggarwal et al.)',
          headers: ['Strategy', 'Impression lift', 'Why retrieval engines favor it'],
          highlightRowIndex: 0,
          rows: [
            ['Quotation addition', '+28.0% (+40.9% vis)', 'Clean attributed quotes paste straight into answers'],
            ['Statistics addition', '+22.8% (+30.6% vis)', 'Concrete metrics replace vague claims'],
            ['Cite external sources', '+13.5% (+27.5% vis)', 'Named primary links act as verification chains'],
            ['Fluency cleanup', '~+28% gain', 'Plain direct sentences reduce chunk confusion'],
            ['Keyword stuffing', '-8% penalty', 'Drops signal density and trips quality filters'],
          ],
        })}
        ${renderRuleBox({
          kicker: 'WRITING RULE',
          text: 'Replace qualitative adjectives like "leading" or "many teams" with exact sample sizes, named studies, and attributed quotes.',
        })}
        <h3 class="c-h2">3.1 Front-load facts under every heading</h3>
        <p class="c-p">Retrieval pipelines slice documents into small passages by subheading. Put the core claim, sample size, and source attribution in the first two sentences under each H2 or H3.</p>
      `,
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 5,
      totalSlides,
      chapterNum: '4',
      titleHtml: 'Closing the <span class="hl-pink">JS render gap</span> and bot rules',
      leftHtml: `
        <p class="c-p">Googlebot runs evergreen Chromium in two waves (crawl HTML first, execute JS later). Most standalone AI crawlers, including <strong>GPTBot</strong>, <strong>OAI-SearchBot</strong>, and <strong>ClaudeBot</strong>, read raw server HTML without executing JavaScript.</p>
        ${renderCompareDiagram({
          leftTitle: 'Client-Side SPA (CSR)',
          leftRows: [
            { text: 'Raw HTML: empty #root div', bg: '#ffffff' },
            { text: 'Needs JS hydration to load text', bg: '#ffffff' },
            { text: 'AI crawlers read 0 facts', bg: '#ffffff', bold: true },
          ],
          rightTitle: 'Server Rendered (SSR/SSG)',
          rightRows: [
            { text: 'First byte holds H1 + full copy', bg: '#fef08a', bold: true },
            { text: 'Pricing & links ready instantly', bg: '#ffffff' },
            { text: 'Googlebot + AI bots match 100%', bg: '#fef08a' },
          ],
          caption: 'Figure 4.1 Why pure client-side React or Vue shells disappear from standalone AI crawlers.',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 4.1 Verification checks across render modes',
          headers: ['Render path', 'Google AIO', 'Standalone AI fetchers'],
          highlightRowIndex: 0,
          rows: [
            ['SSR / SSG / ISR', 'Indexed in wave 1', 'Full H1, body, and links parsed'],
            ['Client-side SPA', 'Delayed second wave', 'Empty &lt;div id="app"&gt; shell'],
          ],
        })}
        <h3 class="c-h2">4.1 Does schema markup raise AI citations?</h3>
        <p class="c-p">Google states no special AI schema is needed beyond standard indexing. Ahrefs tracking also found adding JSON-LD alone produces near-zero citation lift unless the visible body copy answers real buyer questions directly.</p>
      `,
      rightHtml: `
        <p class="c-p"><strong>Split training bots from search bots.</strong> Publishers now write granular <code>robots.txt</code> rules: block model-training scrapes while allowing search fetchers so product facts stay fresh inside live chat answers.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 4.2 Granular user-agent split in modern robots.txt',
          headers: ['Bot token', 'Operator', 'Role'],
          highlightRowIndex: 0,
          rows: [
            ['OAI-SearchBot', 'OpenAI', 'Live ChatGPT Search results'],
            ['GPTBot', 'OpenAI', 'Model training corpus crawl'],
            ['Claude-SearchBot / -User', 'Anthropic', 'Web search & user-requested reads'],
            ['ClaudeBot', 'Anthropic', 'Model development crawls'],
            ['PerplexityBot / -User', 'Perplexity', 'Answer index & live retrieval'],
          ],
        })}
        ${renderRuleBox({
          kicker: 'VISIBLE HTML TWIN RULE',
          text: 'Every price, spec, stock status, or FAQ string inside JSON-LD schema must appear verbatim in visible rendered HTML.',
        })}
        <p class="c-p" style="margin-top: 6px;"><strong>Run Google Search Console Live Test.</strong> Verify dynamic tabs, reviews, and tables render before timeout inside Google's headless Chromium viewport.</p>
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
        <p class="c-p">Standard HTML wraps 2KB of product text inside megabytes of styling, tracking scripts, and navigation menus. Two lightweight conventions strip that HTML bloat cleanly, targeting different agent audiences.</p>
        ${renderPipelineDiagram({
          steps: [
            { title: '1. Accept Header', sub: 'text/markdown' },
            { title: '2. Edge Convert', sub: '-80% to -99% tokens', highlight: true },
            { title: '3. Headers Sent', sub: 'Tokens + Signal ACL' },
          ],
          caption: 'Figure 5.1 Cloudflare Markdown for Agents strips page chrome at the CDN edge.',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 5.1 Machine-readable text standards in production',
          headers: ['Standard', 'Measured impact', 'Primary consumer'],
          highlightRowIndex: 1,
          rows: [
            ['llms.txt / llms-full.txt', '10%-15% top domain adoption', 'Coding tools (Claude Code, Cursor, OpenCode)'],
            ['Cloudflare Markdown', '80%-99% fewer tokens', 'RAG pipelines sending Accept: text/markdown'],
            ['Content-Signal header', 'ai-train / search / ai-input', 'Machine-readable permission policies'],
          ],
        })}
        <h3 class="c-h2">5.1 Why llms.txt fails as an SEO shortcut</h3>
        <p class="c-p">Google Search ignores <code>llms.txt</code> for ranking, and server-log studies show search crawlers (<code>GPTBot</code>, <code>PerplexityBot</code>) rarely request it unprompted. Use <code>llms.txt</code> to guide developer coding agents across docs, while relying on SSR HTML for search engines.</p>
        <h3 class="c-h2">5.2 What goes inside /llms.txt</h3>
        <p class="c-p">Proposed by Jeremy Howard (Answer.AI), <code>/llms.txt</code> lists curated links and concise summaries of key pages in Markdown, while <code>/llms-full.txt</code> concatenates full documentation text for single-pass agent context loading.</p>
      `,
      marginNotes: [
        '<strong>x-markdown-tokens.</strong> Cloudflare attaches an estimated token count header so calling agents can budget context windows before parsing.',
        '<strong>/index.md paths.</strong> Documentation hosts like Mintlify and GitBook generate Markdown twins at per-page URLs automatically.',
        '<strong>Permission clarity.</strong> Example header: <code>Content-Signal: ai-train=yes, search=yes, ai-input=yes</code> declares exact reuse limits.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Pair robots.txt access control with edge Markdown negotiation rather than maintaining separate duplicate sites.',
        }),
      ],
      exerciseHtml: 'Test curl -s -H "Accept: text/markdown" on a docs or product URL and compare word/token count against raw HTML.',
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 7,
      totalSlides,
      chapterNum: '6',
      titleHtml: 'Making sites <span class="hl-blue">agent-executable</span>',
      leftHtml: `
        <p class="c-p">HTML pages answer buyer questions; structured tool APIs let software check stock, calculate shipping, and complete orders cleanly. Browser clicking fails whenever popups, dropdown selectors, or anti-bot walls trigger.</p>
        ${renderOutlineBox({
          kicker: 'STEPS TO MAKE CATALOGS EXECUTABLE',
          items: [
            'Publish exact SKU availability, shipping fees, and return windows in both visible HTML and JSON-LD.',
            'Expose Model Context Protocol (MCP) or browser-native WebMCP tools for search and cart state.',
            'Verify signed agent traffic (RFC 9421 / Visa TAP) at the CDN edge instead of serving HTTP 403.',
            'Require RFC 7231 Idempotency-Key headers on write endpoints so network retries never duplicate charges.',
          ],
        })}
        <p class="c-p"><strong>Live 2026 adoption evidence.</strong> Walmart opened an MCP-based Agent Gateway with $50/$100/$200 caps, while Cashfree's browser-native WebMCP checkout reduced agent token consumption by 40%.</p>
      `,
      rightHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 6.1 4-week technical audit schedule for web teams',
          headers: ['Week', 'Engineering task', 'Pass condition'],
          highlightRowIndex: 0,
          rows: [
            ['Week 1', 'Fetch key URLs with curl (no JS)', 'H1, body text, prices visible in raw HTML'],
            ['Week 2', 'Split training vs search in robots.txt', 'OAI-SearchBot & Claude-SearchBot allowed'],
            ['Week 3', 'Add KDD stats, quotes, citations', 'Every claim backed by named numbers'],
            ['Week 4', 'Turn on Accept: text/markdown & llms.txt', '80%+ token drop & JSON-LD match verified'],
          ],
        })}
        ${renderRuleBox({
          kicker: 'WAF RULE',
          text: 'Identify cryptographically signed assistant traffic at the edge and serve cached Markdown or JSON instead of tripping bot challenges.',
        })}
        <h3 class="c-h2">6.1 Protect margin with live quote locks</h3>
        <p class="c-p">Dynamic repricing engines break autonomous carts when totals move between discovery and checkout. Expose deterministic 60-to-120-second price quotes inside API responses.</p>
      `,
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 8,
      totalSlides,
      chapterNum: '7',
      titleHtml: 'Mistakes, Checklist and Sources',
      leftHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 7.1 Common mistakes and immediate fixes',
          headers: ['Mistake', 'Fix'],
          highlightRowIndex: 0,
          rows: [
            ['Client-only React/Vue SPA', 'Render H1, body, prices in SSR/SSG HTML'],
            ['Using llms.txt for Google SEO', 'Keep llms.txt for coding tools; fix HTML'],
            ['Blanket Disallow in robots.txt', 'Allow OAI-SearchBot & Claude-SearchBot'],
            ['Out-of-sync JSON-LD price', 'Lock JSON-LD values to visible DOM'],
            ['Vague claims with no numbers', 'Add KDD quotes, metrics, and primary links'],
            ['Serving bloated HTML to bots', 'Support Accept: text/markdown & MCP'],
          ],
        })}
        <h3 class="c-h2" style="margin-top: 10px;">Final Audit Checklist</h3>
        ${renderChecklist([
          'Raw curl HTML returns titles, main text, prices, and links.',
          'robots.txt allows search fetchers while gating training bots as needed.',
          'Core pages cite numbers, dates (<=12 mo), and external sources.',
          'Markdown or MCP responses cut agent payload by 80%-99%.',
          'YouTube demos and integration tables cover top buyer queries.',
        ])}
      `,
      rightHtml: `
        ${renderRuleBox({
          kicker: 'THE RULES, IN ONE PLACE',
          text: 'Serve readable text in initial HTML. Back claims with hard numbers, quotes, and citations under 12 months old. Allow search bots in robots.txt. Deliver clean Markdown for reading agents and structured MCP endpoints for action.',
        })}
        <h3 class="c-h2" style="margin-top: 12px;">Primary Sources</h3>
        <div class="c-sources-list">
          <p>1. <a href="https://www.seerinteractive.com">Seer Interactive</a> (Sep 2025; Apr 2026 v3, 2.43B impressions; Q4 2026): -61% AIO CTR drop, +35%-120% cited CTR lift, 75% citation recency (&lt;=12mo).</p>
          <p>2. <a href="https://ahrefs.com">Ahrefs</a> (Brand Radar &amp; Top-10 studies, 2025-2026): -58% #1 CTR, 38% Top-10 overlap, YouTube (24.5%) &amp; Reddit (18.1%) citation share.</p>
          <p>3. Aggarwal et al. (<a href="https://arxiv.org">ACM KDD 2024</a>, GEO-bench): +40.9% quotes, +30.6% stats, +27.5% citations (+115.1% rank-5), -8% stuffing.</p>
          <p>4. <a href="https://www.semrush.com">Semrush</a> &amp; Agarwal/Sen (SSRN): 4.4x conversion on AI search referrals; -39.8% organic clicks / +34.5% zero-click.</p>
          <p>5. <a href="https://www.cloudflare.com">Cloudflare</a> &amp; <a href="https://llmstxt.org">Answer.AI</a>: Markdown for Agents (-80% to -99% tokens, x-markdown-tokens, Content-Signal); llms.txt (10%-15% adoption).</p>
          <p>6. <a href="https://agenticcommerce.report">The Agentic Commerce Report (Issue 44)</a>: Walmart MCP Agent Gateway &amp; Cashfree WebMCP (-40% token use).</p>
        </div>
        <div style="border-top: 2.5px solid #111111; width: 44px; margin: 14px auto 8px auto;"></div>
        <div style="text-align: center; font-family: var(--font-serif); font-size: 14px; color: var(--c-ink);">
          Server-render facts, cite evidence. <em>Expose clean tools.</em>
        </div>
      `,
      handle: 'Vedang Vatsa · @vedangvatsa',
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
