// SAMPLE DATA. The county below is fictional. Numbers are made up for the class demo.
window.DEMO = {
  county: "Sample County (fictional)",
  generalRevenue: 24000000,   // yearly general revenue, dollars
  lossPercent: 16,            // Reason Foundation estimate for counties statewide
  ordersPerMonth: 100,        // purchase requests the county gets each month
  steps: [
    { id: "request",  name: "Request submitted",       owner: "Department staff",     hours: 0.5,  rate: 28, wait: 0.5, sd: 0.3, cap: 400, fixed: 0 },
    { id: "approve",  name: "Supervisor approval",     owner: "Department head",      hours: 0.3,  rate: 45, wait: 2.0, sd: 1.5, cap: 300, fixed: 0 },
    { id: "budget",   name: "Budget check",            owner: "Clerk's finance staff",hours: 0.4,  rate: 38, wait: 1.5, sd: 1.0, cap: 250, fixed: 0 },
    { id: "quotes",   name: "Quotes and bids",         owner: "Purchasing officer",   hours: 3.0,  rate: 42, wait: 6.0, sd: 4.0, cap: 90,  fixed: 0 },
    { id: "board",    name: "Commissioner approval",   owner: "Board of County Commissioners", hours: 0.6, rate: 60, wait: 9.0, sd: 6.0, cap: 200, fixed: 0 },
    { id: "po",       name: "Purchase order issued",   owner: "Purchasing officer",   hours: 0.5,  rate: 42, wait: 1.0, sd: 0.5, cap: 200, fixed: 0 },
    { id: "receive",  name: "Goods received",          owner: "Department staff",     hours: 0.4,  rate: 28, wait: 3.0, sd: 2.0, cap: 300, fixed: 0 },
    { id: "invoice",  name: "Invoice matched",         owner: "Clerk's finance staff",hours: 0.8,  rate: 38, wait: 4.0, sd: 3.0, cap: 160, fixed: 0 },
    { id: "pay",      name: "Payment sent",            owner: "Clerk's finance staff",hours: 0.4,  rate: 38, wait: 2.0, sd: 1.0, cap: 250, fixed: 12000 }
  ],
  // type order is the order we recommend: improve, share, cut, merge last
  options: [
    { id: "i1", type: "improve", name: "Raise the commissioner-approval limit",
      desc: "Only purchases above a higher dollar limit go to the board. Smaller ones are approved by the administrator.",
      effects: [{ step: "board", hours: 0.4, wait: 0.35, sd: 0.4 }], once: 0 },
    { id: "i2", type: "improve", name: "Standard quote forms and approved-vendor list",
      desc: "Buyers use one form and a pre-approved vendor list, so each purchase needs less searching and paperwork.",
      effects: [{ step: "quotes", hours: 0.6, wait: 0.6, sd: 0.5, cap: 1.5 }], once: 2000 },
    { id: "i3", type: "improve", name: "Match invoices on the computer",
      desc: "The computer checks invoice, purchase order and receipt. Staff only look at the ones that do not match.",
      effects: [{ step: "invoice", hours: 0.4, wait: 0.5, sd: 0.4, cap: 1.8 }], once: 5000, fixedDelta: 6000 },
    { id: "s1", type: "share", name: "Share purchasing with a neighboring county",
      desc: "Two counties use one purchasing office and one bid process.",
      effects: [{ step: "quotes", hours: 0.7, wait: 0.9, cap: 1.4 }, { step: "po", hours: 0.8 }], once: 8000 },
    { id: "c1", type: "cut", name: "Remove one purchasing position",
      desc: "Save one salary. Fewer people means less capacity at the purchasing steps.",
      effects: [{ step: "quotes", cap: 0.5, wait: 1.6 }, { step: "po", cap: 0.5 }], once: 0, salarySaved: 62000 },
    { id: "c2", type: "cut", name: "Remove one finance clerk",
      desc: "Save one salary. Fewer people means less capacity at the budget, invoice and payment steps.",
      effects: [{ step: "invoice", cap: 0.6, wait: 1.4 }, { step: "budget", cap: 0.7 }], once: 0, salarySaved: 54000 },
    { id: "m1", type: "merge", name: "Merge purchasing into the administrator's office",
      desc: "Last resort. One office handles purchasing and administration.",
      effects: [{ step: "po", hours: 0.8 }, { step: "quotes", hours: 0.9 }], once: 10000, salarySaved: 40000 }
  ]
};
