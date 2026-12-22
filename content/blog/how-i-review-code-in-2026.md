---
title: How I review code in 2026
description: How I review pull requests in 2026, and a few predictions for 2027.
date: 2026-12-22
---

When I review a pull request, I'm looking for criticals.

How the code looks should be handled by gardening of the codebase. Gates, skills, rules and tests live in the repo and keep agent output good, so a human doesn't have to polish style.

[Potato (Lauren Tan)](https://x.com/poteto/status/2124525336994177412) calls this "gardening of your codebase". The idea: make the mistakes agents and humans keep repeating impossible, with architecture first, then types, then a lint whose error names the fix, then a test.

So when I open a PR, I'm looking for two things:

- criticals: changes that can break auth, billing, data or production
- proof: tests, screenshots or logs that show it works

Yes, you can leave the actual review to Claude. But not all the PRs need my attention. The hard part is knowing which ones do.

## Predictions for 2027

- More PRs will start with an agent. [GitHub's Octoverse](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/) says that by September 2026, developers started more than 40% of pull requests with an agent, up from 17% in March.

:::chart
title: Share of pull requests started with an agent
March 2026 | 17% | 17
September 2026 | 40%+ | 40 | highlight
source: [GitHub Octoverse 2026](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/)
:::
- Review, not writing code, becomes the bottleneck. In [LeadDev's AI Code Review Report 2026](https://leaddev.com/the-ai-code-review-report-2026), 45% of 377 engineers and engineering leaders said review capacity is the biggest drag on delivery.
- Most reviewers still can't tell which changes need a deeper look. In the same LeadDev report, 68% said they don't always know which changes need deeper scrutiny.

:::chart
title: What 377 engineers and engineering leaders say about review
Don't always know which changes need deeper scrutiny | 68% | 68 | highlight
Review capacity is the biggest drag on delivery | 45% | 45
source: [LeadDev AI Code Review Report 2026](https://leaddev.com/the-ai-code-review-report-2026)
:::
- A lot of PRs will be auto-merged. So we need a system that detects which ones are critical, and only those get a human.

## What can merge on its own, and what needs a human

Fine to auto-merge, once the gates pass:

- dependency bumps
- copy and docs
- lint and format fixes
- tests-only changes
- small changes behind a feature flag
- agent cleanups inside one module

Needs a human:

- auth and permissions
- billing and payments
- data migrations and deletes
- public API or schema changes
- security-sensitive config and secrets
- infra and deploy
- changes with a wide blast radius across many modules
- PRs from new teammates or agents with no track record

## What I want to see in a PR description

A good PR description tells me what happened before I open the diff. I want:

- one line on why
- what changed, as a short map of the parts that move
- the key diffs right in the description, so I don't hunt for them
- artifacts: test runs, logs, links
- a chart when a metric moves
- before and after screenshots for UI
- a short video for a flow
- how to revert

This is what lets me, or a tool, tell in seconds whether a PR is critical.

## What we're working on at SE Ranking

- Code gardening, so agents get great results by default.
- A security agent, which we're building.
- PR risk scoring, which we already have.
- Next: auto-merge and auto-approve with observability. Low-risk PRs merge on their own, and we watch production (errors, metrics) so a bad one is caught and reverted fast.

A PR is a piece of delivery that can be reverted, and it's the center of delivery. That's why auto-merging is safe when you can see the impact and revert, and why only the critical ones need a human.

---

If most PRs merge on their own and you want to stay in the loop (know what's shipping, which PRs are critical, what a teammate or agent is changing), you need additional tools. That's why I built [Okie](https://www.nicubarbaros.com/okie). It ranks the GitHub PRs waiting on you and explains why, so you know which ones need a human and a deep review.
