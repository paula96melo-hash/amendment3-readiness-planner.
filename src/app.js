const D = window.DEMO;
let selected = [];
const $ = id => document.getElementById(id);
const base = () => compute([]);

function render() {
  const b = base(), c = compute(selected);
  const processSaving = b.runningCost - c.runningCost;       // from doing the work better
  const salarySaving = c.salarySaved;                         // from cutting or merging jobs
  const totalSaving = processSaving + salarySaving;
  const gap = D.generalRevenue * D.lossPercent / 100;

  // Screen 1: map with times and money
  $("map").innerHTML = c.steps.map((s, i) => {
    const isC = s.id === c.constraint.id;
    const w = Math.min(100, s.util * 100);
    return `<div class="step ${isC ? "constraint" : ""}">
      <div class="num">${i + 1}</div>
      <div class="info"><b>${s.name}</b><span>${s.owner}</span>
        <div class="bar"><i style="width:${w}%" class="${s.util > 1 ? "over" : ""}"></i></div>
        <small>Busy level ${Math.round(s.util * 100)}% of capacity ${isC ? "· <strong>CONSTRAINT: the slowest step. Protect it first.</strong>" : ""}</small></div>
      <div class="nums"><div>${s.wait.toFixed(1)} days wait<br><small>± ${s.sd.toFixed(1)} days (variation)</small></div>
      <div>${money(s.costPerOrder)} per order</div></div></div>`;
  }).join("");

  // KPI cards
  $("kpis").innerHTML = [
    ["Days from request to payment", c.leadDays.toFixed(1), `before: ${b.leadDays.toFixed(1)}`],
    ["Typical swing in days (variation)", "± " + c.spreadDays.toFixed(1), `before: ± ${b.spreadDays.toFixed(1)}`],
    ["Yearly running cost of buying", money(c.runningCost - salarySaving), `before: ${money(b.runningCost)}`],
    ["Yearly savings", money(totalSaving), `one-time cost: ${money(c.once)}`]
  ].map(k => `<div class="kpi"><small>${k[0]}</small><b>${k[1]}</b><span>${k[2]}</span></div>`).join("");

  // Gap
  $("gap").innerHTML = `The county could lose about <b>${money(gap)}</b> a year (${D.lossPercent}% of ${money(D.generalRevenue)}; sample figure from a statewide estimate). 
    Fixing this one process closes <b>${(totalSaving / gap * 100).toFixed(1)}%</b> of that gap. Use the same method on other processes to close the rest.`;

  // Options by group
  const groups = [["improve", "1. Improve the process first"], ["share", "2. Share services"], ["cut", "3. Cut services"], ["merge", "4. Merge last"]];
  $("options").innerHTML = groups.map(([t, label]) => `<div class="group g-${t}"><h3>${label}</h3>` +
    D.options.filter(o => o.type === t).map(o => `<label class="opt"><input type="checkbox" data-id="${o.id}" ${selected.includes(o.id) ? "checked" : ""}>
      <span><b>${o.name}</b><br><small>${o.desc}</small></span></label>`).join("") + "</div>").join("");
  document.querySelectorAll("#options input").forEach(el => el.onchange = e => {
    const id = e.target.dataset.id;
    selected = e.target.checked ? [...selected, id] : selected.filter(x => x !== id);
    render();
  });

  // Warnings
  $("warnings").innerHTML = c.warnings.length
    ? c.warnings.map(w => `<div class="warn">⚠ ${w}</div>`).join("")
    : `<div class="ok">✔ No warnings. No step is overloaded and no cut hits the constraint.</div>`;

  // Plan writer
  const names = c.chosen.map(o => `${o.name} (${o.type})`);
  $("plan").textContent =
`PLAN FOR THE BOARD OF COUNTY COMMISSIONERS
${D.county} · Service reviewed: buying something, from request to payment

1. WHERE WE ARE
It takes about ${b.leadDays.toFixed(1)} days to go from request to payment, with a swing of about ± ${b.spreadDays.toFixed(1)} days. The process costs about ${money(b.runningCost)} a year to run. The slowest step is "${b.constraint.name}", used at ${Math.round(b.constraint.util * 100)}% of its capacity.

2. WHAT WE CHOSE (in the order: improve, share, cut, merge last)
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
render();
