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
} from '../../styles/carousels/carousels-components.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateReport() {
  const totalSlides = 8;
  const runningTitle = 'How Agentic Commerce Works';
  const handle = 'Vedang Vatsa · @vedangvatsa';

  const slides = [
    renderCoverSlide({
      titleHtml: 'How <span class="hl-yellow">Agentic</span><br/>Commerce Works',
      author: 'Vedang Vatsa · @vedangvatsa',
      edition: '',
      diagramHtml: renderHubSpokeDiagram({
        topLabel: 'Inputs from buyer and store',
        topNodes: [
          { label: 'Buyer request', bottomBar: true },
          { label: 'Spend limit', bottomBar: true },
          { label: 'Store catalog', bottomBar: true },
          { label: 'Cart & tax API', bottomBar: true },
          { label: 'Card token', bottomBar: true },
        ],
        centerTitle: 'AI buying assistant',
        centerSubtitle: 'compares options, locks final totals, and pays inside buyer limits',
        bottomNodes: [
          { label: 'Matched item', bottomBar: true },
          { label: 'Total compare', bottomBar: true },
          { label: 'Held cart', bottomBar: true },
          { label: 'User confirm', bottomBar: true },
          { label: 'Saved receipt', bottomBar: true },
        ],
        bottomLabel: 'Step-by-step output',
        caption: 'Figure 1 Buyer rules, store feeds, and scoped payment tokens turn requests into orders.',
      }),
      introParagraphs: [
        'Agentic commerce means letting AI software find products, compare shipping and tax, and pay within limits set by the buyer.',
        'McKinsey estimates AI assistants could guide $3T to $5T in global sales by 2030, including up to $1T in US retail.',
        'Shoppers still pause at checkout. An Okta & Auth0 survey of 5,200+ consumers in 2026 found only 6% allow AI to buy without checking with a person first.',
        'The next seven slides walk through one complete purchase: order steps, buyer trust, bot failures, open protocols, store rollouts, safe tokens, and merchant setup.',
      ],
      tocTitle: 'Contents',
      tocItems: [
        { num: 1, title: 'Step by step: how an AI order runs', page: 2 },
        { num: 2, title: 'Buyer trust and payment approvals', page: 3 },
        { num: 3, title: 'Why browser bots fail real stores', page: 4 },
        { num: 4, title: 'OpenAI checkout shift and protocols', page: 5 },
        { num: 5, title: 'Walmart gateway vs Amazon Alexa', page: 6 },
        { num: 6, title: 'Card tokens, wallets, and x402', page: 7 },
        { num: 7, title: 'Store safety, mistakes, and sources', page: 8 },
      ],
      handle: '@vedangvatsa',
      totalSlides,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 2,
      totalSlides,
      chapterNum: '1',
      titleHtml: 'How an AI order <mark>runs step by step</mark>',
      mainHtml: `
        <p class="c-p">An AI purchase follows a fixed sequence. Instead of clicking through ten open tabs, the buyer states what they need and sets a maximum budget. Software reads connected store data feeds (APIs) to pick options, hold a cart with tax included, and settle payment using a temporary token.</p>
        ${renderPipelineDiagram({
          steps: [
            { title: '1. Buyer cap', sub: 'Item + $50 max', highlight: true },
            { title: '2. Read catalog', sub: 'Specs & stock' },
            { title: '3. Hold cart', sub: 'Lock tax & ship' },
            { title: '4. Token pay', sub: 'Tap & receipt' },
          ],
          caption: 'Figure 2 The four stages connecting a buyer request to a settled merchant order.',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 1.1 Browser shopping vs software-assisted checkout',
          headers: ['Stage', 'Human in browser', 'AI agent via store API'],
          highlightRowIndex: 2,
          rows: [
            ['Discovery', 'Scroll search results and ads', 'Filters specs across connected catalogs'],
            ['Cart setup', 'Click options and type address', 'Holds stock and locks tax + shipping'],
            ['Payment', 'Types card or bank OTP code', 'Uses temporary token locked to spend cap'],
            ['Records', 'Saves confirmation email PDF', 'Logs locked quote, cap, and receipt ID'],
          ],
        })}
        <h3 class="c-h2">1.1 Why connected catalogs lift conversion</h3>
        <p class="c-p">When assistants read live inventory inside a store instead of guessing from web pages, orders finish smoothly. Sensor Tower Black Friday 2025 mobile tracking showed Amazon's built-in Rufus assistant drew roughly 40% of visits yet generated about 66% of purchases, converting 2.7x to 3.5x higher than regular browsing.</p>
      `,
      marginNotes: [
        '<strong>What an API changes.</strong> Instead of guessing screen layouts, software requests exact stock, price, and shipping from the store backend.',
        '<strong>Why loyalty weakens.</strong> Accenture FY26 found 90% of frequent North American AI users are open to switching brands when software finds a better match.',
        '<strong>Business buying fits early.</strong> Accenture FY26 estimates 38% of routine company reorders can run directly through supplier APIs.',
        renderRuleBox({
          kicker: 'KEY MECHANISM',
          text: 'Each step returns confirmed store data before the next runs, so prices and stock never shift mid-order.',
        }),
      ],
      handle,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 3,
      totalSlides,
      chapterNum: '2',
      titleHtml: 'Why only <mark>6% allow blind</mark> auto-buying',
      mainHtml: `
        <p class="c-p">Shoppers gladly use AI tools to research products, yet refuse unsupervised payments. Identity security firm Okta and Auth0 surveyed 5,200+ consumers globally in 2026 and found <mark>only 6% want software to decide and pay without asking first.</mark></p>
        ${renderBarChart({
          bars: [
            { label: 'Full AI auto-buy', pct: 6, valueLabel: '6%', variant: '' },
            { label: 'Repeat item reorder', pct: 8, valueLabel: '8%', variant: 'yellow' },
            { label: 'Purchase under $25', pct: 7, valueLabel: '7%', variant: 'solid' },
            { label: 'Purchase over $100', pct: 4, valueLabel: '4%', variant: '' },
          ],
          caption: 'Figure 3 Share of buyers allowing AI to spend without approval (Okta & Auth0 2026, 5,200+ buyers).',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 2.1 Buyer trust by purchase type and safeguard',
          headers: ['Order type', 'Trust level', 'What gives buyers confidence'],
          highlightRowIndex: 0,
          rows: [
            ['Low-cost repeats', '8% (under $25: 7%)', 'Fixed monthly spend cap and receipt log'],
            ['Travel & tickets', 'Ask before charge', 'Draft booking held with free cancellation'],
            ['Big buys over $100', '4% unsupervised', 'One-tap approval screen + undo guarantee'],
          ],
        })}
        <h3 class="c-h2">2.1 Approval screens raise adoption</h3>
        <p class="c-p">Okta's survey shows consumer comfort climbs substantially when apps pause before billing so the buyer can verify the cart total or reverse an order right away.</p>
      `,
      marginNotes: [
        '<strong>Why $100 orders stall.</strong> Higher price means higher regret if size, color, or return terms are misread.',
        '<strong>Why passwords do not work.</strong> Legacy logins assume a human types at a screen. Sharing saved logins with bots risks account takeover, which is why temporary payment tokens exist.',
        '<strong>Stage, then ask.</strong> Let AI fill carts and apply coupons, then send one phone tap prompt before payment.',
        renderRuleBox({
          kicker: 'BUYER RULE',
          text: 'Clear spending caps and instant order cancellation matter more to buyers than smarter chat copy.',
        }),
      ],
      handle,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 4,
      totalSlides,
      chapterNum: '3',
      titleHtml: 'Why web bots <mark>fail 5 out of 6</mark> tasks',
      mainHtml: `
        <p class="c-p">When stores lack machine APIs, AI shopping agents open a virtual browser and click HTML buttons. Across two public university web tests using GPT-4 text and GPT-4V vision models, browser bots failed over 80% of tasks where humans scored 78% to 89%.</p>
        ${renderBarChart({
          bars: [
            { label: 'VisualWebArena (human)', pct: 89, valueLabel: '~89%', variant: 'solid' },
            { label: 'WebArena (human, ICLR 24)', pct: 78.2, valueLabel: '78.2%', variant: 'solid' },
            { label: 'VisualWebArena (GPT-4V)', pct: 16.4, valueLabel: '16.4%', variant: 'yellow' },
            { label: 'WebArena (GPT-4, ICLR 24)', pct: 14.4, valueLabel: '14.4%', variant: 'yellow' },
          ],
          caption: 'Figure 4 Completed multi-step web tasks in WebArena (Zhou et al.) and VisualWebArena (Koh et al.).',
        })}
        <p class="c-p">Visual websites break screen-clicking bots through cookie banners, promo popups covering buttons, multi-step size menus, and anti-bot challenges triggered at checkout.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 3.1 Screen scraping vs structured store interfaces',
          headers: ['Action', 'Virtual browser clicking', 'Direct store API / MCP'],
          highlightRowIndex: 2,
          rows: [
            ['Product pick', 'Breaks on nested size menus', 'Reads explicit SKU (item code) list'],
            ['Stock status', 'Delayed by slow page scripts', 'Checks stock count in JSON data'],
            ['Tax & shipping', 'Hidden until final checkout page', 'Returns locked final price upfront'],
            ['Error handling', 'Stalls when popups cover buttons', 'Receives clear status (sold out)'],
          ],
        })}
      `,
      marginNotes: [
        '<strong>Why live sites fail more.</strong> Academic lab suites omit live fraud filters, CAPTCHAs, and regional tax errors.',
        '<strong>Missing product facts.</strong> Leaving out pack size, dimensions, or return days causes shopping bots to skip listings.',
        '<strong>What JSON feeds solve.</strong> JSON gives every catalog field a fixed machine-readable label so software never guesses layouts.',
        renderRuleBox({
          kicker: 'TECH RULE',
          text: 'Direct store APIs replace fragile screen clicking and hidden modal blockers.',
        }),
      ],
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 5,
      totalSlides,
      chapterNum: '4',
      titleHtml: 'The <span class="hl-yellow">March 2026</span> checkout shift and protocols',
      leftHtml: `
        <p class="c-p">In September 2025, OpenAI and Stripe launched ChatGPT Instant Checkout using the <strong>Agentic Commerce Protocol (ACP)</strong>, starting with US Etsy shops and planning a broad Shopify rollout.</p>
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
            { text: 'Stores control promos & stock', bg: '#fef08a' },
          ],
          caption: 'Figure 5 Why OpenAI scaled back universal in-chat checkout in March 2026.',
        })}
        <p class="c-p"><strong>Why merchants pushed back.</strong> Only about a dozen Shopify stores launched cleanly. Buyers wanted store discounts and loyalty points directly, while merchants refused to surrender checkout control.</p>
        <p class="c-p"><strong>Safe network retries.</strong> ACP requires an HTTP <code>Idempotency-Key</code> (a unique per-order code) so retried requests after weak Wi-Fi return the original receipt instead of double-billing.</p>
      `,
      rightHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 4.1 Five open layers connecting stores, bots, and cards',
          headers: ['Layer / Spec', 'Backer', 'Role in one order'],
          highlightRowIndex: 1,
          rows: [
            ['MCP / WebMCP', 'Anthropic / AAIF', 'Tool calls for stock & carts'],
            ['Google UCP', 'Google', 'Shared store catalog format'],
            ['Stripe ACP', 'Stripe & OpenAI', 'Cart steps, tax, and handoff'],
            ['Google AP2', 'Google & partners', 'Spend limits and escrow checks'],
            ['Coinbase x402', 'Coinbase / LF', 'HTTP 402 + USD coin settlement'],
          ],
        })}
        <p class="c-p" style="font-size: 12.2px; color: var(--c-ink-muted);"><em>Full names: Model Context Protocol (MCP), Universal Commerce Protocol (UCP), Agent Payments Protocol (AP2), USD Coin (USDC). MCP runs under the Linux Foundation's Agentic AI Foundation (AAIF); x402 runs under the Linux Foundation (LF).</em></p>
        ${renderRuleBox({
          kicker: 'MARKET LESSON',
          text: 'Chats handle search and comparison well, while merchants win by owning stock holds, coupons, and final payment.',
        })}
        <h3 class="c-h2">4.1 How Universal Checkout splits roles</h3>
        <p class="c-p">Since March 2026, ChatGPT sends buyers either to the merchant's own website checkout or to store apps embedded inside chat so coupons and loyalty points still apply.</p>
      `,
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 6,
      totalSlides,
      chapterNum: '5',
      titleHtml: 'Open gateways vs <span class="hl-pink">walled gardens</span> (late 2026)',
      leftHtml: `
        <p class="c-p">By November 2026, US retail giants split into two models for outside AI buyers. Walmart opened a Model Context Protocol <strong>Agent Gateway (beta)</strong> with <strong>$50, $100, and $200 Agent Profiles</strong> (preset spend tiers) linking outside bots through its <strong>Sparky</strong> assistant.</p>
        <p class="c-p">Amazon kept autonomous text buying inside its own <strong>Alexa for Shopping</strong> app (400M+ accounts, 8x growth in agentic features in 2026) on an invite waitlist while blocking external bots.</p>
        ${renderOutlineBox({
          kicker: 'LATE-2026 LIVE LAUNCHES',
          items: [
            'Google Universal Cart (Oct 2026): Shared multi-store cart via Google Wallet across Nike, Sephora, Target, and Ulta Beauty.',
            'Shopify Agentic Storefronts: Exposes store catalogs plus machine guide files (agents.md, /llms.txt) to ChatGPT, Gemini, and Copilot.',
            'Visa + BILL + Billtrust (Oct 2026): First live business-to-business (B2B) invoice payment pilot.',
            'Cashfree WebMCP (Nov 2026): Browser checkout cutting AI token spend by 40% while agent traffic grows 4-5x yearly.',
          ],
        })}
      `,
      rightHtml: `
        <p class="c-p"><strong>Bank-backed portable embeds.</strong> Checkout company <strong>firmly</strong> raised a $15M Series A led by Squarepoint Capital with J.P. Morgan Payments, Mastercard, and Samsung NEXT so one-line JavaScript embeds keep buyer credentials portable across mid-size stores.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 5.1 Verified numbers from retail and checkout operators',
          headers: ['Platform', 'Reported result', 'How stores connect'],
          highlightRowIndex: 2,
          rows: [
            ['Amazon Rufus', '2.7x-3.5x conversion', 'Built inside Amazon catalog'],
            ['Walmart Gateway', '$50/$100/$200 caps', 'Authenticated third-party gateway'],
            ['firmly Ask Agent', '+18% conv, +23% AOV', '1-line JS embed across 11M merchants'],
            ['Cashfree WebMCP', '-40% AI token cost', 'Browser-native MCP checkout calls'],
          ],
        })}
        <p class="c-p" style="font-size: 12.2px; color: var(--c-ink-muted);"><em>conv = conversion rate; AOV = average order value; JS = JavaScript snippet.</em></p>
        ${renderRuleBox({
          kicker: 'STORE INTEGRATION',
          text: 'Mid-size stores connect via Shopify Storefronts, PayPal Agent Ready, or one-line JavaScript embeds instead of building custom gateways.',
        })}
      `,
      handle,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 7,
      totalSlides,
      chapterNum: '6',
      titleHtml: 'Card tokens, wallets, and <mark>Coinbase x402</mark>',
      mainHtml: `
        <p class="c-p">Handing a raw 16-digit card number or account password to an AI assistant leaves the buyer exposed if a chat account or prompt is compromised. Card networks and fintechs built short-lived tokens locked to one store and one spending cap.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 6.1 Active payment infrastructure for AI buyers (2025-2026)',
          headers: ['Payment rail', 'How it verifies buyer & bot', 'Where it runs'],
          highlightRowIndex: 4,
          rows: [
            ['Mastercard Agent Pay', 'Scoped token + phone passkey', 'Live with Citi, US Bank & PayPal'],
            ['Visa Trusted Agent (TAP)', 'Signed request ID (RFC 9421)', 'Live in BILL B2B invoice pilot'],
            ['PayPal Agent Ready', 'Buyer protection & fraud check', 'Open to PayPal & Braintree stores'],
            ['Stripe Stablecoins', 'Single ID check + USD payout', '65 countries incl. 27 EU (Oct 2026)'],
            ['Coinbase x402', 'HTTP 402 request + USDC coin', 'Works with AP2 & AWS Bedrock cloud'],
          ],
        })}
        <h3 class="c-h2">6.1 Why x402 handles tiny machine payments</h3>
        <p class="c-p">Credit card processing fees make $0.02 API lookups or single-article reads impractical. Revived by Coinbase in May 2025, <strong>x402</strong> uses the web's standard <code>HTTP 402 Payment Required</code> status code to trigger automatic sub-cent USD Coin (USDC) transfers over low-fee Base and Polygon crypto networks.</p>
        <p class="c-p"><strong>Phone biometric confirmation on big carts.</strong> When an order crosses normal limits, Mastercard Agent Pay and Visa Payment Passkeys send an approval tap straight to the buyer's phone lock screen before funds move.</p>
      `,
      marginNotes: [
        '<strong>Verify the bot too (KYA).</strong> Alongside standard customer identity checks (KYC), Know Your Agent (KYA) lets B2B pilots like BILL and Billtrust verify both the business account and its software agent.',
        '<strong>Vendor-neutral governance.</strong> Moving MCP, Agent Skills, and x402 into the Linux Foundation keeps tool rails open across stores.',
        '<strong>Zero raw card numbers.</strong> Keeping 16-digit card numbers out of prompts prevents leaks across chat logs and connected plugins.',
        renderRuleBox({
          kicker: 'SECURITY RULE',
          text: 'Lock every agent payment token to one merchant, one dollar cap, and a short expiration window.',
        }),
      ],
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 8,
      totalSlides,
      chapterNum: '7',
      titleHtml: 'Safety rules, mistakes, and sources',
      leftHtml: `
        <p class="c-p">Blocking every automated request at a store firewall (WAF) turns away real buyers, while letting agents blindly trust text inside public reviews risks hidden prompt instructions redirecting orders.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 7.1 Common mistakes and verified fixes',
          headers: ['Mistake', 'Verified fix'],
          highlightRowIndex: 0,
          rows: [
            ['Blocking all bots at firewall', 'Allow signed buyer bots (Visa TAP / RFC 9421)'],
            ['Hidden prompt text in reviews', 'Treat store copy as plain data, not commands'],
            ['Price changing before billing', 'Lock price quote before asking buyer to pay'],
            ['Blind auto-buy above $100', 'Require phone passkey approval + undo window'],
            ['Saving permanent card info', 'Use Mastercard Agent Pay, Visa TAP, or x402'],
            ['Missing checkout retry code', 'Require Idempotency-Key to block double charges'],
          ],
        })}
        <p class="c-p"><strong>Are software deals legal?</strong> Under the US Uniform Electronic Transactions Act (UETA) and Uniform Commercial Code (UCC), purchases placed by electronic agents are binding when the buyer authorized spending rules upfront.</p>
      `,
      rightHtml: `
        ${renderOutlineBox({
          kicker: '4-STEP MERCHANT ROLLOUT',
          items: [
            'Catalogs: Publish prices, stock, shipping, and return days in HTML pages and JSON data.',
            'Access: Separate unverified scrapers from signed buyer agents at the store firewall.',
            'Checkout: Connect Shopify Storefronts, PayPal Agent Ready, Stripe ACP, or MCP tools.',
            'Disputes: Save the approved buyer spend limit, locked quote, and receipt ID together.',
          ],
        })}
        <h3 class="c-h2" style="margin-top: 10px;">Verified Sources</h3>
        <div class="c-sources-list">
          <p>1. <a href="https://www.okta.com">Okta &amp; Auth0 2026 Customer Identity Trends</a> (5,200+ buyers): 6% full autonomy; 8% reorder; 7% &lt;$25; 4% &gt;$100.</p>
          <p>2. <a href="https://www.mckinsey.com">McKinsey</a> &amp; <a href="https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy26/q3/Accenture-Agentic-Commerce-FY26-Unmissable-Report.pdf">Accenture FY26</a>: $3T-$5T by 2030 ($1T US); 90% AI brand switch; 38% routine B2B via APIs.</p>
          <p>3. <a href="https://sensortower.com">Sensor Tower</a> (Black Friday 2025): Amazon Rufus ~40% visits -&gt; ~66% buys (2.7x-3.5x conversion).</p>
          <p>4. <a href="https://agenticcommerce.report">The Agentic Commerce Report (Issues 39, 42, 44)</a>: OpenAI Mar 2026 checkout shift, Google Universal Cart, Walmart Gateway, Amazon Alexa (400M+ accounts), firmly (+18% conversion, +23% order value), Cashfree WebMCP (-40% token cost).</p>
          <p>5. <a href="https://corporate.visa.com/content/dam/VCOM/corporate/services/documents/vca-rise-of-agentic-commerce.pdf">Visa Consulting &amp; Analytics (VCA)</a>, Mastercard, PayPal, Stripe &amp; Coinbase: TAP + BILL pilot, Agent Pay, Agent Ready, Stablecoins (65 countries), x402.</p>
          <p>6. WebArena (<a href="https://arxiv.org">ICLR 2024</a>) &amp; VisualWebArena (ACL 2024): 14.41% GPT-4 / 16.4% GPT-4V vs 78.24% / ~89% human.</p>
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
