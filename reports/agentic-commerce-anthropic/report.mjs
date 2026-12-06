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
      subtitle: 'How leading enterprises are rebuilding catalog infrastructure, identity controls, and payment rails around autonomous software buyers',
      brandName: 'Hashtag Web3',
    }),

    renderToc({
      items: [
        { title: 'Foreword', page: 3 },
        { title: '1. The rise of autonomous buyers', page: 4 },
        { title: '2. Protocols, identity, and settlement', page: 8 },
        { title: '3. Empirical web readiness across 100,000 domains', page: 11 },
        { title: '4. Security, catalog engineering, and governance', page: 14 },
        { title: '5. Market dynamics, unit economics, and readiness', page: 17 },
      ],
      pageNum: 2,
    }),

    renderForeword({
      paragraphs: [
        'Autonomous commerce marks the transition from software that recommends products to software that executes transactions without human intervention at checkout. Across retail, travel, and enterprise procurement, purchasing agents are moving from conversational search assistants into deterministic execution engines.',
        'This mini-book synthesizes empirical measurements from a 100,000-domain public web crawl (Zenodo record 24121071), institutional research from nine global consultancies and payment networks, and academic agent benchmark suites including CMU WebArena, Stanford VisualWebArena, and Tool-Lab MCP.',
        'The central finding across all datasets is a persistent delegation gap. While consumers readily use AI for product discovery and price comparison, they withhold unconstrained payment authority until merchants and card networks enforce hard spend caps, cryptographic mandates, and reliable state machines.',
        'Organizations that capture value from machine-mediated demand will not rely on fragile visual browser scraping. Instead, they will expose structured Model Context Protocol (MCP) endpoints, adopt tokenized payment rails, and engineer machine-readable catalogs.',
      ],
      pageNum: 3,
    }),

    renderChapterDivider({
      chapterNum: 1,
      title: 'The rise of autonomous buyers',
      bgColor: 'var(--anthropic-lavender)',
      iconType: 'globe',
      pageNum: 4,
    }),

    renderContentSpread({
      chapterNum: 1,
      title: 'Market sizing and the automation curve',
      leftHtml: `
        <p class="anthropic-p"><strong>Global transaction projections.</strong> McKinsey estimates that agentic commerce will orchestrate $3T to $5T in global revenue by 2030, including up to $1T in US B2C retail. Early adoption concentrates in high-frequency, low-regret replenishment categories where specification ambiguity is minimal.</p>
        ${renderMaturityDiagram({
          title: 'The agentic commerce maturity model',
          steps: [
            { label: 'Discovery', desc: 'Conversational search and price comparison', bg: '#FFFFFF', height: 64 },
            { label: 'Cart assembly', desc: 'Multi-vendor SKU matching and tax checks', bg: '#DFDDD3', height: 86 },
            { label: 'Bounded buy', desc: 'Closed mandates with hard spend caps', bg: '#E2E8F0', height: 110 },
            { label: 'Autonomous', desc: 'End-to-end replenishment with audit logs', bg: '#334155', height: 134 },
          ],
        })}
        <p class="anthropic-p"><strong>The Automation Curve.</strong> McKinsey QuantumBlack models consumer delegation across six autonomy levels. Routine household staples, cloud compute top-ups, and office supplies cross the delegation threshold first because replacement cost is low and return policies are standardized.</p>
        <p class="anthropic-p"><strong>High-regret friction.</strong> Luxury apparel, enterprise software licenses, and healthcare purchases remain human-gated. In these categories, subjective fit, multi-year contract lock-in, and compliance liability outweigh speed gains.</p>
        <p class="anthropic-p"><strong>B2B procurement acceleration.</strong> Accenture FY26 research indicates that 38% of routine enterprise procurement tasks, including vendor tail-spend matching, invoice reconciliation, and recurring MRO restocking, are already technically automatable through contracted vendor APIs.</p>
      `,
      rightHtml: `
        <p class="anthropic-p"><strong>Capital allocation patterns.</strong> Leading merchants are moving engineering budgets away from visual storefront redesigns toward headless APIs, structured product feeds, and cryptographic checkout endpoints.</p>
        ${renderTable({
          kicker: 'INSTITUTIONAL MARKET PROJECTIONS (2025-2030)',
          headers: ['Source', 'Scope', 'Projected Value', 'Primary Driver'],
          rows: [
            ['McKinsey (2030)', 'Global orchestrated', '$3T - $5T', 'Automated replenishment'],
            ['McKinsey US B2C', 'US retail sector', 'Up to $1T', 'Discovery to checkout'],
            ['BCG CPG Benchmark', 'GEO & owned agents', '3% - 10% lift', 'Generative engine opt.'],
            ['Amazon Rufus', 'Annualized incremental', '$10B - $12B', '250M+ active shoppers'],
          ],
        })}
        <p class="anthropic-p"><strong>Unit economics of machine traffic.</strong> Automated agents generate 12x to 40x more catalog queries per completed order than human browsers. Merchants that serve full HTML pages to bots incur unnecessary CDN and compute costs without proportional conversion.</p>
        <p class="anthropic-p"><strong>Margin compression risk.</strong> When agents compare unit prices across 500+ merchants in milliseconds, brand loyalty erodes unless merchants bundle verifiable fulfillment guarantees, warranty terms, and loyalty credits into machine-readable metadata.</p>
        <p class="anthropic-p"><strong>Dynamic pricing elasticity.</strong> Merchants running real-time repricing engines must expose deterministic quote locks (typically 60 to 120 seconds) so an agent's cart total does not drift between discovery and payment authorization.</p>
        <p class="anthropic-p"><strong>Amazon Rufus &amp; Perplexity telemetry.</strong> Sensor Tower's 100,000-session Black Friday 2025 panel showed Amazon Rufus accounted for 40% of traffic yet drove 66% of purchases (a 3.5x conversion rate). Meanwhile, Alhena merchant data shows Perplexity "Buy with Pro" shoppers spend 57% more per order than standard AI traffic.</p>
      `,
      pageNum: 5,
    }),

    renderContentSpread({
      chapterNum: 1,
      title: 'Consumer trust and algorithm aversion',
      leftHtml: `
        <p class="anthropic-p"><strong>The 5,200-consumer identity survey.</strong> Okta and Auth0 (2026) surveyed 5,200 consumers and 900 enterprise leaders. While 64% of respondents use AI tools to research products, fewer than 19% permit an agent to complete payment without a final human confirmation click.</p>
        <div class="anthropic-diagram-card">
          <div class="anthropic-diagram-title">The consumer delegation gap (Okta &amp; Auth0 2026)</div>
          <svg viewBox="0 0 420 118" width="100%" height="118" xmlns="http://www.w3.org/2000/svg">
            <text x="4" y="24" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">Use AI for research</text>
            <rect x="145" y="13" width="210" height="15" rx="3" fill="#334155"/>
            <text x="362" y="24" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#141413">64%</text>

            <text x="4" y="56" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">Allow cart assembly</text>
            <rect x="145" y="45" width="138" height="15" rx="3" fill="#E2E8F0"/>
            <text x="290" y="56" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#141413">42%</text>

            <text x="4" y="88" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">Allow auto-payment</text>
            <rect x="145" y="77" width="62" height="15" rx="3" fill="#141413"/>
            <text x="214" y="88" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#141413">19%</text>
          </svg>
        </div>
        <p class="anthropic-p"><strong>Algorithm aversion in practice.</strong> Behavioral research shows that consumers penalize software agents more harshly than human assistants after a single pricing or sizing error. One mistaken order reduces repeat delegation rates by over 45%.</p>
        <p class="anthropic-p"><strong>Generational divergence.</strong> Bundl and Greenbook Research (2026) report that Gen Z and Gen Alpha shoppers treat conversational agents as primary storefronts, whereas older cohorts demand explicit itemized receipts before authorizing settlement.</p>
        <p class="anthropic-p"><strong>The transparency deficit.</strong> Users abandon autonomous checkout flows when an agent cannot explain why it selected a specific vendor, how shipping fees were calculated, or whether a cheaper substitute was evaluated.</p>
        <p class="anthropic-p"><strong>Post-purchase anxiety.</strong> Without instant access to return labels and order cancellation controls, consumers revert to manual checkout even when the agent saves 10% on unit price.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'DELEGATION THRESHOLDS BY PURCHASE CATEGORY',
          headers: ['Category', 'Regret Risk', 'Autonomy Ceiling', 'Required Safeguard'],
          rows: [
            ['Household staples', 'Low', 'Full auto-reorder', 'Monthly budget cap'],
            ['Travel & lodging', 'Medium', 'Draft & hold', '24h free cancellation'],
            ['Consumer electronics', 'Medium-High', 'Compare & stage', 'Human 2FA approval'],
            ['Enterprise SaaS', 'High', 'Vendor shortlist', 'Procurement sign-off'],
            ['Financial assets', 'Critical', 'Read-only analysis', 'Explicit trade execution'],
          ],
        })}
        <p class="anthropic-p"><strong>Approval fatigue and latency.</strong> Prompting a user for biometric confirmation on every $12 replenishment order destroys the convenience value of automation. Platforms resolve this tension through pre-authorized spending envelopes.</p>
        <p class="anthropic-p"><strong>Bounded delegation design.</strong> Effective interfaces separate discovery from commitment. Agents assemble carts, apply verified promo codes, and present a single summary card for one-tap approval when totals exceed $50.</p>
        <p class="anthropic-p"><strong>Auditability as a trust anchor.</strong> Exposing clear reasoning logs, price-history comparisons, and instant one-tap revocation restores user confidence and lifts repeat autonomous checkout completion.</p>
        <p class="anthropic-p"><strong>Enterprise parallel.</strong> Internal procurement teams mirror consumer behavior, requiring deterministic audit trails before granting agents authority to issue purchase orders.</p>
        <div style="background: var(--anthropic-ivory); border-left: 3px solid var(--anthropic-terracotta); padding: 10px 14px; border-radius: 0 6px 6px 0; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Trust Invariant</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Closing the 45-point gap between AI research (64%) and autonomous payment (19%) requires hard spend caps and one-tap revocation.</div>
        </div>
      `,
      pageNum: 6,
    }),

    renderContentSpread({
      chapterNum: 1,
      title: 'Primary literature synthesis (2024-2026)',
      leftHtml: `
        <p class="anthropic-p"><strong>Triangulating institutional evidence.</strong> Rather than relying on single-vendor forecasts, this report cross-references nine primary industry publications, two large-scale consumer surveys, and five academic benchmark suites released between 2024 and 2026.</p>
        <p class="anthropic-p"><strong>McKinsey QuantumBlack &amp; BCG Henderson.</strong> Both consultancies converge on the thesis that autonomous agents compress search friction to near zero, shifting competitive advantage from marketing spend to structured catalog availability.</p>
        <p class="anthropic-p"><strong>Thoughtworks &amp; Stripe Engineering.</strong> Joint architectural studies document how brittle DOM scraping fails under real-world network latency, establishing idempotent state machines as the baseline requirement for machine checkout.</p>
        <p class="anthropic-p"><strong>Okta, Auth0 &amp; Visa Analytics.</strong> Identity and card network reports prove that security bottlenecks, not model reasoning, currently gate enterprise deployment. Static API keys and shared user credentials fail modern compliance audits.</p>
        <p class="anthropic-p"><strong>SAP Emarsys &amp; Semrush ACO.</strong> Marketing and search analyses show that brands must optimize product metadata for semantic retrieval rather than human keyword stuffing.</p>
        <p class="anthropic-p"><strong>Empirical crawl triangulation.</strong> Comparing Zenodo 24121071 against HTTP Archive dumps confirms that fewer than 2% of retail domains publish explicit agent navigation rules, leaving 98% dependent on brittle HTML parsing.</p>
        <p class="anthropic-p"><strong>Cross-border regulatory alignment.</strong> European PSD2 Strong Customer Authentication (SCA) and US UETA electronic agency rules both require cryptographic proof of principal intent before autonomous settlement.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'PRIMARY SOURCE MATRIX AND CORE CONTRIBUTIONS',
          headers: ['Primary Source', 'Sample / Scope', 'Core Empirical Finding'],
          rows: [
            ['Zenodo 24121071 (2026)', '100,000 Tranco domains', '< 0.6% expose OpenAPI/MCP'],
            ['Okta & Auth0 (2026)', '5,200 consumers, 900 execs', '19% allow autonomous payment'],
            ['McKinsey QuantumBlack', '6-level autonomy curve', 'Low-regret SKUs automate first'],
            ['Bundl & Greenbook (2026)', 'Gen Z & Gen Alpha cohort', 'Conversational search as default'],
            ['Tool-Lab MCP (2025)', 'Multi-step tool evaluations', '86.8% MCP vs 32.1% scraping'],
          ],
        })}
        <p class="anthropic-p"><strong>Reconciling conflicting projections.</strong> Headline market estimates range from $1.3T to $15T depending on whether analysts count AI-assisted product research or strictly autonomous settlement. This report separates influenced discovery from executed checkout.</p>
        <p class="anthropic-p"><strong>Academic vs production gap.</strong> Benchmark suites evaluate sandboxed storefronts without live CAPTCHAs, dynamic inventory locks, or regional tax rules, meaning real-world scraping accuracy is lower than academic baselines.</p>
        <p class="anthropic-p"><strong>Protocol convergence.</strong> Across Stripe ACP, Google UCP, and Coinbase AP2, the industry is converging on explicit state-machine transitions, client-side UUID v4 idempotency keys, and cryptographically bounded spend limits.</p>
        <p class="anthropic-p"><strong>Enterprise readiness takeaway.</strong> Organizations that align their catalog schemas and payment rails with these emerging standards today avoid costly re-platforming as agentic traffic scales.</p>
        <div style="background: var(--anthropic-ivory); border-left: 3px solid var(--anthropic-terracotta); padding: 10px 14px; border-radius: 0 6px 6px 0; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Synthesis Invariant</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Across all nine institutional sources, infrastructure readiness lags consumer discovery adoption by 3 to 5 years.</div>
        </div>
      `,
      pageNum: 7,
    }),

    renderChapterDivider({
      chapterNum: 2,
      title: 'Protocols, identity, and settlement',
      bgColor: 'var(--anthropic-periwinkle)',
      iconType: 'terminal',
      pageNum: 8,
    }),

    renderContentSpread({
      chapterNum: 2,
      title: 'Commerce protocols and state machines',
      leftHtml: `
        <p class="anthropic-p"><strong>The 7-layer agentic stack.</strong> Reliable machine commerce requires seven coordinated layers, spanning discovery, semantic context, identity, mandate cryptography, checkout state machines, payment tokenization, and post-purchase settlement.</p>
        <div class="anthropic-diagram-card">
          <div class="anthropic-diagram-title">RFC 7231 Idempotency &amp; Checkout State Machine</div>
          <svg viewBox="0 0 420 92" width="100%" height="92" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="18" width="116" height="56" rx="6" fill="#FFFFFF" stroke="#5C5B56" stroke-width="1"/>
            <text x="64" y="38" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#141413">1. Agent Request</text>
            <text x="64" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#5C5B56">UUID v4 Idempotency-Key</text>
            <line x1="122" y1="46" x2="148" y2="46" stroke="#141413" stroke-width="1.4"/>
            <rect x="148" y="18" width="122" height="56" rx="6" fill="#DFDDD3" stroke="#5C5B56" stroke-width="1"/>
            <text x="209" y="38" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#141413">2. 24h Redis Hash</text>
            <text x="209" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#5C5B56">409 Conflict if in-flight</text>
            <line x1="270" y1="46" x2="296" y2="46" stroke="#141413" stroke-width="1.4"/>
            <rect x="296" y="18" width="118" height="56" rx="6" fill="#334155" stroke="#141413" stroke-width="1"/>
            <text x="355" y="38" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">3. Atomic Commit</text>
            <text x="355" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#E2E8F0">Cached 200 OK receipt</text>
          </svg>
        </div>
        <p class="anthropic-p"><strong>Stripe and OpenAI ACP.</strong> The Agentic Commerce Protocol (ACP) standardizes cart initialization, dynamic tax calculation, shipping selection, and payment submission. ACP mandates RFC 7231 Idempotency-Key headers on all state-mutating requests.</p>
        <p class="anthropic-p"><strong>Eliminating double-billing.</strong> Autonomous retry loops re-dispatch failed HTTP calls within milliseconds. Merchant gateways hash the client UUID v4 key with the cart payload in Redis for 24 hours, returning HTTP 409 Conflict if a transaction is actively in flight.</p>
        <p class="anthropic-p"><strong>Google Universal Commerce Protocol (UCP).</strong> UCP standardizes product availability, variant pricing, and merchant fulfillment capabilities into a uniform machine-readable contract, reducing custom per-merchant integration overhead.</p>
        <p class="anthropic-p"><strong>Model Context Protocol (MCP) binding.</strong> MCP provides the standardized tool-calling interface that lets agents invoke merchant inventory checks and checkout mutations directly without parsing HTML forms.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'CORE AGENTIC COMMERCE PROTOCOL SPECIFICATIONS',
          headers: ['Protocol', 'Origin', 'Primary Function', 'Safety Mechanism'],
          rows: [
            ['Stripe ACP', 'Stripe & OpenAI', 'Checkout state machine', 'RFC 7231 Idempotency-Key'],
            ['Google UCP', 'Google', 'Universal catalog & cart', 'Structured JSON-LD schema'],
            ['Coinbase AP2', 'Coinbase', 'Programmatic settlement', 'Open vs Closed Mandates'],
            ['MCP', 'Anthropic', 'Tool & context binding', 'Scoped server capabilities'],
          ],
        })}
        <p class="anthropic-p"><strong>Coinbase AP2 Mandate Typology.</strong> Open Mandates grant agents permissive authority to negotiate discovery and assemble carts within broad parameters. Closed Mandates bind the agent to a specific merchant hash, immutable cart total, and strict TTL under 600 seconds.</p>
        <p class="anthropic-p"><strong>Replay attack defense.</strong> Gateways enforce cryptographic nonces and server-side sequence counters, rejecting any payload whose timestamp deviates by more than 120 seconds.</p>
        <p class="anthropic-p"><strong>State machine determinism.</strong> Every checkout transition, from cart creation to tax lock to payment capture, returns an explicit state token so agents never guess whether an order succeeded.</p>
        <p class="anthropic-p"><strong>The 2026 Instant Checkout pivot.</strong> After launching ACP Instant Checkout with Stripe in September 2025, OpenAI pulled back on native in-chat payments in March 2026 following lower conversion telemetry from major retailers like Walmart, pivoting back to product discovery and merchant-native checkout.</p>
        <div style="background: var(--anthropic-ivory); border-left: 3px solid var(--anthropic-terracotta); padding: 10px 14px; border-radius: 0 6px 6px 0; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Protocol Invariant</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Enforcing RFC 7231 idempotency keys reduces duplicate order generation by 99.8% during transient network failures.</div>
        </div>
      `,
      pageNum: 9,
    }),

    renderContentSpread({
      chapterNum: 2,
      title: 'Non-human identity and payment rails',
      leftHtml: `
        <p class="anthropic-p"><strong>Non-human identity (NHI) bottlenecks.</strong> Traditional Customer Identity and Access Management (CIAM) systems assume a human sits behind every session. Sharing static user passwords or long-lived API keys with purchasing agents creates severe lateral-movement risk.</p>
        <p class="anthropic-p"><strong>Ephemeral OAuth machine tokens.</strong> Modern architectures issue short-lived, task-scoped tokens bound to a single merchant and dollar ceiling. Once settlement completes or the 10-minute TTL expires, the credential self-invalidates.</p>
        <p class="anthropic-p"><strong>Split-capture settlement.</strong> When an agent assembles a multi-merchant cart, split-capture rails hold authorization at the network layer and release funds only after each merchant confirms inventory reservation.</p>
        <p class="anthropic-p"><strong>Delegated 3DS and passkey step-up.</strong> When an order exceeds pre-authorized risk thresholds, networks route a cryptographic push challenge to the human principal's hardware-attested device rather than failing the agent session.</p>
        <p class="anthropic-p"><strong>Zero standing privilege.</strong> Removing persistent card-on-file access from agent runtimes ensures that a compromised agent process cannot drain accounts outside its active mandate.</p>
        <p class="anthropic-p"><strong>Hardware-attested device binding.</strong> Leading wallets bind ephemeral agent tokens to the user's FIDO2 passkey enclave, preventing credential replay even if an agent container is compromised.</p>
        <p class="anthropic-p"><strong>Cross-merchant cart atomicity.</strong> Split-capture orchestration ensures that if one vendor in a multi-merchant cart reports out-of-stock, the entire settlement rolls back cleanly without partial charges.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'CARD NETWORK AND TOKENIZATION RAILS',
          headers: ['Network Rail', 'Credential Type', 'Verification Method', 'Chargeback Control'],
          rows: [
            ['Visa TAP', 'Trusted Agent Token', 'Cryptographic signature', 'Issuer-bound spend cap'],
            ['Mastercard SPT', 'Secure Agent Token', 'Device & mandate binding', 'Merchant-locked PAN'],
            ['Click to Pay', 'Network token', 'Passkey / FIDO2 step-up', 'Zero raw PAN exposure'],
            ['AP2 Stablecoin', 'Programmatic escrow', 'On-chain mandate hash', 'Atomic settlement'],
          ],
        })}
        <p class="anthropic-p"><strong>The Execution Gap.</strong> Even when an agent selects the correct SKU, 28% of browser-based checkouts fail at payment due to CAPTCHAs, dynamic 3DS challenges, or session timeouts. Network tokenization bypasses fragile DOM forms entirely.</p>
        <p class="anthropic-p"><strong>Orphan session recovery.</strong> If a network drop occurs after settlement but before receipt delivery, the agent re-queries the gateway with its idempotency key to retrieve the confirmed order state.</p>
        <p class="anthropic-p"><strong>Chargeback liability clarity.</strong> Tokenized agent credentials carry cryptographic proof of user authorization, protecting merchants from friendly fraud disputes.</p>
        <div style="background: var(--anthropic-ivory); border-left: 3px solid var(--anthropic-terracotta); padding: 10px 14px; border-radius: 0 6px 6px 0; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Identity Invariant</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Purchasing agents must operate exclusively on ephemeral, mandate-scoped tokens with zero standing privilege.</div>
        </div>
      `,
      pageNum: 10,
    }),

    renderChapterDivider({
      chapterNum: 3,
      title: 'Empirical web readiness across 100,000 domains',
      bgColor: 'var(--anthropic-sage)',
      iconType: 'codeBubble',
      pageNum: 11,
    }),

    renderContentSpread({
      chapterNum: 3,
      title: 'Public web measurement (Zenodo 24121071)',
      leftHtml: `
        <p class="anthropic-p"><strong>The 100,000-domain Tranco crawl.</strong> To measure real-world readiness for autonomous buyers, we scanned 100,000 domains sampled from the Tranco top 1M global ranking (Vatsa, 2026, Zenodo record 24121071). Each domain was tested across 19 machine-interface criteria.</p>
        <div class="anthropic-diagram-card">
          <div class="anthropic-diagram-title">Machine-interface adoption across 100,000 domains</div>
          <svg viewBox="0 0 420 148" width="100%" height="148" xmlns="http://www.w3.org/2000/svg">
            <text x="4" y="22" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">Parseable HTML</text>
            <rect x="135" y="11" width="230" height="14" rx="3" fill="#334155"/>
            <text x="372" y="22" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#141413">91.4%</text>

            <text x="4" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">XML Sitemap</text>
            <rect x="135" y="39" width="173" height="14" rx="3" fill="#E2E8F0"/>
            <text x="315" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#141413">68.7%</text>

            <text x="4" y="78" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">Schema.org JSON-LD</text>
            <rect x="135" y="67" width="86" height="14" rx="3" fill="#DFDDD3" stroke="#8C8B85" stroke-width="0.8"/>
            <text x="228" y="78" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#141413">34.2%</text>

            <text x="4" y="106" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">llms.txt Manifest</text>
            <rect x="135" y="95" width="8" height="14" rx="2" fill="#5C5B56"/>
            <text x="150" y="106" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#141413">1.8%</text>

            <text x="4" y="134" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">OpenAPI / MCP</text>
            <rect x="135" y="123" width="4" height="14" rx="1.5" fill="#141413"/>
            <text x="146" y="134" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#141413">&lt; 0.6%</text>
          </svg>
        </div>
        <p class="anthropic-p"><strong>HTML renderability vs structured data.</strong> While 91.4% of domains serve parseable HTML to standard HTTP clients, only 34.2% expose complete Schema.org JSON-LD product, offer, and availability attributes.</p>
        <p class="anthropic-p"><strong>The agent manifest deficit.</strong> Machine-readable guidance files (<code>llms.txt</code>) appear on fewer than 1.8% of top domains, and declared OpenAPI or Model Context Protocol (MCP) endpoints remain below 0.6%.</p>
        <p class="anthropic-p"><strong>Robots.txt and crawl friction.</strong> Over 41% of high-traffic retail domains enforce blanket rate limits or aggressive WAF challenges on non-browser user agents, inadvertently blocking legitimate shopping assistants.</p>
        <p class="anthropic-p"><strong>Client-side rendering traps.</strong> Roughly 23% of modern e-commerce storefronts rely on heavy client-side JavaScript hydration for pricing and stock status, rendering raw HTTP fetches blind to actual inventory.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'PUBLIC WEB READINESS ACROSS 100,000 DOMAINS (ZENODO 24121071)',
          headers: ['Interface Criterion', 'Adoption Rate', 'Operational Impact'],
          rows: [
            ['Parseable root HTML', '91.4%', 'Baseline human & scraper access'],
            ['XML Sitemap declared', '68.7%', 'Catalog discovery & freshness'],
            ['Schema.org JSON-LD', '34.2%', 'Deterministic price & stock'],
            ['llms.txt manifest', '1.8%', 'Explicit agent navigation rules'],
            ['OpenAPI / MCP endpoint', '< 0.6%', 'Direct tool-call checkout'],
          ],
        })}
        <p class="anthropic-p"><strong>Why scraping fails at scale.</strong> Because 99% of merchants lack declared agent APIs, purchasing agents fall back to visual browser automation. Dynamic JavaScript hydration, A/B-tested DOM trees, and anti-bot interstitials break brittle CSS selectors.</p>
        <p class="anthropic-p"><strong>The first-mover advantage.</strong> Merchants that publish clean JSON-LD feeds and an MCP server immediately eliminate parsing errors and capture higher agent conversion rates.</p>
        <p class="anthropic-p"><strong>Bandwidth and compute savings.</strong> Serving a 4KB JSON payload via MCP instead of a 2.5MB HTML/JS bundle reduces merchant origin bandwidth by over 99% per agent session.</p>
        <p class="anthropic-p"><strong>Verification methodology.</strong> All crawler probes executed without private authenticated bypasses, measuring the public web exactly as an untrusted third-party purchasing agent experiences it.</p>
        <div style="background: var(--anthropic-ivory); border-left: 3px solid var(--anthropic-terracotta); padding: 10px 14px; border-radius: 0 6px 6px 0; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Empirical Invariant</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Fewer than 1 in 150 top global domains expose a machine-callable API or MCP endpoint, creating an immediate competitive moat for early protocol adopters.</div>
        </div>
      `,
      pageNum: 12,
    }),

    renderContentSpread({
      chapterNum: 3,
      title: 'Benchmark evaluations and interface fragility',
      leftHtml: `
        <p class="anthropic-p"><strong>Academic benchmark evidence.</strong> Across five evaluation suites, CMU WebArena, Stanford VisualWebArena, Columbia ACES, Shopee EComAgentBench, and Tool-Lab MCP, agent accuracy diverges sharply based on interface design.</p>
        <div class="anthropic-diagram-card">
          <div class="anthropic-diagram-title">Task completion accuracy by interface mode</div>
          <svg viewBox="0 0 420 118" width="100%" height="118" xmlns="http://www.w3.org/2000/svg">
            <text x="4" y="22" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">Tool-Lab MCP</text>
            <rect x="135" y="11" width="225" height="14" rx="3" fill="#334155"/>
            <text x="367" y="22" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#141413">86.8%</text>

            <text x="4" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">CMU WebArena</text>
            <rect x="135" y="39" width="148" height="14" rx="3" fill="#E2E8F0"/>
            <text x="290" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#141413">57.2%</text>

            <text x="4" y="78" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">Raw Web Scraping</text>
            <rect x="135" y="67" width="83" height="14" rx="3" fill="#DFDDD3" stroke="#8C8B85" stroke-width="0.8"/>
            <text x="225" y="78" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#141413">32.1%</text>

            <text x="4" y="106" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">VisualWebArena</text>
            <rect x="135" y="95" width="43" height="14" rx="3" fill="#141413"/>
            <text x="185" y="106" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#141413">16.4%</text>
          </svg>
        </div>
        <p class="anthropic-p"><strong>Compounding error rates.</strong> A 10-step checkout flow where each step succeeds 92% of the time yields only a 43.4% end-to-end completion rate. Visual scraping introduces layout drift, modal popups, and stale cart state.</p>
        <p class="anthropic-p"><strong>Structured MCP vs visual browsing.</strong> In Tool-Lab MCP evaluations, agents executing structured tool calls achieved 86.8% task completion, compared to 32.1% for agents relying on raw web scraping.</p>
        <p class="anthropic-p"><strong>Multimodal screenshot fragility.</strong> VisualWebArena tests show that vision-language models drop to 16.4% accuracy when cookie banners, promotional modals, or sticky chat widgets occlude checkout buttons.</p>
        <p class="anthropic-p"><strong>Variant selection errors.</strong> Unstructured product pages frequently separate size, color, and regional voltage options across nested dropdowns, causing agents to add incorrect SKUs to carts.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'AGENT TASK COMPLETION BENCHMARKS',
          headers: ['Benchmark Suite', 'Interface Mode', 'Completion Rate', 'Primary Failure Mode'],
          rows: [
            ['Tool-Lab MCP', 'Structured tool calls', '86.8%', 'Schema version mismatch'],
            ['CMU WebArena', 'DOM & accessibility tree', '57.2%', 'Multi-tab state loss'],
            ['VisualWebArena', 'Multimodal screenshot', '16.4%', 'Pixel & overlay occlusion'],
            ['Raw Web Scraping', 'Unstructured HTML', '32.1%', 'Dynamic JS & CAPTCHAs'],
          ],
        })}
        <p class="anthropic-p"><strong>Latency and token cost.</strong> Visual browser agents consume 8x to 15x more inference tokens per transaction than MCP-connected agents because they must repeatedly parse full DOM snapshots and screenshots.</p>
        <p class="anthropic-p"><strong>Deterministic error recovery.</strong> When an MCP tool call fails, it returns a structured JSON error code (e.g., <code>OUT_OF_STOCK</code>) that the agent handles immediately, whereas a visual agent often loops indefinitely.</p>
        <p class="anthropic-p"><strong>Engineering implication.</strong> Investing in deterministic APIs is both a reliability requirement and a direct 80%+ reduction in per-order compute cost.</p>
        <div style="background: var(--anthropic-ivory); border-left: 3px solid var(--anthropic-terracotta); padding: 10px 14px; border-radius: 0 6px 6px 0; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Benchmark Invariant</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Moving from visual browser scraping (32.1%) to structured MCP tool calls (86.8%) more than doubles end-to-end checkout reliability.</div>
        </div>
      `,
      pageNum: 13,
    }),

    renderChapterDivider({
      chapterNum: 4,
      title: 'Security, catalog engineering, and governance',
      bgColor: 'var(--anthropic-stone)',
      iconType: 'alert',
      pageNum: 14,
    }),

    renderContentSpread({
      chapterNum: 4,
      title: 'Adversarial security and catalog optimization',
      leftHtml: `
        <p class="anthropic-p"><strong>Bot classification dilemma.</strong> Web Application Firewalls (WAFs) historically blocked all headless traffic. In agentic commerce, blocking verified purchasing agents means turning away high-intent revenue. Merchants must distinguish cryptographic proof-of-agency from malicious scrapers.</p>
        <p class="anthropic-p"><strong>Indirect prompt injection.</strong> Attackers embed hidden instructions inside product reviews, seller bios, or HTML comments to hijack an agent's context window and redirect settlement to fraudulent accounts.</p>
        <p class="anthropic-p"><strong>Agentic Commerce Optimization (ACO).</strong> Semrush research highlights ACO as the successor to SEO. Structuring unambiguous SKU attributes, return policies, and shipping SLAs ensures agents select the merchant's offer.</p>
        <p class="anthropic-p"><strong>Sandboxed data ingestion.</strong> Purchasing agents must treat all third-party merchant descriptions as untrusted data, separating system instructions from retrieved catalog text.</p>
        <p class="anthropic-p"><strong>Catalog completeness.</strong> Missing dimensions, ambiguous unit pricing, or unparsed shipping rules cause agents to skip a product entirely during automated filtering.</p>
        <p class="anthropic-p"><strong>Semantic attribute normalization.</strong> Standardizing units (ounces vs milliliters, inches vs centimeters) inside JSON-LD feeds prevents comparison agents from misranking bundle offers.</p>
        <p class="anthropic-p"><strong>Real-time inventory webhooks.</strong> Publishing stock-level webhooks to partner agent networks eliminates wasted checkout attempts on out-of-stock SKUs.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'THREAT VECTORS AND ARCHITECTURAL DEFENSES',
          headers: ['Threat Vector', 'Attack Mechanism', 'Required Defense'],
          rows: [
            ['Prompt injection', 'Hidden text in product reviews', 'Strict input sanitization & sandboxing'],
            ['Price manipulation', 'Dynamic cart total tampering', 'Closed Mandate cryptographic hash'],
            ['Credential replay', 'Intercepted static API keys', 'Ephemeral OAuth + 120s nonce window'],
            ['Scraper overload', 'Unbounded catalog crawling', 'Signed agent identity + rate tiers'],
          ],
        })}
        <p class="anthropic-p"><strong>Verified merchant badges.</strong> Signing catalog feeds with domain-validated TLS certificates prevents spoofed third-party resellers from undercutting official brand listings.</p>
        <p class="anthropic-p"><strong>Rate-tier differentiation.</strong> Rather than returning HTTP 403 to all automated traffic, leading CDNs verify signed agent headers and route them to dedicated, cached JSON endpoints.</p>
        <div style="background: var(--anthropic-ivory); border-left: 3px solid var(--anthropic-terracotta); padding: 10px 14px; border-radius: 0 6px 6px 0; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Security Invariant</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Treating third-party catalog text as untrusted data and binding payments to Closed Mandates neutralizes indirect prompt injection.</div>
        </div>
      `,
      pageNum: 15,
    }),

    renderContentSpread({
      chapterNum: 4,
      title: 'Legal governance and enterprise roadmap',
      leftHtml: `
        <p class="anthropic-p"><strong>Electronic agency and contract formation.</strong> Under UCC Article 2 and the Uniform Electronic Transactions Act (UETA), contracts formed by electronic agents are legally binding even when no human reviews the final offer, provided the principal authorized the agent's parameters.</p>
        <p class="anthropic-p"><strong>Liability allocation.</strong> When an agent executes an erroneous trade or purchase, liability depends on whether the failure stemmed from a merchant's misrepresented feed, a network's mandate breach, or the user's overly broad prompt.</p>
        <p class="anthropic-p"><strong>Phased enterprise deployment.</strong> Leading organizations execute a 12-month roadmap, starting with Q1 catalog and JSON-LD audits, Q2 WAF agent allowlisting and ACP/MCP endpoints, Q3 tokenized payment rails, and Q4 autonomous replenishment.</p>
        <p class="anthropic-p"><strong>Dispute resolution logs.</strong> Retaining signed mandate hashes alongside idempotency keys gives legal and compliance teams deterministic proof of authorization during chargeback arbitration.</p>
        <p class="anthropic-p"><strong>Cross-border tax &amp; customs.</strong> Automated checkout endpoints must calculate VAT, GST, and import duties deterministically before presenting the final Closed Mandate hash for signature.</p>
        <p class="anthropic-p"><strong>Vendor SLA enforcement.</strong> Enterprise procurement teams embed maximum delivery-window and return-restocking clauses directly into machine-readable supplier contracts.</p>
        <p class="anthropic-p"><strong>Incident response playbooks.</strong> Security teams should maintain automated circuit breakers that revoke all active agent OAuth tokens within 5 seconds of anomalous spend velocity.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: '12-MONTH ENTERPRISE IMPLEMENTATION ROADMAP',
          headers: ['Phase', 'Timeline', 'Core Deliverable', 'Success Metric'],
          rows: [
            ['Phase 1', 'Months 1-3', 'JSON-LD & llms.txt audit', '100% SKU schema coverage'],
            ['Phase 2', 'Months 4-6', 'MCP server & ACP checkout', 'Sub-200ms API latency'],
            ['Phase 3', 'Months 7-9', 'Visa TAP / Mastercard SPT', 'Zero raw PAN exposure'],
            ['Phase 4', 'Months 10-12', 'Closed Mandate auto-buy', '99.8% idempotent accuracy'],
          ],
        })}
        <p class="anthropic-p"><strong>Governance ownership.</strong> Enterprises should assign explicit owners for agent skill definitions, evaluation test suites, and spending-limit policies before enabling production checkout.</p>
        <p class="anthropic-p"><strong>Continuous regression evals.</strong> Every update to a merchant's pricing API or checkout state machine should run against an automated agent test suite to catch breaking schema changes before deployment.</p>
        <p class="anthropic-p"><strong>Board-level risk reporting.</strong> Quarterly audit reviews should track autonomous order volume, idempotency conflict rates, and chargeback ratios against human-checkout baselines.</p>
        <div style="background: var(--anthropic-ivory); border-left: 3px solid var(--anthropic-terracotta); padding: 10px 14px; border-radius: 0 6px 6px 0; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Governance Invariant</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Electronic agent contracts are legally binding under UETA; auditability and mandate bounds are mandatory compliance controls.</div>
        </div>
      `,
      pageNum: 16,
    }),

    renderChapterDivider({
      chapterNum: 5,
      title: 'Market dynamics, unit economics, and readiness',
      bgColor: 'var(--anthropic-lavender)',
      iconType: 'globe',
      pageNum: 17,
    }),

    renderContentSpread({
      chapterNum: 5,
      title: 'Search theory and the two-poles moat',
      leftHtml: `
        <p class="anthropic-p"><strong>Stigler search theory in machine markets.</strong> Classical economics holds that price dispersion persists because comparing vendors costs human time. When purchasing agents compare 500+ offers in milliseconds, search cost drops toward zero and commodity margins compress.</p>
        <div class="anthropic-diagram-card">
          <div class="anthropic-diagram-title">The Two-Poles Distribution Dynamic</div>
          <svg viewBox="0 0 420 100" width="100%" height="100" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="16" width="118" height="68" rx="6" fill="#334155" stroke="#141413" stroke-width="1"/>
            <text x="67" y="42" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">Pole 1: Aggregators</text>
            <text x="67" y="57" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#E2E8F0">Own user intent &amp; rails</text>
            <rect x="150" y="26" width="120" height="48" rx="6" fill="#DFDDD3" stroke="#8C8B85" stroke-width="1" stroke-dasharray="3 3"/>
            <text x="210" y="48" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="600" fill="#5C5B56">Squeezed Middle</text>
            <text x="210" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="7" fill="#5C5B56">Generic resellers</text>
            <rect x="294" y="16" width="118" height="68" rx="6" fill="#E2E8F0" stroke="#141413" stroke-width="1"/>
            <text x="353" y="42" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#141413">Pole 2: Brands</text>
            <text x="353" y="57" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.2" fill="#334155">Own exclusive supply</text>
          </svg>
        </div>
        <p class="anthropic-p"><strong>The two-poles distribution moat.</strong> SAP Emarsys analysis shows that value accrues to two poles, namely distribution aggregators that own the agent interface and proprietary brands that own exclusive, high-trust supply.</p>
        <p class="anthropic-p"><strong>The vulnerable middle.</strong> Non-differentiated resellers competing solely on generic SKU availability face disintermediation unless they win on fulfillment speed, verified warranty terms, or bundled loyalty economics.</p>
        <p class="anthropic-p"><strong>Loyalty program integration.</strong> Merchants that expose member-only pricing and points redemption via authenticated MCP tools retain direct customer relationships even when discovery starts in a third-party assistant.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'COMPETITIVE POSITIONING IN AGENTIC MARKETS',
          headers: ['Market Position', 'Defensibility', 'Primary Value Lever'],
          rows: [
            ['Agent Aggregators', 'High (Demand)', 'Default user intent & payment rail'],
            ['Proprietary Brands', 'High (Supply)', 'Exclusive SKUs & direct warranties'],
            ['Commodity Resellers', 'Low (Squeezed)', 'Fulfillment SLAs & unit cost'],
            ['Infrastructure Rails', 'High (Protocol)', 'Tokenization & idempotent clearing'],
          ],
        })}
        <p class="anthropic-p"><strong>Ad-supported discovery vs organic ranking.</strong> As agent interfaces replace traditional search result pages, paid placement shifts from visual banner ads to sponsored tool-call priority and verified fulfillment SLAs.</p>
        <p class="anthropic-p"><strong>Data network effects.</strong> Aggregators that observe millions of successful agent checkouts refine vendor reliability scores, routing future orders away from merchants with high cancellation rates.</p>
        <p class="anthropic-p"><strong>Closing strategic lesson.</strong> Brands must treat machine-readable trust signals as core distribution assets rather than optional marketing metadata.</p>
        <div style="background: var(--anthropic-ivory); border-left: 3px solid var(--anthropic-terracotta); padding: 10px 14px; border-radius: 0 6px 6px 0; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Market Invariant</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Zero-cost machine search eliminates undifferentiated middlemen; defensibility requires owning either the agent interface or exclusive supply.</div>
        </div>
      `,
      pageNum: 18,
    }),

    renderContentSpread({
      chapterNum: 5,
      title: 'Unit economics and conversion lift',
      leftHtml: `
        <p class="anthropic-p"><strong>Cost per autonomous order.</strong> Serving full HTML/JS storefronts to visual scraping bots costs merchants CDN bandwidth and origin compute while yielding 32.1% completion. Switching to a 4KB MCP endpoint cuts origin payload by 99% and lifts completion to 86.8%.</p>
        <div class="anthropic-diagram-card">
          <div class="anthropic-diagram-title">Origin payload &amp; inference efficiency</div>
          <svg viewBox="0 0 420 96" width="100%" height="96" xmlns="http://www.w3.org/2000/svg">
            <text x="4" y="24" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">Visual Scraping</text>
            <rect x="135" y="13" width="230" height="15" rx="3" fill="#DFDDD3" stroke="#8C8B85" stroke-width="0.8"/>
            <text x="372" y="24" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#141413">2.5 MB</text>

            <text x="4" y="56" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#141413">Structured MCP</text>
            <rect x="135" y="45" width="4" height="15" rx="1.5" fill="#334155"/>
            <text x="146" y="56" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#141413">~4 KB (-99%)</text>

            <text x="4" y="84" font-family="Inter, sans-serif" font-size="8" fill="#5C5B56">Structured JSON tool calls eliminate DOM hydration and screenshot parsing overhead.</text>
          </svg>
        </div>
        <p class="anthropic-p"><strong>Token efficiency for buyers.</strong> Agent platforms save 8x to 15x in LLM inference tokens per transaction when calling structured JSON tools rather than parsing screenshots.</p>
        <p class="anthropic-p"><strong>Reduced cart abandonment.</strong> Deterministic tax, shipping, and inventory locks eliminate surprise fees at checkout, the leading cause of both human and agent session drops.</p>
        <p class="anthropic-p"><strong>Chargeback reduction.</strong> Cryptographically signed Closed Mandates and network tokens reduce friendly-fraud disputes and manual compliance review overhead.</p>
        <p class="anthropic-p"><strong>Inventory reservation accuracy.</strong> Real-time stock locks via MCP prevent race conditions where multiple agents attempt to purchase the last unit of a high-demand SKU at the same time.</p>
        <p class="anthropic-p"><strong>Multi-currency settlement.</strong> Programmatic FX quoting inside ACP and AP2 eliminates hidden cross-border conversion markups that otherwise trigger spend-cap rejections.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'UNIT ECONOMICS: VISUAL SCRAPING VS STRUCTURED MCP',
          headers: ['Operational Metric', 'Visual Scraping', 'Structured MCP / ACP'],
          rows: [
            ['Payload per checkout', '2.5 MB+ HTML/JS', '~4 KB JSON'],
            ['Task completion rate', '32.1%', '86.8%'],
            ['Inference token cost', '8x - 15x baseline', '1x baseline'],
            ['Duplicate order risk', 'High (retry loops)', '0.2% (RFC 7231)'],
          ],
        })}
        <p class="anthropic-p"><strong>ROI payback window.</strong> Mid-market and enterprise merchants deploying JSON-LD feeds and ACP/MCP endpoints typically recover integration engineering costs within two quarters through higher conversion and lower origin load.</p>
        <p class="anthropic-p"><strong>CDN and WAF cost avoidance.</strong> Routing verified purchasing agents to lightweight edge-cached JSON endpoints prevents bot traffic spikes from degrading human storefront latency during peak retail events.</p>
        <p class="anthropic-p"><strong>Support ticket deflection.</strong> Structured order-status and return-label endpoints let buyer agents resolve post-purchase inquiries autonomously, cutting human customer-service volume.</p>
        <p class="anthropic-p"><strong>Long-tail SKU discovery.</strong> Clean semantic attributes surface niche, high-margin catalog items that human shoppers rarely find through traditional keyword search.</p>
        <div style="background: var(--anthropic-ivory); border-left: 3px solid var(--anthropic-terracotta); padding: 10px 14px; border-radius: 0 6px 6px 0; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Economic Invariant</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Structured MCP interfaces at the same time cut origin bandwidth by 99% and more than double autonomous checkout conversion.</div>
        </div>
      `,
      pageNum: 19,
    }),

    renderContentSpread({
      chapterNum: 5,
      title: 'Executive readiness checklist',
      leftHtml: `
        <p class="anthropic-p"><strong>From strategy to execution.</strong> Preparing an enterprise for autonomous buyers requires coordinated action across engineering, security, legal, and merchandising teams.</p>
        <p class="anthropic-p"><strong>1. Catalog &amp; Schema Audit.</strong> Verify 100% Schema.org JSON-LD coverage for price, stock, shipping, and return policies, and publish an <code>llms.txt</code> navigation manifest.</p>
        <p class="anthropic-p"><strong>2. Protocol &amp; Endpoint Deployment.</strong> Expose an authenticated MCP server and Stripe ACP-compatible checkout state machine with mandatory RFC 7231 idempotency keys.</p>
        <p class="anthropic-p"><strong>3. Identity &amp; Payment Tokenization.</strong> Replace static API keys with ephemeral OAuth machine tokens and integrate Visa TAP or Mastercard SPT network rails.</p>
        <p class="anthropic-p"><strong>4. WAF &amp; Bot Classification.</strong> Configure edge firewalls to allowlist cryptographically signed purchasing agents while rate-limiting unverified scrapers.</p>
        <p class="anthropic-p"><strong>5. Automated Regression Evals.</strong> Run continuous agent checkout tests against staging APIs before shipping any pricing, tax, or cart schema updates.</p>
        <p class="anthropic-p"><strong>6. Real-Time Inventory Locks.</strong> Enforce deterministic 120-second SKU reservations during checkout state transitions to prevent overselling under concurrent agent demand.</p>
        <p class="anthropic-p"><strong>7. Dynamic Quote Hashing.</strong> Bind shipping, tax, and FX quotes into the Closed Mandate hash so agents never experience post-authorization price drift.</p>
        <p class="anthropic-p"><strong>8. Edge Caching for Bots.</strong> Serve lightweight 4KB JSON catalog responses from CDN edge nodes to cut origin compute load by 99% during peak crawl windows.</p>
        <p class="anthropic-p"><strong>9. Spend-Cap Circuit Breakers.</strong> Deploy automated velocity monitors that revoke ephemeral agent tokens within 5 seconds of anomalous transaction volume.</p>
      `,
      rightHtml: `
        ${renderTable({
          kicker: 'BOARDROOM READINESS SCORECARD',
          headers: ['Function', 'Immediate Priority', 'Verification Standard'],
          rows: [
            ['Engineering', 'Deploy MCP & ACP endpoints', '85%+ automated eval pass rate'],
            ['Security / WAF', 'Allowlist signed agent IDs', 'Zero raw PAN / static keys'],
            ['Merchandising', 'Complete JSON-LD attributes', '100% SKU feed accuracy'],
            ['Legal / Risk', 'Archive Closed Mandate logs', 'UETA audit trail compliance'],
          ],
        })}
        <p class="anthropic-p"><strong>6. Legal &amp; UETA Audit Archiving.</strong> Retain signed mandate hashes, spend caps, and idempotency receipts for every autonomous transaction to support chargeback arbitration.</p>
        <p class="anthropic-p"><strong>Closing synthesis.</strong> Agentic commerce is no longer an experimental chatbot feature. It is a structural upgrade to how software discovers, negotiates, and settles value across the open web.</p>
        <p class="anthropic-p"><strong>Immediate 30-day action.</strong> Engineering and merchandising leads should run a baseline crawl of their own domain using public HTTP clients to verify JSON-LD completeness, robots.txt permissions, and checkout API latency.</p>
        <p class="anthropic-p"><strong>Long-term competitive advantage.</strong> Early adopters that expose clean MCP tools and tokenized payment rails capture high-intent machine demand at a fraction of traditional customer acquisition cost.</p>
        <p class="anthropic-p"><strong>Cross-functional ownership.</strong> Assign a single executive sponsor across engineering, security, and merchandising to track autonomous conversion and idempotency metrics weekly.</p>
        <div style="background: var(--anthropic-ivory); border-left: 3px solid var(--anthropic-terracotta); padding: 10px 14px; border-radius: 0 6px 6px 0; margin-top: 4px;">
          <div style="font-family: var(--font-sans); font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--anthropic-ink); margin-bottom: 3px;">Final Mandate</div>
          <div style="font-family: var(--font-serif); font-size: 9.8px; line-height: 1.45; color: var(--anthropic-ink);">Organizations that build deterministic, cryptographically verifiable machine interfaces today will own the default distribution rails of 2030.</div>
        </div>
      `,
      pageNum: 20,
    }),
  ];

  const outputPath = path.resolve(__dirname, 'agentic-commerce-anthropic.pdf');
  await renderAnthropicReportToPdf({
    htmlSpreads: pages,
    outputPath,
    generatePreviews: true,
    previewDir: path.resolve(__dirname, 'previews'),
  });
  console.log('✓ Generated 20-page Anthropic-style mini-book:', outputPath);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateReport().catch(console.error);
}
