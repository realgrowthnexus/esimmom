# eSIM Wholesale / Reseller API Providers — Comparison for Wicket Travel (UK)

Prepared 2026-12-10 by Growth Nexus.
Goal: open an account fast, get API keys, and sell travel eSIMs on his own website.

All facts below were read on each provider's own website on 2026-12-10 (sources at the end).
**"Not stated"** = the public site does not say it; ask the provider. **(unverified)** = only seen in a search snippet or third-party page.
No accounts were created.

---

## 1. Ranked comparison

| # | Provider | Signup & KYC | Minimum to start / fees | Sandbox | API & docs | Coverage | Pricing / margin | White-label | UK angle |
|---|---|---|---|---|---|---|---|---|---|
| **1** | **eSIM Access** (by Redtea Mobile) | **Self-serve.** "Create a free account and get your API keys… No company documents needed." | **Top up from $50.** No setup fee, no monthly fee, no MOQ. Card, PayPal, Alipay+, wire. Wire advised above $3K first deposit. | No public sandbox; "test credits" on request after a demo. | REST (`api.esimaccess.com/api/v1/open/…`), access-code header, webhooks (order status, usage, validity). Also MCP server, status page. | 200+ countries/regions | Prepaid wallet, pay wholesale per eSIM; you set retail. Live rate list in console after signup. Rebates up to 20% for growing partners. | **Yes:** embeddable web store, Shopify turnkey shop, white-label mobile app, Stripe white-label shop ("no eSIM Access logo"). | No UK entity stated. GSMA cert names Redtea Mobile Pte. Ltd. Says 16% of partners are UK. 24/7 partner support. |
| **2** | **Airalo Partners** | **Apply → account manager → contract.** Legal/contract review before access. Partner KYC not stated. | Not stated. Balance/credit model implied (not stated). | **Yes.** Full sandbox, same credentials and base URL as live, simulated orders, test error packages. | REST v2, access-token auth, webhooks, PHP and Node.js SDKs, bulk orders (50/order). Best-documented of all. | 200+ destinations | Wholesale = `net_price`; you must sell at or above Airalo's retail ("minimum selling price"). Discount % not stated. | **Yes:** hosted white-label store on your domain; full white-label via API (SPN may still show "Airalo"). | No UK notes. GDPR, SOC 2 Type II, PCI DSS. |
| **3** | **MobiMatter** | Apply via form, then "await our approval". KYC not stated. | **$250 minimum wallet top-up.** Card, crypto, bank transfer. | Not stated. | API offered; docs not public. | Not stated on reseller page | Discounted wholesale, set your own prices. | Yes: "Sell under your own brand." | Not stated. |
| **4** | **eSIM Go** | Self-serve portal account; docs say "sign up, top up, make three API calls". KYC not stated. | **High:** reseller page step 1 is "Top up $30,000" (3 months × $10k minimum, Standard tier). Higher tiers $20k–$100k/month. $0 setup, $0 per eSIM. It is credit, not a fee. | Not stated. | REST v2.5, `X-API-Key`, webhooks/callbacks, rate limit 10 req/s. Good docs. | 190+ countries | Prepaid; wholesale by volume tier; you set retail. | Partial: custom eSIM brand profile ($2,000/month add-on, included from Gold tier); storefront via API. | **eSIM Go Ltd**, UK office-hours support, UK MVNO on Vodafone. Most "UK" option. |
| **5** | **Telnyx** | "Sign up" or "Contact sales". KYC not stated. | **$0.70 per eSIM + $2 per active SIM per month + data.** Data rates on request. | Not stated. | Public developer docs, mature telecom API. | 180+ countries, 650+ networks | Per-eSIM + monthly fee + usage. Fits apps/IoT more than one-off travel packs. | Yes: "Launch your own branded eSIM service." | Not stated. |
| **6** | **BNESIM** | Partner programme by email/call. Tiers: Affiliate, Distributor, API Partner, White Label. | "No setup fees." Deposit not stated. | Not stated. | API Partner tier; docs not public. | 200+ countries | Discounted products, set your own resale price. | Yes: "Launch Your Own eSIM Brand." | Not stated. |
| **7** | **Maya Mobile** | Free business account (unverified, search snippet: "No payment is due until you start using data"). API docs reportedly under NDA (unverified, third-party). | Not stated. | Not stated. | Not public. | 200+ destinations (consumer site) | Wholesale pricing mentioned (unverified). | White-label eSIM store mentioned (unverified). | Not stated. Business pages did not load during research. |
| **8** | **1GLOBAL** | Sales-led only ("Contact sales", demo form). | Not stated. | Not stated. | Public API docs (docs.connect-api.1global.com). | 190+ / 200+ destinations | Not stated. Enterprise contracts. | Yes: white-label eSIM under your brand (e.g. Jazeera Airways). | Not stated. Enterprise/airline scale, not a fast start. |

Truphone was folded into 1GLOBAL (1GLOBAL is the current brand); not reviewed separately.

---

## 2. Recommendation

### Top pick: eSIM Access

Why it fits "quick account, API, own website":
- **Fastest start:** self-serve signup, API keys in the console, no company documents, no contract to negotiate.
- **Lowest cash needed:** $50 first top-up, no setup or monthly fee (eSIM Go needs $30,000; MobiMatter $250).
- **Two routes to launch:** sell on day one with their white-label web store / Shopify shop, then move to a full API build on wickettravel-branded site (they quote 3–4 weeks for a full integration).
- **Complete API:** order, query, top-up, balance, plus webhooks for status and usage.

