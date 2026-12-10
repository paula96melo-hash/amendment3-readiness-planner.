const D = window.DEMO;
const SAMPLE = JSON.parse(JSON.stringify({ county: D.county, generalRevenue: D.generalRevenue, lossPercent: D.lossPercent, ordersPerMonth: D.ordersPerMonth, steps: D.steps }));
try { const saved = JSON.parse(localStorage.getItem("a3plan") || "null"); if (saved && saved.steps && saved.steps.length) Object.assign(D, saved); } catch (e) {}
let selected = [];
const $ = id => document.getElementById(id);
const base = () => compute([]);

function persist() { try { localStorage.setItem("a3plan", JSON.stringify({ county: D.county, generalRevenue: D.generalRevenue, lossPercent: D.lossPercent, ordersPerMonth: D.ordersPerMonth, steps: D.steps })); $("saveNote").textContent = "Saved in this browser."; } catch (e) { $("saveNote").textContent = ""; } }
const FIELDS = [["name", "Step name", "text"], ["owner", "Who does it", "text"], ["hours", "Hours", "number"], ["rate", "$ per hour", "number"], ["wait", "Wait (days)", "number"], ["sd", "Swing (days)", "number"], ["cap", "Capacity per month", "number"]];
function renderSetup() {
  $("sCounty").value = D.county; $("sRevenue").value = D.generalRevenue; $("sLoss").value = D.lossPercent; $("sOrders").value = D.ordersPerMonth;
  $("stepTable").innerHTML = "<tr><th>#</th>" + FIELDS.map(f => `<th>${f[1]}</th>`).join("") + "<th></th></tr>" +
    D.steps.map((s, i) => `<tr><td>${i + 1}</td>` + FIELDS.map(f => `<td><input data-i="${i}" data-f="${f[0]}" type="${f[2]}" ${f[2] === "number" ? 'step="any" min="0"' : ""} value="${String(s[f[0]]).replace(/"/g, "&quot;")}"></td>`).join("") +
      `<td><button class="x" data-del="${i}" title="Remove this step">✕</button></td></tr>`).join("");
  document.querySelectorAll("#stepTable input").forEach(el => el.onchange = e => {
    const f = e.target.dataset.f, i = +e.target.dataset.i;
    D.steps[i][f] = e.target.type === "number" ? Math.max(0, parseFloat(e.target.value) || 0) : e.target.value;
    if (f === "cap" && !D.steps[i].cap) D.steps[i].cap = 1;
    persist(); render();
  });
  document.querySelectorAll("#stepTable [data-del]").forEach(b => b.onclick = () => { if (D.steps.length > 1) { D.steps.splice(+b.dataset.del, 1); persist(); renderSetup(); render(); } });
}
[["sCounty", "county", false], ["sRevenue", "generalRevenue", true], ["sLoss", "lossPercent", true], ["sOrders", "ordersPerMonth", true]].forEach(([id, k, num]) =>
  $(id).onchange = e => { D[k] = num ? Math.max(num && k === "ordersPerMonth" ? 1 : 0, parseFloat(e.target.value) || 0) : e.target.value; persist(); render(); });
$("addStep").onclick = () => { D.steps.push({ id: "s" + Date.now(), name: "New step", owner: "Who does it", hours: 0.5, rate: 35, wait: 1, sd: 0.5, cap: 200, fixed: 0 }); persist(); renderSetup(); render(); };
$("loadSample").onclick = () => { Object.assign(D, JSON.parse(JSON.stringify(SAMPLE))); selected = []; persist(); renderSetup(); render(); };
$("toMap").onclick = () => setTab("map");

function setTab(t) {
  document.querySelectorAll(".tab").forEach(s => s.hidden = s.id !== "tab-" + t);
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === t && !b.dataset.scroll));
  $("kpibar").hidden = t === "agents" || t === "about";
  $("productbar").hidden = t === "about";
  window.scrollTo({ top: 0 });
}
document.querySelectorAll("#tabs button").forEach(b => b.onclick = () => { setTab(b.dataset.tab); if (b.dataset.scroll) setTimeout(() => $(b.dataset.scroll).scrollIntoView({ behavior: "smooth" }), 50); });

