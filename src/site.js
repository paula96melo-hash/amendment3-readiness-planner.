// Simple page router for the website (hash links like #/about) and the Netlify forms.
const PAGES = ["home", "about", "services", "planner", "contact"];
function showPage(p) {
  if (!PAGES.includes(p)) p = "home";
  document.querySelectorAll(".page").forEach(s => s.hidden = s.id !== "page-" + p);
  document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("on", a.dataset.page === p));
  document.title = (p === "home" ? "" : p[0].toUpperCase() + p.slice(1) + " · ") + "Steady Flow Advisors";
  window.scrollTo({ top: 0 });
}
function route() { showPage((location.hash.replace(/^#\/?/, "") || "home").split("/")[0]); }
document.addEventListener("click", e => {
  const el = e.target.closest("[data-page]");
  if (!el) return;
  e.preventDefault();
  location.hash = "#/" + el.dataset.page;
});
window.addEventListener("hashchange", route);
route();

document.querySelectorAll("form[data-netlify]").forEach(f => f.onsubmit = async e => {
  e.preventDefault();
  const msg = f.parentElement.querySelector(".formMsg") || f.querySelector(".formMsg");
  try {
    const r = await fetch("/", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(f)).toString() });
    if (!r.ok) throw 0;
    f.reset(); if (msg) msg.textContent = "Thank you! We received your message.";
  } catch (err) { if (msg) msg.textContent = "Sorry, that could not be sent right now."; }
});
