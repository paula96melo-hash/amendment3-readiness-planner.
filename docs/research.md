# Amendment 3 Readiness Planner: Research Notes

*Research date: December 6, 2026. Research only. Nothing has been built yet.*

> **Important:** This is a class project, not legal advice. The statute summaries below are plain-language readings of the official text. Any real county should check them with its county attorney.

---

## 0. Words and abbreviations used in this document

| Term | Plain meaning |
|---|---|
| **BOCC** | Board of County Commissioners. The elected board that votes on the budget. It is our decision-maker (the "buyer" of our product). |
| **Clerk** | Clerk of the Circuit Court and Comptroller. In most small counties the Clerk is also the county's auditor and chief financial officer: the Clerk checks every bill before it is paid. |
| **Ad valorem tax** | Property tax. Latin for "according to value." |
| **Millage / mill** | The property tax rate. 1 mill = $1 of tax for every $1,000 of taxable value. |
| **Homestead exemption** | A part of a home's value that is not taxed, because the owner lives there full time. |
| **Fiscally constrained county** | A Florida legal term for a county with a small tax base (see Section 2.3). |
| **FY** | Fiscal year. Florida counties run October 1 to September 30. "FY 2027-28" starts Oct 1, 2027. |
| **PO** | Purchase order. The county's official written promise to pay a vendor for something. |
| **Requisition** | The internal request form a department fills out when it wants to buy something. |
| **RFQ / ITB / RFP** | Request for Quotes / Invitation to Bid / Request for Proposals. Three ways to ask vendors for prices. Bids and proposals are formal and public; quotes are simpler. |
| **P-card** | Purchasing card. A government credit card for small purchases. |
| **Three-way match** | Checking that the PO, the receiving report, and the vendor's invoice all agree before paying. |
| **Piggybacking / cooperative contract** | Buying from a contract that another government already bid, instead of running your own bid. |
| **Value chain / process map** | A picture of every step in a process, in order, from start to finish. |
| **Lean** | A method for removing waste (especially waiting) from a process. |
| **Six Sigma** | A method for measuring and reducing *variation* (how unpredictable a step is) and errors. |
| **TOC** | Theory of Constraints. The idea that every process has one slowest step (the **constraint** or **bottleneck**) that limits the whole process. Improving any other step first does not help much. |
| **Touch time** | Time someone is actually working on the item. |
| **Wait time** | Time the item sits in a queue or inbox with no one working on it. |
| **Cycle time** | Total time from start to finish (touch time + wait time). |
| **Utilization** | How busy a person or step is, as a percent of available hours. Near 100% means a queue builds up. |
| **FTE** | Full-time equivalent. One full-time employee (about 2,080 paid hours a year). |
| **UX** | User experience: how easy and pleasant a tool is to use. |
| **WCAG** | Web Content Accessibility Guidelines, the standard for making websites usable by people with disabilities. |
| **JSON** | A simple text format for storing data that programs can read. |
| **API** | Application programming interface: a way for one program to ask another for data or work. |
| **Netlify Function** | A small piece of server code that Netlify runs for you. It can safely use secret keys. |
| **localStorage** | A small storage space inside the user's web browser. Data stays on that computer only. |

---

## 1. Background: what Amendment 3 does (confirmed)

