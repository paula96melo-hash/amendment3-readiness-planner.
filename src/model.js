// The math. No outside data, no secrets. Plain JavaScript.
function compute(selectedIds) {
  const D = window.DEMO;
  const chosen = D.options.filter(o => selectedIds.includes(o.id));
  const steps = D.steps.map(s => {
    let hours = s.hours, wait = s.wait, sd = s.sd, cap = s.cap;
    chosen.forEach(o => o.effects.forEach(e => {
      if (e.step !== s.id) return;
      hours *= e.hours ?? 1; wait *= e.wait ?? 1; sd *= e.sd ?? 1; cap *= e.cap ?? 1;
    }));
    const util = D.ordersPerMonth / cap;           // 1.0 = 100% busy
    return { id: s.id, name: s.name, owner: s.owner, hours, wait, sd, cap, util,
             costPerOrder: hours * s.rate, fixed: s.fixed };
  });
  const orders = D.ordersPerMonth * 12;
  const fixedDelta = chosen.reduce((a, o) => a + (o.fixedDelta || 0), 0);
  const salarySaved = chosen.reduce((a, o) => a + (o.salarySaved || 0), 0);
  const labor = steps.reduce((a, s) => a + s.costPerOrder, 0) * orders;
  const fixed = steps.reduce((a, s) => a + s.fixed, 0) + fixedDelta;
  const once = chosen.reduce((a, o) => a + (o.once || 0), 0);
  // The constraint is the step with the highest utilization (least spare capacity).
  const constraint = steps.reduce((a, b) => (b.util > a.util ? b : a));
  const leadDays = steps.reduce((a, s) => a + s.wait, 0);
  const spreadDays = Math.sqrt(steps.reduce((a, s) => a + s.sd * s.sd, 0));
  // Cutting a salary only counts as a saving if the labor cost model does not already show it.
  const runningCost = labor + fixed;
  const warnings = [];
  steps.forEach(s => { if (s.util > 1) warnings.push(`${s.name} cannot keep up: it can do ${Math.round(s.cap)} orders a month but ${D.ordersPerMonth} arrive. Requests will pile up.`); });
  chosen.filter(o => o.type === "cut").forEach(o => {
    o.effects.forEach(e => { if (e.step === constraint.id) warnings.push(`"${o.name}" hits the constraint (${constraint.name}). This is the wrong place to cut.`); });
  });
  return { steps, labor, fixed, runningCost, salarySaved, once, constraint, leadDays, spreadDays, warnings, chosen,
           totalSaving: 0 };
}
function money(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
