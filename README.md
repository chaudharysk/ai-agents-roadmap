# Agent Fieldguide

**A focused December 2026 roadmap for learning AI agent engineering.**

This is a deliberately selective learning guide for people who already understand basic Python and machine learning. Instead of collecting frameworks or finishing whole courses, study the relevant sections of current official resources, build a working project, and measure its results.

## Study path

| Dates | Core module | Hours (estimated) |
| --- | --- | ---: |
| Dec 1–5 | Foundations and native tool calling | 12 |
| Dec 6–10 | Agent Skills engineering | 12 |
| Dec 11–14 | Model Context Protocol (MCP) | 10 |
| Dec 15–19 | Context, retrieval and memory | 12 |
| Dec 20–24 | Orchestration and agent harnesses | 12 |
| Dec 25–28 | Evaluation, safety and reliability | 10 |
| Dec 29–31 | Ship the portfolio project | 8 |
| **Total** | **34 learning checkpoints** | **76** |

The site includes exact reading sections, intentional omissions, a build exercise and completion criteria for every module. Learning progress is stored only in the reader's browser. It does not require an account, analytics, or an API key.

## Modern reference points

- [Agent Skills specification](https://agentskills.io/specification)
- [MCP architecture](https://modelcontextprotocol.io/docs/learn/architecture)
- [Function calling](https://developers.openai.com/api/docs/guides/function-calling)
- [LangGraph quickstart](https://docs.langchain.com/oss/python/langgraph/quickstart)
- [Context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Agent evaluation](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

The full curated curriculum, including what to study and skip within each resource, is in [`assets/roadmap.js`](assets/roadmap.js). Sources were reviewed on 28 November 2026; consult each official project's current documentation if implementation details change. Estimates are suggested study budgets, not official course durations.

## Run locally

Open `index.html` in a browser, or serve this directory with any static HTTP server. No build step or external asset downloads are necessary.

## Project structure

- `index.html` — page structure and learning guide
- `assets/roadmap.js` — editable curriculum and selected sources
- `assets/app.js` — search, progress tracking, navigation, and theme controls
- `assets/style.css` — responsive styles and print layout
- `assets/favicon.svg` — site icon
- `.nojekyll` — serves files directly on GitHub Pages

## Scope

The roadmap is educational and uses harmless, public or synthetic datasets. The capstone deliberately emphasizes read-only integrations, validated tools, human approvals, reproducible evaluations, and transparent limitations. A month of structured work provides a foundation, not a guarantee of expertise.
