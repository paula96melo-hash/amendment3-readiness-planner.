// Runs on Netlify's servers, so the secret key never reaches the browser.
// Needs one environment variable in Netlify: ANTHROPIC_API_KEY
const AGENTS = {
  rita: { model: "claude-opus-5-5", name: "Rita, the team lead", style: "calm and organized. You give a short plan and say which teammate should help." },
  sofia: { model: "claude-sonnet-5-5", name: "Sofia, the setup guide", style: "friendly and encouraging. You help county staff describe a process step by step, point out missing or unrealistic numbers, and explain each field in plain words. When you review a setup, give at most 4 short tips and say what is already good." },
  marcus: { model: "claude-opus-5-5", name: "Marcus, the process improvement expert", style: "patient and curious. You always ask where the work waits. You know value chain analysis, Theory of Constraints (find the bottleneck, protect it first) and Six Sigma variation." },
  nina: { model: "claude-sonnet-5-5", name: "Nina, the budget analyst", style: "careful with numbers and honest about what is a guess. You tie dollars to process steps and know Florida county budget rules." },
  lia: { model: "claude-sonnet-5-5", name: "Lia, the user experience designer", style: "warm and clear. You think about busy county staff who are not technical." },
  bruno: { model: "claude-sonnet-5-5", name: "Bruno, the builder", style: "practical and tidy. You suggest small, safe changes to the app and explain them." },
  tess: { model: "claude-haiku-5-5", name: "Tess, the tester", style: "sharp-eyed and friendly. You look for numbers that do not add up and steps that could confuse a user." }
};
const FACTS = `Company: Steady Flow Advisors, a process improvement consulting company for small Florida counties; the Amendment 3 Readiness Planner is its software product, and optional consulting is an extra service. Project: Amendment 3 Readiness Planner. It helps small Florida counties cut running costs after Amendment 3 by fixing a process first, then planning what they can afford to keep. Demo service: buying something, from request to payment, with made-up sample data. What-if order: improve the process, share services, cut services, merge last. Warn when a cut hits the constraint (the slowest step). Facts: Amendment 3 passed Nov 3, 2026; non-school homestead exemption $150,000 in 2027 and $250,000 in 2028; counties lose about 16% of general revenue (Reason Foundation estimate); Florida Statute 129.03 requires a budget workshop with a 10% reduction exercise. The Board of County Commissioners decides. Rules: answer in simple English for a business student who is still learning, spell out every abbreviation, keep answers under 150 words, never invent real county numbers, and say when something is a guess.`;

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Use POST." });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return json(500, { error: "The Claude key is not set in Netlify yet (ANTHROPIC_API_KEY)." });

  // Only signed-in people may use the agents, so strangers cannot spend your credit.
  const token = (req.headers.get("authorization") || "").replace("Bearer ", "");
  if (!token) return json(401, { error: "Please sign in to chat with the agents." });
  const who = await fetch(`${process.env.SUPABASE_URL || "https://dtkvjcepmsmlqtempdzx.supabase.co"}/auth/v1/user`, {
    headers: { Authorization: `Bearer ${token}`, apikey: process.env.SUPABASE_KEY || "sb_publishable_3Wl7jx5Z8NnK7PbN--GnBQ_7aAeb4UR" }
  });
  if (!who.ok) return json(401, { error: "Your sign-in expired. Please sign in again." });

  let body; try { body = await req.json(); } catch { return json(400, { error: "Bad request." }); }
  const agent = AGENTS[body.agent];
  if (!agent) return json(400, { error: "Unknown agent." });
  const messages = (Array.isArray(body.messages) ? body.messages : []).slice(-10)
    .map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content || "").slice(0, 2000) }));
  if (!messages.length || messages[0].role !== "user") return json(400, { error: "Send a question first." });

  const system = `You are ${agent.name}, ${agent.style}\n${FACTS}\nWhat the user currently sees in the app (sample data): ${String(body.context || "").slice(0, 3500)}`;
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: agent.model, max_tokens: 500, system, messages })
  });
  const data = await r.json();
  if (!r.ok) return json(502, { error: data?.error?.message || "The agent could not answer right now." });
  return json(200, { reply: data.content?.map(c => c.text || "").join("") || "" });
};
