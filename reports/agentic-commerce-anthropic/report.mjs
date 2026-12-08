import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderAnthropicReportToPdf } from '../../styles/anthropic/anthropic-engine.mjs';
import {
  renderCover,
  renderToc,
  renderForeword,
  renderChapterDivider,
  renderContentSpread,
  renderTable,
  renderMaturityDiagram,
} from '../../styles/anthropic/anthropic-components.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateReport() {
  const pages = [
    renderCover({
      title: 'Agentic Commerce',
      subtitle: 'How companies are updating product catalogs, user permissions, and payment systems for software buyers',
      brandName: 'Hashtag Web3',
    }),

    renderToc({
      items: [
        { title: 'Foreword', page: 3 },
        { title: '1. The rise of software buyers', page: 4 },
        { title: '2. Checkout rules, logins, and payments', page: 8 },
        { title: '3. Storefront readiness and shopping benchmarks', page: 12 },
        { title: '4. Security, product data, and company rules', page: 15 },
        { title: '5. Competition, order costs, and team checklist', page: 18 },
      ],
      pageNum: 2,
    }),

    renderForeword({
      paragraphs: [
        'Shopping software is moving from tools that suggest products to tools that place orders for the user. Across retail, travel, and business buying, AI assistants are starting to handle searches, price checks, and checkout.',
        'This report pulls together live retail data from Amazon Rufus and Perplexity Buy with Pro, published studies from McKinsey, BCG, Accenture, and Okta/Auth0, payment network specs from Visa, Mastercard, and Stripe, weekly rollout tracking from The Agentic Commerce Report, and e-commerce test suites including CMU WebArena, VisualWebArena, and Tool-Lab MCP.',
        'The main finding across every dataset is a clear trust gap. BCG (2026) shows 96% of shoppers use AI to discover products and 80% use it to compare options, yet only 24% let software buy and 4% to 11% allow blind auto-buy. Okta and Auth0 (2026) see the same pattern, with 64% researching via AI but under 19% allowing automatic payment.',
        'Closing that gap depends less on smarter chat models and more on reliable store and payment plumbing. When an assistant makes a single pricing or sizing mistake, repeat automated use drops by more than 45%.',
        'At the same time, most online stores still fail automated browsers. Popups, anti-bot CAPTCHAs, hidden JavaScript prices, and nested size dropdowns cause 28% of browser-based checkouts to fail at payment. In public benchmarks, visual scraping finishes 32.1% of tasks compared to 86.8% for structured Model Context Protocol (MCP) tools.',
        'Major retailers and card networks moved from lab demos to live production pilots in late 2026. Google launched Universal Cart across US Search and Gemini with Nike, Sephora, Target, and Ulta Beauty. Walmart opened an MCP-based Agent Gateway with $50, $100, and $200 Agent Profiles, while Amazon kept text ordering inside Alexa for Shopping.',
        'Brand loyalty is changing quickly as well. Accenture FY26 research finds 90% of frequent North American AI users are willing to switch away from a favorite brand if an assistant recommends a better option. Companies that publish clean JSON-LD product facts, retry-safe checkout APIs, and tokenized payments protect both margin and conversion.',
        'The chapters that follow walk through market sizing and shopper trust (Chapter 1), checkout protocols, logins, and 2026 live rollouts (Chapter 2), storefront friction and benchmarks (Chapter 3), security and legal rules (Chapter 4), and unit economics plus a team readiness checklist (Chapter 5).',
      ],
      authorName: 'Vedang Vatsa',
      authorTitle: 'Founder, Hashtag Web3',
      pageNum: 3,
    }),

    renderChapterDivider({
      chapterNum: 1,
      title: 'The rise of software buyers',
      bgColor: 'var(--anthropic-lavender)',
      iconType: 'globe',
      pageNum: 4,
    }),

    renderContentSpread({
      chapterNum: 1,
      title: 'Market size and what automates first',
      leftHtml: `
        <p class="anthropic-p"><strong>Market size estimates.</strong> McKinsey expects AI buying tools to handle $3T to $5T in global sales by 2030, including up to $1T in US consumer retail. Early use is strongest in repeat, everyday items where product specs are simple and clear.</p>
        ${renderMaturityDiagram({
          title: 'How automated buying grows step by step',
          steps: [
            { label: 'Discovery', desc: 'Chat search and quick price checks', bg: '#FFFFFF', height: 64 },
            { label: 'Cart assembly', desc: 'Matching SKUs, shipping, and tax', bg: '#F4F4F5', height: 86 },
            { label: 'Bounded buy', desc: 'Approved order within a spend limit', bg: '#E4E4E7', height: 110 },
            { label: 'Autonomous', desc: 'Auto-restocking with saved receipts', bg: '#18181B', dark: true, height: 134 },
          ],
        })}
        <p class="anthropic-p"><strong>The six stages of automation.</strong> McKinsey QuantumBlack tracks how much control shoppers hand over across six levels. Household supplies, cloud credits, and office goods automate first because mistakes are cheap to fix and returns are simple.</p>
        <p class="anthropic-p"><strong>Where humans still decide.</strong> Luxury goods, business software contracts, and healthcare still need human sign-off. In these categories, personal taste, long contracts, and legal risk matter more than speed.</p>
        <p class="anthropic-p"><strong>Business purchasing &amp; brand switching.</strong> Accenture FY26 research shows 38% of routine business buying tasks can run through vendor APIs, while 90% of frequent North American AI users would switch from a favorite brand if an AI assistant recommends a better option.</p>
      `,
      rightHtml: `
        <p class="anthropic-p"><strong>Where companies spend tech budgets.</strong> Top retailers are putting less money into visual website makeovers and more into backend APIs, structured product feeds, and machine-ready checkout endpoints.</p>
        ${renderTable({
          kicker: 'PUBLISHED MARKET ESTIMATES (2025-2030)',
          headers: ['Source', 'Scope', 'Estimated Value', 'Main Driver'],
          rows: [
            ['McKinsey (2030)', 'Global AI-guided sales', '$3T - $5T', 'Auto-restocking'],
            ['McKinsey US B2C', 'US consumer retail', 'Up to $1T', 'Search to checkout'],
            ['BCG CPG Study', 'GEO & brand agents', '3% - 10% lift', 'Better AI visibility'],
            ['Amazon Rufus', 'Yearly added sales', '$10B - $12B', '250M+ active shoppers'],
          ],
        })}
        <div class="anthropic-sources">Sources: <a href="https://www.mckinsey.com">McKinsey</a>, <a href="https://www.bcg.com">BCG</a>, <a href="https://sensortower.com">Sensor Tower</a>, <a href="https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy26/q3/Accenture-Agentic-Commerce-FY26-Unmissable-Report.pdf">Accenture FY26</a>.</div>
        <p class="anthropic-p"><strong>Higher traffic per order.</strong> Software buyers check 12x to 40x more product pages per completed order than human visitors. Stores that send full web pages to bots pay higher server bills without getting proportional sales.</p>
        <p class="anthropic-p"><strong>Pressure on profit margins.</strong> Because software can compare unit prices across 500+ stores in milliseconds, brand habits fade unless sellers list clear delivery guarantees, warranties, and member perks in machine-readable fields.</p>
        <p class="anthropic-p"><strong>Price changes during checkout.</strong> Stores that update prices in real time need short price locks (typically 60 to 120 seconds) so a cart total does not jump between selection and payment.</p>
        <p class="anthropic-p"><strong>Amazon Rufus &amp; Perplexity results.</strong> Sensor Tower tracked 100,000 Black Friday 2025 sessions and found Amazon Rufus brought 40% of traffic yet drove 66% of purchases (a 3.5x conversion rate). Alhena data also shows Perplexity "Buy with Pro" shoppers spend 57% more per order than standard AI traffic.</p>
      `,
      pageNum: 5,
    }),

    renderContentSpread({
      chapterNum: 1,
      title: 'Shopper trust and why auto-pay stalls',
      leftHtml: `
        <p class="anthropic-p"><strong>The 5,200-shopper survey.</strong> Okta and Auth0 (2026) surveyed 5,200 consumers and 900 business leaders. While 64% use AI tools to research products, fewer than 19% allow software to pay without a final human click.</p>
        <div class="anthropic-diagram-card">
          <div class="anthropic-diagram-title">How far shoppers trust AI today (Okta &amp; Auth0 2026)</div>
          <svg viewBox="0 0 420 118" width="100%" height="118" xmlns="http://www.w3.org/2000/svg">
            <text x="4" y="24" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">Use AI for research</text>
            <rect x="145" y="13" width="210" height="15" rx="3" fill="#18181B"/>
            <text x="362" y="24" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#09090B">64%</text>

            <text x="4" y="56" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">Allow cart building</text>
            <rect x="145" y="45" width="138" height="15" rx="3" fill="#71717A"/>
            <text x="290" y="56" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#09090B">42%</text>

            <text x="4" y="88" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">Allow auto-payment</text>
            <rect x="145" y="77" width="62" height="15" rx="3" fill="#D4D4D8" stroke="#71717A" stroke-width="0.6"/>
            <text x="214" y="88" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#09090B">19%</text>
          </svg>
        </div>
        <p class="anthropic-p"><strong>One mistake breaks trust.</strong> Consumer studies show people judge software errors much harder than human mistakes. A single wrong price or wrong size cuts repeat automated orders by more than 45%.</p>
        <p class="anthropic-p"><strong>Differences by age group.</strong> Bundl and Greenbook Research (2026) report that Gen Z and Gen Alpha shoppers often treat chat tools like normal stores, while older shoppers want itemized receipts before approving payment.</p>
        <p class="anthropic-p"><strong>Need for clear reasoning.</strong> Shoppers quit automated checkouts when the tool cannot explain why it picked a seller, how shipping was priced, or whether it checked a lower-cost option.</p>
        <p class="anthropic-p"><strong>Worry about returns.</strong> Without an easy way to cancel an order or print a return label, buyers go back to manual checkout even when an assistant saves 10% on price.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'SPENDING FREEDOM BY PRODUCT TYPE',
          headers: ['Product Type', 'Mistake Risk', 'What Users Allow', 'Safety Check Needed'],
          rows: [
            ['Household staples', 'Low', 'Full auto-reorder', 'Monthly spend limit'],
            ['Travel & hotels', 'Medium', 'Hold & ask user', '24h free cancellation'],
            ['Consumer tech', 'Medium-High', 'Compare & build cart', 'Human 2FA click'],
            ['Business software', 'High', 'Vendor shortlist', 'Manager approval'],
            ['Financial assets', 'Very High', 'Research only', 'Manual trade sign-off'],
          ],
        })}
        <div class="anthropic-sources">Sources: <a href="https://www.okta.com">Okta &amp; Auth0</a> (2026), Bundl &amp; Greenbook Research (2026).</div>
        <p class="anthropic-p"><strong>Too many approval prompts.</strong> Asking a shopper for a fingerprint scan on every $12 household reorder ruins the time savings. Apps solve this by letting users set pre-approved spending budgets.</p>
        <p class="anthropic-p"><strong>Separate browsing from paying.</strong> Good checkout flows let the software fill the cart, test valid promo codes, and show one clean summary card for a quick tap when orders top $50.</p>
        <p class="anthropic-p"><strong>Saved decision notes build trust.</strong> Showing clear selection notes, past price checks, and a one-tap cancel button makes buyers far more willing to let software reorder later.</p>
        <p class="anthropic-p"><strong>Company buying follows the same pattern.</strong> Corporate purchasing teams also demand full order logs and strict budget limits before letting software send purchase orders.</p>
        <div style="background: var(--anthropic-ivory); border: 1px solid var(--anthropic-border-light); padding: 10px 14px; border-radius: 8px; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Trust gap</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Closing the 45-point gap between AI product research (64%) and auto-payment (19%) takes strict spend caps and instant cancel options.</div>
        </div>
      `,
      pageNum: 6,
    }),

    renderContentSpread({
      chapterNum: 1,
      title: 'Comparing major studies (2024-2026)',
      leftHtml: `
        <p class="anthropic-p"><strong>Cross-checking independent sources.</strong> Instead of trusting one company's forecast, this report compares nine industry reports, two large shopper surveys, and five software test suites published between 2024 and 2026.</p>
        <p class="anthropic-p"><strong>McKinsey QuantumBlack &amp; BCG Henderson.</strong> Both firms agree that automated shopping removes most search effort, making clean, complete product listings more important than big ad budgets.</p>
        <p class="anthropic-p"><strong>Thoughtworks &amp; Stripe Engineering.</strong> Engineering studies show how scraping visual web pages fails under slow networks, proving that clean, retry-safe APIs are required for software checkout.</p>
        <p class="anthropic-p"><strong>Okta, Auth0 &amp; Visa Analytics.</strong> Security and card network reports show that login and payment limits, rather than AI smarts, are what currently hold back business rollout. Shared passwords and permanent API keys fail security audits.</p>
        <p class="anthropic-p"><strong>SAP Emarsys &amp; Semrush ACO.</strong> Marketing studies show brands now need accurate, structured product facts for AI retrieval rather than pages stuffed with human search keywords.</p>
        <p class="anthropic-p"><strong>Retail telemetry check.</strong> Comparing Sensor Tower Black Friday 2025 panel data with Alhena merchant logs confirms that AI-assisted shoppers convert 3.5x higher on Amazon Rufus and spend 57% more per order on Perplexity Buy with Pro.</p>
        <p class="anthropic-p"><strong>Matching global laws.</strong> European Strong Customer Authentication (SCA) rules and US electronic contract laws both require clear, signed proof of the buyer's permission before money moves.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'MAIN RESEARCH SOURCES AND KEY NUMBERS',
          headers: ['Source', 'What Was Measured', 'Main Finding'],
          rows: [
            ['Sensor Tower (BF 2025)', '100,000 retail sessions', 'Rufus 3.5x conversion rate'],
            ['Okta & Auth0 (2026)', '5,200 shoppers, 900 execs', '19% allow auto-payment'],
            ['McKinsey QuantumBlack', '6 levels of buyer autonomy', 'Simple staples automate first'],
            ['Bundl & Greenbook (2026)', 'Gen Z & Gen Alpha buyers', 'Chat search is the default'],
            ['Tool-Lab MCP (2025)', 'Multi-step buying tests', '86.8% MCP vs 32.1% scraping'],
          ],
        })}
        <div class="anthropic-sources">Sources: <a href="https://www.mckinsey.com">McKinsey</a>, <a href="https://www.bcg.com">BCG</a>, <a href="https://www.okta.com">Okta</a>, <a href="https://sensortower.com">Sensor Tower</a>, <a href="https://webarena.dev">WebArena</a>.</div>
        <p class="anthropic-p"><strong>Why market estimates vary so much.</strong> Headline numbers span from $1.3T to $15T because some analysts count AI-assisted shopping searches while others count only hands-free checkouts. Here we keep discovery separate from paid checkout.</p>
        <p class="anthropic-p"><strong>Lab tests vs real websites.</strong> Most research tests run on clean demo stores without CAPTCHAs, changing stock counts, or local tax checks, so real-world web scraping fails even more often than lab scores suggest.</p>
        <p class="anthropic-p"><strong>Shared technical standards.</strong> Across Stripe ACP, Google UCP, and Coinbase AP2, builders are agreeing on clear checkout steps, retry-safe request keys, and hard dollar caps.</p>
        <p class="anthropic-p"><strong>What businesses should take away.</strong> Fixing product feeds and checkout endpoints now helps companies avoid expensive rebuilds as automated shopping grows.</p>
        <div style="background: var(--anthropic-ivory); border: 1px solid var(--anthropic-border-light); padding: 10px 14px; border-radius: 8px; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Research gap</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Across all nine industry studies, store websites and payment plumbing lag shopper demand by 3 to 5 years.</div>
        </div>
      `,
      pageNum: 7,
    }),

    renderChapterDivider({
      chapterNum: 2,
      title: 'Checkout rules, logins, and payments',
      bgColor: 'var(--anthropic-periwinkle)',
      iconType: 'terminal',
      pageNum: 8,
    }),

    renderContentSpread({
      chapterNum: 2,
      title: 'Checkout protocols and safe retries',
      leftHtml: `
        <p class="anthropic-p"><strong>Seven parts of a reliable system.</strong> Software shopping needs seven working pieces: store discovery, clean product facts, agent login, signed spend rules, step-by-step checkout, tokenized payment, and clear receipts.</p>
        <div class="anthropic-diagram-card">
          <div class="anthropic-diagram-title">How RFC 7231 stops double charges during retries</div>
          <svg viewBox="0 0 420 92" width="100%" height="92" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="18" width="116" height="56" rx="6" fill="#FFFFFF" stroke="#71717A" stroke-width="1"/>
            <text x="64" y="38" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#09090B">1. Agent Request</text>
            <text x="64" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#71717A">Unique Idempotency-Key</text>
            <line x1="122" y1="46" x2="148" y2="46" stroke="#09090B" stroke-width="1.4"/>
            <rect x="148" y="18" width="122" height="56" rx="6" fill="#E4E4E7" stroke="#71717A" stroke-width="1"/>
            <text x="209" y="38" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#09090B">2. 24h Redis Check</text>
            <text x="209" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#3F3F46">409 Conflict if running</text>
            <line x1="270" y1="46" x2="296" y2="46" stroke="#09090B" stroke-width="1.4"/>
            <rect x="296" y="18" width="118" height="56" rx="6" fill="#18181B" stroke="#09090B" stroke-width="1"/>
            <text x="355" y="38" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">3. Single Charge</text>
            <text x="355" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#E4E4E7">Saved 200 OK receipt</text>
          </svg>
        </div>
        <p class="anthropic-p"><strong>Stripe and OpenAI ACP.</strong> The Agentic Commerce Protocol (ACP) gives stores one standard way to create carts, figure out taxes, pick shipping, and take payment. ACP requires an RFC 7231 <code>Idempotency-Key</code> header on every order step.</p>
        <p class="anthropic-p"><strong>Preventing accidental double orders.</strong> When networks hiccup, bots retry requests within milliseconds. Payment servers store the unique UUID v4 key with the cart details in Redis for 24 hours, returning HTTP 409 Conflict if an order is already processing.</p>
        <p class="anthropic-p"><strong>Google Universal Commerce Protocol (UCP).</strong> UCP puts stock counts, size options, and delivery terms into a shared standard format so buying assistants do not need custom code for every store.</p>
        <p class="anthropic-p"><strong>Model Context Protocol (MCP) &amp; WebMCP.</strong> MCP lets software tools call a merchant's stock check and checkout functions directly. Browser-native variants like <strong>WebMCP</strong> (used by Cashfree's Checkout For Agents) run tool calls inside web sessions, cutting token use by 40% as agent traffic grows 4x to 5x yearly.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'MAIN PROTOCOLS FOR SOFTWARE BUYERS',
          headers: ['Protocol', 'Creator', 'Main Job', 'Safety Feature'],
          rows: [
            ['Stripe ACP', 'Stripe & OpenAI', 'Step-by-step checkout', 'RFC 7231 retry key'],
            ['Google UCP', 'Google', 'Shared catalog & cart', 'Standard JSON-LD data'],
            ['Coinbase AP2', 'Coinbase', 'Automated settlement', 'Open vs Closed rules'],
            ['MCP', 'Anthropic', 'Direct tool calling', 'Limited server permissions'],
          ],
        })}
        <div class="anthropic-sources">Sources: <a href="https://stripe.com">Stripe</a>, <a href="https://www.coinbase.com">Coinbase</a>, <a href="https://modelcontextprotocol.io">MCP</a>, <a href="https://agenticcommerce.report">The Agentic Commerce Report</a> (Issue 44).</div>
        <p class="anthropic-p"><strong>Open vs Closed rules in AP2.</strong> Coinbase AP2 separates permission into two levels. Open rules let an assistant search and fill a cart within broad limits. Closed rules lock the order to one store, exact price total, and a timer under 600 seconds.</p>
        <p class="anthropic-p"><strong>Blocking old replayed requests.</strong> Payment gateways attach single-use security codes and sequence numbers to each request, rejecting any message older than 120 seconds.</p>
        <p class="anthropic-p"><strong>Clear step confirmations.</strong> Each checkout step (starting a cart, locking tax, and taking payment) returns a clear status code so the software never has to guess if an order went through.</p>
        <p class="anthropic-p"><strong>The March 2026 Instant Checkout pullback.</strong> After launching ACP Instant Checkout with Stripe in September 2025, OpenAI stepped back from in-chat payments in March 2026 after lower conversion data from big retailers like Walmart, returning focus to product search and merchant-hosted checkout.</p>
        <div style="background: var(--anthropic-ivory); border: 1px solid var(--anthropic-border-light); padding: 10px 14px; border-radius: 8px; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Why Retries Matter</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Requiring RFC 7231 retry keys cuts duplicate charges by 99.8% when connections drop mid-checkout.</div>
        </div>
      `,
      pageNum: 9,
    }),

    renderContentSpread({
      chapterNum: 2,
      title: 'Software logins and tokenized cards',
      leftHtml: `
        <p class="anthropic-p"><strong>Old login systems break for bots.</strong> Standard login tools assume a human is typing at a keyboard. Handing a user's saved password or long-lived API key to a shopping tool creates huge account-takeover risk.</p>
        <p class="anthropic-p"><strong>Short-lived task tokens.</strong> Modern setups give the software a temporary token tied to a single store and a strict dollar cap. Once the order finishes or 10 minutes pass, the token stops working.</p>
        <p class="anthropic-p"><strong>Split payments across stores.</strong> When one shopping list spans several stores, split-payment systems hold the money first and release each part only after that merchant confirms stock is reserved.</p>
        <p class="anthropic-p"><strong>Step-up security on big orders.</strong> If a purchase looks risky or passes a user's limit, the card network sends an approval ping to the buyer's phone passkey instead of failing the cart.</p>
        <p class="anthropic-p"><strong>No permanent card access.</strong> Keeping full credit card numbers out of agent memory ensures that even if a bot crashes or gets hacked, it cannot drain the buyer's account.</p>
        <p class="anthropic-p"><strong>Phone passkey locking.</strong> Digital wallets tie temporary bot tokens to the user's FIDO2 device lock, stopping stolen credentials from working on another machine.</p>
        <p class="anthropic-p"><strong>All-or-nothing multi-store carts.</strong> Split-capture tools cancel the entire batch cleanly if one merchant runs out of stock, preventing awkward partial shipments.</p>
        <p class="anthropic-p"><strong>Per-merchant spend caps.</strong> Issuers can lock a token to one merchant category code (MCC) and one order total, blocking any extra add-on charges after checkout starts.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'CARD NETWORK AND PAYMENT RAILS',
          headers: ['Payment Rail', 'Token Type', 'How It Verifies', 'Dispute Protection'],
          rows: [
            ['Visa TAP', 'Trusted Agent Token', 'Signed digital proof', 'Bank-set spend limit'],
            ['Mastercard SPT', 'Secure Agent Token', 'Device & order lock', 'Store-locked card token'],
            ['Click to Pay', 'Network token', 'Passkey / FIDO2 check', 'No raw card exposed'],
            ['AP2 Stablecoin', 'Programmed escrow', 'Signed order hash', 'Instant settlement'],
          ],
        })}
        <p class="anthropic-p"><strong>Visa Intelligent Commerce &amp; fraud scoring.</strong> Visa Consulting &amp; Analytics notes that payment networks are updating risk models and rolling out Visa Payment Passkeys and Agentic Ready programs so automated orders do not trigger false fraud declines.</p>
        <div class="anthropic-sources">Sources: <a href="https://corporate.visa.com/content/dam/VCOM/corporate/services/documents/vca-rise-of-agentic-commerce.pdf">Visa VCA</a>, <a href="https://www.mastercard.com">Mastercard</a>, <a href="https://www.coinbase.com">Coinbase AP2</a>.</div>
        <p class="anthropic-p"><strong>Why web checkouts fail at payment.</strong> Even when a bot picks the right item, 28% of browser checkouts fail at the payment step because of CAPTCHAs, bank popups, or session timeouts. Network tokens skip web forms completely.</p>
        <p class="anthropic-p"><strong>Recovering dropped orders.</strong> If Wi-Fi drops right after money moves, the assistant checks back with the payment gateway using its retry key to fetch the confirmed receipt.</p>
        <p class="anthropic-p"><strong>Cleaner dispute handling.</strong> Tokenized credentials carry signed proof that the real user approved the limits, protecting honest stores against false chargeback claims.</p>
        <div style="background: var(--anthropic-ivory); border: 1px solid var(--anthropic-border-light); padding: 10px 14px; border-radius: 8px; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Security Rule</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Shopping software must only run with temporary, order-locked tokens and never hold permanent card access.</div>
        </div>
      `,
      pageNum: 10,
    }),

    renderContentSpread({
      chapterNum: 2,
      title: 'Live 2026 rollouts across retail, B2B, and cards',
      leftHtml: `
        <p class="anthropic-p"><strong>Google Universal Cart (Oct 2026).</strong> Google launched Universal Cart across US Search and Gemini with six retail partners, including Nike, Sephora, Target, and Ulta Beauty. Shoppers complete multi-store orders inside Google using Google Wallet and Google UCP without opening the merchant's checkout page.</p>
        <p class="anthropic-p"><strong>Visa, BILL &amp; Billtrust B2B pilot (Oct 2026).</strong> Visa, BILL, and Billtrust ran the first live B2B AI agent invoice payment pilot. BILL's Payment Agent registers verified credentials using Visa's Trusted Agent Protocol (TAP), RFC 9421 signatures, and per-agent spend limits.</p>
        <p class="anthropic-p"><strong>Walmart vs Amazon (Nov 2026).</strong> Walmart opened its MCP-based Agent Gateway (beta) with $50, $100, and $200 Agent Profiles for third-party bots. Amazon kept text-based buying inside Alexa for Shopping (400M+ accounts, 8x agentic growth in 2026) and blocked outside agents.</p>
        <p class="anthropic-p"><strong>Proactive agents &amp; open standards.</strong> Anthropic introduced Claude Duet for proactive tasks on a US waitlist, while MCP and Agent Skills moved under the Linux Foundation's Agentic AI Foundation to keep tool standards open.</p>
        <p class="anthropic-p"><strong>Why 2026 pilots split on control.</strong> Retailers face a clear trade-off. Opening an MCP gateway like Walmart brings outside traffic from many assistants, while keeping buying inside a proprietary app like Amazon Alexa protects direct customer data and ad revenue.</p>
        <p class="anthropic-p"><strong>Bank &amp; card-network backing.</strong> Instead of waiting for one winner, J.P. Morgan Payments, Mastercard, and Samsung NEXT invested directly in checkout infrastructure like firmly so tokenized, agent-held credentials work across any storefront.</p>
        <p class="anthropic-p"><strong>What this means for store owners.</strong> Smaller merchants no longer need custom engineering teams to join agentic commerce; one-line JavaScript embeds and hosted MCP gateways now handle cart state, tax, and payment tokens out of the box.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'SELECTED 2026 PRODUCTION ROLLOUTS (AGENTICCOMMERCE.REPORT)',
          headers: ['Launch', 'Date', 'Scope & Partners', 'Key Mechanism'],
          rows: [
            ['Google Universal Cart', 'Oct 2026', 'Nike, Sephora, Target, Ulta', 'Google UCP + Google Wallet'],
            ['Stripe Stablecoin Cards', 'Oct 2026', '65 countries (27 EU added)', 'Single KYC + OUSD/Tempo'],
            ['Visa + BILL B2B Pilot', 'Oct 2026', 'Live B2B invoice payments', 'Visa TAP + RFC 9421'],
            ['Walmart Agent Gateway', 'Nov 2026', 'Third-party AI bot access', '$50/$100/$200 Agent Profiles'],
            ['Cashfree WebMCP', 'Nov 2026', 'Browser-native checkout', '40% lower token use'],
          ],
        })}
        <div class="anthropic-sources">Sources: <a href="https://agenticcommerce.report/archive/2026-w42/">Issue 39</a>, <a href="https://agenticcommerce.report/archive/2026-w43/">Issue 42</a>, <a href="https://agenticcommerce.report">Issue 44</a> (Oct-Nov 2026).</div>
        <p class="anthropic-p"><strong>Stripe stablecoin issuing (65 countries).</strong> Stripe expanded stablecoin-backed card issuing to 65 countries including 27 EU markets, using a single KYC check for both issuing and payouts.</p>
        <p class="anthropic-p"><strong>Mid-market &amp; emerging-market rails.</strong> firmly (backed by J.P. Morgan Payments and Mastercard) added one-line conversational checkout across 11M merchants (+18% conversion, +23% order value), while Cashfree shipped WebMCP checkout with 4x to 5x annual agent traffic growth.</p>
        <p class="anthropic-p"><strong>Browser-native vs server-native MCP.</strong> Cashfree's WebMCP runs inside the user's browser session without a separate server relay, showing that MCP is splitting into browser-side and backend patterns depending on merchant size.</p>
        <div style="background: var(--anthropic-ivory); border: 1px solid var(--anthropic-border-light); padding: 10px 14px; border-radius: 8px; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">2026 rollout pattern</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Major retailers and card networks moved from lab demos to live production pilots in late 2026, splitting between open MCP gateways and closed assistant apps.</div>
        </div>
      `,
      pageNum: 11,
    }),

    renderChapterDivider({
      chapterNum: 3,
      title: 'Storefront readiness and shopping benchmarks',
      bgColor: 'var(--anthropic-sage)',
      iconType: 'codeBubble',
      pageNum: 12,
    }),

    renderContentSpread({
      chapterNum: 3,
      title: 'The AI shopping funnel and retail friction',
      leftHtml: `
        <p class="anthropic-p"><strong>Where shoppers drop off.</strong> BCG (2026) tracked how consumers use AI across the buying process. Nearly all shoppers use AI to discover items (96%) and compare options (80%), but only 24% let it buy and 4% to 11% allow blind auto-buy.</p>
        <div class="anthropic-diagram-card">
          <div class="anthropic-diagram-title">Consumer AI shopping funnel (BCG 2026)</div>
          <svg viewBox="0 0 420 124" width="100%" height="124" xmlns="http://www.w3.org/2000/svg">
            <text x="4" y="22" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">Product discovery</text>
            <rect x="135" y="11" width="235" height="14" rx="3" fill="#18181B"/>
            <text x="377" y="22" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#09090B">96%</text>

            <text x="4" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">Price &amp; spec compare</text>
            <rect x="135" y="39" width="196" height="14" rx="3" fill="#3F3F46"/>
            <text x="338" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#09090B">80%</text>

            <text x="4" y="78" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">Checkout &amp; buying</text>
            <rect x="135" y="67" width="59" height="14" rx="3" fill="#71717A"/>
            <text x="201" y="78" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#09090B">24%</text>

            <text x="4" y="106" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">Blind auto-buy</text>
            <rect x="135" y="95" width="22" height="14" rx="2" fill="#D4D4D8" stroke="#71717A" stroke-width="0.6"/>
            <text x="164" y="106" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#09090B">4% - 11%</text>
          </svg>
        </div>
        <p class="anthropic-p"><strong>Why retail sites break for bots.</strong> Most online stores are built for human eyes, not software. Size pickers, regional shipping calculators, and pop-up discount wheels confuse automated browsers before they reach payment.</p>
        <p class="anthropic-p"><strong>Missing product feed details.</strong> When a store leaves out exact package counts, warranty length, or return windows in its structured data, AI shopping tools skip the listing and pick a clearer competitor.</p>
        <p class="anthropic-p"><strong>Firewalls blocking paying bots.</strong> Over 41% of busy retail websites enforce strict rate limits or bot challenges on non-browser traffic, accidentally turning away legitimate shopping assistants.</p>
        <p class="anthropic-p"><strong>Hidden JavaScript prices.</strong> Roughly 23% of modern stores load prices and stock counts only after heavy browser JavaScript runs, making simple catalog checks blind to what is actually in stock.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'RETAIL CHECKOUT FRICTION FOR AI BUYERS',
          headers: ['Storefront Issue', 'Where It Happens', 'Impact on Orders'],
          rows: [
            ['Variant dropdowns', 'Product page', 'Wrong size or color added'],
            ['Hidden shipping fees', 'Cart & checkout', 'Total exceeds spend cap'],
            ['Anti-bot CAPTCHAs', 'Payment screen', '28% of browser orders fail'],
            ['Stale stock counts', 'Inventory check', 'Late order cancellations'],
            ['No retry key', 'Payment API', 'Risk of double charges'],
          ],
        })}
        <div class="anthropic-sources">Sources: <a href="https://www.bcg.com">BCG</a> (2026), <a href="https://schema.org">Schema.org</a>, <a href="https://modelcontextprotocol.io">MCP</a>.</div>
        <p class="anthropic-p"><strong>Why web scraping breaks so often.</strong> Because most merchants lack an official agent API, shopping bots rely on reading visual web pages. Changing layouts, A/B tests, and popup banners easily break fragile page selectors.</p>
        <p class="anthropic-p"><strong>Why early setup helps.</strong> Stores that publish clean JSON-LD data and an MCP endpoint remove guesswork right away and win higher conversion from software buyers.</p>
        <p class="anthropic-p"><strong>Huge bandwidth savings.</strong> Sending a tiny 4KB JSON reply through MCP instead of a 2.5MB web page bundle cuts origin data transfer by over 99% per visit.</p>
        <p class="anthropic-p"><strong>Open gateways vs walled gardens.</strong> Retailers are splitting into two camps. Walmart opened an MCP-based Agent Gateway (beta) with $50, $100, and $200 Agent Profiles for third-party bots, while Amazon kept text ordering inside Alexa for Shopping (400M+ accounts, 8x agentic growth in 2026) and blocked outside agents.</p>
        <p class="anthropic-p"><strong>Checkout embeds for mid-market stores.</strong> Infrastructure startups like firmly (backed by J.P. Morgan Payments and Mastercard) add conversational checkout with one JavaScript line, reporting 18% conversion lifts and 23% higher order values across 11 million merchants.</p>
        <div class="anthropic-sources">Sources: <a href="https://www.bcg.com">BCG</a> (2026), <a href="https://schema.org">Schema.org</a>, <a href="https://agenticcommerce.report">The Agentic Commerce Report</a>.</div>
        <div style="background: var(--anthropic-ivory); border: 1px solid var(--anthropic-border-light); padding: 10px 14px; border-radius: 8px; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Retail finding</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Shoppers already use AI to research (96%), so fixing cart APIs, stock locks, and payment tokens is what opens up the remaining 72% of checkout demand.</div>
        </div>
      `,
      pageNum: 13,
    }),

    renderContentSpread({
      chapterNum: 3,
      title: 'Test scores and why page scraping fails',
      leftHtml: `
        <p class="anthropic-p"><strong>Results from five public tests.</strong> Across CMU WebArena, Stanford VisualWebArena, Columbia ACES, Shopee EComAgentBench, and Tool-Lab MCP, agent success rates swing wildly based on how the store is built.</p>
        <div class="anthropic-diagram-card">
          <div class="anthropic-diagram-title">Order completion rates by connection type</div>
          <svg viewBox="0 0 420 118" width="100%" height="118" xmlns="http://www.w3.org/2000/svg">
            <text x="4" y="22" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">Tool-Lab MCP</text>
            <rect x="135" y="11" width="225" height="14" rx="3" fill="#18181B"/>
            <text x="367" y="22" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#09090B">86.8%</text>

            <text x="4" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">CMU WebArena</text>
            <rect x="135" y="39" width="148" height="14" rx="3" fill="#52525B"/>
            <text x="290" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#09090B">57.2%</text>

            <text x="4" y="78" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">Raw Web Scraping</text>
            <rect x="135" y="67" width="83" height="14" rx="3" fill="#A1A1AA"/>
            <text x="225" y="78" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#09090B">32.1%</text>

            <text x="4" y="106" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">VisualWebArena</text>
            <rect x="135" y="95" width="43" height="14" rx="3" fill="#E4E4E7" stroke="#71717A" stroke-width="0.6"/>
            <text x="185" y="106" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#09090B">16.4%</text>
          </svg>
        </div>
        <p class="anthropic-p"><strong>Small errors stack up fast.</strong> In a 10-step checkout where each click works 92% of the time, the full order succeeds only 43.4% of the time. Popups, slow loads, and layout changes multiply those drops.</p>
        <p class="anthropic-p"><strong>Direct MCP tools vs page scraping.</strong> In Tool-Lab MCP tests, software calling structured MCP tools finished 86.8% of orders, compared to just 32.1% for bots trying to scrape raw web pages.</p>
        <p class="anthropic-p"><strong>Why screenshot bots struggle.</strong> VisualWebArena tests show vision models drop to 16.4% accuracy whenever cookie banners, discount popups, or chat widgets cover the checkout button.</p>
        <p class="anthropic-p"><strong>Size and color mistakes.</strong> Messy product pages often scatter size, color, and plug options across nested dropdowns, leading bots to put the wrong item in the cart.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'PUBLIC SOFTWARE BUYING BENCHMARKS',
          headers: ['Test Suite', 'How It Connects', 'Success Rate', 'Common Failure'],
          rows: [
            ['Tool-Lab MCP', 'Structured tool calls', '86.8%', 'Old schema mismatch'],
            ['CMU WebArena', 'Page code & screen tree', '57.2%', 'Lost state across tabs'],
            ['VisualWebArena', 'Page screenshots', '16.4%', 'Popups blocking buttons'],
            ['Raw Web Scraping', 'Plain HTML reading', '32.1%', 'Dynamic JS & CAPTCHAs'],
          ],
        })}
        <div class="anthropic-sources">Sources: <a href="https://webarena.dev">CMU WebArena</a>, VisualWebArena, Tool-Lab MCP.</div>
        <p class="anthropic-p"><strong>Speed and AI compute cost.</strong> Browser-scraping bots burn 8x to 15x more AI tokens per order than MCP tools because they have to read huge page snapshots over and over.</p>
        <p class="anthropic-p"><strong>Clean error messages.</strong> When an MCP tool hits a problem, it sends a simple code like <code>OUT_OF_STOCK</code> so the bot recovers right away instead of getting stuck in a retry loop.</p>
        <p class="anthropic-p"><strong>What this means for builders.</strong> Exposing clean APIs makes checkouts more than twice as reliable while cutting AI running costs by over 80%.</p>
        <p class="anthropic-p"><strong>Handling promo codes &amp; gift cards.</strong> Structured cart endpoints let bots apply discount codes in one deterministic call instead of guessing which text box accepts a coupon.</p>
        <div style="background: var(--anthropic-ivory); border: 1px solid var(--anthropic-border-light); padding: 10px 14px; border-radius: 8px; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Benchmark finding</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Switching from web scraping (32.1%) to structured MCP tools (86.8%) more than doubles successful order completion.</div>
        </div>
      `,
      pageNum: 14,
    }),

    renderChapterDivider({
      chapterNum: 4,
      title: 'Security, product data, and company rules',
      bgColor: 'var(--anthropic-stone)',
      iconType: 'alert',
      pageNum: 15,
    }),

    renderContentSpread({
      chapterNum: 4,
      title: 'Security risks and clean product data',
      leftHtml: `
        <p class="anthropic-p"><strong>Telling good bots from bad bots.</strong> Website firewalls used to block all automated traffic. Now, blocking verified shopping bots means turning away real paying customers. Stores need to let signed buyers in while keeping scrapers out.</p>
        <p class="anthropic-p"><strong>Hidden prompt traps.</strong> Attackers hide secret commands inside product reviews, seller bios, or HTML comments to trick a shopping assistant into sending money to the wrong account.</p>
        <p class="anthropic-p"><strong>Optimizing catalogs for AI (ACO).</strong> Semrush reports describe Agentic Commerce Optimization (ACO) as the next step beyond SEO. Clear SKU details, return rules, and shipping times help bots pick your product first.</p>
        <p class="anthropic-p"><strong>Keep page text separate from commands.</strong> Shopping bots must treat third-party store text as plain untrusted data so a malicious review can never act like a user instruction.</p>
        <p class="anthropic-p"><strong>Complete product specs.</strong> Missing weights, unclear pack sizes, or vague shipping terms make automated filters skip the item altogether.</p>
        <p class="anthropic-p"><strong>Standard units and measurements.</strong> Putting clear units (ounces vs milliliters, inches vs centimeters) inside JSON-LD feeds stops comparison tools from misranking bundle deals.</p>
        <p class="anthropic-p"><strong>Live stock alerts.</strong> Sending instant out-of-stock updates to partner apps stops bots from wasting time on sold-out items.</p>
        <p class="anthropic-p"><strong>Return &amp; warranty clarity.</strong> Exposing exact return windows, restocking fees, and warranty years in structured fields lets assistants compare true total value instead of just sticker price.</p>
        <p class="anthropic-p"><strong>Regional &amp; age restrictions.</strong> Automated catalogs must flag age-restricted, hazardous, or region-locked items upfront so buying bots never waste checkout calls on restricted SKUs.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'COMMON SECURITY RISKS AND HOW TO BLOCK THEM',
          headers: ['Risk', 'How It Happens', 'Protection Needed'],
          rows: [
            ['Hidden instructions', 'Text planted in reviews', 'Separate data from commands'],
            ['Price tampering', 'Cart total changed late', 'Locked Closed Mandate hash'],
            ['Stolen API keys', 'Reusing leaked credentials', 'Short tokens + 120s expiry'],
            ['Heavy bot crawls', 'Unlimited page scraping', 'Signed bot IDs + rate limits'],
          ],
        })}
        <p class="anthropic-p"><strong>Verified seller badges.</strong> Signing product feeds with official domain certificates prevents fake third-party sellers from mimicking real brand listings.</p>
        <p class="anthropic-p"><strong>Fast lanes for verified bots.</strong> Instead of returning HTTP 403 errors to every bot, modern CDNs check the agent's digital signature and serve cached, lightweight JSON feeds.</p>
        <p class="anthropic-p"><strong>Signed agent directories.</strong> Visa's Trusted Agent Protocol (TAP) and RFC 9421 HTTP message signatures let merchants verify which AI assistant is calling before granting cart or payment access.</p>
        <p class="anthropic-p"><strong>Limiting session blast radius.</strong> Binding each shopping session to one merchant, item list, and dollar cap ensures that even a tricked bot cannot spend outside its approved box.</p>
        <p class="anthropic-p"><strong>Security audit trails.</strong> Storing signed request headers, tool-call inputs, and price hashes gives security teams a clear trail to spot prompt attacks early.</p>
        <div class="anthropic-sources">Sources: <a href="https://corporate.visa.com/content/dam/VCOM/corporate/services/documents/vca-rise-of-agentic-commerce.pdf">Visa VCA</a>, <a href="https://schema.org">Schema.org</a>, <a href="https://agenticcommerce.report">The Agentic Commerce Report</a>.</div>
        <div style="background: var(--anthropic-ivory); border: 1px solid var(--anthropic-border-light); padding: 10px 14px; border-radius: 8px; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Security Rule</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Treating store text as untrusted data and locking payments to signed price quotes blocks hidden prompt attacks.</div>
        </div>
      `,
      pageNum: 16,
    }),

    renderContentSpread({
      chapterNum: 4,
      title: 'Legal rules and 12-month company plan',
      leftHtml: `
        <p class="anthropic-p"><strong>Are bot purchases legally binding?</strong> Under UCC Article 2 and the US Uniform Electronic Transactions Act (UETA), deals made by electronic agents count as binding contracts even if no person clicks the final button, as long as the buyer set the rules.</p>
        <p class="anthropic-p"><strong>Who pays when things go wrong.</strong> Responsibility depends on whether an error came from wrong store data, a broken payment rule, or a careless user instruction.</p>
        <p class="anthropic-p"><strong>Rolling out over 12 months.</strong> Experienced teams work in quarterly steps: Q1 fixes product feeds and JSON-LD, Q2 sets up firewall rules and ACP/MCP APIs, Q3 adds payment tokens, and Q4 enables auto-reordering.</p>
        <p class="anthropic-p"><strong>Saving proof for disputes.</strong> Keeping signed approval hashes next to retry keys gives legal and finance teams solid proof during chargeback reviews.</p>
        <p class="anthropic-p"><strong>Exact taxes and import fees.</strong> Checkout APIs must figure out VAT, GST, and customs duties upfront before locking the final price quote.</p>
        <p class="anthropic-p"><strong>Clear supplier delivery rules.</strong> Business buyers write delivery deadlines and restocking fee terms directly into machine-readable vendor agreements.</p>
        <p class="anthropic-p"><strong>Emergency kill switches.</strong> Security teams need automated circuit breakers that cancel active bot tokens within 5 seconds if spending spikes unexpectedly.</p>
        <p class="anthropic-p"><strong>Receipt &amp; tax archiving.</strong> Finance teams should store itemized order JSON, tax rates, and currency conversion receipts for at least seven years to match standard audit rules.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: '12-MONTH COMPANY ROLLOUT PLAN',
          headers: ['Phase', 'Timeline', 'Main Work', 'Goal to Hit'],
          rows: [
            ['Phase 1', 'Months 1-3', 'JSON-LD & llms.txt audit', '100% SKU feed coverage'],
            ['Phase 2', 'Months 4-6', 'MCP server & ACP checkout', 'Under 200ms API speed'],
            ['Phase 3', 'Months 7-9', 'Visa TAP / Mastercard SPT', 'Zero raw card numbers'],
            ['Phase 4', 'Months 10-12', 'Spend-capped auto-buy', '99.8% retry accuracy'],
          ],
        })}
        <p class="anthropic-p"><strong>Assign clear owners.</strong> Companies should name specific team leads to manage agent tool definitions, automated tests, and spend-limit policies before going live.</p>
        <p class="anthropic-p"><strong>Test every pricing change.</strong> Every update to pricing rules or cart steps should run through automated checkout tests before release so bots do not break in production.</p>
        <p class="anthropic-p"><strong>Regular executive reviews.</strong> Quarterly audits should compare automated order volume, retry conflicts, and chargeback rates against normal human checkouts.</p>
        <p class="anthropic-p"><strong>Vendor &amp; partner contracts.</strong> Legal teams should update merchant-of-record agreements to state clearly who handles refunds, damaged goods, and tax filings when an order starts inside a third-party assistant.</p>
        <p class="anthropic-p"><strong>Customer support handoffs.</strong> Automated checkout flows should always include a direct link to human support so buyers can resolve damaged deliveries without fighting a chatbot.</p>
        <div style="background: var(--anthropic-ivory); border: 1px solid var(--anthropic-border-light); padding: 10px 14px; border-radius: 8px; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Legal Rule</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Electronic agent orders are legally binding under UETA; saved approval logs and spend caps are essential protections.</div>
        </div>
      `,
      pageNum: 17,
    }),

    renderChapterDivider({
      chapterNum: 5,
      title: 'Competition, order costs, and team checklist',
      bgColor: 'var(--anthropic-mist)',
      iconType: 'globe',
      pageNum: 18,
    }),

    renderContentSpread({
      chapterNum: 5,
      title: 'How competition changes when bots shop',
      leftHtml: `
        <p class="anthropic-p"><strong>Price shopping at zero effort.</strong> Economics research shows price gaps exist mostly because comparing stores takes human time. When software compares 500+ offers in milliseconds, generic markups shrink quickly.</p>
        <div class="anthropic-diagram-card">
          <div class="anthropic-diagram-title">Where market power concentrates</div>
          <svg viewBox="0 0 420 100" width="100%" height="100" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="16" width="118" height="68" rx="6" fill="#18181B" stroke="#09090B" stroke-width="1"/>
            <text x="67" y="42" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">1. Buying Apps</text>
            <text x="67" y="57" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#E4E4E7">Own user habits &amp; pay rails</text>
            <rect x="150" y="26" width="120" height="48" rx="6" fill="#F4F4F5" stroke="#A1A1AA" stroke-width="1" stroke-dasharray="3 3"/>
            <text x="210" y="48" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="600" fill="#71717A">Squeezed Middle</text>
            <text x="210" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7" fill="#71717A">Generic resellers</text>
            <rect x="294" y="16" width="118" height="68" rx="6" fill="#E4E4E7" stroke="#09090B" stroke-width="1"/>
            <text x="353" y="42" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#09090B">2. Direct Brands</text>
            <text x="353" y="57" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#3F3F46">Own unique products</text>
          </svg>
        </div>
        <p class="anthropic-p"><strong>Value gathers at two ends.</strong> SAP Emarsys analysis shows power moves to two groups, namely AI shopping apps that hold customer habits and original brands that control unique, trusted supply.</p>
        <p class="anthropic-p"><strong>The middle gets squeezed.</strong> Generic resellers selling the same items as everyone else risk losing out unless they win on delivery speed, solid warranties, or member pricing.</p>
        <p class="anthropic-p"><strong>Keeping loyalty perks working.</strong> Stores that let verified bots check member discounts and points via MCP tools protect direct customer relationships even when discovery begins in a third-party app.</p>
        <p class="anthropic-p"><strong>Bundled service &amp; warranty value.</strong> When unit prices match across sellers, agents rank merchants higher if they expose fast delivery windows, free returns, and clear warranty coverage in structured fields.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'WHO WINS AND WHO GETS SQUEEZED',
          headers: ['Company Type', 'Pricing Power', 'Main Advantage'],
          rows: [
            ['AI Shopping Apps', 'High (Demand)', 'Default shopper habits & checkout'],
            ['Direct Brands', 'High (Supply)', 'Exclusive SKUs & brand warranties'],
            ['Generic Resellers', 'Low (Squeezed)', 'Fast delivery & lowest unit cost'],
            ['Payment Networks', 'High (Plumbing)', 'Card tokens & safe retries'],
          ],
        })}
        <p class="anthropic-p"><strong>Paid placement in chat.</strong> As chat assistants replace ten blue links, paid placement relies less on banner ads and more on fast API replies and dependable on-time delivery records.</p>
        <p class="anthropic-p"><strong>Reliability scores decide winners.</strong> Shopping platforms that track millions of orders learn which stores cancel items late, steering future bots toward more reliable merchants.</p>
        <p class="anthropic-p"><strong>Horizontal vs vertical agents.</strong> Accenture FY26 separates broad horizontal assistants from specialist vertical agents in travel, beauty, and finance, noting that 25% of executives expect AI agents to become their main content audience ahead of search engines.</p>
        <div class="anthropic-sources">Sources: <a href="https://www.accenture.com/content/dam/accenture/final/accenture-com/document-fy26/q3/Accenture-Agentic-Commerce-FY26-Unmissable-Report.pdf">Accenture FY26</a>, <a href="https://corporate.visa.com/content/dam/VCOM/corporate/services/documents/vca-rise-of-agentic-commerce.pdf">Visa VCA</a>, <a href="https://agenticcommerce.report">The Agentic Commerce Report</a>.</div>
        <div style="background: var(--anthropic-ivory); border: 1px solid var(--anthropic-border-light); padding: 10px 14px; border-radius: 8px; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Market effect</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Instant comparison squeezes look-alike resellers; lasting strength comes from owning the buyer interface or unique supply.</div>
        </div>
      `,
      pageNum: 19,
    }),

    renderContentSpread({
      chapterNum: 5,
      title: 'Order costs, bandwidth, and conversion lift',
      leftHtml: `
        <p class="anthropic-p"><strong>Cost per automated order.</strong> Serving full HTML and JavaScript storefronts to visual scraping bots burns server power while converting only 32.1% of tasks. Switching to a 4KB MCP endpoint cuts data size by 99% and raises completion to 86.8%.</p>
        <div class="anthropic-diagram-card">
          <div class="anthropic-diagram-title">Data sent &amp; AI compute saved per order</div>
          <svg viewBox="0 0 420 96" width="100%" height="96" xmlns="http://www.w3.org/2000/svg">
            <text x="4" y="24" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">Web Scraping</text>
            <rect x="135" y="13" width="230" height="15" rx="3" fill="#E4E4E7" stroke="#71717A" stroke-width="0.6"/>
            <text x="372" y="24" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#09090B">2.5 MB</text>

            <text x="4" y="56" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#09090B">Structured MCP</text>
            <rect x="135" y="45" width="4" height="15" rx="1.5" fill="#18181B"/>
            <text x="146" y="56" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#09090B">~4 KB (-99%)</text>

            <text x="4" y="84" font-family="Inter, sans-serif" font-size="8" fill="#71717A">Direct JSON calls skip heavy web page rendering and screenshot parsing.</text>
          </svg>
        </div>
        <p class="anthropic-p"><strong>Lower AI bills for buyer apps.</strong> Assistant makers save 8x to 15x in AI token costs per order when calling simple JSON tools instead of reading page screenshots.</p>
        <p class="anthropic-p"><strong>Fewer abandoned carts.</strong> Upfront tax, shipping, and stock holds remove surprise fees at the last step, which is the top reason both humans and bots quit checkout.</p>
        <p class="anthropic-p"><strong>Fewer friendly-fraud disputes.</strong> Signed order approvals and network payment tokens cut bogus chargebacks and manual review time.</p>
        <p class="anthropic-p"><strong>Accurate stock holds.</strong> Real-time inventory reservations over MCP prevent two bots from buying the last unit of a popular item at the same second.</p>
        <p class="anthropic-p"><strong>Clean cross-border pricing.</strong> Built-in currency quotes inside ACP and AP2 stop hidden conversion markups from tripping a user's spend limit.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'ORDER COST: WEB SCRAPING VS STRUCTURED MCP',
          headers: ['Metric', 'Web Scraping', 'Structured MCP / ACP'],
          rows: [
            ['Data per checkout', '2.5 MB+ HTML/JS', '~4 KB JSON'],
            ['Task completion rate', '32.1%', '86.8%'],
            ['AI token cost', '8x - 15x baseline', '1x baseline'],
            ['Double-order risk', 'High (retry loops)', '0.2% (RFC 7231)'],
          ],
        })}
        <p class="anthropic-p"><strong>How fast it pays back.</strong> Mid-size and large stores that add JSON-LD feeds and ACP/MCP endpoints usually earn back engineering costs within two quarters through higher conversion and lighter server load.</p>
        <p class="anthropic-p"><strong>Lower CDN and firewall load.</strong> Sending verified bots to cached 4KB JSON endpoints keeps sudden bot traffic spikes from slowing down the site for human shoppers during big sales.</p>
        <p class="anthropic-p"><strong>Fewer support tickets.</strong> Machine-readable order status and return-label APIs let buyer apps answer post-order questions on their own, taking load off human support teams.</p>
        <p class="anthropic-p"><strong>Selling niche catalog items.</strong> Complete product specs help bots find profitable, specialized SKUs that human shoppers miss in normal keyword search.</p>
        <div style="background: var(--anthropic-ivory); border: 1px solid var(--anthropic-border-light); padding: 10px 14px; border-radius: 8px; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Cost effect</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Structured MCP endpoints cut data transfer by 99% while more than doubling automated checkout success.</div>
        </div>
      `,
      pageNum: 20,
    }),

    renderContentSpread({
      chapterNum: 5,
      title: 'Team readiness checklist',
      leftHtml: `
        <p class="anthropic-p"><strong>Shared team work.</strong> Getting a company ready for software buyers takes engineering, security, legal, and merchandising teams working off one shared checklist.</p>
        <p class="anthropic-p"><strong>1. Product Feed Check.</strong> Make sure 100% of items include Schema.org JSON-LD price, stock, shipping, and return fields, and publish an <code>llms.txt</code> guide.</p>
        <p class="anthropic-p"><strong>2. Checkout API Setup.</strong> Launch an authenticated MCP server and Stripe ACP-style checkout flow with mandatory RFC 7231 retry keys.</p>
        <p class="anthropic-p"><strong>3. Tokenized Login &amp; Pay.</strong> Replace permanent API keys with short-lived OAuth tokens and turn on Visa TAP or Mastercard SPT payment rails.</p>
        <p class="anthropic-p"><strong>4. Smart Firewall Rules.</strong> Update edge firewalls to welcome cryptographically signed buyer bots while slowing down unverified scrapers.</p>
        <p class="anthropic-p"><strong>5. Automated Checkout Tests.</strong> Run test bots against staging APIs before releasing any price, tax, or cart code updates.</p>
        <p class="anthropic-p"><strong>6. Short Stock Holds.</strong> Lock inventory for 120 seconds during active checkout steps so concurrent bots never oversell scarce items.</p>
        <p class="anthropic-p"><strong>7. Locked Price Quotes.</strong> Include shipping, tax, and currency quotes inside the signed order hash so totals stay fixed through payment.</p>
        <p class="anthropic-p"><strong>8. Edge Caching for Bots.</strong> Serve fast 4KB JSON product replies from CDN edges to cut main server traffic by 99% during busy sales.</p>
        <p class="anthropic-p"><strong>9. Spend-Limit Kill Switches.</strong> Set automated alerts that cancel bot tokens within 5 seconds if spending moves abnormally fast.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'TEAM READINESS SCORECARD',
          headers: ['Team', 'First Priority', 'Target Standard'],
          rows: [
            ['Engineering', 'Launch MCP & ACP APIs', '85%+ checkout test pass'],
            ['Security / WAF', 'Allow signed agent IDs', 'Zero raw card numbers'],
            ['Merchandising', 'Fill JSON-LD attributes', '100% accurate SKU feed'],
            ['Legal / Risk', 'Save signed order logs', 'Full UETA audit trail'],
          ],
        })}
        <p class="anthropic-p"><strong>10. Save Legal Order Records.</strong> Archive signed approval hashes, spend caps, and retry receipts for every bot order so chargebacks are easy to settle.</p>
        <p class="anthropic-p"><strong>Where things stand.</strong> Software shopping is no longer a side demo inside a chat window. It is becoming a standard way products are found, compared, and paid for online.</p>
        <p class="anthropic-p"><strong>What to do in the next 30 days.</strong> Engineering and catalog leads should crawl their own public domain using basic HTTP requests to inspect JSON-LD coverage, <code>robots.txt</code> rules, and checkout API response times.</p>
        <p class="anthropic-p"><strong>Lower ad spend.</strong> Stores that publish clean MCP tools and tokenized payments today win high-intent software buyers at much lower marketing cost.</p>
        <p class="anthropic-p"><strong>One shared owner.</strong> Pick one executive sponsor across engineering, security, and merchandising to review bot conversion and retry safety every week.</p>
        <div style="background: var(--anthropic-ivory); border: 1px solid var(--anthropic-border-light); padding: 10px 14px; border-radius: 8px; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">2030 outlook</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Companies that build clean, verifiable APIs and payment rules today will be the easiest stores for software buyers to choose in 2030.</div>
        </div>
      `,
      pageNum: 21,
    }),
  ];

  const outputPath = path.resolve(__dirname, 'agentic-commerce-anthropic.pdf');
  await renderAnthropicReportToPdf({
    htmlSpreads: pages,
    outputPath,
    generatePreviews: true,
    previewDir: path.resolve(__dirname, 'previews'),
  });
  console.log('✓ Generated 20-page Notion-styled report:', outputPath);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateReport().catch(console.error);
}