Risks to check before going live:
- No UK entity; company is Redtea Mobile (Singapore-registered per GSMA certificate). Check terms of service, refunds and data-protection terms for UK/GDPR.
- No public sandbox; ask for test credits.
- Wholesale prices are only visible after signup, so margins cannot be confirmed yet.

### Back-up options
- **Airalo Partners** — strongest brand, best docs and a real sandbox. Choose it if he is fine with a contract and a few weeks of onboarding. Note: he cannot undercut Airalo's own retail price.
- **eSIM Go** — the UK company (eSIM Go Ltd) with UK support. Choose it once volume justifies a $10k/month commitment.

### Signup steps (eSIM Access) — for the client to do himself
1. Go to esimaccess.com → **Sign up free** (console.esimaccess.com).
2. Register with a business email; accept the Terms of Service (read them first: refunds, liability, data protection).
3. In Console → **Developer**: copy the access code (API key). Keep it in a server-side `.env`, never in the website code.
4. Top up the prepaid balance (minimum $50; card/PayPal; turn on auto-recharge if wanted).
5. Open the live wholesale rate list; pick the countries/packages to sell and set retail prices.
6. Ask alliance@esimaccess.com for **test credits** and confirm: UK VAT invoicing, refund policy, white-label store options.
7. Set the webhook callback URL (order status, usage alerts).
8. Phase 1: launch their white-label store under a Wicket Travel subdomain. Phase 2: Growth Nexus builds the full API integration into his site.

### Questions to ask any provider before signing
1. Exact wholesale price for the top 10 UK outbound destinations (Spain, Turkey, USA, UAE, Greece, Italy, France, Portugal, Egypt, Thailand).
2. Refund rules for unused eSIMs.
3. Invoicing currency and UK VAT treatment.
4. Is there a sandbox or free test credit?
5. Does the eSIM show our brand or theirs on the customer's phone?

---

## 3. Sources (read 2026-12-10)

- eSIM Access: https://esimaccess.com/ · https://esimaccess.com/docs/do-i-need-to-sign-a-contract-and-a-moq-to-kickoff/ · https://esimaccess.com/mapping-the-esim-reseller-journey-api-integration-beyond/ · https://docs.esimaccess.com/ (title only loaded)
- Airalo: https://partners.airalo.com/ · https://developers.partners.airalo.com/faq-752238m0 · https://developers.partners.airalo.com/go-live-checklist-1531786m0 · https://developers.partners.airalo.com/sandbox-mode-2114305m0 · https://developers.partners.airalo.com/whitelabel-esim-platform-integration-guide-2188917m0
- eSIM Go: https://esimgo.com/product/pricing · https://esimgo.com/product/industries/resellers · https://esimgo.com/ · https://docs.esim-go.com/guides/getting_started/
- Telnyx: https://telnyx.com/pricing/esim · https://telnyx.com/products/esims
- MobiMatter: https://mobimatter.com/reseller-partner
- BNESIM: https://bnesim.com/ · https://bnesim.com/partner-with-bnesim/
- 1GLOBAL: https://www.1global.com/ · https://www.1global.com/telco-as-a-service · https://www.1global.com/tech-and-travel
- Maya Mobile: https://api.maya.net/business/esim-reseller and https://api.maya.net/business/esim-api (both served the consumer page only); business-account and NDA claims from web search snippets (unverified)

---

## 4. Addendum (2026-12-10): eSIMHub vs eSIM Access — client asked which has better wholesale prices

| | eSIMHub (esimhub.link) | eSIM Access |
|---|---|---|
| Operator | IntlRoam LLC, Wyoming USA (Cheyenne mail-style address), Asia office in Hanoi, Vietnam; also sells retail at intlroam.com | Redtea Mobile (GSMA SAS-SM certificate named Redtea Mobile PTE Ltd.) |
| Upstream | "third-party connectivity providers" — not named (a reseller layer) | Own SM-DP+ platform |
| Signup / KYC | Free, email signup, no company needed; ID/business documents "on request" | Free, no company documents |
| Minimum | Starter: no minimum top-up; Pro $50, Partner $100 card top-ups | $50 |
| Public prices | Yes. "From (Starter)": France $0.79, UK $0.79, Egypt $1.10 (cheapest plan; data size not shown without login). Japan 7d 30GB/day $8.95 | None without login |
| API | REST, Bearer key, test keys, HMAC-signed webhooks, IP-locked keys; docs at docs.esimhub.link | REST, webhooks, MCP server |
| White-label | Install emails with your shop name only | Web store, Shopify, app, Stripe shop |
| Coverage | 183 destinations, 14,584 plans | 200+ destinations, 3,400+ plans |

Conclusion: prices cannot be compared like-for-like until accounts exist on both. Suggested test basket: Egypt 5GB 7 days, France 10GB 15 days, Europe regional 10GB 30 days, Turkey 5GB 7 days.

Sources: https://esimhub.link/ · https://esimhub.link/en/reseller-program · https://esimhub.link/en/esim-api · https://esimhub.link/en/coverage · https://esimhub.link/en/legal/terms · https://esimaccess.com/esim-pricing-coverage/