function summary() {
  const b = base(), c = compute(selected);
  return `Selected options: ${c.chosen.map(o => o.name).join("; ") || "none"}. Days from request to payment: ${c.leadDays.toFixed(1)} (before ${b.leadDays.toFixed(1)}). Constraint: ${c.constraint.name} at ${Math.round(c.constraint.util * 100)}% busy. Yearly running cost: ${money(c.runningCost - c.salarySaved)} (before ${money(b.runningCost)}). Warnings: ${c.warnings.length ? c.warnings.join(" ") : "none"}.`;
}
window.appSummary = summary;

function chart(b, c) {
  const max = Math.max(...b.steps.map(s => s.wait)) * 1.1;
  return c.steps.map((s, i) => {
    const w0 = b.steps[i].wait / max * 100, w1 = s.wait / max * 100;
    return `<div class="row"><span>${s.name}</span><div class="bars">
      <i class="old" style="width:${w0}%"></i>${selected.length ? `<i class="new" style="width:${w1}%"></i>` : ""}</div>
      <b>${s.wait.toFixed(1)}</b></div>`;
  }).join("") + `<p class="help"><i class="dot old"></i> today ${selected.length ? `<i class="dot new"></i> with your choices` : ""}</p>`;
}

function render() {
  if (!D.steps.length) return;
  const b = base(), c = compute(selected);
  const salarySaving = c.salarySaved;
  const totalSaving = (b.runningCost - c.runningCost) + salarySaving;
  const gap = D.generalRevenue * D.lossPercent / 100;

  $("kpibar").innerHTML = [
    ["Days, request to payment", c.leadDays.toFixed(1), `today ${b.leadDays.toFixed(1)}`],
    ["Swing (variation)", "± " + c.spreadDays.toFixed(1) + " days", `today ± ${b.spreadDays.toFixed(1)}`],
    ["Yearly running cost", money(c.runningCost - salarySaving), `today ${money(b.runningCost)}`],
    ["Yearly savings", money(totalSaving), `one-time cost ${money(c.once)}`]
  ].map(k => `<div class="kpi"><small>${k[0]}</small><b>${k[1]}</b><span>${k[2]}</span></div>`).join("");

  $("flow").innerHTML = c.steps.map((s, i) => {
    const isC = s.id === c.constraint.id, pct = Math.round(s.util * 100);
    return `<div class="stepcard ${isC ? "constraint" : ""} ${s.util > 1 ? "over" : ""}">
      ${isC ? `<em class="badge">Constraint</em>` : ""}
      <div class="n">${i + 1}</div>
      <h4>${s.name}</h4><small>${s.owner}</small>
      <div class="meter"><i style="width:${Math.min(100, pct)}%"></i></div>
      <div class="mrow"><span>Busy</span><b>${pct}%</b></div>
      <div class="mrow"><span>Wait</span><b>${s.wait.toFixed(1)} days</b></div>
      <div class="mrow"><span>Swing</span><b>± ${s.sd.toFixed(1)}</b></div>
      <div class="mrow"><span>Cost per order</span><b>${money(s.costPerOrder)}</b></div></div>`;
  }).join("");
  $("chart").innerHTML = chart(b, c);

  const groups = [["improve", "1 · Improve the process first"], ["share", "2 · Share services"], ["cut", "3 · Cut services"], ["merge", "4 · Merge last"]];
  $("options").innerHTML = groups.map(([t, label]) => `<div class="card group g-${t}"><h3>${label}</h3>` +
    D.options.filter(o => o.type === t).map(o => `<label class="opt ${selected.includes(o.id) ? "on" : ""}"><input type="checkbox" data-id="${o.id}" ${selected.includes(o.id) ? "checked" : ""}>
      <span><b>${o.name}</b><small>${o.desc}</small></span></label>`).join("") + "</div>").join("");
  document.querySelectorAll("#options input").forEach(el => el.onchange = e => {
    const id = e.target.dataset.id;
    selected = e.target.checked ? [...selected, id] : selected.filter(x => x !== id);
    render();
  });
  $("warnings").innerHTML = c.warnings.length
    ? c.warnings.map(w => `<div class="warn">⚠ ${w}</div>`).join("")
    : `<div class="ok">✔ No warnings. No step is overloaded and no cut hits the constraint.</div>`;

  $("gap").innerHTML = `The county could lose about <b>${money(gap)}</b> a year (${D.lossPercent}% of ${money(D.generalRevenue)}; sample figure from a statewide estimate). Fixing this one process closes <b>${(totalSaving / gap * 100).toFixed(1)}%</b> of that gap. Use the same method on other processes to close the rest.`;

  const names = c.chosen.map(o => `${o.name} (${o.type})`);
  $("plan").textContent =
`PLAN FOR THE BOARD OF COUNTY COMMISSIONERS
${D.county} · Service reviewed: buying something, from request to payment

1. WHERE WE ARE
It takes about ${b.leadDays.toFixed(1)} days to go from request to payment, with a swing of about ± ${b.spreadDays.toFixed(1)} days. The process costs about ${money(b.runningCost)} a year to run. The slowest step is "${b.constraint.name}", used at ${Math.round(b.constraint.util * 100)}% of its capacity.

2. WHAT WE CHOSE (order: improve, share, cut, merge last)
${names.length ? names.map(n => "- " + n).join("\n") : "- Nothing chosen yet."}

3. WHAT WE EXPECT
Days from request to payment: ${c.leadDays.toFixed(1)} (was ${b.leadDays.toFixed(1)}).
Yearly savings: ${money(totalSaving)}. One-time cost: ${money(c.once)}.
This closes ${(totalSaving / gap * 100).toFixed(1)}% of a possible ${money(gap)} yearly gap.

4. WARNINGS
${c.warnings.length ? c.warnings.map(w => "- " + w).join("\n") : "- None."}

5. NOTE
All numbers are sample data for a class demo. Replace them with the county's own numbers before any real decision. The Board of County Commissioners decides.`;
}
$("copy").onclick = () => { navigator.clipboard.writeText($("plan").textContent); $("copy").textContent = "Copied!"; setTimeout(() => $("copy").textContent = "Copy the plan", 1500); };
$("reset").onclick = () => { selected = []; render(); };
$("best").onclick = () => { selected = ["i1", "i2", "i3", "s1"]; render(); };

