import { ThemeToggle } from "@/components/theme-toggle";
import { APP_URL, DOCS_URL, GA_ID } from "@/config";
import { Brand } from "@/components/brand";

// The landing page. Every link into the product is absolute: the app lives
// on its own domain (app.openharness.tech).

const components: { title: string; summary: string }[] = [
  { title: "Identity & API", summary: "Name the agent and shape the OpenAI-compatible endpoint it serves." },
  { title: "Model adapter", summary: "Pick the provider, model, sampling and a fallback chain for outages." },
  { title: "System prompt", summary: "Compose the instructions the model sees on every request." },
  { title: "Tools", summary: "Built-in tools, your own HTTP tools, and MCP servers." },
  { title: "Skills", summary: "Reusable instructions the agent loads only when it needs them." },
  { title: "Memory", summary: "Fixed notes, plus a store the agent writes to and recalls from." },
  { title: "Sessions", summary: "Stateless like OpenAI, or server-side conversation history." },
  { title: "Context management", summary: "Compaction and tool-output pruning when the window fills up." },
  { title: "Agent loop", summary: "ReAct, plan-then-execute or one shot, with optional self-checking." },
  { title: "Sub-agents", summary: "Specialists with their own prompt and tools, for clean delegation." },
  { title: "Permissions & sandbox", summary: "Which tools run, in which workspace, with webhook approvals." },
  { title: "Guardrails", summary: "Block, redact or log what goes in and what comes out." },
  { title: "Hooks", summary: "Webhooks, logs or injected context at every lifecycle event." },
  { title: "Observability", summary: "Structured logs, JSONL traces and token usage per request." },
];

const steps = [
  { n: "01", title: "Start from a preset", body: "Minimal proxy, research assistant, coding agent or support agent, or a blank spec." },
  { n: "02", title: "Shape every component", body: "Walk through all 14 parts of the harness. Each step explains what it does and why." },
  { n: "03", title: "Test it live", body: "Chat with your agent in the browser, with tool calls and traces, before you ship anything. Each test runs in its own isolated container." },
  { n: "04", title: "Ship it", body: "Deploy any saved version to your own AWS, Google Cloud or Azure account, with an HTTPS endpoint and API keys." },
];

// Running agents: what a deployment gets.
const operate = [
  {
    title: "Your cloud, no keys shared",
    body: "Connect your AWS account with one CloudFormation stack, or your Google Cloud project or Azure subscription with one Cloud Shell script: OpenHarness gets short-lived access to what it creates, never your keys. Pick a region and server size, with the monthly cost shown before you deploy.",
  },
  {
    title: "HTTPS endpoint and API keys",
    body: "Every deployment gets its own HTTPS address and API keys you create, name and revoke. Your model keys go straight into a secret in your own account.",
  },
  {
    title: "Updates without downtime",
    body: "Ship a new version and a fresh server takes over before the old one goes. Roll back to the previous version in one click; restart or resize the same way.",
  },
  {
    title: "Pause when you don't need it",
    body: "Pausing stops the server and keeps its disk, secrets and API keys, so your cloud bills only for what's kept, mostly the disk. Resume brings it back at the same address.",
  },
  {
    title: "Metrics",
    body: "Requests, failures, p50 and p95 latency and uptime for each deployment, from the last hour to the last 90 days, with daily totals.",
  },
  {
    title: "Traces of every request",
    body: "See what the agent did for each request: every model call, tool and guardrail on a timeline, with timings and tokens. Find one by its trace id, or show only the errors. Traces never contain prompts, replies or tool data.",
  },
  {
    title: "Email alerts",
    body: "Hear about it when an agent goes down, isn't ready, returns too many errors or fails to deploy: once when it starts and once when it clears, for the environments you choose.",
  },
];

