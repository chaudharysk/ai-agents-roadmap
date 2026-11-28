/*
 * Curated curriculum, reviewed against first-party docs and published research
 * on 28 November 2026. Edit this file to update the study path.
 * Times are planning estimates, not durations promised by the resources.
 */
window.ROADMAP_DATA = {
  updated: '28 November 2026',
  modules: [
    {
      id: 'foundations', number: '01', name: 'Foundations & tool calling', short: 'Agent fundamentals',
      dates: 'Dec 1–5', hours: 12, category: 'Build from scratch',
      summary: 'Understand the mechanics before adding a framework. Implement one bounded agent loop with typed tools.',
      topics: [
        { id: 'f1', title: 'Agent vs workflow vs chat completion', detail: 'Know when a conventional function or a fixed workflow is sufficient, and when the model needs to decide the next action.' },
        { id: 'f2', title: 'The observation loop', detail: 'Explain model → tool request → validated execution → actual result → next decision. Stop on a final response or a fixed step limit.' },
        { id: 'f3', title: 'Typed tools and JSON Schema', detail: 'Define small, well-described Python functions. Validate arguments and structured results instead of trusting free-form text.' },
        { id: 'f4', title: 'Modern model APIs', detail: 'Make requests, pass tool-call outputs back with their IDs, handle missing data and errors, and return a validated final object. Use one provider.' },
        { id: 'f5', title: 'Python engineering essentials', detail: 'Use type hints, Pydantic models, environment-based secrets, exceptions, timeouts, and basic async/await. Keep dependencies pinned.' }
      ],
      resources: [
        { title: 'Building Effective Agents', publisher: 'Anthropic · Concept guide', minutes: 25, url: 'https://www.anthropic.com/research/building-effective-agents', study: 'Sections 01–03 and the core distinction in section 04: augmented LLMs, fixed workflows, routing and autonomous agent loops.', skip: 'Treat the 2024 tool and framework recommendations as historical; use this article for architecture, not current API setup.' },
        { title: 'Thought–Action–Observation Cycle', publisher: 'Hugging Face · Agents Course, Unit 1', minutes: 15, url: 'https://huggingface.co/learn/agents-course/unit1/agent-steps-and-structure', study: 'Only the core components and the worked observation-cycle example. Trace what the application executes versus what the model returns.', skip: 'Skip the older Dummy Agent Library prompt-parsing exercise. Use native typed function calls instead.' },
        { title: 'Function Calling', publisher: 'OpenAI · Current API docs', minutes: 60, url: 'https://developers.openai.com/api/docs/guides/function-calling', study: 'The tool-calling flow, function example, defining functions, handling function calls, and strict mode. Select Python and the Responses API where offered.', skip: 'Ignore the legacy Chat Completions variants, other languages, custom tool grammars, and streaming until the basic loop works.' },
        { title: 'Structured Model Outputs', publisher: 'OpenAI · Current API docs', minutes: 35, url: 'https://developers.openai.com/api/docs/guides/structured-outputs', study: 'Structured Outputs vs JSON mode, one Python/Pydantic schema example, and how refusals or incomplete results are handled.', skip: 'Do not memorize the entire JSON Schema reference or follow Assistants API examples.' }
      ],
      build: { title: 'A tiny data-analysis agent without an agent framework', description: 'Give it two typed tools over a public, local CSV: a dataset summary and an aggregate-statistics function. Ask a question that requires a tool, then validate the final report with Pydantic.', pass: 'The agent uses genuine tool results, rejects invalid arguments, stops within a fixed budget, and returns the right numbers for at least five known-answer questions.' }
    },
    {
      id: 'skills', number: '02', name: 'Agent Skills engineering', short: 'Skills & procedural knowledge',
      dates: 'Dec 6–10', hours: 12, category: 'Modern core',
      summary: 'Package real expertise into small, portable, on-demand instructions and evaluate whether those skills actually help.',
      topics: [
        { id: 's1', title: 'The open Agent Skills format', detail: 'Write a correctly named skill directory and SKILL.md with YAML name and description. Understand optional references, scripts and assets.' },
        { id: 's2', title: 'Progressive disclosure', detail: 'Catalog metadata first; load the full instruction file only for a relevant task, and supporting files only as needed.' },
        { id: 's3', title: 'Write a focused skill', detail: 'Capture a domain-specific procedure, inputs, output structure, edge cases and verification. Use deterministic code for numerical calculations.' },
        { id: 's4', title: 'Skill selection and composition', detail: 'Test whether the right description activates for positive and negative examples. Keep unrelated instructions separate.' },
        { id: 's5', title: 'Trust, versioning and evaluation', detail: 'Review bundled resources before use; treat external data as untrusted. Version the skill and compare it against a skill-free baseline.' }
      ],
      resources: [
        { title: 'Agent Skills Specification', publisher: 'Agent Skills · Open standard', minutes: 30, url: 'https://agentskills.io/specification', study: 'Directory structure, required frontmatter, body content, optional directories, progressive disclosure, file references and validation.', skip: 'Do not depend on experimental allowed-tools metadata as an authorization system. The runtime must enforce permissions.' },
        { title: 'Best Practices for Skill Creators', publisher: 'Agent Skills · Authoring guide', minutes: 30, url: 'https://agentskills.io/skill-creation/best-practices', study: 'Start from real expertise; spend context wisely; calibrate control; use gotchas, checklists, templates and validation loops.', skip: 'Do not add long generic tutorials or scripts for tasks already handled reliably by the model or existing tools.' },
        { title: 'Optimizing Skill Descriptions', publisher: 'Agent Skills · Routing guide', minutes: 35, url: 'https://agentskills.io/skill-creation/optimizing-descriptions', study: 'How triggering works, writing descriptions, creating should-trigger / should-not-trigger cases, and testing on held-out examples.', skip: 'Do not optimize descriptions against only the same training prompts; reserve unseen examples.' },
        { title: 'Add Skills Support to Your Agent', publisher: 'Agent Skills · Implementation guide', minutes: 45, url: 'https://agentskills.io/client-implementation/adding-skills-support', study: 'Steps 1–4: discover, parse, disclose metadata and activate. Review trust considerations and context preservation in step 5.', skip: 'Skip remote registries, dynamic subagents and managing large skill fleets. Start with two reviewed local skills.' }
      ],
      build: { title: 'A two-skill specialist', description: 'Author dataset-profile and paper-review skills. Keep their supporting materials scoped, then teach your existing data agent to choose the matching skill from its catalog.', pass: 'Both skills validate, the correct skill is selected on relevant tasks, neither activates on unrelated tasks, and the agent can produce a reproducible report without loading both unnecessarily.' }
    },
    {
      id: 'mcp', number: '03', name: 'Model Context Protocol (MCP)', short: 'MCP & external tools',
      dates: 'Dec 11–14', hours: 10, category: 'Interoperability',
      summary: 'Separate tool providers from the agent application. Learn the current protocol using a small read-only Python integration.',
      topics: [
        { id: 'm1', title: 'Host, client, server and capabilities', detail: 'Explain discovery and why a standardized connector is different from a hard-coded function. Distinguish tools, resources and prompt templates.' },
        { id: 'm2', title: 'Current MCP Python SDK', detail: 'Use the current SDK and learn the July 2026 revision at a conceptual level; expose two typed read-only tools.' },
        { id: 'm3', title: 'Connect and test', detail: 'Discover tool schemas through a client, invoke allowed tools, inspect structured outputs, and handle unavailable servers and errors.' },
        { id: 'm4', title: 'Boundaries and authorization', detail: 'Keep access scoped to explicitly approved data, distinguish local and remote transports, validate inputs, and never expose unrestricted filesystem or shell access.' }
      ],
      resources: [
        { title: 'MCP Architecture Overview', publisher: 'MCP · Current protocol docs', minutes: 35, url: 'https://modelcontextprotocol.io/docs/learn/architecture', study: 'Participants, layers, transport, statelessness and discovery, primitives, and the tool discovery / execution example.', skip: 'Do not memorize the whole wire-level specification; the SDK handles that. Older tutorials relying on only the 2025 session handshake are not the December 2026 path.' },
        { title: 'Build an MCP Server', publisher: 'MCP · Python quickstart', minutes: 45, url: 'https://modelcontextprotocol.io/docs/develop/build-server', study: 'Choose Python. Read core concepts, setup, implementing the server and registering tool handlers. Understand why logging differs for stdio and HTTP.', skip: 'Skip JavaScript, Java, Go and other language examples; do not build integrations with real accounts for this lab.' },
        { title: 'Build an MCP Client', publisher: 'MCP · Python quickstart', minutes: 45, url: 'https://modelcontextprotocol.io/docs/develop/build-client', study: 'Choose Python and use the current SDK requirement. Focus on connecting, listing tools, executing a selected tool and reading the result.', skip: 'The walkthrough includes a specific model vendor; retain the model API you used in module 1.' }
      ],
      build: { title: 'A read-only research-data MCP server', description: 'Serve a few synthetic records or public CSV summaries via two narrowly scoped tools. Connect your own test client, then let the agent use the catalog instead of direct function imports.', pass: 'Discovery and tool execution work, the schemas are clear, malformed input is rejected, and tools cannot access data outside the sample dataset.' }
    },
    {
      id: 'context', number: '04', name: 'Context, retrieval & memory', short: 'Context engineering',
      dates: 'Dec 15–19', hours: 12, category: 'Intelligence infrastructure',
      summary: 'Give the model the right evidence at the right time, without stuffing everything into prompts or treating memory as a single vector database.',
      topics: [
        { id: 'c1', title: 'Design the context budget', detail: 'Separate instructions, active skill, task state, retrieved evidence and tool outputs. Remove redundant material and preserve important constraints.' },
        { id: 'c2', title: 'Two-step RAG vs agentic RAG', detail: 'Compare fixed retrieval before generation with retrieval chosen by the agent. Use a tool only when the decision adds value.' },
        { id: 'c3', title: 'Grounded evidence retrieval', detail: 'Index a small document collection with source IDs, use lexical or semantic search, constrain relevance, and attach verifiable citations.' },
        { id: 'c4', title: 'Working, episodic and durable knowledge', detail: 'Distinguish thread state, previous task events, durable facts and procedural skills. Persist the minimum needed data in a simple store.' },
        { id: 'c5', title: 'Compaction and provenance', detail: 'Summarize progress while retaining unresolved work and source pointers. Decline to invent unsupported facts or store private data unnecessarily.' }
      ],
      resources: [
        { title: 'Effective Context Engineering for AI Agents', publisher: 'Anthropic · Engineering', minutes: 45, url: 'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents', study: 'Context anatomy, choosing what to retrieve, just-in-time context, compaction, and structured note-taking for long tasks.', skip: 'Do not jump into multi-agent architectures before you have a measured single-agent baseline.' },
        { title: 'Retrieval', publisher: 'LangChain · Current retrieval docs', minutes: 45, url: 'https://docs.langchain.com/oss/python/deepagents/retrieval', study: 'Building or connecting a knowledge base, two-step RAG, agentic RAG and the trade-offs between them. Focus on a simple retriever tool.', skip: 'Skip building a complex search platform, Knowledge Graph RAG and multiple vector databases. A small local corpus is enough.' },
        { title: 'Persistence', publisher: 'LangGraph · Current docs', minutes: 20, url: 'https://docs.langchain.com/oss/python/langgraph/persistence', study: 'Understand thread-scoped checkpoints versus long-lived stores, and when you need each. Implement persistence in the next module.', skip: 'No clustered database or distributed infrastructure is required yet.' }
      ],
      build: { title: 'A cited paper assistant', description: 'Use a collection of public research PDFs or text files. Retrieve relevant excerpts with document IDs and pages, then apply your paper-review skill. Keep a compact project note and a separate retrieval index.', pass: 'A reader can verify every major factual claim against a retrieved source; missing evidence produces a clear limitation. The next session can resume from a recorded checkpoint or summary.' }
    },
    {
      id: 'harness', number: '05', name: 'Orchestration & agent harnesses', short: 'LangGraph & durable execution',
      dates: 'Dec 20–24', hours: 12, category: 'Systems engineering',
      summary: 'Make execution inspectable and resumable. Learn one orchestration runtime and understand what managed harnesses abstract.',
      topics: [
        { id: 'h1', title: 'State graphs with typed state', detail: 'Construct nodes, edges, and a shared state model; combine deterministic computations with selected LLM calls.' },
        { id: 'h2', title: 'Conditional routing and bounded loops', detail: 'Route by validated state, set retry/step budgets, stop when acceptance criteria are met, and avoid infinite loops.' },
        { id: 'h3', title: 'Checkpoints and recovery', detail: 'Save state at meaningful boundaries. Simulate a failure, restart and resume without accidentally repeating completed work.' },
        { id: 'h4', title: 'Human review and permissions', detail: 'Pause before a side effect or uncertainty; require an explicit approval, preserve the decision and resume safely.' },
        { id: 'h5', title: 'Harnesses vs frameworks vs managed services', detail: 'Explain the model, agent loop, local workspace, session and tool policy separately. Know when a ready-made harness can use the same skills.' }
      ],
      resources: [
        { title: 'LangGraph Quickstart', publisher: 'LangGraph · Graph API', minutes: 55, url: 'https://docs.langchain.com/oss/python/langgraph/quickstart', study: 'Setup, the calculator agent, state, model and tool nodes, conditional edges, graph compilation and invocation. Rebuild your module 1 agent as a graph.', skip: 'Use only the Python Graph API. Skip installing extra integrations or switching model providers.' },
        { title: 'LangGraph Persistence', publisher: 'LangGraph · Execution state', minutes: 40, url: 'https://docs.langchain.com/oss/python/langgraph/persistence', study: 'Checkpointers, thread IDs, state history, and stores. Choose one local persistence option, then test a resume.', skip: 'Skip time travel internals and production database scaling until the basic restart works.' },
        { title: 'LangGraph Interrupts', publisher: 'LangGraph · Human-in-the-loop', minutes: 35, url: 'https://docs.langchain.com/oss/python/langgraph/interrupts', study: 'Pause using interrupt, resuming, response schema, approve/reject, and the rule that effects before an interrupt must be idempotent.', skip: 'Skip nested subgraphs, multiple simultaneous interrupts and advanced studio workflows.' },
        { title: 'Deep Agents: Harness Overview', publisher: 'LangChain · Current harness docs', minutes: 20, url: 'https://docs.langchain.com/oss/python/deepagents/overview', study: 'Read the overview, core capabilities, and the distinction between the SDK and managed deployment.', skip: 'Do not rebuild your project with every harness. Understand the abstraction; try a compatible harness with the same skills only after your graph works.' }
      ],
      build: { title: 'A resumable research workflow', description: 'Graph: select a skill, retrieve public evidence, analyze data, generate a draft, verify it, and pause for human review before any optional publish step.', pass: 'The workflow resumes after a simulated interruption, persists meaningful state, terminates on failures or limits, and does not perform a review-gated action without approval.' }
    },
    {
      id: 'evaluation', number: '06', name: 'Evaluation, safety & reliability', short: 'Evals & reliability',
      dates: 'Dec 25–28', hours: 10, category: 'Engineering quality',
      summary: 'Measure actual outcomes, not confidence or demo quality. Make regression tests and safe tool boundaries part of the system.',
      topics: [
        { id: 'e1', title: 'Tasks, trials, traces and outcomes', detail: 'Write a task with observable success criteria. Record the actual output and external state, not only the final message.' },
        { id: 'e2', title: 'Deterministic graders and human rubrics', detail: 'Use tests for known numeric answers, schema, evidence and state; use a clear human rubric for judgment. Validate any model-based grader.' },
        { id: 'e3', title: 'Repeated trials and paired comparisons', detail: 'Define pass@1 and all-trials reliability, compare configurations on the same held-out tasks, and report uncertainty and cost per success.' },
        { id: 'e4', title: 'Skill activation and outcome evals', detail: 'Measure whether skills are selected when relevant and whether their results improve over the same model without skills.' },
        { id: 'e5', title: 'Tracing and fault diagnosis', detail: 'Save tool calls, arguments, returned data, errors, timing and token usage without leaking secrets. Identify whether failures come from retrieval, routing, tools or the model.' },
        { id: 'e6', title: 'Safety by design', detail: 'Keep permissions outside model instructions, use read-only tools where possible, validate data, cap execution, isolate test runs, and require approval before consequential actions.' }
      ],
      resources: [
        { title: 'Demystifying Evals for AI Agents', publisher: 'Anthropic · Jan 2026', minutes: 50, url: 'https://www.anthropic.com/research/demystifying-evals-for-ai-agents', study: 'Evaluation structure, grader types, evaluating final environment state, pass@k vs pass^k, and the guidance for building an eval suite.', skip: 'Do not attempt to reproduce large vendor benchmarks or rely on an LLM judge for objectively checkable outputs.' },
        { title: 'Evaluating Skill Output Quality', publisher: 'Agent Skills · Official guide', minutes: 35, url: 'https://agentskills.io/skill-creation/evaluating-skills', study: 'Design test cases, run with versus without the skill, define assertions, and use results to revise the skill.', skip: 'No self-modifying production skill system this month. Make reviewed, versioned changes.' },
        { title: 'Guardrails and Human Review', publisher: 'OpenAI · Current SDK docs', minutes: 25, url: 'https://developers.openai.com/api/docs/guides/agents/guardrails-approvals', study: 'Choose the appropriate control, input/output/tool validation, approval interruptions, and the distinction between workflow boundaries and tool boundaries.', skip: 'Study general application safeguards only. Do not follow domain-specific instructions outside the harmless study project.' },
        { title: 'Get Started with pytest', publisher: 'pytest · Official docs', minutes: 25, url: 'https://docs.pytest.org/en/stable/getting-started.html', study: 'Writing and running assertions, test discovery and a basic fixture. Use these to grade outputs reproducibly.', skip: 'Skip plugin development, custom test collectors and advanced test infrastructure.' }
      ],
      build: { title: 'A small reproducible eval suite', description: 'Create 12–20 held-out sample tasks with clear success criteria. Run the same tasks three times per configuration where budget allows; compare tool-enabled agents with and without skills.', pass: 'The report records per-task outcomes, activation mistakes, pass rate, average latency and cost per success. Include at least one missing-data, invalid-argument and approval-required case.' }
    },
    {
      id: 'capstone', number: '07', name: 'Ship the portfolio project', short: 'Capstone & deployment',
      dates: 'Dec 29–31', hours: 8, category: 'Portfolio milestone',
      summary: 'Integrate the pieces into one demonstrable system, with clear documentation and a factual evaluation report.',
      topics: [
        { id: 'p1', title: 'Integrate the analyst agent', detail: 'Use a small collection of public papers and datasets, reviewed skills, a read-only MCP tool, citations, and deterministic computations.' },
        { id: 'p2', title: 'Expose a simple application interface', detail: 'Use a CLI or one small FastAPI endpoint with a validated request and response. A reproducible local demo is sufficient; a hosted backend is optional.' },
        { id: 'p3', title: 'Publish the evidence', detail: 'Document the architecture, exact setup and pinned dependencies, test cases, baseline comparison, costs, failures and limitations. Never put keys or private files in the repo.' },
        { id: 'p4', title: 'Demonstrate end-to-end reliability', detail: 'Show one normal run, a resumed run after interruption, a response with missing evidence, and test results that support the final claims.' }
      ],
      resources: [
        { title: 'FastAPI First Steps', publisher: 'FastAPI · Official tutorial', minutes: 25, url: 'https://fastapi.tiangolo.com/tutorial/first-steps/', study: 'The first minimal application, a path operation, the interactive API docs, and starting the local development server. Use only if your project needs HTTP.', skip: 'Do not follow paid deployment paths, full authentication tutorials or cloud infrastructure during this three-day milestone.' },
        { title: 'FastAPI Request Body', publisher: 'FastAPI · Official tutorial', minutes: 20, url: 'https://fastapi.tiangolo.com/tutorial/body/', study: 'A Pydantic request model, declaring a body and validating input. Reuse the structured schema you already wrote.', skip: 'Do not add accounts, billing, background schedulers or a complex web frontend for the first portfolio version.' }
      ],
      build: { title: 'Skill-Based Research & Data Analyst', description: 'Publish your project with a short demo, source-grounded reports, test results and an architecture diagram. Include an independent baseline measurement, not claims of untested reliability.', pass: 'Another developer can run the demo from the README on public sample data. The project checks its own numerical output and documents where it fails.' }
    }
  ],
  signals: [
    { date: '22 Oct 2026', kicker: 'OPEN STANDARD', title: 'Agent Skills went vendor-neutral', description: 'Anthropic transferred the standard to the Agentic AI Foundation. For the builder, this makes portable SKILL.md packages a much better investment than one vendor’s private prompt format.', link: 'https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation', linkLabel: 'Read the announcement' },
    { date: '14 Jun 2026', kicker: 'RESEARCH', title: 'Skills improved average pass rate', metric: '33.9% → 50.5%', description: 'The updated SkillsBench study tested 87 tasks and 18 model–harness configurations. This is a benchmark-specific gain of 16.6 percentage points, not a guaranteed benefit; realistic retrieval studies and a November audit raise important limitations.', link: 'https://arxiv.org/abs/2602.12670', linkLabel: 'Read SkillsBench', extraLink: 'https://arxiv.org/abs/2611.33943', extraLabel: 'Read the Nov 25 audit' },
    { date: '10 Sep 2026', kicker: 'INFRASTRUCTURE', title: 'Managed harnesses are becoming a platform', description: 'OpenAI launched the Agents API with a hosted Codex harness; Anthropic and Google had also introduced managed agents earlier in 2026. Learn state, retrieval, recovery and permissions even when infrastructure is managed.', link: 'https://openai.com/index/introducing-the-agents-api/', linkLabel: 'Read the release' },
    { date: '28 Jan 2026', kicker: 'ARCHITECTURE', title: 'More agents does not mean better', description: 'Google Research’s 180-configuration study found gains on parallelizable tasks but losses on its sequential planning tasks. Start simple and benchmark agent coordination rather than assuming it helps.', link: 'https://www.research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/', linkLabel: 'Read the study' }
  ],
  cuts: [
    { label: 'Retired', title: 'OpenAI Assistants API', note: 'Officially shut down on 26 August 2026. Use the current Responses API for new integrations.', link: 'https://developers.openai.com/api/docs/assistants/migration', linkLabel: 'Migration notice' },
    { label: 'Retiring', title: 'OpenAI visual Agent Builder', note: 'Scheduled to shut down on 30 November 2026. Learn code-first agents, not this visual builder.', link: 'https://developers.openai.com/api/docs/deprecations', linkLabel: 'Deprecation schedule' },
    { label: 'Defer', title: 'Every framework at once', note: 'Learn the raw tool loop and LangGraph. Do not complete entire CrewAI, LlamaIndex, smolagents, Google ADK and vendor SDK courses just to collect frameworks.' },
    { label: 'Defer', title: 'Multi-agent swarms and elaborate planners', note: 'Use one agent plus skills first. Add coordination only for independent tasks or a separately justified verifier.' },
    { label: 'Defer', title: 'Training large models or advanced RL', note: 'The core project needs reliable inference and evaluations. Training, agentic RL and OpenEnv are a later research specialization.' },
    { label: 'Defer', title: 'Enterprise-scale infrastructure', note: 'A local dataset, SQLite, one API provider and reproducible tests are sufficient. Add vector database fleets, Kubernetes, A2A or browser automation only when a real requirement justifies them.' }
  ]
};