// ---------- Helpers inside each tab ----------
function setupText() {
  return `Set up tab. County: ${D.county}; yearly general revenue $${D.generalRevenue}; expected loss ${D.lossPercent}%; requests per month ${D.ordersPerMonth}. Steps: ` +
    D.steps.map((s, i) => `${i + 1}. ${s.name} (${s.owner}) hours ${s.hours}, $${s.rate}/hour, wait ${s.wait} days, swing ${s.sd} days, capacity ${s.cap}/month`).join("; ") + ".";
}
const HELPERS = {
  setup: { agent: "sofia", name: "Sofia", role: "Setup guide", tip: "Ask me anything about filling in the steps.", review: "Please review my setup and give me tips.",
    chips: ["What is the swing?", "How do I find the capacity?", "What if I do not know the numbers?"] },
  map: { agent: "marcus", name: "Marcus", role: "Process expert", tip: "Ask me about the constraint, waiting time or variation.", review: "Explain what these cards tell me.",
    chips: ["Why is this step the constraint?", "What should I fix first?", "What does swing mean for a county?"] },
  whatif: { agent: "nina", name: "Nina", role: "Budget analyst", tip: "Ask me about savings, costs or the order of the options.", review: "Which options look best, and why?",
    chips: ["Why improve before cutting?", "Is my mix realistic?", "What is missing from these savings?"] },
  plan: { agent: "rita", name: "Rita", role: "Team lead", tip: "Ask me how to present this plan to the commissioners.", review: "How should I present this plan in two minutes?",
    chips: ["What will commissioners ask?", "What are the risks?", "What is the next step for the county?"] }
};
async function callAgent(agent, messages, context) {
  const token = window.getToken ? await window.getToken() : null;
  if (!token) return { error: "Please sign in first. Guests cannot chat with the agents." };
  try {
    const r = await fetch("/.netlify/functions/agent", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + token },
      body: JSON.stringify({ agent, messages, context }) });
    const data = await r.json();
    return r.ok ? { reply: data.reply } : { error: data.error || "something went wrong." };
  } catch (e) { return { error: "could not reach the agent server." }; }
}
function buildHelpers() {
  Object.entries(HELPERS).forEach(([tab, h]) => {
    const box = document.createElement("div"); box.className = "card helper";
    box.innerHTML = `<div class="hHead"><div class="av">${h.name[0]}</div><div><b>Ask ${h.name}, ${h.role.toLowerCase()}</b><small>${h.tip}</small></div></div>
      <div class="chips">${[h.review, ...h.chips].map((c, i) => `<button type="button" class="chip ${i === 0 ? "main" : ""}">${i === 0 ? "✨ " : ""}${c}</button>`).join("")}</div>
      <div class="hChat"></div>
      <form class="hForm"><input placeholder="Type your question..." autocomplete="off"><button class="btn">Ask</button></form>`;
    $("tab-" + tab).appendChild(box);
    const chat = box.querySelector(".hChat"), input = box.querySelector("input"), hist = [];
    const add = (cls, t) => { const d = document.createElement("div"); d.className = "msg " + cls; d.textContent = t; chat.appendChild(d); chat.scrollTop = 1e6; return d; };
    const ask = async q => {
      if (!q) return; input.value = ""; hist.push({ role: "user", content: q }); add("me", q);
      const w = add("bot", "Thinking...");
      const res = await callAgent(h.agent, hist, (tab === "setup" ? setupText() + " " : "The user is on the " + tab + " tab. ") + summary());
      w.textContent = res.reply || "Sorry: " + res.error;
      if (res.reply) hist.push({ role: "assistant", content: res.reply }); else hist.pop();
    };
    box.querySelectorAll(".chip").forEach(b => b.onclick = () => ask(b.textContent.replace("✨ ", "")));
    box.querySelector("form").onsubmit = e => { e.preventDefault(); ask(input.value.trim()); };
  });
}

