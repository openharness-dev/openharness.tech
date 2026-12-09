import { Button, ButtonSet, Column, Grid, ListItem, Tag, Tile, UnorderedList } from "@carbon/react";
import { ArrowRight, ArrowUpRight, ChevronRight } from "@carbon/icons-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { APP_URL, GITHUB_URL as GITHUB } from "@/config";

// The landing page: the original layout (hero with terminal, compatibility
// strip, steps, the 14 components, features, the OpenAI drop-in, teams, FAQ,
// final call to action and the wordmark), built from Carbon components
// (UI shell header, Grid, Tile, Tag, Button, accordion, list) in black and
// white. It is rendered to plain HTML at build time and ships no React
// runtime (see scripts/csp.mjs), so nothing here relies on client-side
// JavaScript. Every link into the product is absolute: the app lives on its
// own domain (app.openharness.tech).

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
  { n: "03", title: "Test it live", body: "Chat with your agent in the browser, with tool calls and traces, before you ship anything." },
  { n: "04", title: "Ship it", body: "Download one binary for macOS, Linux or Windows, or deploy to your own AWS, Google Cloud or Azure account with an HTTPS endpoint and API keys." },
];

const features = [
  {
    title: "Speaks OpenAI",
    body: "POST /v1/chat/completions with streaming, plus /v1/models. Point any OpenAI SDK, LangChain app or IDE plugin at it and change nothing else.",
  },
  {
    title: "One file, no runtime",
    body: "A single static binary of a few megabytes with your spec built in. No Python, no Node, no containers required, though a Docker bundle is one click away.",
  },
  {
    title: "Any model",
    body: "Any OpenAI-compatible API (OpenAI, DeepSeek, OpenRouter, Ollama, vLLM and more) or Anthropic, with fallbacks when a provider is down.",
  },
  {
    title: "Your keys stay yours",
    body: "Specs and binaries never contain secrets. The agent reads its model key from its own environment and talks to the provider directly.",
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
    a: "Yes, a free one. Your harnesses are saved with their version history, test runs and downloads are tied to your organization, and teammates join with roles and an audit log. Signing up takes an email address, or GitHub or Google.",
  },
  {
    q: "Which models can I use?",
    a: "Any provider with an OpenAI-compatible API, including OpenAI, DeepSeek, OpenRouter, Together, Groq, Ollama and vLLM, plus Anthropic. You can set a fallback chain, and sub-agents can use different models.",
  },
  {
    q: "Where does my agent run, and who sees my data?",
    a: "Wherever you run the binary: your laptop, a server, a container. It calls your model provider directly; nothing passes through OpenHarness. When you test in the browser, the key you paste is held in memory for that preview only and never stored.",
  },
  {
    q: "How do I protect the endpoint?",
    a: "Turn on API keys in the Identity & API step. The binary then requires a bearer token on every request, read from an environment variable you choose, so keys never live in the file.",
  },
  {
    q: "Can I deploy it to my cloud from here?",
    a: "Yes, into your own AWS, Google Cloud or Azure account. AWS is live today: connect it with one CloudFormation stack (no AWS keys leave your hands), point an environment at a version and deploy. The agent runs in your account behind an HTTPS endpoint, with API keys and usage managed from OpenHarness. Google Cloud and Azure are coming soon, with the same keyless setup.",
  },
];

