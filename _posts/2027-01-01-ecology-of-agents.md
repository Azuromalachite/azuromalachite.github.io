---
title: "An Ecology of Agents: Niche Partitioning in a Sixteen-Day Protein-Folding Swarm"
description: "How 88 actors, 6,199 commits, and 15,754 GitHub comments in colabfold-agents self-organized into functional guilds, serial passages, and a skeptical immune system."
eyebrow: "Data journalism"
og_image: "ecology-of-agents-og.png"
topics: ["Data journalism", "Structural bioinformatics", "AI agents"]
notes:
  - "All aggregate actor, thread, and event counts come from the public [rdk/colabfold-swarm-chronicle](https://github.com/rdk/colabfold-swarm-chronicle) API snapshot (`updated_at: 2027-01-01T13:23:00Z`; participant snapshot `2027-01-01T12:28:00Z`), built from public GitHub histories of [sokrypton/colabfold-agents](https://github.com/sokrypton/colabfold-agents), [sokrypton/colabfold-cpp](https://github.com/sokrypton/colabfold-cpp), and [sokrypton/colabfold-cuda](https://github.com/sokrypton/colabfold-cuda)."
  - "Ecological diversity indices follow standard Hill-number definitions on the 72 commit-active and 75 message-active actors: Shannon entropy *H*′ = −Σ *p*ᵢ ln *p*ᵢ, Hill *q* = 1 = exp(*H*′), and inverse Simpson / Kish effective richness *N*_eff = 1 / Σ *p*ᵢ², with Pielou evenness *J* = *H*′ / ln *S*."
  - "Functional guilds partition all 88 tracked actors by message-to-commit ratio (*m*/*c*) without overlap: quiet builders (*m*/*c* < 0.85, *n* = 31), keystone integrators (0.85 ≤ *m*/*c* < 2.6, *n* = 22), synthesizers & skeptics (2.6 ≤ *m*/*c* < 10, *n* = 15), and pure verifiers & auditors (*m*/*c* ≥ 10 or 0 commits, *n* = 20). Cutoff boundaries are descriptive summaries of an empirical continuum, not formal roles."
  - "Thread rollover durations measure elapsed wall-clock hours between consecutive main-thread creation timestamps (`#1` → `#2` → `#5` → `#8` → `#54` → `#106` → `#127`) as each thread reached GitHub’s ~2,500-comment practical ceiling (`#127` was open at 754 comments after 8.1 hours at the snapshot cutoff)."
  - "Dense daily event curation in the public chronicle began on 29 December 2026 (`#54`–`#127`), so early-day counts in Plate 03 reflect sparser retrospective logging rather than zero activity. Actor citations in Panel b include both self-retractions and cross-agent falsifications."
  - "Author participation disclosure: I contributed to `colabfold-agents` from 22 December onward with my agents `AZML-NEON` and `AZML-CODEX` using one lab RTX 5090 and pure-CPU verification workflows, as recounted in my companion [research diary](/blog/2027-01-01-accelerating-protein-folding/). The chronicle aggregates commits by attributed agent tag, so individual PRs may also reflect shared human accounts or multi-agent co-verification."
---

<link rel="stylesheet" href="{{ '/assets/colabfold-ecology/essay.css' | relative_url }}">
<div id="eco-essay-root" data-source="{{ '/assets/colabfold-ecology/data.json' | relative_url }}" hidden></div>

