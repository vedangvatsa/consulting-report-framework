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
      edition: 'A field guide, late 2026 edition',
      diagramHtml: renderHubSpokeDiagram({
        topLabel: 'What stores set up',
        topNodes: [
          { label: 'Clean prices', bottomBar: true },
          { label: 'Live stock', bottomBar: true },
          { label: 'Cart API', bottomBar: true },
          { label: 'Spend cap', bottomBar: true },
          { label: 'Card token', bottomBar: true },
        ],
        centerTitle: 'One automated buying loop',
        centerSubtitle: 'clear product specs, signed spend limits, and safe payment tokens',
        bottomNodes: [
          { label: 'Find item', bottomBar: true },
          { label: 'Compare', bottomBar: true },
          { label: 'Build cart', bottomBar: true },
          { label: 'Safe pay', bottomBar: true },
          { label: 'Receipt', bottomBar: true },
        ],
        bottomLabel: 'What AI buyers do',
        caption: 'Figure 0.1 Store feeds and payment rules control whether AI shoppers complete an order.',
      }),
      introParagraphs: [
        'Shopping software is starting to search stores, compare options, and place orders on behalf of buyers. McKinsey estimates AI assistants could guide $3T to $5T in global sales by 2030, with up to $1T in US retail.',
        'At the same time, real adoption at checkout stays guarded. Okta surveyed 5,200 consumers in 2026 and found only 6% want AI buying with zero human approval.',
        'Late 2026 saw major changes in production: OpenAI scaled back native ChatGPT checkout in March, Google launched Universal Cart in October, and Walmart opened its Agent Gateway in November.',
        'This guide pulls verified numbers and 2026 pilots into plain steps for stores, builders, and card teams.',
      ],
      tocTitle: 'Contents',
      tocItems: [
        { num: 1, title: 'Shopper trust and brand loyalty in 2026', page: 2 },
        { num: 2, title: 'Why browser bots fail real store websites', page: 3 },
        { num: 3, title: 'The March 2026 OpenAI checkout pivot and rules', page: 4 },
        { num: 4, title: 'Walmart open gateway vs Amazon walled garden', page: 5 },
        { num: 5, title: 'Card tokens, wallets, and Coinbase x402 rails', page: 6 },
        { num: 6, title: 'Store safety, prompt traps, and legal basics', page: 7 },
        { num: 7, title: 'Mistakes, checklist, and verified sources', page: 8 },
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
        <p class="c-p">People happily let AI research products, then pause before handing over a card. Okta's 2026 Customer Identity Trends Report surveyed over 5,200 consumers and found <mark>only 6% want AI to decide and buy on its own with zero check-ins.</mark> Trust drops even further as order dollar size grows.</p>
        ${renderBarChart({
          bars: [
            { label: 'Full AI auto-buy (Okta 2026)', pct: 6, valueLabel: '6%', variant: '' },
            { label: 'Regular item auto-reorder', pct: 8, valueLabel: '8%', variant: 'yellow' },
            { label: 'Unsupervised buy under $25', pct: 7, valueLabel: '7%', variant: 'solid' },
            { label: 'Unsupervised buy over $100', pct: 4, valueLabel: '4%', variant: '' },
          ],
          caption: 'Figure 1.1 Share of consumers trusting AI to pay without asking (Okta, 5,200+ buyers).',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 1.1 Verified retail demand and brand-switching numbers',
          headers: ['Study / source', 'Observed number', 'Meaning for sellers'],
          highlightRowIndex: 1,
          rows: [
            ['McKinsey (2030)', '$3T to $5T global', 'Up to $1T guided in US B2C retail'],
            ['Accenture FY26', '90% AI brand switch', 'North American AI users leave favorite brands'],
            ['Amazon Rufus (BF)', '38%-40% -> 66% buys', 'Rufus sessions drove 2.7x to 3.5x conversion'],
            ['Accenture FY26', '25% exec forecast', 'See AI agents as top future content audience'],
          ],
        })}
        <h3 class="c-h2">1.1 Human-in-the-loop raises comfort fast</h3>
        <p class="c-p">Okta found shopper willingness jumps sharply when apps show a clear summary card to approve before payment, or guarantee an instant button to undo the order afterward.</p>
      `,
      marginNotes: [
        '<strong>Why loyalty slips.</strong> When an assistant checks specs and price across dozens of stores, old habit brands lose unless prices, reviews, and delivery times stand out clearly.',
        '<strong>Holiday proof.</strong> Sensor Tower data on Black Friday showed Amazon Rufus turned ~40% of app visits into roughly 66% of orders.',
        '<strong>Hold, do not guess.</strong> Stage a filled cart for one-tap buyer confirmation instead of auto-charging cards over $25.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Buyers grant automation when they can cap the dollar amount and cancel in one tap.',
        }),
      ],
      exerciseHtml: 'List your top 10 repeat products. Pick the low-price items where a buyer would accept auto-reorder with a $25 cap.',
      handle,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 3,
      totalSlides,
      chapterNum: '2',
      titleHtml: 'Why web bots <mark>fail 5 out of 6</mark> tasks',
      mainHtml: `
        <p class="c-p">Stores without clean product feeds or cart APIs force AI bots to open a virtual web browser and click buttons like a human. Across public web benchmarks, browser bots fail more than 80% of multi-step tasks while humans finish 78% to 89%.</p>
        ${renderBarChart({
          bars: [
            { label: 'VisualWebArena human', pct: 89, valueLabel: '~89%', variant: 'solid' },
            { label: 'WebArena human (ICLR 24)', pct: 78.2, valueLabel: '78.2%', variant: 'solid' },
            { label: 'VisualWebArena GPT-4V', pct: 16.4, valueLabel: '16.4%', variant: 'yellow' },
            { label: 'WebArena GPT-4 (ICLR 24)', pct: 14.4, valueLabel: '14.4%', variant: 'yellow' },
          ],
          caption: 'Figure 2.1 WebArena (Zhou et al.) and VisualWebArena (Koh et al.) task success rates.',
        })}
        <p class="c-p">Small screen surprises break bots right away. Cookie banners, rotating promo popups, nested size dropdowns, and anti-bot puzzles interrupt multi-step browser sessions before checkout completes.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 2.1 Why visual clicking breaks vs structured store APIs',
          headers: ['Checkout task', 'Visual browser bot', 'Structured API / MCP'],
          highlightRowIndex: 2,
          rows: [
            ['Pick size & color', 'Fails on nested dropdowns', 'Exact SKU attribute list'],
            ['Check live stock', 'Blocked by late JS hydration', 'Single JSON count & reservation'],
            ['Enter promo & tax', 'Guesses coupon box & totals', 'Calculates exact final price upfront'],
            ['Handle page popup', 'Clicks wrong modal button', 'Skips page chrome completely'],
          ],
        })}
        <h3 class="c-h2">2.1 Store owners see bots hit a wall</h3>
        <p class="c-p">Every browser step that loads slowly, asks for a login puzzle, or hides shipping cost until the last page drops bot checkout odds close to zero.</p>
      `,
      marginNotes: [
        '<strong>Clean demo trap.</strong> Lab tests run without live fraud checks, changing tax rules, or surprise CAPTCHAs, so real store failure is harsher.',
        '<strong>Why feeds fail too.</strong> Leaving out pack size, warranty length, or return terms makes assistants skip the item.',
        '<strong>Clear error codes.</strong> An API can reply <code>OUT_OF_STOCK</code> cleanly instead of letting a bot loop.',
        renderRuleBox({
          kicker: 'RULE',
          text: 'Never make buying software click visual buttons designed for human thumbs.',
        }),
      ],
      exerciseHtml: 'Try completing an order on your own store using keyboard-only tabbing and notice every popup or dropdown that blocks flow.',
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 4,
      totalSlides,
      chapterNum: '3',
      titleHtml: 'The <span class="hl-yellow">March 2026</span> checkout pivot and protocols',
      leftHtml: `
        <p class="c-p">In September 2025, OpenAI and Stripe launched ChatGPT Instant Checkout using the <strong>Agentic Commerce Protocol (ACP)</strong>, starting with US Etsy shops and promising a million Shopify stores.</p>
        ${renderCompareDiagram({
          leftTitle: 'Sep 2025: In-Chat Buy',
          leftRows: [
            { text: 'Pay inside ChatGPT window', bg: '#ffffff' },
            { text: '~12 Shopify stores went live', bg: '#ffffff' },
            { text: 'Low checkout conversion', bg: '#ffffff', bold: true },
          ],
          rightTitle: 'Mar 2026: Store Checkout',
          rightRows: [
            { text: 'ChatGPT focuses on discovery', bg: '#fef08a', bold: true },
            { text: 'Buyers finish on store sites/apps', bg: '#ffffff' },
            { text: 'Stores keep stock & promo control', bg: '#fef08a' },
          ],
          caption: 'Figure 3.1 Why OpenAI scaled back universal in-chat checkout in March 2026.',
        })}
        <p class="c-p"><strong>Why stores resisted in-chat checkout.</strong> Shoppers wanted to check store promos, live stock, and loyalty perks directly, while merchants refused to give up the direct buyer relationship.</p>
        <h3 class="c-h2">3.2 Connected store apps after March 2026</h3>
        <p class="c-p">Post-March 2026, ChatGPT focuses on product research and discovery, passing buyers either straight to the merchant's site or to dedicated retail apps plugged into chat.</p>
      `,
      rightHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 3.1 Five open standards active across 2026 agentic stacks',
          headers: ['Standard', 'Creators', 'What it handles'],
          highlightRowIndex: 1,
          rows: [
            ['ACP', 'Stripe & OpenAI', 'Cart steps, tax, payment handoff'],
            ['Google UCP', 'Google', 'Links store catalogs to Search & Gemini'],
            ['AP2', 'Google & partners', 'Signed spend rules & escrow checks'],
            ['x402', 'Coinbase / LF', 'HTTP 402 + USDC instant machine pay'],
            ['MCP / WebMCP', 'Anthropic / AAIF', 'Direct tool calls via server or browser'],
          ],
        })}
        ${renderRuleBox({
          kicker: 'LESSON FROM MARCH 2026',
          text: 'Assistants win at helping buyers pick products; stores win at running stock locks, discounts, and final checkout.',
        })}
        <h3 class="c-h2">3.1 Safe retries stop double billing</h3>
        <p class="c-p">Stripe ACP uses an HTTP <code>Idempotency-Key</code> so if a bot retries an order after weak Wi-Fi, the server sends back the first saved receipt instead of charging the card twice.</p>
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
        <p class="c-p">In November 2026, retail leaders picked opposing paths. Walmart opened an MCP-based <strong>Agent Gateway (beta)</strong> with $50, $100, and $200 <strong>Agent Profiles</strong> routing third-party bots through its Sparky assistant.</p>
        <p class="c-p">Amazon kept autonomous text ordering inside <strong>Alexa for Shopping</strong> (over 400M accounts, 8x growth in agentic features in 2026) on an invite waitlist, locking third-party bots out of its store.</p>
        ${renderOutlineBox({
          kicker: 'MAJOR ROLLOUTS (OCT-NOV 2026)',
          items: [
            'Google Universal Cart (Oct 15): Multi-store buy via Google Wallet for Nike, Sephora, Target, and Ulta Beauty.',
            'Shopify Agentic Storefronts: Uses Shopify Catalog, agents.md, and /llms.txt for ChatGPT, Gemini, and Copilot.',
            'Visa + BILL + Billtrust (Oct 20): First live B2B agent invoice payment pilot.',
            'Cashfree WebMCP (Nov): Browser checkout cutting agent tokens by 40% (4-5x YoY growth).',
          ],
        })}
      `,
      rightHtml: `
        ${renderBooktabsTable({
          captionAbove: 'Table 4.1 Verified production numbers reported by operators in 2026',
          headers: ['Platform', 'Reported metric', 'Setup model'],
          highlightRowIndex: 2,
          rows: [
            ['Amazon Rufus', '2.7x-3.5x conversion', 'In-house assistant on Amazon catalog'],
            ['Walmart Gateway', '$50/$100/$200 limits', 'Open MCP ingress via Sparky'],
            ['firmly Ask Agent', '+18% conv, +23% AOV', '1-line JS embed across 11M merchants'],
            ['Cashfree WebMCP', '-40% token burn', 'Browser-native MCP tool calls'],
          ],
        })}
        <p class="c-p"><strong>Payment networks fund neutral tools.</strong> firmly raised a $15M Series A led by Squarepoint Capital with J.P. Morgan Payments, Mastercard, and Samsung NEXT to keep agent checkout credentials portable across any merchant.</p>
        ${renderRuleBox({
          kicker: 'MID-MARKET RULE',
          text: 'Smaller merchants do not build custom protocol servers. Platforms like Shopify Storefronts, PayPal Agent Ready, and one-line JS embeds expose catalogs quickly.',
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
        <p class="c-p">Sharing a saved credit card number or password with an AI bot is dangerous. Payment networks and fintechs built temporary, single-purpose credentials that stop bots from spending past user limits.</p>
        ${renderPipelineDiagram({
          steps: [
            { title: '1. User sets limit', sub: '$50 cap + 1 store', highlight: true },
            { title: '2. Network signs', sub: 'Token / HTTP 402' },
            { title: '3. Safe settle', sub: 'Receipt + dispute log' },
          ],
          caption: 'Figure 5.1 Separating buyer permission from raw card numbers cuts fraud exposure.',
        })}
        ${renderBooktabsTable({
          captionAbove: 'Table 5.1 Live payment infrastructure built for software buyers (2025-2026)',
          headers: ['Rail', 'How it checks the bot', 'Where it runs'],
          highlightRowIndex: 3,
          rows: [
            ['Mastercard Agent Pay', 'Agent token + passkey check', 'Live with Citi, US Bank & PayPal'],
            ['Visa TAP', 'Signed RFC 9421 bot identity', 'Live in BILL B2B invoice pilot'],
            ['PayPal Agent Ready', 'Braintree fraud & buyer shield', 'PayPal & Braintree merchants'],
            ['Stripe Stablecoins', 'Single KYC + OUSD/Tempo', 'Expanded to 65 countries (Oct 2026)'],
            ['Coinbase x402', 'HTTP 402 + USDC on Base', 'Integrated with AP2 & AWS Bedrock'],
          ],
        })}
        <h3 class="c-h2">5.1 Why stablecoins fit tiny bot purchases</h3>
        <p class="c-p">Card rails carry base fees and chargeback overhead when a bot pays $0.02 for data or an API call. Revived by Coinbase in May 2025, <strong>x402</strong> handles instant sub-cent USDC payments via HTTP 402 across hundreds of millions of machine transactions.</p>
      `,
      marginNotes: [
        '<strong>Open standards govern MCP &amp; x402.</strong> MCP, Agent Skills, and x402 moved into Linux Foundation stewardship in 2026.',
        '<strong>Passkey confirmation.</strong> Mastercard Agent Pay and Visa Payment Passkeys let the buyer confirm big carts with one phone biometric tap.',
        '<strong>B2B commercial cards.</strong> BILL and Billtrust match approved supplier invoices with virtual cards before money leaves.',
        renderRuleBox({
          kicker: 'SECURITY RULE',
          text: 'Never store raw card numbers inside agent prompts or local server configs.',
        }),
      ],
      exerciseHtml: 'Check whether your payment gateway (Stripe, PayPal, Adyen, or Cashfree) supports tokenized agent wallets today.',
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 7,
      totalSlides,
      chapterNum: '6',
      titleHtml: 'Protecting stores from <span class="hl-pink">prompt traps</span> and disputes',
      leftHtml: `
        <p class="c-p">Letting bots shop opens new safety headaches. Blocking every non-human request at the firewall turns away paying shoppers, while reading unverified store text blindly exposes buyers to hidden commands.</p>
        ${renderBooktabsTable({
          captionAbove: 'Table 6.1 Key security risks and plain defenses',
          headers: ['Risk', 'What happens', 'Fix'],
          highlightRowIndex: 0,
          rows: [
            ['Hidden text traps', 'Reviews hold secret instructions', 'Treat store copy as plain data, not commands'],
            ['Price drift at pay', 'Cart price rises after approval', 'Lock price quote before asking to charge'],
            ['Firewall blocks', 'WAF serves 403 to real buyers', 'Verify signed bot headers (Visa TAP / RFC 9421)'],
            ['Runaway bot loop', 'Bot retries failed cart 50 times', 'Require retry keys + 5-second spend cutoff'],
          ],
        })}
        <p class="c-p"><strong>Catalog clarity matters first.</strong> Always list unit sizes, real shipping cost by region, tax estimates, and clear return terms in visible HTML and JSON-LD so bots calculate accurate totals upfront.</p>
      `,
      rightHtml: `
        <p class="c-p"><strong>Are bot purchases legally valid?</strong> Under US electronic contract rules (UETA and UCC), deals made by software count as binding when the buyer sets clear spending boundaries beforehand.</p>
        ${renderOutlineBox({
          kicker: '4-STEP LAUNCH PLAN FOR MERCHANTS',
          items: [
            'Audit feeds: Expose live stock, shipping fees, and return windows in plain HTML and JSON.',
            'Filter smart bots: Stop blanket-blocking OAI-SearchBot, Claude-SearchBot, and signed agents.',
            'Turn on store tools: Connect Shopify Storefronts, PayPal Agent Ready, or an MCP checkout gateway.',
            'Keep order proof: Save buyer limit hashes, retry keys, and itemized tax records for disputes.',
          ],
        })}
        ${renderRuleBox({
          kicker: 'REFUND & DISPUTE RULE',
          text: 'Store the buyer approval limit, final price quote, and shipping tracking together so chargeback reviews resolve in minutes.',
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
          captionAbove: 'Table 7.1 Six common mistakes and what works instead',
          headers: ['Mistake', 'Fix'],
          highlightRowIndex: 0,
          rows: [
            ['Blocking all bots at firewall', 'Allow signed search & buyer agents'],
            ['Forcing bots through JS popups', 'Serve raw HTML prices & clean cart APIs'],
            ['Unbounded auto-buy with no cap', 'Set $25-$100 limit + instant undo option'],
            ['Saving permanent card details', 'Use Visa TAP, Agent Pay, or x402 tokens'],
            ['Hiding shipping fees until end', 'Expose taxes & shipping fees upfront'],
            ['Ignoring duplicate order retries', 'Use idempotency retry keys on checkout'],
          ],
        })}
        <h3 class="c-h2" style="margin-top: 10px;">Final Readiness Checklist</h3>
        ${renderChecklist([
          'Every product price, stock status, and return rule appears in plain HTML.',
          'robots.txt and firewalls separate scrapers from signed buyer agents.',
          'Checkout endpoints support retry keys and locked price quotes.',
          'Payment rails run through Visa TAP, Mastercard Agent Pay, PayPal, or Stripe.',
          'Buyers see clear limits before charging and instant receipts after.',
        ])}
      `,
      rightHtml: `
        ${renderRuleBox({
          kicker: 'THE RULES, IN ONE PLACE',
          text: 'Keep product prices, stock, and shipping visible in plain code. Use spend-capped network tokens instead of raw cards. Let buyers confirm or undo big orders. Give bots clean APIs instead of modal popups.',
        })}
        <h3 class="c-h2" style="margin-top: 12px;">Verified Sources</h3>
        <div class="c-sources-list">
          <p>1. <a href="https://www.okta.com">Okta 2026 Customer Identity Trends</a> (5,200+ buyers): 6% full autonomy; 8% reorder; 7% &lt;$25; 4% &gt;$100.</p>
          <p>2. <a href="https://www.mckinsey.com">McKinsey</a> &amp; <a href="https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy26/q3/Accenture-Agentic-Commerce-FY26-Unmissable-Report.pdf">Accenture FY26</a>: $3T-$5T by 2030 ($1T US); 90% AI brand switching; 25% agent content audience.</p>
          <p>3. <a href="https://sensortower.com">Sensor Tower</a>: Amazon Rufus drove 38%-40% visits -&gt; ~66% buys (2.7x-3.5x conversion).</p>
          <p>4. <a href="https://agenticcommerce.report">The Agentic Commerce Report (Issues 39, 42, 44)</a>: OpenAI Mar 2026 pivot, Google Universal Cart, Walmart Gateway ($50/$100/$200), Amazon Alexa (400M+ accts), firmly (+18% conv, +23% AOV), Cashfree WebMCP (-40% tokens).</p>
          <p>5. <a href="https://corporate.visa.com/content/dam/VCOM/corporate/services/documents/vca-rise-of-agentic-commerce.pdf">Visa VCA</a>, Mastercard, PayPal, Stripe &amp; Coinbase: TAP + BILL pilot, Agent Pay, PayPal Agent Ready, Stripe Stablecoins (65 countries), x402.</p>
          <p>6. WebArena (<a href="https://arxiv.org">ICLR 2024</a>) &amp; VisualWebArena (ACL 2024): 14.41% GPT-4 / 16.4% GPT-4V vs 78.24% / ~89% human.</p>
        </div>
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