Amendment 3 passed on November 3, 2026, with about **62%** of the vote (60% was needed). It takes effect **January 1, 2027**. Sources: Florida Division of Elections initiative page (ballot #3, 2026); news coverage of results (WUSF, Tallahassee Democrat, Ballotpedia: 61.98% yes).

What it does, in plain words:

1. **Bigger homestead exemption for non-school taxes:** $150,000 in 2027, $250,000 in 2028, then adjusted for inflation. (Today it is about $51,411 for 2026.) School taxes keep the old $25,000 exemption.
2. **Lower cap on non-homestead assessments:** The taxable value of second homes, rentals and business property can rise at most **5%** a year (was 10%).
3. **New residents** (not Florida residents on Dec 31, 2026) get the old exemption first, and the larger one starting in their fifth year.
4. **Limits on how property taxes may be spent:** counties may use property taxes only for public safety, education, infrastructure, natural resources, bond debt, employee retirement, and **operations and administration**. (So administrative services like purchasing are still an allowed use, but every dollar will be watched more closely.)
5. The Legislature must set a procedure that lets counties raise the exemption even further, by choice.

**Timing that matters for our tool:**
- The 2027 tax year funds the **FY 2027-28** budget. This is the first budget hit ($150,000 exemption).
- The 2028 tax year funds **FY 2028-29**. This is the full hit ($250,000 exemption).
- The state economist estimate quoted in the press: local governments lose about **$5 billion** in year one and close to **$9 billion** in year two, statewide.
- Counties are writing the FY 2027-28 budget **in spring and summer 2027**. That is our sales window.

Why small counties are hurt most: they have few businesses and a large share of their tax base is homes. When most home value becomes exempt, a big share of general revenue disappears, and they have little else to fall back on.

---

## 2. Florida statutes and what they mean for the tool

### 2.1 Section 129.03, Florida Statutes: Preparation and adoption of budget

Read from the 2026 Florida Statutes (official Legislature site). Most recently amended by ch. 2026-161, Laws of Florida.

**What it says (plain language):**

| Part | What it requires | Date / deadline |
|---|---|---|
| (1) | The property appraiser certifies the county's taxable value to the budget officer. The budget officer uses it to estimate the tax rate needed. | July 1 (through s. 200.065) |
| (2) | The Sheriff, Clerk, Tax Collector (in some counties) and Supervisor of Elections each send the BOCC a tentative budget. | June 1 (or May 1 if the board requires it) |
| (3) | The county budget officer prepares a tentative budget for every fund, which must **balance** (money in = money out). | — |
| (3)(a) | The BOCC reviews and changes the budget; it must stay balanced. | — |
| (3)(b)-(c) | A summary is advertised and public hearings are held. The tentative budget is posted online at least 5 days before the hearing; the final budget is posted within 30 days and kept online 5 years. | September hearings (TRIM process, s. 200.065) |
| **(3)(d)** | **The board must hold a budget workshop and do a "budget reduction exercise": find ways to cut next year's budget by 10% compared to this year, *without hurting essential services such as law enforcement or fire*, or legal obligations.** The exercise must be posted online, and it must happen **at least 14 days before the final budget is adopted.** | ≥14 days before final adoption |
| (3)(e) | Budgets must be posted online with: overview with charts, revenue and spending summaries by fund, department, program, debt, capital projects, staffing chart, reserves. Must show the proposed year, the current year, and the 4 years before. | — |
| (3)(f) | By October 15, the budget officer reports to the state Office of Economic and Demographic Research: spending per resident, debt per resident, median income, average county salary, % of budget on salaries and benefits, etc. | Oct 15 |
| (3)(g) | Quarterly posting of all county employee names, job titles and salaries. | Quarterly |
| (3)(h) | Publish a **budget development calendar** by **January 30** each year, listing department request deadlines, workshops, the reduction-exercise workshop, and hearings. | Jan 30 |

**What this means for our tool:**

1. **The 10% budget reduction exercise is our best selling point.** Every county *must* already do this every year. Our Plan Writer can produce a draft of that exercise: a list of savings ideas, sorted with "improve the process" first, and a clear flag on anything that touches essential services. We are not adding work; we make required work easier and better.
2. **"Without compromising essential public services"** matches our rule "protect the constraint" and "cut services only after process improvement and sharing." The tool should mark each service/step as *essential*, *legally required*, or *discretionary*.
3. **The budget must balance.** The What-If Planner should always show: revenue gap, savings found so far, gap remaining.
4. **The budget calendar (Jan 30) and the 14-day rule** give us natural deadlines to show on screen: "Your reduction workshop must be by [date]."
5. **Posting rules (3)(e)** mean the plan must be easy to export as a PDF with charts. Our Plan Writer should produce a printable/PDF page.
6. **Who uses it:** the statute names the **county budget officer** and the **Clerk** (who submits its own budget and, as auditor, pays the bills). These match our users.

### 2.2 Section 218.136, Florida Statutes: Offset for ad valorem revenue loss affecting fiscally constrained counties

Read from the 2026 Florida Statutes. Created by ch. 2024-261; most recently amended by ch. 2026-240.

**What it says (plain language):**

- Starting FY 2025-26, the Legislature sets aside money to **partly pay back fiscally constrained counties** for property tax they lose **because of the homestead amendment approved in November 2024** (the 2024 change that added an inflation adjustment to the homestead exemption).
- The money is split among those counties in **January** each year, in proportion to each county's loss.
- Each county must **apply to the Florida Department of Revenue by November 15** each year, with documents prepared by its **property appraiser**: the estimated drop in taxable value, current and prior-year tax rates, the "rolled-back rate" and the maximum rate allowed by majority vote.
- The loss is calculated as: **95% × (estimated drop in taxable value) × (the lower of the 2024 tax rate or this year's rate)**.
- If a county **fails to apply, it gets nothing** for that year.

**Important finding:** As of the 2026 statutes we read, the text of 218.136 talks about the **November 2024** amendment, **not** the November 2026 Amendment 3. We did not find a law yet that promises fiscally constrained counties a payback for Amendment 3 losses. The Legislature might add one in 2027, but a county should **not** count on it.

**What this means for our tool:**

1. **Do not assume state help.** In the What-If Planner, show "Possible state offset" as a separate line, set to **$0 by default**, that the user can type in. This keeps the plan honest.
2. **Reminder feature:** show a deadline card: "Apply to the Department of Revenue by Nov 15 for any offset you qualify for." Missing it means losing money; this is an easy win to show investors.
3. **The formula is reusable.** We can use the same simple formula (value lost × tax rate) to estimate the Amendment 3 revenue gap in our sample county. We label it an *estimate*.
4. **This law defines our market.** It applies to "fiscally constrained" counties, which are exactly our customers.

### 2.3 Related laws we found that matter

| Law | What it says | Why it matters |
|---|---|---|
| **s. 218.67** (fiscally constrained county definition) | A county is fiscally constrained if it is entirely inside a Rural Area of Opportunity, **or** if 1 mill of tax raises **$5 million or less**. | This is our customer list. In the app, a small badge can say "Fiscally constrained: Yes" when value of 1 mill ≤ $5M. |
| **s. 218.70-218.80** (Local Government Prompt Payment Act), esp. **s. 218.74** | The county must stamp each invoice with the date received. Goods and non-construction services must be paid within **45 days**. If late, the county owes **1% interest per month** (starting 30 days after the due date). | This is a hard, real cost of slow purchasing. The Time Finder can show "% of invoices paid within 45 days" and the Money Map can show "late-payment interest." |
| **s. 129.09** and the Clerk's constitutional role (Art. VIII, s. 1(d), Fla. Const.) | The Clerk acts as county auditor and custodian of county funds and must not pay bills that go beyond the budget. | Explains why the Clerk's "pre-audit" step exists in every purchase and why the Clerk is a key user. |
| **s. 287.055** (Consultants' Competitive Negotiation Act) | Architects, engineers, surveyors and similar professionals must be chosen by qualifications, using a set process. | Our demo should exclude these special purchases or mark them "special rules apply." |
| **County purchasing ordinance / policy** | Each county sets its **own** dollar limits for quotes, bids and board approval. Many Florida local governments require board approval somewhere around **$35,000-$50,000** (news report on Florida local government thresholds; several small county agendas in 2026 show policies built around "three quotes" and a $50,000 board level). | Limits differ by county, so the app must let the user **edit the thresholds**. Our sample uses typical numbers. |

---

## 3. How a typical small Florida county buys something (request to payment)

This is a composite (a "typical" picture) built from Florida statutes and common small-county purchasing policies. Every county is a little different.

### 3.1 The steps

| # | Step | Who does it | What happens |
|---|---|---|---|
| 1 | **Need identified / requisition** | Department staff (for example Road Department) | Staff fill out a requisition: what, how many, estimated cost, budget account. |
| 2 | **Department approval** | Department director | Director checks that it is needed and signs. |
| 3 | **Budget check (funds available)** | Budget office / Finance | Checks the budget line has enough money; "encumbers" (sets aside) the money. |
| 4 | **Get prices** (method depends on dollar amount) | Purchasing coordinator, with department | Under small limit: one quote or P-card. Middle range: usually **3 written quotes**. Above formal limit: public **bid (ITB) or RFP** with legal advertising, a set response window, public opening, evaluation. Or use a **cooperative contract** (state contract, other governments' contracts) to skip the bid. |
| 5 | **Approval to award** | County administrator, or **BOCC** above the board limit | Larger purchases go on a commission meeting agenda. Small counties often meet only **twice a month** and need agenda items in **~1-2 weeks before** the meeting. |
| 6 | **Purchase order issued** | Purchasing / Finance | PO created in the financial system and sent to the vendor. |
| 7 | **Vendor delivers / receiving** | Department | Department checks the goods and signs a receiving report. |
| 8 | **Invoice received** | Vendor → Clerk Finance (accounts payable) | Invoice must be date-stamped (Prompt Payment Act). Sometimes it is sent to the wrong office. |
| 9 | **Three-way match and Clerk pre-audit** | Clerk Finance / accounts payable | PO, receiving report and invoice are compared. The Clerk checks the purchase is legal, budgeted and properly approved. Mismatches go back to the department. |
| 10 | **Payment approval** | Clerk; in many counties the BOCC approves a list of bills ("warrant list") at a meeting | Check run or electronic payment is prepared. |
| 11 | **Payment** | Clerk Finance | Vendor is paid (check or electronic transfer). Must be within 45 days of a proper invoice. |

### 3.2 Where delays usually happen (wait time)

1. **Approval inboxes (steps 2, 3, 5).** Paper or email approvals sit while the approver is out in the field or busy. The work takes minutes; the wait takes days.
2. **Getting three quotes (step 4).** Vendors in rural areas are few and slow to answer. Staff chase vendors by phone.
3. **Commission meeting calendar (step 5).** If a purchase needs board approval and just misses the agenda deadline, it waits for the next meeting. This is a "batch" delay: up to 2-4 weeks.
4. **Formal bids (step 4).** Advertising rules and response windows add weeks. Needed for big purchases, but sometimes used when a cooperative contract would be faster.
5. **Receiving paperwork (step 7).** Goods arrive, but the receiving report is not sent to Finance, so the invoice cannot be matched.
6. **Invoice exceptions (step 9).** Price or quantity on the invoice does not match the PO, or no PO exists ("after-the-fact" purchase). Each exception loops back and adds days.
7. **Check-run schedule (steps 10-11).** Payments only run weekly or twice a month, or wait for the board's approval of the bills list.

### 3.3 Where costs usually happen

- **Staff time** at every step (hours × hourly cost including benefits). Small counties have very few people, so one person may cover purchasing, contracts and grants.
- **Rework** from errors and exceptions (the same work done twice).
- **Late-payment interest** (1% per month under s. 218.74) and lost early-payment discounts.
- **Advertising costs** for formal bids.
- **Higher prices** from rushed buys, small orders, or not using cooperative contracts.
- **Too much process for small buys:** a $200 purchase can go through almost the same 11 steps as a $20,000 one. This is often the biggest waste, and the simplest fix (P-cards, higher small-purchase limit).

### 3.4 Where the bottleneck (constraint) usually is

In a small county, the constraint is usually **a person, not a machine**: often the **single purchasing coordinator** (step 4) or the **one or two accounts payable clerks** at the Clerk's office (step 9). They run near 100% busy, so work piles up in front of them.

Key teaching point for the demo: **the step with the longest wait is not always the constraint.** The commission meeting (step 5) creates long waits, but it is a *calendar* problem, not a *capacity* problem. The constraint is the step whose people have the least spare capacity compared to the work coming in. If a budget cut removes hours from that step (for example, freezing the vacant buyer job), the whole process slows down and costs go up elsewhere. **That is exactly the warning our tool must show.**

---

## 4. Proposed screens

Design rule for all screens: one main task per screen, large text, plain words, a "What does this mean?" help link on every number, a "Next step" button at the bottom, and a progress bar showing steps 1-6. No login needed for the demo.

| # | Screen | What the user sees and does | Main output |
|---|---|---|---|
| 0 | **Home: "Your Amendment 3 gap"** | County name, badge "Fiscally constrained", 3 big numbers: estimated revenue loss FY 2027-28, FY 2028-29, and % of general fund. Key dates card (Jan 30 calendar, reduction workshop, Nov 15 DOR deadline). Button: "Start with one process: Buying something." | The size of the problem, in dollars. |
| 1 | **Process Mapper** | A left-to-right chain of step cards (requisition → … → payment). User can add, remove, rename or reorder steps, and choose who does each step. Sample data is pre-loaded. | A clear process map. |
| 2 | **Time Finder** | For each step: touch time vs wait time as a stacked bar; variation shown as a range (fastest / typical / slowest) and a simple "predictability" label (Steady / Unsteady / Very unsteady). Shows "% invoices paid within 45 days". | Where time is lost, and which steps are unpredictable. |
| 3 | **Money Map** | Each step card shows yearly cost (staff hours × hourly cost × number of purchases) plus rework and late interest. A simple bar chart, largest first. Total "cost to buy one thing" and yearly total. | Where the money goes. |
| 4 | **Constraint Finder** | Each step's utilization (how busy). The busiest step is highlighted in red with a shield icon: "This is your bottleneck. Protect it first." Short explanation of why. | The constraint, named in plain words. |
| 5 | **What-If Planner** | Option cards in 4 colored groups, in this fixed order: **1 Improve the process → 2 Share services → 3 Cut services → 4 Merge (last resort).** Groups 3 and 4 stay folded until the user has looked at 1 and 2. Turning an option on updates: savings, new cycle time, gap remaining. **Red warning** if an option removes capacity from the constraint or touches an essential or legally required service. | A chosen set of options and the money left to find. |
| 6 | **Plan Writer** | A plain-language plan for commissioners: the problem, what we found, recommended actions in order, savings, risks, warnings, timeline. Buttons: Print / Save as PDF. Formatted so it can be used for the s. 129.03(3)(d) budget reduction exercise. | A ready-to-share plan. |
| — | **Settings and sample data** | Edit county facts, thresholds (quote limit, bid limit, board limit), hourly costs. Button: "Reset to sample data." | — |
| — | **Glossary / Help** | All terms in Section 0, in plain language. | — |
| — | **About / Get help** (optional) | Our consulting offer: "Want us to map more processes with your team?" | Extra revenue path. |

---

## 5. Proposed sample data (all fictional)

We use a made-up county so we never misrepresent a real one: **"Palmetto County, Florida"** (fictional).

### 5.1 County profile

| Item | Sample value | Note |
|---|---|---|
| Population | 16,500 | Typical small rural county |
| Taxable value | $1.6 billion | |
| Value of 1 mill | $1.6 million | ≤ $5M, so fiscally constrained (s. 218.67) |
| County operating tax rate | 9.0 mills | |
| Property tax revenue (general fund) | $14.4 million | 1.6M × 9 |
| Total general fund | $26 million | |
| Homestead share of taxable value | 45% | |
| Estimated loss FY 2027-28 ($150k exemption) | about $2.3 million (≈9% of general fund) | Fictional estimate using value lost × tax rate |
| Estimated loss FY 2028-29 ($250k exemption + 5% cap) | about $3.9 million (≈15% of general fund) | Fictional estimate |
| Possible state offset | $0 (user can edit) | See Section 2.2 |
| Purchasing thresholds | P-card/one quote < $5,000; 3 quotes $5,000-$49,999; formal bid and BOCC approval ≥ $50,000 | Editable |
| Commission meetings | 2 per month | |

### 5.2 Purchasing process volume and staff

- About **2,600 purchases a year**: 70% small (< $5,000), 26% medium ($5,000-$49,999), 4% large (≥ $50,000).
- Staff and loaded hourly cost (pay + benefits): Department staff $32; Department director $55; Budget analyst $42; Purchasing coordinator (1 FTE) $40; County administrator $85; Accounts payable clerk (Clerk's office, 1.5 FTE) $34; Finance director (Clerk) $60.

### 5.3 Step data (typical medium purchase)

| # | Step | Role | Touch time (hrs) | Wait time (days): fast / typical / slow | Error/rework rate | Capacity used* |
|---|---|---|---|---|---|---|
| 1 | Requisition | Dept staff | 0.5 | 0 / 0.5 / 2 | 8% | 40% |
| 2 | Dept approval | Director | 0.2 | 0.5 / 2 / 7 | 2% | 55% |
| 3 | Budget check | Budget analyst | 0.3 | 0.5 / 1.5 / 5 | 5% | 60% |
| 4 | Get quotes / bid | Purchasing coordinator | 3.0 | 3 / 7 / 21 | 6% | **96% (constraint)** |
| 5 | Award approval | Administrator / BOCC | 0.3 | 1 / 3 / 28 | 1% | 50% |
| 6 | Issue PO | Purchasing coordinator | 0.5 | 0.5 / 1 / 3 | 3% | (shares step 4's person) |
| 7 | Receiving | Dept staff | 0.3 | 0 / 2 / 10 | 10% | 40% |
| 8 | Invoice received & logged | AP clerk | 0.2 | 0.5 / 2 / 8 | 7% | 85% |
| 9 | 3-way match & pre-audit | AP clerk | 0.5 | 1 / 3 / 12 | **15%** | 85% |
| 10 | Payment approval | Finance director / BOCC bill list | 0.1 | 1 / 5 / 14 | 1% | 45% |
| 11 | Payment | AP clerk | 0.1 | 0 / 2 / 7 | 1% | 85% |

\*Capacity used = yearly hours needed ÷ yearly hours available for that role. The tool calculates this from volume and touch time; these are the target sample results.

Designed "story" in the data (what the demo will reveal):
- Total typical cycle time ≈ **29 days**; slow cases reach **100+ days**, so some invoices miss the **45-day** payment rule and cost interest.
- More than **90% of the cycle time is waiting**, not working.
- **Purchasing coordinator (steps 4 + 6) is the constraint.** The commission meeting (step 5) has the most *variation*, but it is not the constraint.
- Biggest cost driver: small purchases going through the full process.

### 5.4 Sample What-If options

| Order | Type | Option | Effect in the model | Warning? |
|---|---|---|---|---|
| 1 | Improve | Use P-cards for purchases under $5,000 | Small buys skip steps 3-6 and 8-9; removes ~60% of load on the constraint | No |
| 1 | Improve | Electronic approvals with 2-day reminder | Cuts wait in steps 2, 3, 5, 10 by ~50% | No |
| 1 | Improve | Blanket POs for repeat supplies (fuel, parts) | Fewer POs; fewer quotes | No |
| 1 | Improve | Standard invoice instructions to vendors ("send to Clerk AP, show PO #") | Step 9 error rate 15% → 6% | No |
| 1 | Improve | Raise administrator approval limit (needs BOCC vote/ordinance change) | Fewer agenda waits | No (policy change noted) |
| 2 | Share | Use state and cooperative contracts instead of own bids | Fewer formal bids, lower advertising cost | No |
| 2 | Share | Shared purchasing staff with neighboring county or school district (interlocal agreement) | Adds capacity at constraint; splits cost | No |
| 3 | Cut | Freeze vacant second buyer position | Saves salary | **Yes: removes capacity from the constraint** |
| 3 | Cut | Reduce AP clerk hours | Saves salary | **Yes: raises late-payment risk (45-day rule)** |
| 3 | Cut | Pay vendors once a month instead of weekly | Saves staff time | **Yes: more late payments and interest** |
| 4 | Merge | Merge BOCC purchasing into the Clerk's finance office | One-time cost, future savings, needs agreements | Shown last; marked "big change, needs legal review" |

Each option has: yearly savings, one-time cost, steps affected, time change, risk level, needs-board-vote yes/no, and whether it touches the constraint or an essential service.

---

## 6. Proposed data model

Simple and file-based for the demo: sample data lives in a **JSON** file inside the app. User edits are kept in the browser's **localStorage**. There is **no database and no outside data API**, which matches the demo rules.

```
County
  id, name, population, taxableValue, millageRate, generalFundTotal,
  homesteadShare, fiscallyConstrained (calculated: value of 1 mill ≤ $5M),
  revenueLoss: { fy2027_28, fy2028_29 }, stateOffset (default 0),
  thresholds: { smallPurchaseMax, quoteMax, boardApprovalMin },
  keyDates: [ { label, date } ]

Role                       (a type of worker)
  id, title, office ("BOCC" | "Clerk" | "Department"),
  hourlyCost, fte, hoursPerYear (fte × ~1,800 productive hours)

Process
  id, name ("Buy something: request to payment"), countyId,
  yearlyVolume, volumeMix: { small, medium, large }

Step
  id, processId, order, name, roleId,
  touchHours,
  waitDays: { fast, typical, slow },
  reworkRate,
  appliesTo: ["small","medium","large"],
  essential (true/false), legallyRequired (true/false), lawNote

Option                     (a what-if idea)
  id, category ("improve" | "share" | "cut" | "merge"),
  title, plainDescription,
  yearlySavings, oneTimeCost,
  changes: [ { stepId, field, newValue | percentChange } ],
  capacityChange: [ { roleId, fteChange } ],
  needsBoardVote, riskLevel ("low" | "medium" | "high")

Scenario                   (the user's chosen set of options)
  id, processId, selectedOptionIds[], notes

Plan                       (generated, not stored as source data)
  scenarioId, createdDate, sections[] (problem, findings, actions,
  savings, warnings, timeline)
```

**Calculations the app does (simple math, no AI needed):**
- Cycle time = sum of (touch time + typical wait) for each step.
- Variation label = (slow − fast) ÷ typical. Below 2 = Steady, 2-5 = Unsteady, over 5 = Very unsteady.
- Step yearly cost = touch hours × hourly cost × volume that passes through the step × (1 + rework rate).
- Utilization = total yearly hours needed by a role ÷ that role's available hours. Highest = **constraint**.
- Gap remaining = revenue loss − state offset − savings from chosen options.
- **Warning rule:** show a red warning if an option lowers capacity of the constraint role, raises the constraint's utilization above 100%, or changes a step marked essential or legally required.

**Optional AI (not required for the demo):** the Plan Writer works with a built-in template. If we want an AI to polish the wording, it runs in a **Netlify Function** that holds the AI key in a **Netlify environment variable** (never in GitHub, never in the browser). The demo must still work fully if the AI is turned off.

**Suggested tech:** a static web app (for example React + Vite), a small chart library, and a print-friendly CSS page for the plan. Deploy on Netlify from the GitHub repository. Add a `.gitignore` that blocks `.env` files.

---

## 7. Proposed AI agent team

Each "agent" is an AI helper with one clear job. They work like a small startup team.

| Agent | Role | Main outputs | Checks it does |
|---|---|---|---|
| **1. Process Improvement Expert** (Lean, Six Sigma, TOC) | Owns the purchasing process map, the time and variation math, the constraint logic, and the improvement options. | Step list, formulas, option catalog, warning rules | "Is the constraint correctly found? Are improve/share options tried before cuts?" |
| **2. Florida Public Finance and Budget Analyst** | Knows county budgets, Amendment 3, s. 129.03, s. 218.136, the Prompt Payment Act, and the Clerk's role. | County sample profile, revenue-gap estimate, plan structure that fits the 10% reduction exercise | "Does the budget balance? Are legal deadlines right? Is any state money assumed that is not promised?" |
| **3. UX Designer (plain language and accessibility)** | Designs screens for non-technical county staff. | Wireframes, wording, color rules, help text | Reading level, large fonts, color contrast (WCAG), every abbreviation explained |
| **4. Builder (front-end developer)** | Writes the app code. | Working screens, data file, calculations, print/PDF page | Code runs, no outside data API, no secrets in code |
| **5. Tester (quality assurance)** | Tests every screen and every calculation. | Test checklist, automated tests for the math, bug list | Numbers match hand calculations; warnings appear when they should; works on a laptop and a projector |
| **6. DevOps and Security helper** | Sets up Netlify deploy, environment variables, `.gitignore`. | Netlify settings, deploy guide | No keys in GitHub; site works with AI turned off |
| **7. Pitch Coach / Storyteller** (optional) | Turns the demo into a 5-minute investor pitch. | Demo script, slide outline, business model (software + consulting) | Story is clear: problem → customer → solution → demo → money |

Suggested working order: Finance Analyst + Process Expert (data and rules) → UX Designer (screens) → Builder → Tester → DevOps → Pitch Coach.

---

## 8. Open questions for the team

1. Should the demo allow editing the process map, or only show the pre-loaded one? (Editing is nicer; showing only is faster to build.)
2. Do we want the optional AI wording in the Plan Writer, or keep it 100% template-based for reliability during the live pitch?
3. Which neighboring partner should the "share services" option name (generic "neighboring county" is safest)?

---

## 9. Sources

- Florida Statutes 2026, s. 129.03 (Preparation and adoption of budget): leg.state.fl.us
- Florida Statutes 2026, s. 218.136 (Offset for ad valorem revenue loss affecting fiscally constrained counties): leg.state.fl.us
- Florida Statutes 2026, s. 218.67 (definition of fiscally constrained county): leg.state.fl.us
- Florida Statutes 2026, s. 218.74 (Prompt Payment Act, payment due dates and interest): leg.state.fl.us
- Florida Division of Elections, Constitutional Initiatives page for "Increased Homestead Exemption; Lower Cap on Increases in Non-Homestead Property Assessments" (Ballot #3, 2026): constitutionalinitiatives.dos.fl.gov
- Florida House Final Bill Analysis, HJR 1F (2026 special session)
- Election results: WUSF, Tallahassee Democrat, Bay News 9, Ballotpedia (Amendment 3 approved with about 62%)
- County FAQs on Amendment 3 impact: Pinellas County Property Appraiser, Leon County, Orange County
- Florida local government purchasing thresholds: Gulf Breeze News report; 2026 agenda items from small Florida counties referencing three-quote purchasing policies
