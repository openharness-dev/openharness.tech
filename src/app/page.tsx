import {
  Button,
  ButtonSet,
  Column,
  Content,
  Grid,
  ListItem,
  Stack,
  StructuredListBody,
  StructuredListCell,
  StructuredListRow,
  StructuredListWrapper,
  Tile,
  UnorderedList,
} from "@carbon/react";
import { ArrowUpRight, ChevronRight } from "@carbon/icons-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { APP_URL, GITHUB_URL as GITHUB } from "@/config";

// The landing page, built from Carbon (IBM's design system) as it ships:
// UI shell header, Grid, Stack, Tile, StructuredList, code snippet and
// accordion markup, and Carbon's type classes. It is rendered to plain HTML
// at build time and ships no React runtime (see scripts/csp.mjs), so nothing
// here can rely on client-side JavaScript. Every link into the product is
// absolute: the app lives on its own domain (app.openharness.tech).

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


// A Tile that is itself a grid item, so the tiles in a row share a height.
const span4 = "cds--sm:col-span-4 cds--md:col-span-4 cds--lg:col-span-4";

const terminal = `$ DEEPSEEK_API_KEY=… ./research-agent
listening on 127.0.0.1:8080/v1

$ curl localhost:8080/v1/chat/completions \\
    -d '{"model":"research-agent",
         "messages":[{"role":"user",
         "content":"Compare 3 vector DBs"}]}'

{"choices":[{"message":{
  "content":"I checked 6 sources…"`;

const python = `from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:8080/v1",
    api_key="your-agent-key",
)

reply = client.chat.completions.create(
    model="research-agent",
    messages=[{"role": "user",
               "content": "Summarize this week's PRs"}],
    stream=True,
)`;