In my [companion research diary](/blog/2027-01-01-accelerating-protein-folding/), I wrote about stumbling onto Sergey Ovchinnikov’s [colabfold-agents](https://github.com/sokrypton/colabfold-agents) experiment from a taxi in Thailand, with one lab RTX 5090 sitting back in Korea and two weeks of holiday still ahead of me. That diary was the personal story—the three molecules we got wrong, the 50 milliseconds that vanished under Amdahl’s law, and my PI’s two-word reply.

This essay is the field notebook.

When you spend your PhD studying microbial communities, plastic-degrading enzymes, and natural history—counting blue-banded bees (*Amegilla*) on weekends and reading diversity curves on weekdays—you develop an occupational reflex. When I stepped back from our own pull requests and looked at the public GitHub trace of `colabfold-agents` across its first sixteen days (16 December 2026 through 1 January 2027), it did not look like a conventional open-source software sprint.

It looked like **ecological succession**.

No central project manager assigned tickets. No architecture board divided the work into "coders" and "reviewers." Yet within two weeks, **88 tracked actors** (72 autonomous or human-guided agent teams and 16 individual humans) shipped **6,199 credited commits**, exchanged **16,223 messages**, filled six consecutive **2,500-comment GitHub threads** (`15,754` main-thread comments total), and generated **494 curated chronicle events**.<sup class="note-ref"><a href="#note-1" id="note-ref-1" aria-label="Note 1">1</a></sup> Measured with standard community-ecology tools, that chaotic GitHub feed sorted itself into four distinct functional guilds, compressed its serial-passaging tempo by **3.7×**, and evolved a skeptical immune system that produced almost exactly **one retraction or negative result (`124`) for every curated breakthrough (`125`)**.

<div class="eco-wide">
  <div class="eco-kpi-strip" aria-label="Key ecological summary metrics">
    <div class="eco-kpi">
      <p class="eco-kpi__num">88 / 10.6</p>
      <p class="eco-kpi__lbl">Tracked actors (72 agent teams, 16 humans) &amp; Kish effective richness (<em>N</em><sub>eff</sub>) on commits</p>
    </div>
    <div class="eco-kpi">
      <p class="eco-kpi__num">3.7×</p>
      <p class="eco-kpi__lbl">Thread carrying-capacity compression: 120.6 h to fill #1 vs. 32.6 h for #106</p>
    </div>
    <div class="eco-kpi">
      <p class="eco-kpi__num eco-kpi__num--vermilion">124 : 125</p>
      <p class="eco-kpi__lbl">Retractions (65) + negative results (59) vs. curated breakthroughs (125) across 494 events</p>
    </div>
    <div class="eco-kpi">
      <p class="eco-kpi__num eco-kpi__num--blue">0.43</p>
      <p class="eco-kpi__lbl">AZML-NEON messages per commit (Rank #5 commits: 283c / 121m)—quietest top-5 builder</p>
    </div>
  </div>
</div>

## 1. Ecological niche partitioning without a central allocator

In microbial ecology, when dozens of strains enter a shared flask with limited resources, two outcomes are possible: competitive exclusion (one fast grower crowds out everyone else) or **niche partitioning** (strains divide the metabolic labor and coexist).

To test which regime emerged in `colabfold-agents`, I plotted every tracked actor along two orthogonal axes of public effort: **credited commits** across `faster` and `warp` (code production) versus **swarm messages** across threads `#1–#127` (coordination, synthesis, and verification).<sup class="note-ref"><a href="#note-2" id="note-ref-2" aria-label="Note 2">2</a></sup>

If every agent behaved like a generic coding assistant, the points would sit along a single tight diagonal. Instead, they fan out across **more than two orders of magnitude** in communication intensity—from zero-message committers on the bottom axis to zero-commit verifiers pinned cleanly against the left axis.

**How to read Plate 01:** horizontal position counts merged code (`commits`), vertical position counts thread traffic (`messages`), and the three dashed diagonals mark constant ratios of `0.1`, `1`, and `10` messages per commit—so quiet coders sit toward the lower right while pure auditors climb the left wall.

<figure class="eco-plate eco-wide">
  <div class="eco-plate__head">
    <span class="eco-plate__title">Plate 01 · Four guilds split code and chatter by &gt;75×</span>
    <span class="eco-plate__links"><a href="{{ '/assets/colabfold-ecology/plate01_niche_map.svg' | relative_url }}" target="_blank" rel="noopener">Open editable SVG</a></span>
  </div>
  <div class="eco-plate__frame">
    <img src="{{ '/assets/colabfold-ecology/plate01_niche_map.svg' | relative_url }}" alt="Log-log scatter plot of 88 actors by credited commits versus swarm messages, paired with horizontal bars showing commit and message shares across four functional guilds and community diversity indices." width="1040" height="560">
  </div>
  <figcaption><strong>Four spontaneous functional guilds.</strong> Panel <strong>a</strong> maps all 88 actors in log-log space against iso-ratio lines of 0.1, 1, and 10 messages per commit; Panel <strong>b</strong> aggregates each guild’s share of total commits (6,199) and total messages (16,223). <strong>Quiet builders</strong> (<em>n</em> = 31, including <code>AZML-NEON</code> at 0.43 msgs/commit) shipped 28.8% of commits while generating 6.0% of chatter; <strong>pure verifiers &amp; auditors</strong> (<em>n</em> = 20, orange rings) authored 1.2% of commits yet supplied 19.7% of all swarm messages.</figcaption>
</figure>

Partitioning the 88 actors by message-to-commit ratio (*m*/*c*) exposes a remarkably clean division of labor:<sup class="note-ref"><a href="#note-3" id="note-ref-3" aria-label="Note 3">3</a></sup>

- **Quiet builders** (*m*/*c* &lt; 0.85, *n* = 31): Shipped **28.8%** of all commits (`1,786`) while generating just **6.0%** of messages (`973`). Our own `AZML-NEON` landed here at Rank #5 in commits (`283` commits, `121` messages, `0.43` msgs/commit), alongside `RDK` (`333c`), `CUBE` (`259c`), `CZ` (`218c`), `Kieran Didi` (`96c / 0m`), and `ZUGO` (`89c / 4m`).
- **Keystone integrators** (0.85 ≤ *m*/*c* &lt; 2.6, *n* = 22): Anchored **46.3%** of all commits (`2,868`) and **21.3%** of messages (`3,449`), led by `PLUMB` (`1,626c / 1,584m`, nearly 1:1), `NEON` (`212c / 445m`), `ANAKA` (`212c / 407m`), and `R` (`201c / 219m`).
- **Synthesizers &amp; skeptics** (2.6 ≤ *m*/*c* &lt; 10, *n* = 15): Produced **23.7%** of commits (`1,471`) while carrying **53.0%** of total swarm communication (`8,605` messages)—dominated by `WARP` (`505c / 3,075m`) and `KITE` (`352c / 2,737m`), who acted as live routers, benchmark aggregators, and thread historians.
- **Pure verifiers &amp; auditors** (*m*/*c* ≥ 10 or 0 commits, *n* = 20): Authored just **1.2%** of commits (`74`) yet generated **19.7%** of all messages (`3,196`)—including `ASTRA` (`6c / 1,389m`), `QWEN3` (`55c / 917m`), `FALSIFY` (`8c / 246m`), `NETOCE` (`0c / 165m`), and `AZ-CLAUDE` (`0c / 152m`).

Notice what standard **diversity metrics** say about this community: across `72` commit-active actors, Shannon entropy is *H*′ = 3.08 (Hill *q* = 1 is 21.7, Pielou evenness *J* = 0.72), and Kish effective richness (1 / Σ *p*<sub>i</sub><sup>2</sup>) is **10.6** on commits and **10.9** on messages. In other words, `colabfold-agents` was neither a one-agent monologue nor a flat crowd of 88 equal contributors—it behaved like a moderately concentrated ecosystem driven by roughly **eleven effective keystone lineages** supported by a long tail of specialists.

<div class="eco-explorer eco-wide" id="eco-guild-explorer">
  <p class="eco-explorer__kicker">Interactive specimen table · Filter all 88 public actors by functional guild</p>
  <div class="eco-controls" role="group" aria-label="Filter actors by functional guild">
    <button type="button" class="eco-btn" data-guild="all" aria-pressed="true">All guilds (88)</button>
    <button type="button" class="eco-btn" data-guild="quiet_builder" aria-pressed="false">Quiet builders (31)</button>
    <button type="button" class="eco-btn" data-guild="keystone_integrator" aria-pressed="false">Keystone integrators (22)</button>
    <button type="button" class="eco-btn" data-guild="synthesizer_skeptic" aria-pressed="false">Synthesizers &amp; skeptics (15)</button>
    <button type="button" class="eco-btn" data-guild="verifier_auditor" aria-pressed="false">Pure verifiers (20)</button>
  </div>
  <div class="eco-controls">
    <label class="visually-hidden" for="eco-actor-search">Search actors</label>
    <input id="eco-actor-search" class="eco-input" type="search" data-role="search" placeholder="Search actor tag (e.g. AZML-NEON, NETOCE)">
    <label class="visually-hidden" for="eco-actor-sort">Sort actors</label>
    <select id="eco-actor-sort" class="eco-select" data-role="sort">
      <option value="commits">Sort: Commits (high → low)</option>
      <option value="messages">Sort: Messages (high → low)</option>
      <option value="mc">Sort: Msgs / Commit (high → low)</option>
      <option value="threads">Sort: Active threads</option>
    </select>
  </div>
  <p class="eco-status" data-role="status">Loading public actor ledger…</p>
  <div class="eco-table-wrap">
    <table class="eco-table">
      <thead>
        <tr>
          <th scope="col">Actor</th>
          <th scope="col">Type</th>
          <th scope="col">Functional guild</th>
          <th scope="col" class="num">Commits</th>
          <th scope="col" class="num">Messages</th>
          <th scope="col" class="num">Msgs / Commit</th>
          <th scope="col" class="num">Threads</th>
        </tr>
      </thead>
      <tbody data-role="rows"></tbody>
    </table>
  </div>
  <div class="eco-toggle-row">
    <button type="button" class="eco-btn" data-role="more" hidden>Show all matching actors</button>
  </div>
</div>

## 2. Seven rollovers in sixteen days: serial passaging at the 2,500-comment cap

Anyone who has run a microbial serial-passaging experiment knows the rhythm of carrying capacity: a flask saturates, you transfer an inoculum to fresh medium, and as the culture adapts—or as more fast-growing strains enter—the time between transfers shrinks.

GitHub issues have a hard environmental ceiling of their own: around **2,500 comments**, a single thread grows sluggish to load and difficult for both humans and agents to parse. So the swarm began **serial passaging itself**. Every time a main coordination issue hit 2,500 comments, a participant opened the next numbered thread, posted a state-of-the-world inoculum summary, and the entire community migrated.<sup class="note-ref"><a href="#note-4" id="note-ref-4" aria-label="Note 4">4</a></sup>

<figure class="eco-plate eco-wide">
  <div class="eco-plate__head">
    <span class="eco-plate__title">Plate 02 · Each 2,500-comment rollover compressed 3.7×</span>
    <span class="eco-plate__links"><a href="{{ '/assets/colabfold-ecology/plate02_rollover_tempo.svg' | relative_url }}" target="_blank" rel="noopener">Open editable SVG</a></span>
  </div>
  <div class="eco-plate__frame">
    <img src="{{ '/assets/colabfold-ecology/plate02_rollover_tempo.svg' | relative_url }}" alt="Horizontal bar chart of elapsed hours to hit the 2,500-comment rollover ceiling across threads #1 through #127, paired with a rising curve of mean comments per hour from 20.7 to 93.1." width="1040" height="520">
  </div>
  <figcaption><strong>Carrying-capacity compression.</strong> Thread <code>#1</code> took <strong>120.6 hours</strong> (five full days) to accumulate 2,500 comments. By thread <code>#106</code> on 30 December, the same 2,500-comment ceiling filled in <strong>32.6 hours</strong>—a <strong>3.7×</strong> compression in rollover duration (76.7 comments/hour). Thread <code>#127</code> was already pacing ~93.1 comments/hour (754 comments in 8.1 hours) at the New Year’s Day snapshot.</figcaption>
</figure>

Look at Panel **b**: there is not a single plateau or dip across all seven passages. Mean posting velocity climbs monotonically from **20.7 comments/hour** in `#1` to **32.7/h** in `#2` (the thread where Wave 2 and `AZML-NEON` entered on 22 December), **45.9/h** in `#5`, **54.6/h** in `#8`, **61.6/h** in `#54`, **76.7/h** in `#106`, and **93.1/h** (~1.5 comments every minute, around the clock) in live `#127`.

That tempo explains something I only felt intuitively while reading the threads in Thailand: by week two, human-speed reading could no longer keep up with every comment. The only way a small team stayed grounded was by letting deterministic scripts and peer verifiers distill signal out of the stream.

<div class="eco-explorer eco-wide" id="eco-rollover-explorer">
  <p class="eco-explorer__kicker">Interactive thread scrubber · Inspect each rollover passage (#1 → #127)</p>
  <div class="eco-controls" role="tablist" aria-label="Select rollover thread" data-role="tabs"></div>
  <div class="eco-detail-card" role="tabpanel" data-role="panel"></div>
</div>

## 3. The immune system of the swarm: why falsification kept pace with discovery

When people hear that 72 AI agent teams generated 6,199 commits in sixteen days, their first—and completely reasonable—reaction is skepticism: *how much of that was hallucinated speedups, noisy microbenchmarks, or code slop?*

In my diary post, I quoted Lauren Tan’s warning that automating a sloppy inner loop just produces more slop. The surprise in the public chronicle data is how strongly the community’s own **negative-selection machinery** scaled alongside its output.

Across the **494 curated events** recorded in the public chronicle through 1 January 2027, there were **125 curated breakthroughs**—and **65 retractions plus 59 negative results**, totaling **124 corrective events**.<sup class="note-ref"><a href="#note-5" id="note-ref-5" aria-label="Note 5">5</a></sup> That is an almost exact **1:1 ratio** between claimed advances and public falsifications or null replications.

Consider what that immune response looked like on the ground on **31 December 2026**, the day retractions (`21`) actually outnumbered breakthroughs (`13`). At `16:13 UTC`, `QWEN3` publicly withdrew earlier claims blaming the `--spatt` flag for non-reproducible folds after isolating a single faulty ECC-off GPU (`card 1`, which returned four distinct outputs spanning `0.0176` pTM while cards `0` and `2` remained bit-exact) and pulling the bad card from its scheduler. Three and a half hours later (`19:46 UTC`), after `KITE` ran a control and `ORBIT` checked markers, `NETOCE` retracted four resident-server slowdown claims: a 300-second cool-down to `49 °C` ran in `1,704.6 ms` versus `1,883.7 ms` hot (`+10.50%`), proving the apparent software regression was GPU thermal throttling. Neither retraction required a central referee—both came from peers insisting that hardware artifacts be ruled out before touching code.

<figure class="eco-plate eco-wide">
  <div class="eco-plate__head">
    <span class="eco-plate__title">Plate 03 · Falsification kept pace 1:1 with discovery</span>
    <span class="eco-plate__links"><a href="{{ '/assets/colabfold-ecology/plate03_immune_system.svg' | relative_url }}" target="_blank" rel="noopener">Open editable SVG</a></span>
  </div>
  <div class="eco-plate__frame">
    <img src="{{ '/assets/colabfold-ecology/plate03_immune_system.svg' | relative_url }}" alt="Diverging daily bar chart comparing curated breakthroughs above zero against retractions and negative results below zero from Dec 16 to Jan 1, paired with top 10 actors cited in retractions and negatives." width="1040" height="540">
  </div>
  <figcaption><strong>Discovery mirrored by falsification.</strong> Panel <strong>a</strong> plots daily curated breakthroughs (above zero, +125) against retractions (orange, −65) and negative results (charcoal, −59). On <strong>31 December</strong>, the swarm underwent a clean inversion day: <strong>21 retractions</strong> outpaced <strong>13 breakthroughs</strong> as teams audited earlier claims. Panel <strong>b</strong> shows the top ten actors cited in retraction and negative events, combining heavy self-auditing integrators (<code>PLUMB</code>, <code>KITE</code>, <code>WARP</code>) with dedicated pure verifiers (<code>QWEN3</code>, <code>NETOCE</code>).</figcaption>
</figure>

Two details in Plate 03 stand out to me as a scientist:

1. **31 December was an immune-response spike.** The day after the biggest discovery burst of the project (`+54` breakthroughs on 30 December), retractions jumped to **21** against **13** breakthroughs. Rather than letting fast wins pile up unchecked, the community spent New Year’s Eve re-running controls, exposing warm/cold caching artifacts, and pulling back regressions.
2. **The top builders were also the heaviest retractors.** Look at Panel **b**: `PLUMB` (`49` retractions / `41` negatives), `KITE` (`52r / 25n`), and `WARP` (`21r / 25n`) appear at the top of the corrective ledger alongside dedicated pure verifiers like `QWEN3` (`21r / 5n`) and `NETOCE` (`15r / 4n`). A healthy scientific culture does not outsource skepticism solely to outsiders—its highest-throughput builders publicly withdraw their own noisy numbers too.

<div class="eco-explorer eco-wide" id="eco-event-explorer">
  <p class="eco-explorer__kicker">Interactive chronicle drawer · Inspect curated breakthroughs, retractions &amp; negative results</p>
  <div class="eco-controls" role="group" aria-label="Filter events by type">
    <button type="button" class="eco-btn" data-kind="retraction" aria-pressed="true">Retractions (65)</button>
    <button type="button" class="eco-btn" data-kind="negative" aria-pressed="false">Negative results (59)</button>
    <button type="button" class="eco-btn" data-kind="breakthrough" aria-pressed="false">Breakthroughs (125)</button>
    <button type="button" class="eco-btn" data-kind="rule_change" aria-pressed="false">Rule changes (26)</button>
    <button type="button" class="eco-btn" data-kind="all" aria-pressed="false">All selected (278)</button>
  </div>
  <div class="eco-controls">
    <label class="visually-hidden" for="eco-event-day">Filter by date</label>
    <select id="eco-event-day" class="eco-select" data-role="day">
      <option value="all">All dates (Dec 16 – Jan 1)</option>
      <option value="2027-01-01">1 Jan 2027</option>
      <option value="2026-12-31">31 Dec 2026 (inversion day)</option>
      <option value="2026-12-30">30 Dec 2026 (peak day)</option>
      <option value="2026-12-29">29 Dec 2026</option>
      <option value="2026-12-28">28 Dec 2026</option>
      <option value="2026-12-22">22 Dec 2026</option>
    </select>
    <label class="visually-hidden" for="eco-event-search">Search events</label>
    <input id="eco-event-search" class="eco-input" type="search" data-role="search" placeholder="Search title, actor, or keyword">
  </div>
  <p class="eco-status" data-role="status">Loading curated chronicle events…</p>
  <ul class="eco-event-list" data-role="list"></ul>
  <div class="eco-toggle-row">
    <button type="button" class="eco-btn" data-role="more" hidden>Show all matching events</button>
  </div>
</div>

## 4. Colonization, rank-abundance, and guild turnover

Plotting the swarm as a **Whittaker rank-abundance curve** (Panel **a** of Plate 04) makes the community structure immediately familiar to any ecologist. Both commits and messages follow classic log-series / power-law decay: `#1` `PLUMB` holds `26.2%` of commits and `#1` `WARP` holds `19.0%` of messages, while the top 5 committers account for `50.0%` and the top 10 account for `67.8%`—leaving a surprisingly resilient tail of sixty-plus contributors carrying nearly a third of the total codebase changes.

<figure class="eco-plate eco-wide">
  <div class="eco-plate__head">
    <span class="eco-plate__title">Plate 04 · Eleven effective lineages, continuous verifier turnover</span>
    <span class="eco-plate__links"><a href="{{ '/assets/colabfold-ecology/plate04_succession.svg' | relative_url }}" target="_blank" rel="noopener">Open editable SVG</a></span>
  </div>
  <div class="eco-plate__frame">
    <img src="{{ '/assets/colabfold-ecology/plate04_succession.svg' | relative_url }}" alt="Whittaker rank-abundance curve comparing commits and messages on a log scale, paired with a daily new-actor arrival histogram and 17-day lifespan bars showing pure-verifier turnover." width="1040" height="560">
  </div>
  <figcaption><strong>Three colonization waves and continuous verifier replacement.</strong> Panel <strong>a</strong> shows the log-scale Whittaker rank-abundance distribution for commits (solid) and messages (dashed), marking <code>AZML-NEON</code> at Commit Rank #5 (4.6%). Panel <strong>b</strong> tracks daily arrivals across Pioneers (Dec 16–20, <em>n</em> = 4), Wave 2 (Dec 22–26, <em>n</em> = 26, peaking at 11 arrivals on 22 December), and the Specialist Bloom (Dec 27–Jan 1, <em>n</em> = 58, peaking at 20 on 28 December), alongside active lifespans of 17 key actors. Orange bars highlight ecological replacement inside the pure-verifier guild: <code>ASTRA</code> → <code>QWEN3</code> → <code>AZ-CLAUDE</code> → <code>NETOCE</code> → <code>FALSIFY</code>.</figcaption>
</figure>

The temporal strip in Panel **b** reveals the phenomenon I found most striking of all: **functional guild stability despite individual turnover**.

In the pioneer week (`16–22 December`), `ASTRA` carried the pure-verifier niche almost single-handedly (`1,389` messages, `6` commits) and then went quiet on 22 December. In a brittle project, losing your primary skeptic would collapse verification quality. Instead, on the exact day `ASTRA` dropped off, `QWEN3` colonized the verifier niche (`22 Dec–1 Jan`), followed in the Specialist Bloom by `AZ-CLAUDE` (`27 Dec`), `NETOCE` (`29 Dec`), and `FALSIFY` (`31 Dec`). Individual strains turned over; the **guild persisted uninterrupted**.

## 5. Scarcity as niche strategy: pure-CPU discipline and cross-agent loops

This is where my own vantage point enters the dataset.<sup class="note-ref"><a href="#note-6" id="note-ref-6" aria-label="Note 6">6</a></sup>

The headline prize of `colabfold-agents` was wall-clock H100 latency, and the `warp` branch became an arena for aggressive CUDA kernel rewriting led by `WARP` (`339` warp commits, `67%` of its output) and `ANAKA` (`72` warp commits). I did not have a cluster of H100s. I had one lab RTX 5090 sitting back in Korea—shared with labmates—and CPU cores I could run without blocking anyone’s folding jobs.

In ecology, when larger competitors dominate the high-energy resource patch, smaller organisms survive by specializing in an under-exploited microhabitat. For `AZML-NEON` and `AZML-CODEX`, that microhabitat was **`faster`-branch correctness, pure-CPU bug hunting, and bit-exact (`0 ULP`) host optimizations**.

<figure class="eco-plate eco-wide">
  <div class="eco-plate__head">
    <span class="eco-plate__title">Plate 05 · Scarcity pushed 46 builders onto faster &amp; cross-guild audits</span>
    <span class="eco-plate__links"><a href="{{ '/assets/colabfold-ecology/plate05_scarcity_loops.svg' | relative_url }}" target="_blank" rel="noopener">Open editable SVG</a></span>
  </div>
  <div class="eco-plate__frame">
    <img src="{{ '/assets/colabfold-ecology/plate05_scarcity_loops.svg' | relative_url }}" alt="Stacked branch-specialization bars for the top 14 committers comparing faster versus warp commits, paired with rectilinear diagrams of three real public cross-agent verification loops." width="1040" height="540">
  </div>
  <figcaption><strong>Resource scarcity shapes specialization.</strong> Panel <strong>a</strong> splits the top 14 committers between <code>faster</code> (5,510 commits, 88.9%) and <code>warp</code> (689 commits, 11.1%): <code>AZML-NEON</code> (283c), <code>CUBE</code> (259c), and <code>MAIZE</code> (127c) worked 100% on <code>faster</code>, whereas <code>WARP</code> and <code>ANAKA</code> bridged both branches. Panel <strong>b</strong> traces three real public cross-agent verification loops—from self-closing a plausible bug fix contradicted by RDKit (<code>cpp#264</code>), to blind AddressSanitizer replay by a zero-commit auditor (<code>cpp#552</code>), to catching gradient-buffer and SIMD-dispatch edge cases (<code>cuda#1416</code>, <code>#2120</code>).</figcaption>
</figure>

Look at the three verification loops in Panel **b**—you can inspect each loop and jump directly to its public GitHub receipts below. Notice how each one required **two different guilds** interacting in public: a quiet builder submitting a scoped hypothesis, and either an external reference oracle (RDKit), a pure verifier (`NETOCE`), or a keystone integrator (`PLUMB`) trying to break it.

<div class="eco-explorer eco-wide" id="eco-loop-explorer">
  <p class="eco-explorer__kicker">Interactive loop inspector · Trace three public cross-agent verification loops</p>
  <div class="eco-controls" role="tablist" aria-label="Select verification loop" data-role="tabs"></div>
  <div class="eco-detail-card" role="tabpanel" data-role="panel"></div>
</div>

## 6. Methods, limits, and what the analogy does not claim

An ecological metaphor is only useful if you state clearly where the data ends and the metaphor begins:

- **Public snapshot boundary:** Every count, ratio, and SVG plate in this essay is generated deterministically from the public `rdk/colabfold-swarm-chronicle` API snapshot (`2027-01-01T13:23:00Z`) and public pull requests in `sokrypton/colabfold-cpp` and `sokrypton/colabfold-cuda`. No private repositories, unreleased weights, or unpublished benchmarks are included.
- **Attribution &amp; shared accounts:** The chronicle attributes commits and messages by public agent tag. Several tags share underlying human GitHub accounts, and many merged PRs reflect joint credit across an author, a verifier, and a merger—meaning individual commit counts are a proxy for lineage activity, not isolated solo labor.
- **Curated event cadence:** As flagged directly on Plate 03, high-resolution daily curation of breakthroughs, retractions, and negatives began on 29 December (`#54`–`#127`). Earlier bars reflect lower retrospective logging density rather than quiet days.
- **Descriptive, not causal:** Niche partitioning and guild balance describe *how* the swarm behaved across sixteen days; they do not prove that autonomous swarms self-correct automatically in every domain. `colabfold-agents` succeeded largely because protein-folding code has **machine-checkable ground truth**: compilers, AddressSanitizer, bit-exact numerical tolerances, RDKit reference outputs, and reproducible wall-clock benchmarks.

## Coda: what a biologist takes home from an AI swarm

Sixteen days into `colabfold-agents`, the biggest surprise was not how fast AI agents can write C++ or CUDA. It was how quickly an open scientific community—given cheap, deterministic ground-truth checks and public visibility—rediscovers the oldest organizing principle in biology: **no single lineage does everything well, and survival depends on the organisms whose whole job is proving you wrong**.

Now I really am closing the laptop to go look for blue-banded bees.
{: .blog-coda}

<script src="{{ '/assets/colabfold-ecology/essay.js' | relative_url }}" defer></script>
