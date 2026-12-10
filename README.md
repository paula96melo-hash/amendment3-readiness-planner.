# Steady Flow Advisors · Amendment 3 Readiness Planner
Steady Flow Advisors is a process improvement consulting company for small Florida counties. The Amendment 3 Readiness Planner is its software product.

Helps small Florida counties cut running costs after Amendment 3 by fixing the process first, then planning what they can afford to keep.

**Demo:** one service, buying something from request to payment, with sample data (no paid key needed).

## How it works
1. Map the process and find the constraint (slowest step).
2. See waiting time and variation, with money for each step.
3. Test what-ifs in order: improve, share, cut, merge last. Warns when a cut hits the constraint.
4. Get a plain-language plan for the Board of County Commissioners.

## Login
Supabase handles sign-in. The first account created becomes `super_admin`, later accounts are `staff` (see `supabase/migrations`). The URL and publishable key in `src/config.js` are public by design. Never put a secret or service-role key in GitHub.

## Run it
Serve the folder `src` (for example `python3 -m http.server` inside it) and open the address in a browser. No build step.

## Deploy
Netlify publishes the folder `src` (see `netlify.toml`). Secrets go only in Netlify environment variables.

## Team
Agents are in `.claude/agents`, skills in `.claude/skills`, knowledge in `knowledge/`. See `docs/agent-brains.md`.
