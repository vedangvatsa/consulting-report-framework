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
        topLabel: 'What stores provide',
        topNodes: [
          { label: 'Product data', bottomBar: true },
          { label: 'Live stock', bottomBar: true },
          { label: 'Cart API', bottomBar: true },
          { label: 'Spend limit', bottomBar: true },
          { label: 'Card token', bottomBar: true },
        ],
        centerTitle: 'AI buying assistant',
        centerSubtitle: 'reads store data, compares totals, and pays inside buyer limits',
        bottomNodes: [
          { label: 'Find item', bottomBar: true },
          { label: 'Compare', bottomBar: true },
          { label: 'Build cart', bottomBar: true },
          { label: 'Confirm pay', bottomBar: true },
          { label: 'Save receipt', bottomBar: true },
        ],
        bottomLabel: 'What the buyer gets',
        caption: 'Figure 1 Store APIs and payment tokens connect buyer goals to completed orders.',
      }),
      introParagraphs: [
        'Agentic commerce means letting AI software find products, compare shipping and tax, and pay within limits set by the buyer.',
        'McKinsey estimates AI assistants could guide $3T to $5T in global sales by 2030, including up to $1T in US consumer retail.',
        'Most shoppers still pause at payment. Okta surveyed 5,200 consumers in 2026 and found only 6% want AI buying without checking with a person first.',
        'The next seven slides walk through one complete purchase step by step: protocols, live retail rollouts, safe payment tokens, and store security.',
      ],
      tocTitle: 'Contents',
      tocItems: [
        { num: 1, title: 'Step by step: how an AI order completes', page: 2 },
        { num: 2, title: 'Buyer trust and brand switching data', page: 3 },
        { num: 3, title: 'Why browser bots fail real online stores', page: 4 },
        { num: 4, title: 'OpenAI checkout pivot and core protocols', page: 5 },
        { num: 5, title: 'Walmart gateway vs Amazon Alexa rollouts', page: 6 },
        { num: 6, title: 'Card tokens, wallets, and Coinbase x402', page: 7 },
        { num: 7, title: 'Store safety, mistakes, and verified sources', page: 8 },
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
        <p class="c-p">An AI purchase follows a fixed order loop. Instead of scrolling ten browser tabs, the user states what they need and caps the budget, and software handles search, price checks, and settlement through connected APIs.</p>
        ${renderPipelineDiagram({
          steps: [
            { title: '1. Buyer prompt', sub: 'Item + $50 max cap', highlight: true },
            { title: '2. Read feeds', sub: 'Price, stock, shipping' },
            { title: '3. Safe token', sub: 'Approve & ship' },
          ],
          caption: 'Figure 2 The three stages connecting a shopping request to a settled merchant order.',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 1.1 Manual website shopping vs software-assisted checkout',
          headers: ['Step', 'Manual human shopping', 'AI agent checkout'],
          highlightRowIndex: 2,
          rows: [
            ['Discovery', 'Scroll search results and ads', 'Filters specs across connected catalogs'],
            ['Cart setup', 'Click variants and type addresses', 'Calls store API to lock stock & tax'],
            ['Payment', 'Types stored card or 3DS code', 'Uses single-use token tied to spend limit'],
            ['Records', 'Saves email PDF confirmation', 'Logs item quote, cap, and retry ID'],
          ],
        })}
        <h3 class="c-h2">1.1 Live sales impact already measured</h3>
        <p class="c-p">Sensor Tower Black Friday mobile app tracking showed Amazon's Rufus assistant accounted for roughly 40% of shopping visits while generating about 66% of purchases, converting 2.7x to 3.5x higher than regular browsing.</p>
      `,
      marginNotes: [
        '<strong>Global forecast.</strong> McKinsey projects AI buying software will influence $3T to $5T in global sales by 2030, including up to $1T in US retail.',
        '<strong>Why loyalty weakens.</strong> Accenture FY26 found 90% of frequent North American AI users are open to switching brands if an assistant finds a better match.',
        '<strong>Content audience.</strong> 25% of executives in Accenture FY26 expect AI software to become their main content reader ahead of search engines.',
        renderRuleBox({
          kicker: 'KEY MECHANISM',
          text: 'Every stage returns confirmed data before the next step runs, so prices and stock do not drift mid-order.',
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
        <p class="c-p">Buyers trust AI tools to research products, yet refuse unsupervised payments. Okta's 2026 Customer Identity Trends Report surveyed over 5,200 consumers globally and found <mark>only 6% want software to decide and pay without asking first.</mark></p>
        ${renderBarChart({
          bars: [
            { label: 'Full AI auto-buy', pct: 6, valueLabel: '6%', variant: '' },
            { label: 'Repeat item reorder', pct: 8, valueLabel: '8%', variant: 'yellow' },
            { label: 'Purchase under $25', pct: 7, valueLabel: '7%', variant: 'solid' },
            { label: 'Purchase over $100', pct: 4, valueLabel: '4%', variant: '' },
          ],
          caption: 'Figure 3 Share of buyers allowing AI to spend without approval (Okta 2026, 5,200+ buyers).',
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
        <p class="c-p">Okta's survey shows consumer comfort climbs substantially when apps pause before billing so the buyer can confirm the cart summary or reverse an order immediately.</p>
      `,
      marginNotes: [
        '<strong>Why $100 orders stall.</strong> Higher price means higher regret if size, color, or return terms are misread.',
        '<strong>Password problem.</strong> Legacy login systems assume a human types at a keyboard; sharing static logins with bots risks account takeover.',
        '<strong>Stage, then ask.</strong> Let AI fill carts and apply discounts, then request one quick phone tap before payment.',
        renderRuleBox({
          kicker: 'BUYER RULE',
          text: 'Clear spending limits and instant order cancellation matter more to buyers than smarter chat copy.',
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
        <p class="c-p">When stores lack machine APIs, AI shopping tools open a virtual browser and click HTML buttons. Across two public university web tests, GPT-4 browser agents failed over 80% of tasks where humans scored 78% to 89%.</p>
        ${renderBarChart({
          bars: [
            { label: 'VisualWebArena human', pct: 89, valueLabel: '~89%', variant: 'solid' },
            { label: 'WebArena human (ICLR 24)', pct: 78.2, valueLabel: '78.2%', variant: 'solid' },
            { label: 'VisualWebArena GPT-4V', pct: 16.4, valueLabel: '16.4%', variant: 'yellow' },
            { label: 'WebArena GPT-4 (ICLR 24)', pct: 14.4, valueLabel: '14.4%', variant: 'yellow' },
          ],
          caption: 'Figure 4 End-to-end web task success in WebArena (Zhou et al.) and VisualWebArena (Koh et al.).',
        })}
        <p class="c-p">Visual storefronts break bots through cookie banners, promotional popups, multi-step size dropdowns, and anti-bot challenges triggered at checkout.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 3.1 Screen scraping vs structured store interfaces',
          headers: ['Action', 'Virtual browser clicking', 'Direct store API / MCP'],
          highlightRowIndex: 2,
          rows: [
            ['Variant pick', 'Fails nested color/size menus', 'Reads explicit SKU attribute list'],
            ['Stock status', 'Hidden behind slow page JS', 'Checks live inventory count in JSON'],
            ['Tax & shipping', 'Unquoted until final checkout step', 'Returns locked final price upfront'],
            ['Error handling', 'Stalls when popups cover buttons', 'Receives exact status (e.g. sold out)'],
          ],
        })}
      `,
      marginNotes: [
        '<strong>Why real sites fail more.</strong> Lab tests omit live fraud filters, CAPTCHAs, and regional shipping errors.',
        '<strong>Missing product facts.</strong> Omitting unit size, pack quantity, or return days causes search bots to skip listings.',
        '<strong>Catalog clarity.</strong> Plain JSON feeds eliminate guessing between mismatched store layouts.',
        renderRuleBox({
          kicker: 'TECH RULE',
          text: 'Exposing clean API endpoints removes fragile screen clicking and modal occlusion.',
        }),
      ],
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 5,
      totalSlides,
      chapterNum: '4',
      titleHtml: 'The <span class="hl-yellow">March 2026</span> checkout pivot and protocols',
      leftHtml: `
        <p class="c-p">In September 2025, OpenAI and Stripe launched ChatGPT Instant Checkout using the <strong>Agentic Commerce Protocol (ACP)</strong>, starting with US Etsy shops and planning a large Shopify expansion.</p>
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
            { text: 'Stores control stock & promos', bg: '#fef08a' },
          ],
          caption: 'Figure 5 Why OpenAI scaled back universal in-chat checkout in March 2026.',
        })}
        <p class="c-p"><strong>Why merchants pushed back.</strong> Only about a dozen Shopify merchants went live cleanly. Buyers wanted merchant discounts and loyalty points directly, while stores refused to give up direct customer control.</p>
        <p class="c-p"><strong>Safe network retries.</strong> ACP requires an HTTP <code>Idempotency-Key</code> (a unique retry code per order) so repeated requests after weak Wi-Fi return the saved receipt instead of double-billing.</p>
      `,
      rightHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 4.1 Five open protocols connecting stores, bots, and cards',
          headers: ['Protocol', 'Origin', 'What it standardizes'],
          highlightRowIndex: 1,
          rows: [
            ['ACP', 'Stripe & OpenAI', 'Cart steps, tax, and payment handoff'],
            ['Google UCP', 'Google', 'Links store inventory to Search & Gemini'],
            ['AP2', 'Google & partners', 'Spend authorizations and escrow checks'],
            ['x402', 'Coinbase / LF', 'HTTP 402 + USDC stablecoin settlement'],
            ['MCP / WebMCP', 'Anthropic / AAIF', 'Server or browser tool calls for stock & carts'],
          ],
        })}
        ${renderRuleBox({
          kicker: 'MARKET LESSON',
          text: 'AI chats handle search and comparison well, while merchants win by running stock holds, promos, and final payment directly.',
        })}
        <h3 class="c-h2">4.1 How Universal Checkout splits roles</h3>
        <p class="c-p">After March 2026, ChatGPT hands buyers either to the merchant's own checkout page or to dedicated store apps inside the chat interface.</p>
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
        <p class="c-p">By November 2026, US retail leaders took two opposite paths on third-party AI bots. Walmart launched an MCP-based <strong>Agent Gateway (beta)</strong> with $50, $100, and $200 <strong>Agent Profiles</strong> connecting outside bots via its Sparky assistant.</p>
        <p class="c-p">Amazon launched autonomous text ordering inside <strong>Alexa for Shopping</strong> (400M+ accounts, 8x growth in agentic features in 2026) on an invite waitlist while blocking outside agents from its store.</p>
        ${renderOutlineBox({
          kicker: 'LATE-2026 LIVE LAUNCHES',
          items: [
            'Google Universal Cart (Oct 15): Multi-store buy via Google Wallet for Nike, Sephora, Target, and Ulta Beauty.',
            'Shopify Agentic Storefronts: Uses Shopify Catalog, agents.md, and /llms.txt across ChatGPT, Gemini, and Copilot.',
            'Visa + BILL + Billtrust (Oct 20): First live business-to-business invoice payment pilot.',
            'Cashfree WebMCP (Nov): Browser checkout cutting AI token spend by 40% (4-5x yearly growth).',
          ],
        })}
      `,
      rightHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 5.1 Verified numbers reported by retail & checkout operators',
          headers: ['Platform', 'Reported result', 'Access setup'],
          highlightRowIndex: 2,
          rows: [
            ['Amazon Rufus', '2.7x-3.5x conversion', 'In-house assistant on Amazon catalog'],
            ['Walmart Gateway', '$50/$100/$200 caps', 'Authenticated third-party MCP gateway'],
            ['firmly Ask Agent', '+18% conv, +23% AOV', '1-line JS embed across 11M merchants'],
            ['Cashfree WebMCP', '-40% AI token use', 'Browser-native MCP checkout calls'],
          ],
        })}
        <p class="c-p"><em>Note: AOV = average order value.</em></p>
        <p class="c-p"><strong>Payment networks back neutral tools.</strong> firmly raised a $15M Series A led by Squarepoint Capital with J.P. Morgan Payments, Mastercard, and Samsung NEXT so agent credentials stay portable across stores.</p>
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
        <p class="c-p">Handing a raw credit card number or password to an AI assistant leaves the buyer exposed if an account or prompt is compromised. Card networks and fintechs created short-lived, single-store tokens bound to fixed spending limits.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 6.1 Active payment infrastructure for AI agents (2025-2026)',
          headers: ['Payment rail', 'How it checks the bot', 'Where it runs'],
          highlightRowIndex: 4,
          rows: [
            ['Mastercard Agent Pay', 'Agent token + passkey step-up', 'Live with Citi, US Bank & PayPal'],
            ['Visa TAP', 'Signed RFC 9421 bot identity', 'Live in BILL B2B invoice pilot'],
            ['PayPal Agent Ready', 'Fraud & buyer protection layer', 'Available to PayPal / Braintree stores'],
            ['Stripe Stablecoins', 'Single KYC + OUSD/Tempo rails', '65 countries incl. 27 EU (Oct 2026)'],
            ['Coinbase x402', 'HTTP 402 + USDC on Base', 'Integrated with AP2 & AWS Bedrock'],
          ],
        })}
        <h3 class="c-h2">6.1 Why x402 handles tiny machine payments</h3>
        <p class="c-p">Credit card processing fees make $0.02 API or dataset lookups impractical. Revived by Coinbase in May 2025, <strong>x402</strong> uses the web's standard <code>HTTP 402 Payment Required</code> status code to settle sub-cent USDC payments automatically over Base and Polygon.</p>
        <p class="c-p"><strong>Passkey confirmation for big buys.</strong> Mastercard Agent Pay and Visa Payment Passkeys send large cart approvals straight to the buyer's phone biometrics before releasing funds.</p>
      `,
      marginNotes: [
        '<strong>Open governance.</strong> MCP, Agent Skills, and x402 moved into Linux Foundation stewardship during 2026.',
        '<strong>KYA replaces KYC.</strong> B2B invoice pilots with BILL and Billtrust verify both the supplier account and the authorized software agent.',
        '<strong>No raw card numbers.</strong> Keeping full 16-digit card numbers out of prompts prevents leaks across logs and third-party tools.',
        renderRuleBox({
          kicker: 'SECURITY RULE',
          text: 'Lock every agent payment token to one store, one dollar cap, and a short expiration window.',
        }),
      ],
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 8,
      totalSlides,
      chapterNum: '7',
      titleHtml: 'Safety rules, Mistakes and Sources',
      leftHtml: `
        <p class="c-p">Blocking every automated request at a store firewall (WAF) turns away real buyers, while letting agents blindly follow text from public reviews risks hidden prompt instructions redirecting payments.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 7.1 Common mistakes and verified fixes',
          headers: ['Mistake', 'Verified fix'],
          highlightRowIndex: 0,
          rows: [
            ['Blocking all bots at firewall', 'Allow signed agents (Visa TAP / RFC 9421)'],
            ['Hidden prompt text in reviews', 'Treat store copy as plain data, not commands'],
            ['Price changing before billing', 'Lock price quote before asking to charge'],
            ['Blind auto-buy above $100', 'Require phone passkey approval + undo option'],
            ['Saving permanent card info', 'Use Mastercard Agent Pay, Visa TAP, or x402'],
            ['Missing checkout retry ID', 'Require Idempotency-Key to block double charges'],
          ],
        })}
        <p class="c-p"><strong>Are software deals legal?</strong> Under US electronic contract law (UETA and UCC), orders placed by electronic agents are binding when the buyer authorized the spending rules upfront.</p>
      `,
      rightHtml: `
        ${renderOutlineBox({
          kicker: '4-STEP MERCHANT ROLLOUT',
          items: [
            'Catalogs: Publish prices, stock, shipping, and return windows in HTML and JSON.',
            'Access: Separate unverified scrapers from signed buyer agents at firewall.',
            'Checkout: Connect Shopify Storefronts, PayPal Agent Ready, Stripe ACP, or MCP.',
            'Disputes: Save the signed buyer spend limit, locked quote, and tracking ID together.',
          ],
        })}
        <h3 class="c-h2" style="margin-top: 10px;">Verified Sources</h3>
        <div class="c-sources-list">
          <p>1. <a href="https://www.okta.com">Okta 2026 Customer Identity Trends</a> (5,200+ buyers): 6% full autonomy; 8% reorder; 7% &lt;$25; 4% &gt;$100.</p>
          <p>2. <a href="https://www.mckinsey.com">McKinsey</a> &amp; <a href="https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy26/q3/Accenture-Agentic-Commerce-FY26-Unmissable-Report.pdf">Accenture FY26</a>: $3T-$5T by 2030 ($1T US); 90% AI brand switch; 25% exec forecast.</p>
          <p>3. <a href="https://sensortower.com">Sensor Tower</a>: Amazon Rufus ~40% visits -&gt; ~66% buys (2.7x-3.5x conversion).</p>
          <p>4. <a href="https://agenticcommerce.report">The Agentic Commerce Report (Issues 39, 42, 44)</a>: OpenAI Mar 2026 pivot, Google Universal Cart, Walmart Gateway, Amazon Alexa (400M+ accts), firmly (+18% conv, +23% AOV), Cashfree WebMCP (-40% tokens).</p>
          <p>5. <a href="https://corporate.visa.com/content/dam/VCOM/corporate/services/documents/vca-rise-of-agentic-commerce.pdf">Visa VCA</a>, Mastercard, PayPal, Stripe &amp; Coinbase: TAP + BILL pilot, Agent Pay, Agent Ready, Stablecoins (65 countries), x402.</p>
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
