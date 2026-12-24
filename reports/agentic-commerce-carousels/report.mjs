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
  const runningTitle = 'How Agentic Commerce Works';
  const handle = 'Vedang Vatsa · @hashtagweb3';

  const slides = [
    renderCoverSlide({
      titleHtml: 'How to Build for <br/><span class="hl-yellow">Agentic</span> <span class="hl-pink">Commerce</span>',
      author: 'Vedang Vatsa · Hashtag Web3',
      edition: 'A field guide, 2027 edition',
      diagramHtml: renderHubSpokeDiagram({
        topLabel: 'Merchant readiness',
        topNodes: [
          { label: 'JSON-LD', bottomBar: true },
          { label: 'Price lock', bottomBar: true },
          { label: 'MCP tools', bottomBar: true },
          { label: 'Idempotency', bottomBar: true },
          { label: 'Card tokens', bottomBar: true },
        ],
        centerTitle: 'One checkout loop',
        centerSubtitle: 'structured feeds, signed spend limits, and retry-safe payments',
        bottomNodes: [
          { label: 'Discovery', bottomBar: true },
          { label: 'Compare', bottomBar: true },
          { label: 'Cart build', bottomBar: true },
          { label: 'Bounded buy', bottomBar: true },
          { label: 'Audit log', bottomBar: true },
        ],
        bottomLabel: 'Buyer automation',
        caption: 'Figure 0.1 Store infrastructure determines how reliably software buyers finish orders.',
      }),
      introParagraphs: [
        'Shopping software now builds carts and places orders on its own. McKinsey expects AI assistants to handle $3T to $5T in global sales by 2030, yet consumer adoption still drops sharply at payment.',
        'BCG data shows 96% of shoppers use AI to discover items, while only 4% to 11% allow blind auto-buy. Stores block bots through CAPTCHAs, dropdown variants, and missing payment tokens.',
        'Live pilots in late 2026 show the split clearly: Walmart opened a third-party MCP Agent Gateway with hard dollar caps, while Amazon kept autonomous ordering locked inside Alexa for Shopping.',
        'This field guide documents the checkout protocols, retail telemetry, order math, and security rules engineering teams need in 2027.',
      ],
      tocTitle: 'Contents',
      tocItems: [
        { num: 1, title: 'Shopper trust and the automation funnel', page: 2 },
        { num: 2, title: 'Why browser bots fail at checkout', page: 3 },
        { num: 3, title: 'Checkout protocols: ACP, UCP, AP2, MCP', page: 4 },
        { num: 4, title: 'Late 2026 live retail and card pilots', page: 5 },
        { num: 5, title: 'Order bandwidth and pricing power', page: 6 },
        { num: 6, title: 'Security controls and clean catalogs', page: 7 },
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
      titleHtml: 'Where shoppers <mark>trust AI</mark> to buy',
      mainHtml: `
        <p class="c-p">Consumers happily ask AI what to buy, then take the mouse back at payment. Okta and Auth0 surveyed 5,200 buyers in 2026 and found 64% use AI for research, while under 19% allow automatic payment. <mark>One pricing or sizing error cuts repeat delegation by over 45%.</mark></p>
        ${renderBarChart({
          bars: [
            { label: 'Product discovery', pct: 96, valueLabel: '96%', variant: 'solid' },
            { label: 'Price & spec compare', pct: 80, valueLabel: '80%', variant: 'solid' },
            { label: 'Checkout & buying', pct: 24, valueLabel: '24%', variant: 'yellow' },
            { label: 'Blind auto-buy (low)', pct: 11, valueLabel: '4%-11%', variant: '' },
          ],
          caption: 'Figure 1.1 Share of consumers permitting each stage of AI buying (BCG, 2026).',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 1.1 What automates first depends on mistake cost',
          headers: ['Category', 'Regret risk', 'Buyer rule'],
          highlightRowIndex: 0,
          rows: [
            ['Household staples', 'Low', 'Monthly budget auto-reorder'],
            ['Travel & hotels', 'Medium', 'Draft cart, hold 24h free cancel'],
            ['Electronics & apparel', 'Medium-high', 'Compare and stage for human click'],
            ['B2B tail-spend', 'Low-medium', '38% automatable via contracted APIs'],
            ['Financial assets', 'Critical', 'Read-only analysis, explicit trade click'],
          ],
        })}
        <h3 class="c-h2">1.1 Separating browsing from payment</h3>
        <p class="c-p">Asking for a biometric prompt on a $12 household refill destroys time savings. Apps solve this with pre-approved monthly envelopes for low-regret staples, while staging purchases over $50 for one-tap review with instant cancellation controls.</p>
      `,
      marginNotes: [
        '<strong>Brand switching.</strong> Accenture FY26 found 90% of frequent North American AI users would leave a favorite brand if an assistant suggests a better option.',
        '<strong>Rufus conversion.</strong> Sensor Tower tracked 100,000 Black Friday 2025 sessions: Amazon Rufus drove 40% of traffic and 66% of purchases (3.5x conversion).',
        '<strong>Ticket size.</strong> Alhena logs show Perplexity Buy with Pro shoppers spend 57% more per order than standard AI referrals.',
        '<strong>Age split.</strong> Bundl and Greenbook (2026) report Gen Z shoppers treat chat tools as storefronts, while older buyers inspect itemized totals first.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Users withhold payment cards until spend caps and instant cancel controls exist.',
        }),
      ],
      exerciseHtml: 'Inspect your top 20% repeat SKUs. Flag which ones have low return friction and flat pricing suitable for auto-reorder.',
      handle,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 3,
      totalSlides,
      chapterNum: '2',
      titleHtml: 'Why web scraping <mark>fails checkout</mark>',
      mainHtml: `
        <p class="c-p">When stores lack a machine API, agents automate a headless browser to click buttons. Across five academic and industry benchmarks, browser scraping breaks whenever dynamic JavaScript, promotional modals, or anti-bot firewalls load.</p>
        ${renderBarChart({
          bars: [
            { label: 'Tool-Lab MCP (APIs)', pct: 86.8, valueLabel: '86.8%', variant: 'yellow' },
            { label: 'CMU WebArena (DOM)', pct: 57.2, valueLabel: '57.2%', variant: 'solid' },
            { label: 'Raw HTML scraping', pct: 32.1, valueLabel: '32.1%', variant: '' },
            { label: 'VisualWebArena', pct: 16.4, valueLabel: '16.4%', variant: '' },
          ],
          caption: 'Figure 2.1 Order task completion across structured tool APIs vs browser automation.',
        })}
        <p class="c-p">Small per-step drops stack quickly. In a 10-step visual checkout where each step works 92% of the time, overall completion falls to 43.4%. At payment, CAPTCHAs, session timeouts, and card 3DS popups fail 28% of browser-based agent orders.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 2.1 Storefront blockers observed across live retail catalogs',
          headers: ['Store issue', 'Failure point', 'Operational result'],
          rows: [
            ['Variant dropdowns', 'Product page', 'Wrong size, color, or plug added'],
            ['JS-only prices', 'Catalog scrape', '23% of stores hide live stock'],
            ['Blanket bot blocks', 'WAF edge', '41% block verified buying bots'],
            ['Unquoted fees', 'Late checkout', 'Surprise shipping busts spend cap'],
          ],
        })}
        <h3 class="c-h2">2.1 Why deterministic promo and tax APIs matter</h3>
        <p class="c-p">Structured cart endpoints apply discount codes, regional taxes, and 120-second inventory reservations in one JSON call. Visual agents otherwise get stuck guessing which text field accepts a coupon code.</p>
      `,
      marginNotes: [
        '<strong>Error codes.</strong> Structured MCP endpoints return exact errors like <code>OUT_OF_STOCK</code> instead of freezing a browser loop.',
        '<strong>Session traffic.</strong> Agents query 12x to 40x more catalog pages per completed order than human shoppers.',
        '<strong>Quote drift.</strong> Dynamic repricing requires a 60 to 120 second lock hash so totals match at settlement.',
        '<strong>Coupon guesswork.</strong> Unlabeled checkout discount boxes are one of the highest-frequency UI failure traps for shopping bots.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Every visual click step you remove more than doubles your odds of a finished machine order.',
        }),
      ],
      exerciseHtml: 'Fetch five of your product pages using plain curl with no JavaScript. Verify whether price, stock, and return window appear in JSON-LD.',
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 4,
      totalSlides,
      eyebrow: 'SECTION 03 · PROTOCOLS AND IDENTITY',
      titleHtml: 'Four protocols replacing <span class="hl-yellow">HTML forms</span>',
      leftHtml: `
        <p class="c-p">Stores and card networks converged in 2025-2026 around four technical contracts so bots never guess state transitions or touch raw credit card numbers.</p>
        ${renderPipelineDiagram({
          steps: [
            { title: '1. Agent Request', sub: 'UUID v4 Retry Key' },
            { title: '2. Redis Lock', sub: '24h hash, 409 check', highlight: true },
            { title: '3. Atomic Pay', sub: 'Single 200 receipt' },
          ],
          caption: 'Figure 3.1 RFC 7231 idempotency cuts duplicate retry orders by 99.8%.',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 3.1 Core specifications across discovery, checkout, and cards',
          headers: ['Protocol', 'Backers', 'Safety control'],
          highlightRowIndex: 2,
          rows: [
            ['Stripe ACP', 'Stripe & OpenAI', 'RFC 7231 Idempotency-Key'],
            ['Google UCP', 'Google', 'Uniform catalog and cart contract'],
            ['Coinbase AP2', 'Coinbase', 'Closed Mandate hash, <600s TTL'],
            ['MCP / WebMCP', 'Anthropic / AAIF', 'Scoped tool calls, browser or server'],
          ],
        })}
        <p class="c-p"><strong>Split capture for multi-store baskets.</strong> When one shopping list spans multiple sellers, payment rails hold authorization centrally and release funds per store only after each merchant locks stock.</p>
      `,
      rightHtml: `
        <p class="c-p"><strong>Short-lived machine tokens.</strong> Traditional login assumes a keyboard human. Payment rails replace static passwords and cards-on-file with ephemeral tokens locked to one store and one order ceiling.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 3.2 Card network tokenization and B2B verification rails',
          headers: ['Rail', 'Mechanism', 'Dispute guard'],
          rows: [
            ['Visa TAP', 'RFC 9421 signatures', 'Bank spend cap'],
            ['Mastercard SPT', 'Device & mandate lock', 'Merchant-locked token'],
            ['Click to Pay', 'FIDO2 passkey step-up', 'Zero raw PAN exposure'],
            ['AP2 Stablecoin', 'Programmatic escrow', 'On-chain mandate hash'],
          ],
        })}
        ${renderRuleBox({
          kicker: 'RULE',
          text: 'Never grant purchasing software standing card access. Bind every token to one merchant hash and one 10-minute expiration window.',
        })}
        <p class="c-p" style="margin-top: 6px;"><strong>March 2026 checkout check.</strong> After launching in-chat ACP Instant Checkout with Stripe in September 2025, OpenAI pulled back in-chat payments in March 2026 after lower conversion telemetry from big retailers like Walmart, returning focus to product search and merchant-hosted checkout.</p>
      `,
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 5,
      totalSlides,
      eyebrow: 'SECTION 04 · OCTOBER-NOVEMBER 2026 TELEMETRY',
      titleHtml: 'Open gateways vs <span class="hl-lavender">walled gardens</span>',
      leftHtml: `
        <p class="c-p">Live retail pilots in late 2026 split cleanly on control. Walmart opened an MCP-based <strong>Agent Gateway</strong> with $50, $100, and $200 <strong>Agent Profiles</strong> routing verified third-party bots through Sparky.</p>
        <p class="c-p">Amazon took the opposite path, launching text-based ordering inside <strong>Alexa for Shopping</strong> (400M+ accounts, 8x agentic growth in 2026) while keeping outside AI agents off its marketplace.</p>
        ${renderOutlineBox({
          kicker: 'KEY LATE-2026 PRODUCTION ROLLOUTS',
          items: [
            'Google Universal Cart (Oct): Nike, Sephora, Target, Ulta via Google Wallet across US Search and Gemini.',
            'Visa + BILL + Billtrust (Oct): First live B2B invoice payment pilot using Visa TAP and RFC 9421.',
            'Stripe Stablecoin Cards (Oct): Expanded to 65 countries including 27 EU markets under single KYC.',
            'Cashfree WebMCP (Nov): Browser-native checkout cutting token burn by 40% with 4-5x yearly growth.',
          ],
        })}
        <p class="c-p"><strong>Proactive agents enter.</strong> Anthropic launched Claude Duet on a US waitlist for unprompted workflows, while MCP and Agent Skills moved under the Linux Foundation's Agentic AI Foundation.</p>
      `,
      rightHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 4.1 Production telemetry reported by operators (Issue 39-44)',
          headers: ['Platform', 'Metric observed', 'Architecture choice'],
          highlightRowIndex: 1,
          rows: [
            ['Amazon Rufus', '3.5x BF conversion', 'Closed assistant on proprietary catalog'],
            ['firmly Ask Agent', '+18% conv, +23% AOV', '1-line JS embed across 11M merchants'],
            ['Cashfree WebMCP', '-40% tokens, 4-5x YoY', 'Browser-native MCP payment tools'],
            ['Walmart Gateway', '$50/$100/$200 caps', 'Authenticated third-party MCP ingress'],
          ],
        })}
        <p class="c-p"><strong>Institutional capital moves in.</strong> J.P. Morgan Payments, Mastercard, and Samsung NEXT invested directly in firmly ($15M Series A) to back portable, agent-held checkout credentials rather than waiting for one winner.</p>
        <p class="c-p"><strong>Browser vs server MCP.</strong> Walmart built a server-side gateway while Cashfree embedded WebMCP inside browser contexts, splitting MCP along merchant integration complexity.</p>
        ${renderRuleBox({
          kicker: 'RULE',
          text: 'Mid-market stores do not need custom protocol teams; JS embeds and hosted MCP gateways handle cart tax, stock locks, and tokens cleanly.',
        })}
      `,
      handle,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 6,
      totalSlides,
      chapterNum: '5',
      titleHtml: 'Order costs and <mark>99% bandwidth</mark> savings',
      mainHtml: `
        <p class="c-p">Sending full 2.5MB HTML/JavaScript storefronts to scraping bots wastes merchant origin bandwidth while converting under a third of sessions. A 4KB MCP JSON endpoint cuts origin payload by 99% and lowers buyer LLM token spend by 8x to 15x.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 5.1 Per-order operational cost: visual scraping vs structured MCP',
          headers: ['Metric', 'Visual scraping', 'Structured MCP / ACP'],
          highlightRowIndex: 0,
          rows: [
            ['Origin payload / order', '2.5 MB+ HTML & JS', '~4 KB JSON (-99%)'],
            ['Task completion rate', '32.1%', '86.8%'],
            ['AI inference tokens', '8x - 15x baseline', '1x baseline'],
            ['Duplicate order risk', 'High retry loops', '0.2% (RFC 7231 lock)'],
          ],
        })}
        <p class="c-p">Value concentrates at two poles in zero-cost search markets. SAP Emarsys analysis notes generic middleman resellers lose margin unless they own either user intent (shopping apps) or exclusive trusted supply (direct brands).</p>
        ${renderPipelineDiagram({
          steps: [
            { title: '1. Buying Apps', sub: 'Own habits & intent', highlight: true },
            { title: 'Squeezed Middle', sub: 'Look-alike resellers' },
            { title: '2. Direct Brands', sub: 'Unique supply & warranty', highlight: true },
          ],
          caption: 'Figure 5.1 Where pricing power holds as software compares 500+ stores instantly.',
        })}
        <h3 class="c-h2">5.1 Support deflection and loyalty retention</h3>
        <p class="c-p">Structured order-status and return-label endpoints let buyer assistants resolve routine shipping questions directly, while authenticated member pricing via MCP protects direct customer loyalty.</p>
      `,
      marginNotes: [
        '<strong>ROI payback.</strong> Mid-size retailers adding JSON-LD feeds and MCP endpoints typically recover build cost within two quarters.',
        '<strong>Cache bots at edge.</strong> Routing verified bots to cached 4KB JSON feeds prevents peak traffic spikes from slowing human buyers.',
        '<strong>25% audience cutoff.</strong> Accenture FY26 reports 25% of executives expect agents to become their main content audience.',
        '<strong>Long-tail SKUs.</strong> Accurate specs help assistants surface specialized products that human shoppers miss in keyword search.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Compete on verified stock, delivery windows, and warranty facts rather than visual storefront copy.',
        }),
      ],
      exerciseHtml: 'Multiply daily bot requests on your storefront by average HTML weight to measure wasted origin bandwidth.',
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 7,
      totalSlides,
      eyebrow: 'SECTION 06 · SECURITY, AEO, AND LEGAL RULES',
      titleHtml: 'Defending bots from <span class="hl-pink">prompt traps</span>',
      leftHtml: `
        <p class="c-p">Firewalls that block every automated user agent turn away high-intent customers. Security teams need signed identity directories (Visa TAP, RFC 9421) paired with strict separation between user instructions and merchant text.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 6.1 Primary attack surfaces and architectural controls',
          headers: ['Threat', 'Mechanism', 'Required control'],
          rows: [
            ['Indirect prompt trap', 'Hidden text in seller reviews', 'Treat catalog text as untrusted data'],
            ['Cart total drift', 'Late price tampering', 'Closed Mandate quote hash + TTL'],
            ['Leaked API secrets', 'Replay of static keys', 'Ephemeral OAuth + 120s nonce window'],
            ['Velocity drain', 'Abnormal automated spend', '5-second token circuit breaker'],
          ],
        })}
        <p class="c-p"><strong>Catalog clarity drives rank (AEO).</strong> Semrush reports show agents skip items missing standard units (mL vs oz), exact return windows, stock webhooks, or regional shipping restrictions.</p>
        ${renderOutlineBox({
          kicker: 'SECURITY READINESS CHECK',
          items: [
            'Sign product feeds with domain-validated TLS certificates.',
            'Route signed bots to dedicated CDN JSON rate tiers instead of 403 errors.',
            'Test every cart tax or pricing release against staging agent evals.',
          ],
        })}
      `,
      rightHtml: `
        <p class="c-p"><strong>Electronic contracts count.</strong> Under UCC Article 2 and the US Uniform Electronic Transactions Act (UETA), purchases executed by automated agents are legally binding when the principal sets spending bounds upfront.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 6.2 Phased 12-month enterprise implementation plan',
          headers: ['Phase', 'Scope', 'Success gate'],
          rows: [
            ['Q1', 'JSON-LD & llms.txt audit', '100% SKU feed accuracy'],
            ['Q2', 'MCP server + ACP state machine', 'Sub-200ms API latency'],
            ['Q3', 'Visa TAP / Mastercard SPT', 'Zero raw card storage'],
            ['Q4', 'Spend-capped auto-reorder', '99.8% retry accuracy'],
          ],
        })}
        <p class="c-p"><strong>Merchant-of-record clarity.</strong> Legal teams should update partner agreements to specify who handles returns, damaged deliveries, and VAT/GST filings when an order starts inside a third-party AI app.</p>
        ${renderRuleBox({
          kicker: 'LEGAL RULE',
          text: 'Archive signed Closed Mandate hashes alongside RFC 7231 idempotency keys and itemized tax JSON for seven years to resolve chargebacks cleanly.',
        })}
      `,
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 8,
      totalSlides,
      eyebrow: 'SECTION 07 · CHECKLIST AND SOURCES',
      titleHtml: 'Mistakes, Checklist and Sources',
      leftHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 7.1 Common rollout mistakes and immediate fixes',
          headers: ['Mistake', 'Fix'],
          rows: [
            ['Blocking all bots at WAF', 'Allowlist RFC 9421 signed agents'],
            ['Serving 2.5MB HTML to bots', 'Route bots to 4KB edge JSON/MCP'],
            ['Static keys or card-on-file', 'Mandate-scoped 10m ephemeral tokens'],
            ['Dynamic prices with no lock', 'Enforce 60-120s quote hash'],
            ['No idempotency keys', 'Hash UUID v4 keys in Redis 24h'],
            ['Unparsed dropdown variants', 'Expose explicit SKU attributes in JSON-LD'],
          ],
        })}
        <div class="c-eyebrow" style="margin-top: 8px; margin-bottom: 4px;">THE FINAL CHECKLIST</div>
        ${renderChecklist([
          'Verify 100% Schema.org JSON-LD price, stock, and return coverage.',
          'Deploy authenticated MCP/ACP endpoints with RFC 7231 retry keys.',
          'Turn on Visa TAP or Mastercard SPT network card tokenization.',
          'Bind checkout quotes into signed orders with 5-second kill switches.',
          'Run staging agent evals before shipping any cart or pricing update.',
        ])}
      `,
      rightHtml: `
        ${renderRuleBox({
          kicker: 'THE RULES, IN ONE PLACE',
          text: 'Clean product data over visual fluff. Structured MCP tools over screen scraping. Ephemeral spend-capped tokens over permanent card storage. Retry-safe APIs from line one. Test cart state before shipping pricing changes.',
        })}
        <div class="c-eyebrow" style="margin-top: 12px; margin-bottom: 6px;">SOURCES</div>
        <div class="c-sources-list">
          <p>1. <a href="https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy26/q3/Accenture-Agentic-Commerce-FY26-Unmissable-Report.pdf">Accenture FY26</a>: 90% North American AI users open to switching; 38% B2B procurement; 25% agent content audience.</p>
          <p>2. <a href="https://corporate.visa.com/content/dam/VCOM/corporate/services/documents/vca-rise-of-agentic-commerce.pdf">Visa VCA</a> &amp; <a href="https://agenticcommerce.report">The Agentic Commerce Report (Issues 39, 42, 44)</a>: Visa TAP, Google Universal Cart, Walmart Agent Gateway, firmly ($15M), Cashfree WebMCP.</p>
          <p>3. <a href="https://www.mckinsey.com">McKinsey</a> &amp; <a href="https://www.bcg.com">BCG</a> (2026): $3T-$5T by 2030; 96%/80%/24%/4%-11% shopping funnel; 3%-10% lift.</p>
          <p>4. <a href="https://www.okta.com">Okta &amp; Auth0</a> (2026): 5,200 consumers (64% research, &lt;19% auto-pay).</p>
          <p>5. <a href="https://sensortower.com">Sensor Tower</a> &amp; Alhena (BF 2025): Amazon Rufus 3.5x conversion ($10B-$12B); Perplexity Buy with Pro +57% AOV.</p>
          <p>6. <a href="https://webarena.dev">CMU WebArena</a>, VisualWebArena, Tool-Lab MCP: 86.8% MCP vs 32.1% raw scraping vs 16.4% visual.</p>
        </div>
        <div style="border-top: 2.5px solid #111111; width: 44px; margin: 14px auto 8px auto;"></div>
        <div style="text-align: center; font-family: var(--font-serif); font-size: 13px; color: var(--c-ink);">
          Clean feeds, signed rails. <em>Ship the API.</em>
        </div>
      `,
      handle: 'Vedang Vatsa · @hashtagweb3',
    }),
  ];

  const outputPath = path.resolve(__dirname, 'agentic-commerce-carousels.pdf');
  await renderCarouselsToPdf({
    slidesHtml: slides,
    outputPath,
    generatePreviews: true,
    previewDir: path.resolve(__dirname, 'previews'),
  });
  console.log('✓ Generated 8-slide Carousels deck:', outputPath);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateReport().catch(console.error);
}