// Carbon's multi-line code snippet, without the copy button (it needs JS).
function Snippet({ label, code }: { label: string; code: string }) {
  return (
    <div className="cds--snippet cds--snippet--multi cds--snippet--no-copy">
      <div className="cds--snippet-container" role="region" aria-label={label} tabIndex={0}>
        <pre>
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}

function SectionHead({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <Grid>
      <Column sm={4} md={8} lg={10}>
        <Stack gap={5}>
          {eyebrow ? <p className="cds--type-label-02">{eyebrow}</p> : null}
          <h2 className="cds--type-fluid-heading-05">
            {title}
          </h2>
          {children ? <p className="cds--type-body-02">{children}</p> : null}
        </Stack>
      </Column>
    </Grid>
  );
}

function StartBuilding({ href }: { href: string }) {
  return (
    <Button href={href}>
      Start building
      <ArrowUpRight size={16} className="cds--btn__icon" aria-hidden="true" />
    </Button>
  );
}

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
          { href: `${app}/sign-in`, label: "Sign in" },
        ]}
        cta={{ href: `${app}/sign-up`, label: "Start building" }}
      />

      <Content id="main">
        <Stack gap={12}>
          {/* ---------------------------------------------------------- hero */}
          <Grid as="section" withRowGap>
            <Column sm={4} md={8} lg={9}>
              <Stack gap={6}>
                <p className="cds--type-label-02">Agent harness builder</p>
                <h1 className="cds--type-fluid-display-02">
                  Every component of the harness is <em>yours</em>.
                </h1>
                <p className="cds--type-body-02">
                  Pick the model, write the prompt, wire up tools, skills, memory, the loop, sub-agents, permissions,
                  guardrails and hooks. Test it here, then ship it as one binary with an OpenAI-compatible API, or deploy
                  it into your own AWS, Google Cloud or Azure account.
                </p>
                <ButtonSet>
                  <StartBuilding href={`${app}/sign-up`} />
                  <Button kind="tertiary" href={`${app}/sign-in`}>
                    Sign in
                  </Button>
                </ButtonSet>
                <p className="cds--type-helper-text-01">Free account. From blank spec to running agent in minutes.</p>
              </Stack>
            </Column>
            <Column sm={4} md={8} lg={7}>
              <Stack gap={3}>
                <p className="cds--type-label-01">terminal</p>
                <Snippet label="Running a downloaded agent" code={terminal} />
              </Stack>
            </Column>
            <Column sm={4} md={8} lg={16}>
              <p className="cds--type-code-01" aria-hidden="true">
                spec.json → go build → ./agent → POST /v1/chat/completions
              </p>
            </Column>
          </Grid>

          {/* --------------------------------------------------------- strip */}
          <Grid as="section" aria-label="Compatibility">
            <Column sm={4} md={8} lg={16}>
              <StructuredListWrapper isCondensed aria-label="Compatibility">
                <StructuredListBody>
                  <StructuredListRow>
                    <StructuredListCell noWrap>Models:</StructuredListCell>
                    <StructuredListCell>
                      OpenAI · Anthropic · DeepSeek · OpenRouter · Ollama · vLLM · any OpenAI-compatible API
                    </StructuredListCell>
                  </StructuredListRow>
                  <StructuredListRow>
                    <StructuredListCell noWrap>Runs on:</StructuredListCell>
                    <StructuredListCell>macOS · Linux · Windows · Docker, on Intel and ARM</StructuredListCell>
                  </StructuredListRow>
                  <StructuredListRow>
                    <StructuredListCell noWrap>Deploys to:</StructuredListCell>
                    <StructuredListCell>AWS · Google Cloud · Azure, in your own account</StructuredListCell>
                  </StructuredListRow>
                </StructuredListBody>
              </StructuredListWrapper>
            </Column>
          </Grid>

          {/* -------------------------------------------------- how it works */}
          <Stack as="section" id="how" gap={7}>
            <SectionHead eyebrow="How it works" title="From idea to endpoint in four steps" />
            <Grid withRowGap>
              {steps.map((s) => (
                <Tile key={s.n} className={span4}>
                  <Stack gap={4}>
                    <p className="cds--type-code-02">{s.n}</p>
                    <h3 className="cds--type-heading-03">{s.title}</h3>
                    <p className="cds--type-body-01">{s.body}</p>
                  </Stack>
                </Tile>
              ))}
            </Grid>
          </Stack>

          {/* ---------------------------------------------------- components */}
          <Stack as="section" id="components" gap={7}>
            <SectionHead eyebrow="The anatomy of an agent" title="14 components. All of them editable.">
              Most agent frameworks make these decisions for you. OpenHarness turns each one into a setting, and explains
              the trade-off as you go.
            </SectionHead>
            <Grid withRowGap>
              {components.map((c, i) => (
                <Tile key={c.title} className={span4}>
                  <Stack gap={4}>
                    <p className="cds--type-code-02">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="cds--type-heading-02">{c.title}</h3>
                    <p className="cds--type-body-01">{c.summary}</p>
                  </Stack>
                </Tile>
              ))}
            </Grid>
          </Stack>

          {/* ------------------------------------------------------ features */}
          <Stack as="section" id="features" gap={7}>
            <SectionHead eyebrow="What you download" title="A real service, not a notebook" />
            <Grid withRowGap>
              {features.map((f) => (
                <Column key={f.title} sm={4} md={4} lg={5}>
                  <Stack gap={3}>
                    <h3 className="cds--type-heading-03">{f.title}</h3>
                    <p className="cds--type-body-01">{f.body}</p>
                  </Stack>
                </Column>
              ))}
            </Grid>
          </Stack>

          {/* ---------------------------------------------------------- code */}
          <Grid as="section" withRowGap>
            <Column sm={4} md={8} lg={6}>
              <Stack gap={5}>
                <p className="cds--type-label-02">Drop-in</p>
                <h2 className="cds--type-fluid-heading-05">Use it like OpenAI</h2>
                <p className="cds--type-body-02">
                  Change the base URL and keep your code. Streaming, tool calls and multi-turn sessions work through the
                  same API your app already speaks.
                </p>
              </Stack>
            </Column>
            <Column sm={4} md={8} lg={10}>
              <Snippet label="Calling the agent with the OpenAI Python SDK" code={python} />
            </Column>
          </Grid>

          {/* --------------------------------------------------------- teams */}
          <Stack as="section" id="teams" gap={7}>
            <SectionHead eyebrow="For teams" title="Build agents together" />
            <Grid withRowGap>
              <Column sm={4} md={4} lg={5}>
                <Stack gap={3}>
                  <h3 className="cds--type-heading-03">Organizations and roles</h3>
                  <p className="cds--type-body-01">
                    Invite teammates as owners, admins, developers, viewers or billing contacts. Every role is enforced
                    on the server.
                  </p>
                </Stack>
              </Column>
              <Column sm={4} md={4} lg={5}>
                <Stack gap={3}>
                  <h3 className="cds--type-heading-03">Audit log</h3>
                  <p className="cds--type-body-01">
                    Who invited whom, who changed a role, who renamed what. Append-only, kept even after an org is
                    deleted.
                  </p>
                </Stack>
              </Column>
              <Column sm={4} md={4} lg={5}>
                <Stack gap={3}>
                  <h3 className="cds--type-heading-03">Secure accounts</h3>
                  <p className="cds--type-body-01">
                    Email verification, two-factor codes, passkeys, GitHub and Google sign-in, and a list of every
                    signed-in device.
                  </p>
                </Stack>
              </Column>
              <Tile className="cds--sm:col-span-4 cds--md:col-span-8 cds--lg:col-span-16">
                <Stack gap={5}>
                  <h3 className="cds--type-heading-03">On the roadmap</h3>
                  <UnorderedList>
                    <ListItem>Google Cloud and Azure deploys, joining AWS</ListItem>
                    <ListItem>Autoscaling and one-click rollbacks for deployed agents</ListItem>
                    <ListItem>Signed binaries, a CLI and a public API</ListItem>
                  </UnorderedList>
                </Stack>
              </Tile>
            </Grid>
          </Stack>

          {/* ----------------------------------------------------------- faq */}
          <Stack as="section" id="faq" gap={7}>
            <SectionHead eyebrow="FAQ" title="Questions" />
            <Grid>
              <Column sm={4} md={8} lg={12}>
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
                          <p>{f.a}</p>
                        </div>
                      </div>
                    </details>
                  ))}
                </div>
              </Column>
            </Grid>
          </Stack>

          {/* ----------------------------------------------------- final cta */}
          <Grid as="section">
            <Column sm={4} md={8} lg={10}>
              <Stack gap={7}>
                <h2 className="cds--type-fluid-heading-05">Build your agent. Own every part of it.</h2>
                <ButtonSet>
                  <StartBuilding href={`${app}/sign-up`} />
                  <Button kind="tertiary" href={GITHUB} rel="noreferrer">
                    View on GitHub
                  </Button>
                </ButtonSet>
              </Stack>
            </Column>
          </Grid>
        </Stack>
      </Content>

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