const features = [
  {
    title: "Speaks OpenAI",
    body: "POST /v1/chat/completions with streaming, plus /v1/models. Point any OpenAI SDK, LangChain app or IDE plugin at it and change nothing else.",
  },
  {
    title: "Small and fast",
    body: "Your agent is compiled into a single static binary of a few megabytes with its spec built in: no Python or Node to install, quick to start. Every build is signed and checked before it runs on your server.",
  },
  {
    title: "Any model",
    body: "Any OpenAI-compatible API (OpenAI, DeepSeek, OpenRouter, Ollama, vLLM and more) or Anthropic, with fallbacks when a provider is down.",
  },
  {
    title: "Your keys stay yours",
    body: "Specs and builds never contain secrets. Your model key lives in a secret in your own cloud account, and the agent talks to the provider directly.",
  },
  {
    title: "Real tools, safely",
    body: "Files, shell, web and HTTP tools and MCP servers, confined to a workspace and gated by allow/deny rules or a webhook that approves each call.",
  },
  {
    title: "Debuggable",
    body: "Every step, tool call and model request is written as a trace event, so you can replay exactly what your agent did and why.",
  },
];

const faqs = [
  {
    q: "What is an agent harness?",
    a: "Everything around the model that turns it into an agent: the prompt assembly, tools, memory, the loop that decides what to do next, permissions, guardrails, hooks and logging. Most frameworks hard-code these choices. OpenHarness makes each one a setting you control.",
  },
  {
    q: "Do I need an account?",
    a: "Yes, a free one. Your harnesses are saved with their version history, test runs and deployments are tied to your organization, and teammates join with roles and an audit log. Signing up takes an email address, or GitHub or Google.",
  },
  {
    q: "Which models can I use?",
    a: "Any provider with an OpenAI-compatible API, including OpenAI, DeepSeek, OpenRouter, Together, Groq, Ollama and vLLM, plus Anthropic. You can set a fallback chain, and sub-agents can use different models.",
  },
  {
    q: "Where does my agent run, and who sees my data?",
    a: "In your own cloud account, as a deployment OpenHarness manages. It calls your model provider directly, and your conversations never pass through OpenHarness. Deployments report counters (requests, errors, tokens, response times) for metrics and alerts, and a trace of each request's steps (which model and tools ran, for how long), never the prompts, replies or tool data themselves. When you test in the browser, the key you paste is held in memory for that test only and never stored.",
  },
  {
    q: "How do I protect the endpoint?",
    a: "Every deployment requires an API key as a bearer token on every request. You create, name and revoke keys on the deployment's page; the agent keeps only their hashes.",
  },
  {
    q: "Can I deploy it to my cloud from here?",
    a: "Yes, into your own AWS, Google Cloud or Azure account. Connect it once, with one CloudFormation stack on AWS or one Cloud Shell script on Google Cloud and Azure (no cloud keys leave your hands), then point an environment at a version and deploy. The agent runs in your account behind an HTTPS endpoint, with API keys, metrics and alerts managed from OpenHarness, and updates roll out with no downtime.",
  },
  {
    q: "How do versions work?",
    a: "Every time you save a version it's fixed: you can compare any two, restore an old one into your draft, and deploy any of them. Point the dev, staging and production environments at the versions you want; promoting to production needs an owner or admin.",
  },
  {
    q: "What does it cost?",
    a: "Building, testing and one deployment to dev are free. Pro is $19 a month and Team $79, per organization, with more members, deployments in any environment and longer metrics; paused deployments are free. Your cloud and model costs are billed by your providers. See the pricing page.",
  },
];

