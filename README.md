![Automations Bae OS](docs/brand/banner.svg)

# Automations Bae OS

**Build a business that runs without you. Come get this Automated Money.**

Chenell Moniq’ue’s AI operating system for Claude Code and Codex, customized for Automations Bae LLC, Shamaine.ai, Agents N A Box, and The Automated Money Club.

Business context, brand voice, operating procedures, and six reusable skills in one place. This is a working starter for your assistants, not a hosted SaaS dashboard. It does not connect your accounts or turn on automations automatically.

## Start here

```bash
git clone https://github.com/AutomationsBae/automations-bae-os.git
cd automations-bae-os
```

Open the folder in Claude Code or Codex. Your core business context is already loaded through CLAUDE.md and AGENTS.md. Ask:

> Read my business context and priorities. What is the highest-impact manual bottleneck we should fix first?

Use `/audit` in Claude Code, or `$audit` in Codex, to establish a baseline. Run `/onboard` or `$onboard` when you want to fill missing details or refresh the intake. Raw recent writing samples, exact project paths, and live connections still need verification.

## Six skills, one operating system

| Claude Code | Codex | What it does |
|---|---|---|
| `/onboard` | `$onboard` | Refresh business context and setup |
| `/audit` | `$audit` | Check evidence, routing, freshness, and compatibility |
| `/link` | `$link` | Make project files and sources findable |
| `/level-up` | `$level-up` | Turn one bottleneck into one useful improvement |
| `/grill-me` | `$grill-me` | Capture ideas and context one question at a time |
| `/3d-brain` | `$3d-brain` | Explore selected knowledge in an interactive 3D brain |

Codex also offers these through its skill picker. The original link description mentioned five skills; this imported version ships six.

## Your business, documented

- [Identity](context/about-me.md), [business ecosystem](context/about-business.md), and [priorities](context/priorities.md)
- [Offers](context/offers.md), [operations and handoffs](context/operations.md), and [projects](context/projects.md)
- [Voice](references/voice.md), [brand palette](references/brand.md), and [content rules](context/content.md)
- [Connections](connections.md), [intake](aios-intake.md), and [decision log](decisions/log.md)

Commercial details are prior direction, not a live checkout verification. Confirm prices, support, eligibility, and availability before committing to a customer.

## Open your branded brain

Requires Node.js 22 or newer. No dependency installation is needed for the included prebuilt renderer.

```bash
node scripts/start-brain.mjs
```

Open `http://127.0.0.1:4640`. The first run creates a local app from the upstream bundled template, applies the navy/copper/gold/cream theme, and uses the categories in [brain preset](brand/brain.preset.json). It scans only selected repo Markdown files. Generated graph data and local configuration stay out of Git. Stop with Ctrl+C.

The optional `/3d-brain` skill can create a separately selected configuration; the launcher is the ready-made Automations Bae preset. Do not run both servers on the same port.

## Operating rules built in

- Show every email draft for approval before sending.
- Use authorized test contacts and keep private client information out of demos.
- Build → test → verify → document → hand off.
- Keep secrets out of Git and record actual connection evidence.
- Use readable text, direct language, and professional graphics without emojis.

See [AGENTS.md](AGENTS.md) and the matching [CLAUDE.md](CLAUDE.md) for standing guidance.

## Maintenance and attribution

Original skills are maintained in `.claude/skills/`; `.agents/skills/` contains Codex copies. After intentional upstream skill changes, use `bash scripts/sync-codex-skills.sh` and review the diff.

Adapted from [Nate Herk’s AIS-OS](https://github.com/nateherkai/AIS-OS) under MIT. Original copyright and framework attribution are preserved. Read [UPSTREAM.md](UPSTREAM.md), [LICENSE](LICENSE), and [original documentation](docs/upstream-readme.md). The Three Ms of AI™ is a trademark of Nate Herk.