// ---------- Agents ----------
const AGENTS = [
  ["sofia", "Sofia", "Setup guide", "sonnet"], ["rita", "Rita", "Team lead", "opus"], ["marcus", "Marcus", "Process expert", "opus"], ["nina", "Nina", "Budget analyst", "sonnet"],
  ["lia", "Lia", "Designer", "sonnet"], ["bruno", "Bruno", "Builder", "sonnet"], ["tess", "Tess", "Tester", "haiku"]
];
let agent = "marcus", history = [];
function renderPick() {
  $("agentPick").innerHTML = AGENTS.map(a => `<button data-a="${a[0]}" class="${a[0] === agent ? "on" : ""}"><b>${a[1]}</b><small>${a[2]}</small></button>`).join("");
  document.querySelectorAll("#agentPick button").forEach(b => b.onclick = () => { agent = b.dataset.a; history = []; $("chat").innerHTML = ""; renderPick(); say("bot", `Hi, I'm ${AGENTS.find(a => a[0] === agent)[1]}. Ask me a question about what you see in the app.`); });
}
function say(who, text) { const d = document.createElement("div"); d.className = "msg " + who; d.textContent = text; $("chat").appendChild(d); $("chat").scrollTop = 1e6; return d; }
$("chatForm").onsubmit = async e => {
  e.preventDefault();
  const q = $("chatInput").value.trim(); if (!q) return;
  const token = window.getToken ? await window.getToken() : null;
  if (!token) { $("chatNote").textContent = "Please sign in first. Guests cannot chat with the agents."; return; }
  $("chatNote").textContent = ""; $("chatInput").value = ""; $("chatSend").disabled = true;
  history.push({ role: "user", content: q }); say("me", q);
  const wait = say("bot", "Thinking...");
  try {
    const r = await fetch("/.netlify/functions/agent", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + token },
      body: JSON.stringify({ agent, messages: history, context: summary() }) });
    const data = await r.json();
    wait.textContent = r.ok ? data.reply : "Sorry: " + (data.error || "something went wrong.");
    if (r.ok) history.push({ role: "assistant", content: data.reply }); else history.pop();
  } catch { wait.textContent = "Sorry: could not reach the agent server."; history.pop(); }
  $("chatSend").disabled = false;
};
renderPick(); say("bot", "Hi, I'm Marcus. Ask me a question about what you see in the app.");
buildHelpers();
renderSetup();
render();
setTab("about");
document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => setTab(b.dataset.go));

$("contactForm").onsubmit = async e => {
  e.preventDefault();
  const f = e.target;
  try {
    const r = await fetch("/", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(f)).toString() });
    if (!r.ok) throw 0;
    f.reset(); $("contactMsg").textContent = "Thank you! Your message was sent.";
  } catch (err) { $("contactMsg").textContent = "Sorry, the message could not be sent right now."; }
};
