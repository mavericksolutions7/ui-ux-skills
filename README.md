# ui-ux-skills

Skills that help Claude Code, Codex and Cursor (or any agent that loads `SKILL.md` files) clean up AI-looking websites and marketing pages.

There are two skills and one small script:

- **unslop** finds a direction from the product itself, then fixes spacing, color, icons, copy, type, layout, details, visuals and motion, in that order. It also has a marketing-page pass with hard numbers (hero title 72px at most, body 18px, two font families, weights 400 or 500).
- **anti-ai-design** is a reviewer for public marketing pages: layout, type, color, imagery, motion pacing, copy tells, a checklist, and a 1-10 "looks human" score.
- **type-probe.mjs** is a free, read-only script. It loads one public URL in headless Chrome and prints heading sizes, weights, tracking, body size, font families, italics in headings, tracked uppercase labels, preloader signs and sideways scroll. Measure, do not eyeball.

Fix the basics before any motion. Most "AI look" is typography, spacing, clutter and weak images, not a missing animation.

## Install

```bash
git clone https://github.com/mavericksolutions7/ui-ux-skills.git ~/src/ui-ux-skills

# Claude Code
mkdir -p ~/.claude/skills
ln -s ~/src/ui-ux-skills/skills/unslop ~/.claude/skills/unslop
ln -s ~/src/ui-ux-skills/skills/anti-ai-design ~/.claude/skills/anti-ai-design

# Codex
mkdir -p ~/.codex/skills
ln -s ~/src/ui-ux-skills/skills/unslop ~/.codex/skills/unslop
ln -s ~/src/ui-ux-skills/skills/anti-ai-design ~/.codex/skills/anti-ai-design

# Cursor / Agents
mkdir -p ~/.agents/skills
ln -s ~/src/ui-ux-skills/skills/unslop ~/.agents/skills/unslop
ln -s ~/src/ui-ux-skills/skills/anti-ai-design ~/.agents/skills/anti-ai-design
```

Start a new session afterwards, since skills load at session start.

To copy instead of linking:

```bash
cp -R ~/src/ui-ux-skills/skills/unslop ~/.claude/skills/unslop
cp -R ~/src/ui-ux-skills/skills/anti-ai-design ~/.claude/skills/anti-ai-design
```

## Use

In a new session, ask the agent to unslop a screen, or to review a marketing page against anti-ai-design.

To measure a live page yourself:

```bash
node ~/.claude/skills/unslop/scripts/type-probe.mjs https://example.com 1440
node ~/.claude/skills/unslop/scripts/type-probe.mjs https://example.com 390
```

It needs Node 22 or later (for the built-in `WebSocket`) and Chrome. Set `CHROME_BIN` if your browser is not `google-chrome`. The script only reads the page. It does not log in or change anything.

unslop can also snapshot a live page (`skills/unslop/scripts/snapshot.mjs`) and render a short before-and-after story video (`skills/unslop/scripts/story.mjs`). Those two need Playwright and ffmpeg. Read them before you run them, as you should with any skill.

## What's inside

```
skills/
  unslop/
    SKILL.md                 the unslop workflow, plus the marketing-page pass
    LICENSE                  CC BY 4.0 (Damir Sokolovsky)
    references/              signs, tokens, visuals, effects and example frames
    scripts/type-probe.mjs   read-only typography probe
    scripts/snapshot.mjs     save a live page to HTML for a local pass
    scripts/story.mjs        render the step-by-step story video
  anti-ai-design/
    SKILL.md                 marketing-page rules, checklist and scoring
```

## Credits

- unslop was created by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), who started the Unslopping series on X. It is licensed under [CC BY 4.0](skills/unslop/LICENSE). Keep that credit in any copy or adaptation. Site: [heydamir.design/unslop](https://heydamir.design/unslop).
- The marketing-page pass (the 13 cleanup rules, the 72px hero cap, the effort order, and the variants loop) draws on [Kev](https://x.com/koppkev) of [details.so](https://details.so), in particular [How to Unslop Any Website](https://x.com/koppkev/status/2127741631298252907) and his follow-up checklist. Those tips were folded into the skills. This repo does not include or require Details MCP, which is a paid product.
- anti-ai-design draws on public design work: impeccable, [emilkowalski/skill](https://github.com/emilkowalski/skill), [Nutlope/hallmark](https://github.com/Nutlope/hallmark), and [anthropics/skills frontend-design](https://github.com/anthropics/skills), plus X posts by Oren John, Emil Kowalski, Rauno Freiberg and Jhey.

## License

The repository, anti-ai-design, type-probe.mjs and the marketing-page additions to unslop are MIT. See [LICENSE](LICENSE).

unslop itself remains CC BY 4.0, Copyright Damir Sokolovsky. See [skills/unslop/LICENSE](skills/unslop/LICENSE).
