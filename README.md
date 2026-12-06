# Amendment 3 Readiness Planner
Helps small Florida counties cut running costs after Amendment 3 by fixing the process first, then planning what they can afford to keep.

**Demo:** one service, buying something from request to payment, with sample data (no paid key needed).

## How it works
1. Map the process and find the constraint (slowest step).
2. See waiting time and variation, with money for each step.
3. Test what-ifs in order: improve, share, cut, merge last. Warns when a cut hits the constraint.
4. Get a plain-language plan for the Board of County Commissioners.

## Run it
Open `src/index.html` in a browser. No build step.

## Deploy
Netlify publishes the folder `src` (see `netlify.toml`). Secrets go only in Netlify environment variables.

## Team
Agents are in `.claude/agents`, skills in `.claude/skills`, knowledge in `knowledge/`. See `docs/agent-brains.md`.