export default function Home() {
  const app = APP_URL;
  return (
    <>
      <SiteHeader
        nav={[
          { href: "#how", label: "How it works" },
          { href: "#components", label: "Components" },
          { href: "#faq", label: "FAQ" },
          { href: GITHUB, label: "GitHub", rel: "noreferrer" },
          { href: `${app}/sign-in`, label: "Sign in", always: true },
        ]}
        cta={{ href: `${app}/sign-up`, label: "Start building" }}
      />

      <main className="oh-landing" id="main">
        {/* ------------------------------------------------------------ hero */}
        <Grid as="section" className="oh-hero">
          <Column sm={4} md={8} lg={9} className="oh-hero__text">
            <p className="oh-eyebrow cds--type-code-01">Agent harness builder</p>
            <h1 className="oh-hero__title">
              Every component of the harness is <em>yours</em>.
            </h1>
            <p className="oh-hero__sub cds--type-body-02">
              Pick the model, write the prompt, wire up tools, skills, memory, the loop, sub-agents, permissions,
              guardrails and hooks. Test it here, then ship it as one binary with an OpenAI-compatible API, or deploy it
              into your own AWS, Google Cloud or Azure account.
            </p>
            <ButtonSet className="oh-ctas">
              <Button href={`${app}/sign-up`}>
                Start building
                <ArrowUpRight size={16} className="cds--btn__icon" aria-hidden="true" />
              </Button>
              <Button kind="tertiary" href={`${app}/sign-in`}>
                Sign in
              </Button>
            </ButtonSet>
            <p className="oh-note cds--type-helper-text-01">Free account. From blank spec to running agent in minutes.</p>
          </Column>
          <Column sm={4} md={8} lg={7}>
            <Tile className="oh-terminal" aria-label="Running a downloaded agent">
              <div className="oh-terminal__bar">
                <span />
                <span />
                <span />
                <em className="cds--type-code-01">terminal</em>
              </div>
              <pre className="oh-code cds--type-code-02">
                <code>
                  <span className="oh-dim">$</span> DEEPSEEK_API_KEY=… ./research-agent{"\n"}
                  <span className="oh-dim">listening on 127.0.0.1:8080/v1</span>
                  {"\n\n"}
                  <span className="oh-dim">$</span> curl localhost:8080/v1/chat/completions \{"\n"}
                  {"    "}-d &apos;{"{"}&quot;model&quot;:&quot;research-agent&quot;,{"\n"}
                  {"         "}&quot;messages&quot;:[{"{"}&quot;role&quot;:&quot;user&quot;,{"\n"}
                  {"         "}&quot;content&quot;:&quot;Compare 3 vector DBs&quot;{"}"}]{"}"}&apos;{"\n\n"}
                  <span className="oh-dim">{"{"}&quot;choices&quot;:[{"{"}&quot;message&quot;:{"{"}</span>
                  {"\n"}
                  <span className="oh-dim">{"  "}&quot;content&quot;:&quot;I checked 6 sources…&quot;</span>
                </code>
              </pre>
            </Tile>
          </Column>
          <Column sm={4} md={8} lg={16}>
            <div className="oh-flow" aria-hidden="true">
              {["spec.json", "go build", "./agent", "POST /v1/chat/completions"].map((s, i) => (
                <span key={s} className="oh-flow__step">
                  {i ? <ArrowRight size={16} /> : null}
                  <Tag type="gray" size="md">
                    {s}
                  </Tag>
                </span>
              ))}
            </div>
          </Column>
        </Grid>

        {/* ---------------------------------------------------------- strip */}
        <Grid as="section" aria-label="Compatibility">
          <Column sm={4} md={8} lg={16}>
            <div className="oh-strip cds--type-code-01">
              <p>
                <strong>Models:</strong> OpenAI · Anthropic · DeepSeek · OpenRouter · Ollama · vLLM · any
                OpenAI-compatible API
              </p>
              <p>
                <strong>Runs on:</strong> macOS · Linux · Windows · Docker, on Intel and ARM
              </p>
              <p>
                <strong>Deploys to:</strong> AWS · Google Cloud · Azure, in your own account
              </p>
            </div>
          </Column>
        </Grid>

        {/* ---------------------------------------------------- how it works */}
        <Grid as="section" className="oh-band" id="how">
          <Heading eyebrow="How it works" title="From idea to endpoint in four steps" />
          <Column sm={4} md={8} lg={16}>
            <Grid as="ol" className="oh-cards">
              {steps.map((s) => (
                <Column as="li" key={s.n} sm={4} md={4} lg={4}>
                  <Card n={s.n} title={s.title} body={s.body} />
                </Column>
              ))}
            </Grid>
          </Column>
        </Grid>

        {/* ------------------------------------------------------ components */}
        <Grid as="section" className="oh-band" id="components">
          <Heading
            eyebrow="The anatomy of an agent"
            title="14 components. All of them editable."
            sub="Most agent frameworks make these decisions for you. OpenHarness turns each one into a setting, and explains the trade-off as you go."
          />
          <Column sm={4} md={8} lg={16}>
            <Grid as="ol" className="oh-cards">
              {components.map((c, i) => (
                <Column as="li" key={c.title} sm={4} md={4} lg={4}>
                  <Card n={String(i + 1).padStart(2, "0")} title={c.title} body={c.summary} />
                </Column>
              ))}
            </Grid>
          </Column>
        </Grid>

        {/* -------------------------------------------------------- features */}
        <Grid as="section" className="oh-band" id="features">
          <Heading eyebrow="What you download" title="A real service, not a notebook" />
          <Column sm={4} md={8} lg={16}>
            <Features items={features} />
          </Column>
        </Grid>

        {/* ------------------------------------------------------------ code */}
        <Grid as="section" className="oh-band oh-split">
          <Heading
            eyebrow="Drop-in"
            title="Use it like OpenAI"
            sub="Change the base URL and keep your code. Streaming, tool calls and multi-turn sessions work through the same API your app already speaks."
            lg={7}
          />
          <Column sm={4} md={8} lg={9}>
            <Tile>
              <pre className="oh-code cds--type-code-02">
                <code>
                  <span className="oh-dim">from</span> openai <span className="oh-dim">import</span> OpenAI{"\n\n"}
                  client = OpenAI({"\n"}
                  {"    "}base_url=<span className="oh-str">&quot;http://localhost:8080/v1&quot;</span>,{"\n"}
                  {"    "}api_key=<span className="oh-str">&quot;your-agent-key&quot;</span>,{"\n"}){"\n\n"}
                  reply = client.chat.completions.create({"\n"}
                  {"    "}model=<span className="oh-str">&quot;research-agent&quot;</span>,{"\n"}
                  {"    "}messages=[{"{"}
                  <span className="oh-str">&quot;role&quot;</span>: <span className="oh-str">&quot;user&quot;</span>,{"\n"}
                  {"               "}
                  <span className="oh-str">&quot;content&quot;</span>:{" "}
                  <span className="oh-str">&quot;Summarize this week&apos;s PRs&quot;</span>
                  {"}"}],{"\n"}
                  {"    "}stream=<span className="oh-dim">True</span>,{"\n"})
                </code>
              </pre>
            </Tile>
          </Column>
        </Grid>

        {/* ----------------------------------------------------------- teams */}
        <Grid as="section" className="oh-band" id="teams">
          <Heading eyebrow="For teams" title="Build agents together" />
          <Column sm={4} md={8} lg={16}>
            <Features
              items={[
                {
                  title: "Organizations and roles",
                  body: "Invite teammates as owners, admins, developers, viewers or billing contacts. Every role is enforced on the server.",
                },
                {
                  title: "Audit log",
                  body: "Who invited whom, who changed a role, who renamed what. Append-only, kept even after an org is deleted.",
                },
                {
                  title: "Secure accounts",
                  body: "Email verification, two-factor codes, passkeys, GitHub and Google sign-in, and a list of every signed-in device.",
                },
              ]}
            />
            <Tile className="oh-roadmap">
              <h3 className="oh-eyebrow cds--type-heading-compact-01">On the roadmap</h3>
              <UnorderedList>
                <ListItem>Google Cloud and Azure deploys, joining AWS</ListItem>
                <ListItem>Autoscaling and one-click rollbacks for deployed agents</ListItem>
                <ListItem>Signed binaries, a CLI and a public API</ListItem>
              </UnorderedList>
            </Tile>
          </Column>
        </Grid>

        {/* ------------------------------------------------------------- faq */}
        <Grid as="section" className="oh-band" id="faq">
          <Heading eyebrow="FAQ" title="Questions" />
          <Column sm={4} md={8} lg={11}>
            {/* Carbon's accordion markup on <details>, so it opens without JavaScript. */}
            <div className="cds--accordion cds--accordion--end">
              {faqs.map((f) => (
                <details key={f.q} className="cds--accordion__item">
                  <summary className="cds--accordion__heading">
                    <ChevronRight className="cds--accordion__arrow" aria-hidden="true" />
                    <span className="cds--accordion__title">{f.q}</span>
                  </summary>
                  <div className="cds--accordion__wrapper">
                    <div className="cds--accordion__content">
                      <p className="cds--type-body-01">{f.a}</p>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </Column>
        </Grid>

        {/* ------------------------------------------------------- final cta */}
        <Grid as="section" className="oh-band">
          <Column sm={4} md={8} lg={10}>
            <h2 className="oh-title">Build your agent. Own every part of it.</h2>
            <ButtonSet className="oh-ctas">
              <Button href={`${app}/sign-up`}>
                Start building
                <ArrowUpRight size={16} className="cds--btn__icon" aria-hidden="true" />
              </Button>
              <Button kind="tertiary" href={GITHUB} rel="noreferrer">
                View on GitHub
              </Button>
            </ButtonSet>
          </Column>
        </Grid>

        <div className="oh-wordmark" aria-hidden="true">
          OpenHarness
        </div>
      </main>

      <SiteFooter
        links={[
          { href: `${app}/sign-in`, label: "Sign in" },
          { href: `${app}/sign-up`, label: "Create account" },
          { href: GITHUB, label: "GitHub", rel: "noreferrer" },
        ]}
      />
    </>
  );
}

/** A section's eyebrow, title and optional lead paragraph. */
function Heading({ eyebrow, title, sub, lg = 16 }: { eyebrow: string; title: string; sub?: string; lg?: number }) {
  return (
    <Column sm={4} md={8} lg={lg}>
      <p className="oh-eyebrow cds--type-code-01">{eyebrow}</p>
      <h2 className="oh-title">{title}</h2>
      {sub ? <p className="oh-sub cds--type-body-02">{sub}</p> : null}
    </Column>
  );
}

/** A numbered tile: the steps and the 14 components. */
function Card({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <Tile className="oh-card">
      <span className="oh-num cds--type-code-01">{n}</span>
      <h3 className="cds--type-heading-compact-02">{title}</h3>
      <p className="cds--type-body-compact-01">{body}</p>
    </Tile>
  );
}

/** Three columns, each under a rule. */
function Features({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="oh-features">
      {items.map((f) => (
        <li key={f.title}>
          <h3 className="cds--type-heading-compact-02">{f.title}</h3>
          <p className="cds--type-body-compact-01">{f.body}</p>
        </li>
      ))}
    </ul>
  );
}
