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
  const runningTitle = 'How Agentic Commerce Works';
  const handle = 'Vedang Vatsa · @vedangvatsa';

  const slides = [
    renderCoverSlide({
      titleHtml: 'How <span class="hl-yellow">Agentic</span><br/><span class="hl-pink">Commerce</span> Works',
      author: 'Vedang Vatsa · @vedangvatsa',
      edition: 'Late 2026 field guide',
      diagramHtml: renderHubSpokeDiagram({
        topLabel: 'Store inputs',
        topNodes: [
          { label: 'Clean prices', bottomBar: true },
          { label: 'Live stock', bottomBar: true },
          { label: 'Cart API', bottomBar: true },
          { label: 'Spend cap', bottomBar: true },
          { label: 'Card token', bottomBar: true },
        ],
        centerTitle: 'One automated buying loop',
        centerSubtitle: 'clear specs, signed spend limits, and safe payment tokens',
        bottomNodes: [
          { label: 'Find item', bottomBar: true },
          { label: 'Compare', bottomBar: true },
          { label: 'Build cart', bottomBar: true },
          { label: 'Safe pay', bottomBar: true },
          { label: 'Receipt', bottomBar: true },
        ],
        bottomLabel: 'Bot actions',
        caption: 'Figure 0.1 Store APIs and payment tokens determine whether software buyers finish orders.',
      }),
      introParagraphs: [
        'Shopping software now searches stores, compares specs, and builds carts. McKinsey estimates AI assistants could guide $3T to $5T in global sales by 2030, including up to $1T in US retail.',
        'At payment, buyers stay strict. Okta surveyed 5,200 consumers in 2026 and found only 6% allow blind auto-buying.',
        'Between March and November 2026, OpenAI scaled back in-chat checkout, Google launched Universal Cart, and Walmart opened its MCP Agent Gateway.',
        'This deck compiles the 2025-2026 studies, protocols, live pilots, and payment rails in plain numbers.',
      ],
      tocTitle: 'Contents',
      tocItems: [
        { num: 1, title: 'Shopper trust and brand switching in 2026', page: 2 },
        { num: 2, title: 'Why browser bots fail real store websites', page: 3 },
        { num: 3, title: 'March 2026 OpenAI checkout pivot & standards', page: 4 },
        { num: 4, title: 'Walmart open gateway vs Amazon Alexa', page: 5 },
        { num: 5, title: 'Card tokens, wallets, and Coinbase x402', page: 6 },
        { num: 6, title: 'Prompt traps, bot rules, and refund proof', page: 7 },
        { num: 7, title: 'Mistakes, checklist, and sources', page: 8 },
      ],
      handle: '@vedangvatsa',
      totalSlides,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 2,
      totalSlides,
      chapterNum: '1',
      titleHtml: 'Only <mark>6% of buyers</mark> allow blind AI orders',
      mainHtml: `
        <p class="c-p">Okta's 2026 Customer Identity Trends Report surveyed over 5,200 consumers globally and found <mark>only 6% want AI to make final purchases on its own.</mark> Willingness falls further as price increases.</p>
        ${renderBarChart({
          bars: [
            { label: 'Full AI auto-buy', pct: 6, valueLabel: '6%', variant: '' },
            { label: 'Repeat item reorder', pct: 8, valueLabel: '8%', variant: 'yellow' },
            { label: 'Purchase under $25', pct: 7, valueLabel: '7%', variant: 'solid' },
            { label: 'Purchase over $100', pct: 4, valueLabel: '4%', variant: '' },
          ],
          caption: 'Figure 1.1 Share of consumers trusting AI to pay unsupervised (Okta, 2026).',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 1.1 Verified retail demand and brand-switching data',
          headers: ['Study / source', 'Number', 'Finding'],
          highlightRowIndex: 1,
          rows: [
            ['McKinsey (2030)', '$3T to $5T global', 'Up to $1T guided in US B2C retail'],
            ['Accenture FY26', '90% switch rate', 'Frequent NA AI buyers leave old brands'],
            ['Amazon Rufus (BF)', '40% -> 66% buys', 'Rufus sessions convert 2.7x to 3.5x higher'],
            ['Accenture FY26', '25% exec share', 'Expect AI agents as top future content reader'],
          ],
        })}
        <h3 class="c-h2">1.1 Human confirmation changes the math</h3>
        <p class="c-p">Okta reports buyer comfort rises sharply when checkout waits for one human tap before charging, or guarantees an instant undo button afterward.</p>
      `,
      marginNotes: [
        '<strong>Why loyalty slips.</strong> Assistants rank sellers on unit price, clear specs, and delivery times instead of familiar brand logos.',
        '<strong>Black Friday data.</strong> Sensor Tower tracked Rufus making up ~40% of Amazon app sessions while driving ~66% of purchases.',
        '<strong>Category split.</strong> Low-cost repeat consumables automate before high-regret purchases over $100.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Stage filled carts for one-tap confirmation once order totals pass $25.',
        }),
      ],
      handle,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 3,
      totalSlides,
      chapterNum: '2',
      titleHtml: 'Why web bots <mark>fail 5 out of 6</mark> tasks',
      mainHtml: `
        <p class="c-p">Stores without product feeds or cart APIs force bots into headless browsers to click buttons. In two benchmark suites, GPT-4 models finished under 17% of real web tasks while humans finished 78% to 89%.</p>
        ${renderBarChart({
          bars: [
            { label: 'VisualWebArena human', pct: 89, valueLabel: '~89%', variant: 'solid' },
            { label: 'WebArena human (ICLR 24)', pct: 78.2, valueLabel: '78.2%', variant: 'solid' },
            { label: 'VisualWebArena GPT-4V', pct: 16.4, valueLabel: '16.4%', variant: 'yellow' },
            { label: 'WebArena GPT-4 (ICLR 24)', pct: 14.4, valueLabel: '14.4%', variant: 'yellow' },
          ],
          caption: 'Figure 2.1 Task completion across WebArena (Zhou et al.) and VisualWebArena (Koh et al.).',
        })}
        <p class="c-p">Cookie banners, promo popups, nested size pickers, and anti-bot checks interrupt visual browser sessions mid-checkout.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 2.1 Visual browser clicks vs clean store APIs',
          headers: ['Task', 'Visual browser bot', 'Structured API / MCP'],
          highlightRowIndex: 2,
          rows: [
            ['Variant pick', 'Breaks on nested dropdowns', 'Returns explicit SKU list'],
            ['Stock check', 'Delayed JS load hides counts', 'Instant JSON stock hold'],
            ['Promo & tax', 'Guesses coupon box & total', 'Exact final price in one call'],
            ['Popups', 'Clicks wrong modal button', 'Reads structured state directly'],
          ],
        })}
      `,
      marginNotes: [
        '<strong>Production gap.</strong> Academic sandboxes run without live fraud triggers, tax changes, or third-party CAPTCHAs.',
        '<strong>Missing SKU fields.</strong> Omitting unit size, warranty terms, or return rules makes search agents skip the product.',
        '<strong>Typed errors.</strong> An API can return <code>OUT_OF_STOCK</code> instead of looping inside a broken form.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Replace multi-step HTML forms with direct product and cart endpoints.',
        }),
      ],
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 4,
      totalSlides,
      chapterNum: '3',
      titleHtml: 'The <span class="hl-yellow">March 2026</span> checkout pivot and protocols',
      leftHtml: `
        <p class="c-p">In September 2025, OpenAI and Stripe launched ChatGPT Instant Checkout using the <strong>Agentic Commerce Protocol (ACP)</strong>, starting with US Etsy shops and targeting Shopify merchants.</p>
        ${renderCompareDiagram({
          leftTitle: 'Sep 2025: In-Chat Buy',
          leftRows: [
            { text: 'Pay inside ChatGPT window', bg: '#ffffff' },
            { text: '~12 Shopify stores went live', bg: '#ffffff' },
            { text: 'Low in-chat conversion', bg: '#ffffff', bold: true },
          ],
          rightTitle: 'Mar 2026: Store Checkout',
          rightRows: [
            { text: 'ChatGPT handles discovery', bg: '#fef08a', bold: true },
            { text: 'Buyers pay on store sites/apps', bg: '#ffffff' },
            { text: 'Stores retain stock & promos', bg: '#fef08a' },
          ],
          caption: 'Figure 3.1 Why OpenAI scaled back universal in-chat checkout in March 2026.',
        })}
        <p class="c-p"><strong>Why native checkout stalled.</strong> Only roughly a dozen Shopify stores went live cleanly. Buyers wanted merchant promos and loyalty accounts directly, and retailers rejected giving up checkout ownership.</p>
        <p class="c-p"><strong>Where traffic routes now.</strong> ChatGPT handles product research and hands shoppers directly to merchant storefronts or connected retail apps inside chat.</p>
      `,
      rightHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 3.1 Five open standards active across 2026 stacks',
          headers: ['Protocol', 'Backers', 'Role'],
          highlightRowIndex: 1,
          rows: [
            ['ACP', 'Stripe & OpenAI', 'Cart init, tax, payment handoff'],
            ['Google UCP', 'Google', 'Links catalogs to Search & Gemini'],
            ['AP2', 'Google & partners', 'Signed spend bounds & escrow'],
            ['x402', 'Coinbase / LF', 'HTTP 402 + USDC instant pay'],
            ['MCP / WebMCP', 'Anthropic / AAIF', 'Server or browser tool calling'],
          ],
        })}
        ${renderRuleBox({
          kicker: 'MARCH 2026 EVIDENCE',
          text: 'AI chat wins product research; merchants keep pricing, promotions, and final order capture.',
        })}
        <h3 class="c-h2">3.1 Safe retries stop double charges</h3>
        <p class="c-p">Stripe ACP requires an HTTP <code>Idempotency-Key</code>. If a bot retries checkout after a network timeout, the payment server returns the original receipt instead of charging twice.</p>
      `,
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 5,
      totalSlides,
      chapterNum: '4',
      titleHtml: 'Open gateways vs <span class="hl-pink">walled gardens</span> (late 2026)',
      leftHtml: `
        <p class="c-p">In November 2026, top US retailers split on access. Walmart opened an MCP-based <strong>Agent Gateway (beta)</strong> with $50, $100, and $200 <strong>Agent Profiles</strong> routing outside bots through Sparky.</p>
        <p class="c-p">Amazon kept autonomous text ordering inside <strong>Alexa for Shopping</strong> (400M+ accounts, 8x growth in 2026) on an invite waitlist while blocking outside shopping agents.</p>
        ${renderOutlineBox({
          kicker: 'OCT-NOV 2026 PRODUCTION ROLLOUTS',
          items: [
            'Google Universal Cart (Oct 15): Multi-store buy via Google Wallet with Nike, Sephora, Target, and Ulta Beauty.',
            'Shopify Agentic Storefronts: Exposes catalogs via Shopify Catalog, agents.md, and /llms.txt for ChatGPT, Gemini, and Copilot.',
            'Visa + BILL + Billtrust (Oct 20): First live B2B invoice payment pilot.',
            'Cashfree WebMCP (Nov): Browser checkout cutting agent token burn by 40%.',
          ],
        })}
      `,
      rightHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 4.1 Operator numbers reported in late 2026',
          headers: ['Platform', 'Metric', 'Architecture'],
          highlightRowIndex: 2,
          rows: [
            ['Amazon Rufus', '2.7x-3.5x conversion', 'In-house assistant only'],
            ['Walmart Gateway', '$50/$100/$200 caps', 'Open MCP ingress via Sparky'],
            ['firmly Ask Agent', '+18% conv, +23% AOV', '1-line JS across 11M merchants'],
            ['Cashfree WebMCP', '-40% token burn', 'Browser-native MCP checkout'],
          ],
        })}
        <p class="c-p"><strong>Networks back portable checkout.</strong> firmly raised a $15M Series A led by Squarepoint Capital with J.P. Morgan Payments, Mastercard, and Samsung NEXT so agent credentials work across merchants.</p>
        ${renderRuleBox({
          kicker: 'MID-MARKET PATH',
          text: 'Small stores use Shopify Storefronts, PayPal Agent Ready, or one-line JS embeds instead of maintaining custom servers.',
        })}
      `,
      handle,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 6,
      totalSlides,
      chapterNum: '5',
      titleHtml: 'Card tokens, wallets, and <mark>Coinbase x402</mark>',
      mainHtml: `
        <p class="c-p">Giving a shopping bot a raw credit card number or account password creates direct breach risk. Card networks and fintechs built scoped credentials locked to one merchant and spend limit.</p>
        ${renderPipelineDiagram({
          steps: [
            { title: '1. Buyer sets cap', sub: '$50 + 1 store', highlight: true },
            { title: '2. Network signs', sub: 'Token or HTTP 402' },
            { title: '3. Safe settle', sub: 'Saved audit log' },
          ],
          caption: 'Figure 5.1 Separating spend authority from raw PANs limits account exposure.',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 5.1 Payment rails built for AI buyers (2025-2026)',
          headers: ['Rail', 'Verification', 'Live status'],
          highlightRowIndex: 4,
          rows: [
            ['Mastercard Agent Pay', 'Agent token + passkey', 'Live with Citi, US Bank, PayPal'],
            ['Visa TAP', 'Signed RFC 9421 bot ID', 'Live in BILL B2B invoice pilot'],
            ['PayPal Agent Ready', 'Braintree fraud & protection', 'Available to PayPal merchants'],
            ['Stripe Stablecoins', 'Single KYC + OUSD/Tempo', '65 countries incl. 27 EU (Oct 2026)'],
            ['Coinbase x402', 'HTTP 402 + USDC on Base', 'Integrated with AP2 & AWS Bedrock'],
          ],
        })}
        <h3 class="c-h2">5.1 Why x402 fits tiny bot purchases</h3>
        <p class="c-p">Card base fees make $0.02 API or data buys unviable. Launched by Coinbase in May 2025, <strong>x402</strong> executes sub-cent USDC payments natively over HTTP 402.</p>
      `,
      marginNotes: [
        '<strong>Open governance.</strong> MCP, Agent Skills, and x402 moved into Linux Foundation stewardship in 2026.',
        '<strong>Biometric step-up.</strong> Mastercard Agent Pay and Visa Payment Passkeys send large cart approvals to the buyer’s phone.',
        '<strong>B2B invoices.</strong> BILL and Billtrust match approved supplier bills to virtual cards before settlement.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Never place raw card numbers or static API keys inside agent prompts.',
        }),
      ],
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 7,
      totalSlides,
      chapterNum: '6',
      titleHtml: 'Prompt traps, <span class="hl-pink">bot access</span>, and refund proof',
      leftHtml: `
        <p class="c-p">Blanket firewall blocks reject real paying agents, while unguarded assistants reading untrusted product reviews risk falling for hidden prompt commands.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 6.1 Concrete attack vectors and fixes',
          headers: ['Risk', 'Failure mode', 'Defense'],
          highlightRowIndex: 0,
          rows: [
            ['Hidden text traps', 'Review injects spend instruction', 'Treat catalog text strictly as data'],
            ['Price drift at pay', 'Total increases past user cap', 'Sign locked price quote upfront'],
            ['WAF false blocks', 'Firewall sends 403 to real bots', 'Verify signed Visa TAP / RFC 9421 headers'],
            ['Runaway retries', 'Bot submits duplicate orders', 'Require retry key + 5s spend cutoff'],
          ],
        })}
        <p class="c-p"><strong>List full total upfront.</strong> Publish pack units, regional shipping rates, taxes, and return rules in plain HTML and JSON-LD so assistants compute exact cost before payment.</p>
      `,
      rightHtml: `
        <p class="c-p"><strong>Contract validity.</strong> Under US electronic contract rules (UETA and UCC), purchases executed by software agents are legally binding when the buyer authorized the spending bounds.</p>
        ${renderOutlineBox({
          kicker: '4-STEP MERCHANT SETUP',
          items: [
            'Feeds: Expose live stock, shipping cost, and return days in raw HTML and JSON.',
            'Access: Separate unverified scrapers from OAI-SearchBot and signed buyers.',
            'Checkout: Enable Shopify Storefronts, PayPal Agent Ready, or an MCP gateway.',
            'Records: Log buyer approval caps, retry keys, and itemized tax receipts.',
          ],
        })}
        ${renderRuleBox({
          kicker: 'DISPUTE PROOF RULE',
          text: 'Bind each order ID to the buyer’s signed cap, locked price quote, and delivery tracking to resolve chargebacks cleanly.',
        })}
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
          captionAbove: 'Table 7.1 Six rollout mistakes and direct fixes',
          headers: ['Mistake', 'Fix'],
          highlightRowIndex: 0,
          rows: [
            ['Blocking all bots at WAF', 'Allow signed search & buyer agents'],
            ['JS-only prices & dropdowns', 'Serve raw HTML prices & SKU APIs'],
            ['Auto-buy with no spend limit', 'Cap at $25-$100 + 1-tap cancel'],
            ['Static cards on file', 'Use Visa TAP, Agent Pay, or x402'],
            ['Late surprise shipping fees', 'Include shipping & tax before pay'],
            ['No checkout retry lock', 'Require Idempotency-Key header'],
          ],
        })}
        <h3 class="c-h2" style="margin-top: 10px;">Audit Checklist</h3>
        ${renderChecklist([
          'Price, stock, and return policy exist in initial HTML.',
          'robots.txt and WAF admit signed agents without 403 loops.',
          'Checkout enforces retry keys and 60-120s price locks.',
          'Payments use Visa TAP, Agent Pay, PayPal, Stripe, or x402.',
        ])}
      `,
      rightHtml: `
        <h3 class="c-h2" style="margin-top: 0;">Verified Primary Sources</h3>
        <div class="c-sources-list">
          <p>1. <a href="https://www.okta.com">Okta 2026 Customer Identity Trends</a> (5,200+ buyers): 6% full autonomy; 8% reorder; 7% &lt;$25; 4% &gt;$100.</p>
          <p>2. <a href="https://www.mckinsey.com">McKinsey</a> &amp; <a href="https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy26/q3/Accenture-Agentic-Commerce-FY26-Unmissable-Report.pdf">Accenture FY26</a>: $3T-$5T by 2030 ($1T US); 90% AI brand switching; 25% exec forecast.</p>
          <p>3. <a href="https://sensortower.com">Sensor Tower</a>: Amazon Rufus ~40% visits -&gt; ~66% buys (2.7x-3.5x conversion).</p>
          <p>4. <a href="https://agenticcommerce.report">The Agentic Commerce Report (Issues 39, 42, 44)</a>: OpenAI Mar 2026 pivot, Google Universal Cart, Walmart Gateway, Amazon Alexa (400M+ accts), firmly (+18% conv, +23% AOV), Cashfree WebMCP (-40% tokens).</p>
          <p>5. <a href="https://corporate.visa.com/content/dam/VCOM/corporate/services/documents/vca-rise-of-agentic-commerce.pdf">Visa VCA</a>, Mastercard, PayPal, Stripe &amp; Coinbase: TAP + BILL pilot, Agent Pay, Agent Ready, Stablecoins (65 countries), x402.</p>
          <p>6. WebArena (<a href="https://arxiv.org">ICLR 2024</a>) &amp; VisualWebArena (ACL 2024): 14.41% GPT-4 / 16.4% GPT-4V vs 78.24% / ~89% human.</p>
        </div>
        ${renderRuleBox({
          kicker: 'NOTE ON DATA',
          text: 'Every stat above is tied directly to its 2024-2026 benchmark, operator log, or published survey.',
        })}
        <div style="border-top: 2.5px solid #111111; width: 44px; margin: 14px auto 8px auto;"></div>
        <div style="text-align: center; font-family: var(--font-serif); font-size: 14px; color: var(--c-ink);">
          Clean feeds, capped tokens. <em>Keep checkout simple.</em>
        </div>
      `,
      handle: 'Vedang Vatsa · @vedangvatsa',
    }),
  ];

  const outputPath = path.resolve(__dirname, 'agentic-commerce-carousels.pdf');
  await renderCarouselsToPdf({
    slidesHtml: slides,
    outputPath,
    generatePreviews: true,
    previewDir: path.resolve(__dirname, 'previews'),
  });
  console.log('✓ Generated 8-slide Agentic Commerce carousel deck:', outputPath);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateReport().catch(console.error);
}