export default function Home() {
  const app = APP_URL;
  return (
    <>
      <header className="topbar">
        <Brand />
        <nav className="topbar-nav" aria-label="Main">
          <a className="hide-sm" href="#how">
            How it works
          </a>
          <a className="hide-sm" href="#components">
            Components
          </a>
          <a className="hide-sm" href="#deploy">
            Deploy
          </a>
          <a className="hide-sm" href="#faq">
            FAQ
          </a>
          <a className="hide-sm" href="/pricing">
            Pricing
          </a>
          <a className="hide-sm" href={DOCS_URL}>
            Docs
          </a>
          <a href={`${app}/sign-in`}>Sign in</a>
          <a className="btn small" href={`${app}/sign-up`}>
            Start building
          </a>
          <ThemeToggle />
        </nav>
      </header>

      <main className="landing" id="main">
        {/* ------------------------------------------------------------ hero */}
        <section className="start">
          <div className="hero">
            <div>
              <p className="eyebrow">Agent harness builder</p>
              <h1 className="hero-title">
                Every component of the harness is <em>yours</em>.
              </h1>
              <p className="hero-sub">
                Pick the model, write the prompt, wire up tools, skills, memory, the loop, sub-agents, permissions,
                guardrails and hooks. Test it here, then deploy it into your own AWS, Google Cloud or Azure account
                with an OpenAI-compatible API.
              </p>
              <div className="hero-ctas">
                <a className="cta" href={`${app}/sign-up`}>
                  <span>Start building</span>
                  <span className="cta-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
                <a className="btn secondary" href={`${app}/sign-in`}>
                  Sign in
                </a>
              </div>
              <p className="hero-note">Free account. From blank spec to running agent in minutes.</p>
            </div>
            <div className="card terminal" aria-label="Calling a deployed agent">
              <div className="terminal-bar">
                <span />
                <span />
                <span />
                <em>terminal</em>
              </div>
              <pre>
                <code>
                  <span className="t-dim">$</span> AGENT=https://agent.run.openharness.tech{"\n"}
                  <span className="t-dim">$</span> curl $AGENT/v1/chat/completions \{"\n"}
                  {"    "}-H &quot;Authorization: Bearer $KEY&quot; \{"\n"}
                  {"    "}-d &apos;{"{"}&quot;model&quot;:&quot;research-agent&quot;,{"\n"}
                  {"         "}&quot;messages&quot;:[{"{"}&quot;role&quot;:&quot;user&quot;,{"\n"}
                  {"         "}&quot;content&quot;:&quot;Compare 3 vector DBs&quot;{"}"}]{"}"}&apos;{"\n\n"}
                  <span className="t-dim">{"{"}&quot;choices&quot;:[{"{"}&quot;message&quot;:{"{"}</span>
                  {"\n"}
                  <span className="t-dim">{"  "}&quot;content&quot;:&quot;I checked 6 sources…&quot;</span>
                </code>
              </pre>
            </div>
          </div>
          <div className="hero-flow" aria-hidden="true">
            <span>spec.json</span>→<span>v3</span>→<span>your cloud</span>→<span>POST /v1/chat/completions</span>
          </div>
        </section>

        {/* ---------------------------------------------------------- strip */}
        <section className="strip" aria-label="Compatibility">
          <p>
            <strong>Models:</strong> OpenAI · Anthropic · DeepSeek · OpenRouter · Ollama · vLLM · any OpenAI-compatible
            API
          </p>
          <p>
            <strong>Deploys to:</strong> AWS · Google Cloud · Azure, in your own account
          </p>
        </section>

        {/* ---------------------------------------------------- how it works */}
        <section className="band" id="how">
          <p className="eyebrow">How it works</p>
          <h2 className="band-title">From idea to endpoint in four steps</h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n} className="card step">
                <span className="num">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ------------------------------------------------------ components */}
        <section className="band" id="components">
          <p className="eyebrow">The anatomy of an agent</p>
          <h2 className="band-title">14 components. All of them editable.</h2>
          <p className="band-sub">
            Most agent frameworks make these decisions for you. OpenHarness turns each one into a setting, and explains
            the trade-off as you go.
          </p>
          <ol className="component-grid">
            {components.map((c, i) => (
              <li key={c.title} className="card component">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* -------------------------------------------------------- features */}
        <section className="band" id="features">
          <p className="eyebrow">What you deploy</p>
          <h2 className="band-title">A real service, not a notebook</h2>
          <div className="feature-grid">
            {features.map((f) => (
              <div key={f.title} className="feature">
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --------------------------------------------------------- operate */}
        <section className="band" id="deploy">
          <p className="eyebrow">Deploy and run</p>
          <h2 className="band-title">Deployed in your cloud, run from here</h2>
          <p className="band-sub">
            Deploy any saved version into your own cloud account. The agent runs there, close to your data; OpenHarness
            handles the rollout, keys, metrics and alerts.
          </p>
          <div className="feature-grid">
            {operate.map((f) => (
              <div key={f.title} className="feature">
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------------ code */}
        <section className="band split">
          <div>
            <p className="eyebrow">Drop-in</p>
            <h2 className="band-title">Use it like OpenAI</h2>
            <p className="band-sub">
              Change the base URL and keep your code. Streaming, tool calls and multi-turn sessions work through the same
              API your app already speaks.
            </p>
          </div>
          <pre className="card code">
            <code>
              <span className="t-dim">from</span> openai <span className="t-dim">import</span> OpenAI{"\n\n"}
              client = OpenAI({"\n"}
              {"    "}base_url=<span className="t-str">&quot;https://agent.run.openharness.tech/v1&quot;</span>,{"\n"}
              {"    "}api_key=<span className="t-str">&quot;your-agent-key&quot;</span>,{"\n"}){"\n\n"}
              reply = client.chat.completions.create({"\n"}
              {"    "}model=<span className="t-str">&quot;research-agent&quot;</span>,{"\n"}
              {"    "}messages=[{"{"}
              <span className="t-str">&quot;role&quot;</span>: <span className="t-str">&quot;user&quot;</span>,{"\n"}
              {"               "}<span className="t-str">&quot;content&quot;</span>: <span className="t-str">&quot;Summarize this week&apos;s PRs&quot;</span>
              {"}"}],{"\n"}
              {"    "}stream=<span className="t-dim">True</span>,{"\n"})
            </code>
          </pre>
        </section>

        {/* ----------------------------------------------------------- teams */}
        <section className="band" id="teams">
          <p className="eyebrow">For teams</p>
          <h2 className="band-title">Build agents together</h2>
          <div className="feature-grid">
            <div className="feature">
              <h3>Organizations and roles</h3>
              <p>Invite teammates as owners, admins, developers, viewers or billing contacts. Every role is enforced on the server.</p>
            </div>
            <div className="feature">
              <h3>Audit log</h3>
              <p>Who invited whom, who changed a role, who renamed what. Append-only, kept even after an org is deleted.</p>
            </div>
            <div className="feature">
              <h3>Secure accounts</h3>
              <p>Email verification, two-factor codes, passkeys, GitHub and Google sign-in, and a list of every signed-in device. On Enterprise, single sign-on through your own identity provider.</p>
            </div>
          </div>
          <div className="card roadmap">
            <h3>On the roadmap</h3>
            <ul>
              <li>Autoscaling for deployed agents</li>
              <li>Alerts to Slack and webhooks, alongside email</li>
              <li>A CLI and a public API</li>
            </ul>
          </div>
        </section>

        {/* ------------------------------------------------------------- faq */}
        <section className="band" id="faq">
          <p className="eyebrow">FAQ</p>
          <h2 className="band-title">Questions</h2>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q} className="card">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------- final cta */}
        <section className="band final">
          <h2 className="band-title">Build your agent. Own every part of it.</h2>
          <div className="hero-ctas">
            <a className="cta" href={`${app}/sign-up`}>
              <span>Start building</span>
              <span className="cta-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a className="btn secondary" href={DOCS_URL}>
              Read the docs
            </a>
          </div>
        </section>

        <div className="hero-mark" aria-hidden="true">
          OpenHarness
        </div>
      </main>

      <footer className="footer">
        <Brand />
        <nav aria-label="Footer">
          <a href={`${app}/sign-in`}>Sign in</a>
          <a href={`${app}/sign-up`}>Create account</a>
          <a href="/pricing">Pricing</a>
          <a href={DOCS_URL}>Docs</a>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/refunds">Refunds</a>
          {GA_ID ? (
            <a href="#" data-cookie-settings>
              Cookie settings
            </a>
          ) : null}
        </nav>
        <p className="muted">© 2026 OpenHarness</p>
      </footer>
    </>
  );
}
