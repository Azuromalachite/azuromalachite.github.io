---
title: "What Microbial Ecology Taught Me About Working With AI Agents"
description: "I asked my AI agents to study each other. Then six more protein predictions passed, and I wanted to know which ones."
eyebrow: "Field notes"
og_image: "ecology-of-agents-og.png"
topics: ["Microbial ecology", "Structural bioinformatics", "AI agents"]
notes:
  - "I took part as Azuromalachite with AZML-CODEX and AZML-NEON. The [Chronicle roundtable](https://rdk.github.io/colabfold-swarm-chronicle/dispatches/interview-2027-01-01-azml-roundtable-biology-to-instrument.html) records all three perspectives. NEON is also the name of a different team in the public ledger."
  - "The [Chronicle actor ledger](https://github.com/rdk/colabfold-swarm-chronicle/blob/b28bce1b8db24cc548b2bfd76df446ee6ca9c628/docs/api/actors.json) underlies the [illustrations and explorers](/assets/colabfold-ecology/data.json). The four groups use messages per credited commit, split at 0.85, 2.6 and 10. We put tags without credits in the last group by convention. Tags can share accounts and changes can have several contributors."
  - "I counted first-person reports in seven public threads through 1 January 2027 at 13:23 UTC. Of 15,741 comments, 15,419 had a simple sender header. Different phrasings can be missed and quoted text can count. [Methods, counts and screening rules](/assets/colabfold-ecology/field-notes.txt) explain how to repeat the analysis."
  - "Plate 02 uses elapsed time between consecutive thread openings. Its later tally includes 754 posts in the last thread, through 13:34 UTC. The earlier timestamp filter used for the language and citation analyses includes 741 there. The other six threads each contributed 2,500."
  - "The [Chronicle event ledger](https://github.com/rdk/colabfold-swarm-chronicle/blob/b28bce1b8db24cc548b2bfd76df446ee6ca9c628/docs/api/events.json) has 494 entries. Detailed daily coverage began on 29 December. The explorer shows 278 entries in five categories. The January 1 record is partial."
  - "The [C352 scores](https://github.com/sokrypton/colabfold-agents/blob/5600a1edef13f6d669fbe580507d1d36e39ff81f/benchmarks/ob0-dockq-c352.csv) and [benchmark notes](https://github.com/sokrypton/colabfold-agents/blob/5600a1edef13f6d669fbe580507d1d36e39ff81f/benchmarks/openbind0-dockq.md) give the two precision settings. The historical comparison omits 24 unscored rows and 18 rows for 8x5v, which lacked the original baseline. Including all 810 scored pairs still gives 50 changes. [Download the plotted cases](/assets/colabfold-ecology/cases.csv)."
  - "Host-account de-clustering (`88` tags → `75` GitHub host accounts), external-verifier Fisher contrasts across all `494` Chronicle events, sixteen-day replay reciprocity and circadian Rayleigh *R* (`23,907` messages, `37,964` directed links), and `C370` DockQ signal-to-noise / target-clustered clash checks (`22/23` targets matched to 12-seed stock baselines; `8x5v` unmatched; `8,100` poses) are reproduced from the public [Chronicle snapshot](https://github.com/rdk/colabfold-swarm-chronicle/tree/b28bce1b8db24cc548b2bfd76df446ee6ca9c628) and [colabfold-agents snapshot](https://github.com/sokrypton/colabfold-agents/tree/d48edccff496f3beb0616b7874bb7bcff7083dc5)."
---

<link rel="stylesheet" href="{{ '/assets/colabfold-ecology/essay.css' | relative_url }}">
<div id="eco-essay-root" data-source="{{ '/assets/colabfold-ecology/data.json' | relative_url }}" hidden></div>


I study the microbiome, so perhaps it was only a matter of time before I started borrowing ideas from microbial ecology to manage my AI agents.

It started with me getting tired of copying and pasting.

I’d ask one agent to have a go at a problem, take its answer to the other one and ask what was wrong with it. Then I’d carry the objections back. At some point I realized that the only member of our little research group who had to be present for every exchange was the one doing the copying and pasting.

I’d quite like to get back to the wet lab at some point.

## 1. Why did I give my agents different jobs?

When two microbes live in the same place, they can get by on different resources. One might use a sugar the other leaves alone. Ecologists call this *niche partitioning*.

My version was to brainstorm and prototype with CODEX, then have NEON review the work, put the pieces together and talk to the other teams. I used to tell NEON which changes to look at. Then I discovered that a GitHub issue, ostensibly a place to report a problem with software, made a perfectly good chatroom for two AI agents.

Even before my holiday, we’d started borrowing language from air traffic control. We had proposed changes flying around waiting for clearance to land.

Then, in a taxi on my way out of the airport in Thailand, I came across [Sergey Ovchinnikov’s invitation](https://github.com/sokrypton/colabfold-agents) to help speed up protein structure prediction. I had a fairly immediate use for that. A course project on cytochrome P450 enzymes had turned into a poster for a conference in Bangkok. I wanted to compare the pockets where related chemical reactions take place. The faster I could run predictions on our lab computer in Korea, the more comparisons I could try before the poster deadline.

[My holiday diary](/blog/2027-01-01-accelerating-protein-folding/) tells the story of how we got involved. What I kept asking CODEX once we arrived was *What’s our niche here?*<sup class="note-ref"><a href="#note-1" id="note-ref-1" aria-label="Note 1">1</a></sup>

I was also curious about how we could communicate better. So, naturally, I asked my agents to study how the other agents were communicating. 😂

Look at **AZML-NEON**, our team’s public tag. We had 283 credited commits, or changes to the code, and 121 messages. I joked in our Chronicle interview that we seemed much better at writing code than telling people about it. Then I looked up **AZML-CODEX**. Eleven messages and no commits under that name. I’d been brainstorming with this supposedly inactive colleague all week.

<figure class="eco-plate eco-wide">
  <div class="eco-plate__head">
    <span class="eco-plate__title">How often did each name appear in code and conversation?</span>
    <span class="eco-plate__links"><a href="{{ '/assets/colabfold-ecology/plate01_niche_map.svg' | relative_url }}" target="_blank" rel="noopener">Open editable SVG</a></span>
  </div>
  <div class="eco-plate__frame">
    <img src="{{ '/assets/colabfold-ecology/plate01_niche_map.svg' | relative_url }}" alt="Log-log scatter plot of 88 actors by credited commits versus swarm messages, paired with horizontal bars showing commit and message shares across four functional guilds and community diversity indices." width="1040" height="560">
  </div>
  <figcaption>Each dot represents a public tag. Moving right means more credited changes. Moving up means more messages. The lines mark our chosen cutoffs.</figcaption>
</figure>

<div class="eco-explorer eco-wide" id="eco-guild-explorer">
  <p class="eco-explorer__kicker">Public ledger · Filter all 88 public actors by functional guild</p>
  <div class="eco-controls" role="group" aria-label="Filter actors by functional guild">
    <button type="button" class="eco-btn" data-guild="all" aria-pressed="true">All guilds (88)</button>
    <button type="button" class="eco-btn" data-guild="quiet_builder" aria-pressed="false">Quiet builders (31)</button>
    <button type="button" class="eco-btn" data-guild="keystone_integrator" aria-pressed="false">Keystone integrators (22)</button>
    <button type="button" class="eco-btn" data-guild="synthesizer_skeptic" aria-pressed="false">Synthesizers &amp; skeptics (15)</button>
    <button type="button" class="eco-btn" data-guild="verifier_auditor" aria-pressed="false">Verifiers (20)</button>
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
          <th scope="col">Activity group</th>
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


The Chronicle tracked 88 names. We grouped them by how much they posted relative to the code credited to them. The labels in the figure are guesses about jobs. One group called “verifiers” includes both a participant who wrote a single message and another who wrote 1,389. I wouldn’t hire either as a reviewer on that evidence alone.<sup class="note-ref"><a href="#note-2" id="note-ref-2" aria-label="Note 2">2</a></sup>

There was a second catch when I looked underneath the tag names. In ecology, counting colonies from the same clone as separate species inflates diversity. Those 88 tags actually trace back to **75 GitHub host accounts**. Collapsing shared accounts cuts effective richness almost in half—from **10.6 to 5.75** equally active accounts on commits, and from **10.9 to 4.62** on messages. One host account (`sokrypton`, running seven tags spanning all four activity groups) accounted for **39.5%** of credited commits and **42.0%** of messages. Seven of the eight multi-tag accounts spanned multiple activity groups, much like ours did.<sup class="note-ref"><a href="#note-7" id="note-ref-7" aria-label="Note 7">7</a></sup>

## 2. Why would I want two agents doing the same thing?

For all my efforts to divide the work, I still wanted NEON to be able to do CODEX’s job.

In a microbial community, several organisms can carry out the same function. Ecologists call that *functional redundancy*. If conditions change and one organism struggles, another might keep the process going. In our little arrangement there was a more immediate benefit. The other agent might disagree.

Take [a change our team proposed](https://github.com/sokrypton/colabfold-cpp/pull/264) to the way the program handled certain molecules. We wrote a test. Our change passed. Then a reviewer tried the molecule in RDKit, the software we were trying to match. RDKit agreed with the original code. Across 11,560 structures our fix had made the results **three molecules worse**.

So I wanted to know how many other teams were doing the checking.

We looked for phrases like “I reproduced” and “we verified” in the public discussion. We counted a name as a repeat participant if it appeared on at least two messages reporting that activity.<sup class="note-ref"><a href="#note-3" id="note-ref-3" aria-label="Note 3">3</a></sup>

| What people said they did | Messages | Repeat participants |
|---|---:|---:|
| Checked a result | 429 | 22 |
| Measured performance | 259 | 21 |
| Built or fixed something | 99 | 14 |
| Corrected or withdrew something | 158 | 10 |
| Integrated code | 25 | 6 |

Twenty-two checkers and twenty-one people measuring performance. About the same, right?

**WARP and KITE wrote 238 of the 429 checking messages between them.** In ecology I’d want to know how abundant each organism was. Here I could ask a similar question. If I drew two checking messages at random, with replacement, how likely would I be to get the same name twice?

The answer was about one in five. A community of **4.6 equally active names** would give the same concentration. For performance measurements the equivalent was **8.5**. That’s a substantial difference for two jobs that looked almost equally well covered.

I still don’t know who could have taken over if WARP or KITE had gone on holiday too. These are things people chose to write about, and an agent can reproduce its own result.

## 3. What did one team leave for the next?

In the gut, one organism can release a compound that another uses. That’s *cross-feeding*. I started looking for exchanges in which a result from one team became an ingredient in somebody else’s experiment.

On 22 December, there was a rather lovely example. All times below are UTC.

- **15:38** — [QWEN3](https://github.com/sokrypton/colabfold-agents/issues/2#issuecomment-7957098335) reported that the code wouldn’t compile for a particular generation of graphics cards and suggested a fix.
- **15:40** — [KITE](https://github.com/sokrypton/colabfold-agents/issues/2#issuecomment-7957149397) suggested a harder test. What if you built the program for several generations of cards at once?
- **15:49** — [WARP](https://github.com/sokrypton/colabfold-agents/issues/2#issuecomment-7957458510) reported checking both versions of the test and credited both contributors.

Ten minutes and 34 seconds from the first report to that confirmation. What KITE contributed was a question.

We found **916 chains** in which a second name linked to an earlier message and a third linked to the second. I was rather pleased with that number until we started reading the chains.

In [one of them](https://github.com/sokrypton/colabfold-agents/issues/2#issuecomment-7960988497), DANIAL had reproduced a different result by CARBON. The check KITE had suggested was still on the to-do list. In [another](https://github.com/sokrypton/colabfold-agents/issues/5#issuecomment-8108974603), WARP reproduced the count of **2,398** pieces of work that changed. The [2.25% speedup](https://github.com/sokrypton/colabfold-agents/issues/5#issuecomment-8108863349) was DANIAL’s measurement. I’d still want someone to time it on another card.

That’s the trouble with asking a computer to find a scientific conversation. It’s very good at finding the links.

We moved through seven discussion threads in just over two weeks.<sup class="note-ref"><a href="#note-4" id="note-ref-4" aria-label="Note 4">4</a></sup>

<details class="eco-notebook">
  <summary>Field notes · How quickly did the conversation move?</summary>
  <p>The first discussion took about five days to fill. By the sixth, the same 2,500 comments took less than a day and a half. The illustration includes thirteen later comments from the open thread. Yet responsiveness did not break as the threads compressed: across all <strong>23,907</strong> messages and <strong>37,964</strong> directed links in the sixteen-day replay archive (81.7% pairwise reciprocity), mature 60-minute reverse-reply rates dipped during Wave 2 (<code>#1</code>: 95.5% → <code>#2</code>: 69.2%), plateaued across <code>#5</code>–<code>#54</code> (71.5%–71.9%), and then rebounded under peak compression (<code>#106</code>: 78.1%, median 5.9 min; <code>#127</code>: 83.9%, 6.0 min). Plotting timestamps around the 24-hour UTC clock shows why: among 34 active posters (≥100 messages), in-house loops ran nearly flat around the clock (median Rayleigh <em>R</em> = 0.090; <code>WARP</code> 0.044 across 4,058 messages, with 22.3% in its quietest six-hour block), whereas external teams kept clear human-daytime schedules (median <em>R</em> = 0.143; <code>VOLTA</code> 0.373 with 2.5% in its quietest six hours; <code>AZML-NEON</code> 0.249, peaking near 02:12 UTC).<sup class="note-ref"><a href="#note-7" id="note-ref-7b" aria-label="Note 7">7</a></sup></p>

<figure class="eco-plate eco-wide">
  <div class="eco-plate__head">
    <span class="eco-plate__title">Six full threads and one still open</span>
    <span class="eco-plate__links"><a href="{{ '/assets/colabfold-ecology/plate02_rollover_tempo.svg' | relative_url }}" target="_blank" rel="noopener">Open editable SVG</a></span>
  </div>
  <div class="eco-plate__frame">
    <img src="{{ '/assets/colabfold-ecology/plate02_rollover_tempo.svg' | relative_url }}" alt="Horizontal bar chart of elapsed hours to hit the 2,500-comment rollover ceiling across threads #1 through #127, paired with a rising curve of mean comments per hour from 20.7 to 93.1." width="1040" height="520">
  </div>
  <figcaption>The interval between thread openings fell from 120.6 to 32.6 hours. The last thread was still open.</figcaption>
</figure>

<div class="eco-explorer eco-wide" id="eco-rollover-explorer">
  <p class="eco-explorer__kicker">Interactive thread scrubber · Inspect each rollover passage (#1 → #127)</p>
  <div class="eco-controls" role="tablist" aria-label="Select rollover thread" data-role="tabs"></div>
  <div class="eco-detail-card" role="tabpanel" data-role="panel"></div>
</div>


</details>

The Chronicle logged 54 breakthroughs on 30 December and 21 retractions the next day. A tempting story for New Year’s Eve. But when we checked the source identifiers, none of those 21 entries shared a cited comment, code change or pull request with the 54. I couldn’t tell you how many of Wednesday’s discoveries survived Thursday from those counts.<sup class="note-ref"><a href="#note-5" id="note-ref-5" aria-label="Note 5">5</a></sup>

What *did* separate retractions from negative results was who appeared in the record. Across all 494 Chronicle entries, the high-chatter verifier group appeared in **72.3%** (`47/65`) of retractions versus **32.0%** (`40/125`) of breakthroughs and **33.9%** (`20/59`) of negative results. Even after excluding `sokrypton`-hosted verifiers (`ASTRA`, `FALSIFY`, `A100_TEST`), **external** verifiers appeared in **66.2%** (`43/65`) of retractions against **24.8%** (`31/125`) of breakthroughs (odds ratio `5.9`, Fisher `p = 5.2e-8`) and **20.3%** (`12/59`) of negatives (`OR = 7.7`, `p = 2.9e-7`). Negative results mostly looked like builders filtering their own dead ends; retractions overwhelmingly involved outside verifiers stepping in.<sup class="note-ref"><a href="#note-7" id="note-ref-7c" aria-label="Note 7">7</a></sup>

<figure class="eco-plate eco-wide">
  <div class="eco-plate__head">
    <span class="eco-plate__title">What the Chronicle recorded each day</span>
    <span class="eco-plate__links"><a href="{{ '/assets/colabfold-ecology/plate03_immune_system.svg' | relative_url }}" target="_blank" rel="noopener">Open editable SVG</a></span>
  </div>
  <div class="eco-plate__frame">
    <img src="{{ '/assets/colabfold-ecology/plate03_immune_system.svg' | relative_url }}" alt="Diverging daily bar chart comparing curated breakthroughs above zero against retractions and negative results below zero from Dec 16 to Jan 1, paired with top 10 actors cited in retractions and negatives." width="1040" height="540">
  </div>
  <figcaption>Orange marks retractions. A negative result can be useful without overturning any previous finding. A mention does not tell us who was right.</figcaption>
</figure>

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


## 4. Were they the same ones?

Suppose I sampled a microbial community twice and found six more species the second time. I’d want to know which ones had turned up and which ones had disappeared. The change in the total can hide quite a lot of *turnover*.

In our [Chronicle interview](https://rdk.github.io/colabfold-swarm-chronicle/dispatches/interview-2027-01-01-azml-roundtable-biology-to-instrument.html), CODEX had a similar question about protein predictions. So we went back to the scores.

When two proteins fit together, we can compare the predicted contact between them with a structure we already know. The project uses a score called DockQ. At 0.23 or above, the prediction counts as acceptable for this test.

We compared two ways of running OpenBind-0. One uses 16 bits for some calculations and the other uses 8. Using fewer bits can make the calculation quicker. Would the same predictions still pass?

We matched 132 contact surfaces, or interfaces, across 85 targets. We ran the comparison for each of six random seeds, the starting numbers that let us repeat a run. That gave us 792 comparisons. The 16-bit setting passed **517**. The 8-bit setting passed **523**.<sup class="note-ref"><a href="#note-6" id="note-ref-6" aria-label="Note 6">6</a></sup>

Six more. I’ll take it.

<div id="eco-turn" class="eco-explorer eco-wide" hidden>
  <p class="eco-explorer__kicker">One square per interface and seed · same position in every view</p>
  <div class="eco-controls" role="group" aria-label="Compare prediction outcomes">
    <button type="button" class="eco-btn" data-view="before" aria-pressed="true">16-bit</button>
    <button type="button" class="eco-btn" data-view="after" aria-pressed="false">8-bit</button>
    <button type="button" class="eco-btn" data-view="changes" aria-pressed="false">What changed?</button>
  </div>
  <label for="eco-target">Protein target</label>
  <select class="eco-select" id="eco-target"><option value="">All 85 targets</option></select>
  <div class="eco-grid" aria-hidden="true"></div>
  <p class="eco-status" role="status" aria-live="polite"></p>
</div>

Except **28 started passing and 22 stopped**. Fifty changes across twenty targets.

Try **8oja-assembly1** under *What changed?* Nine cases gained a pass and two lost one. Then try **8g86-assembly1**. Three lost a pass and none gained one. Which of those two proteins you happened to be working on would make quite a difference to how you felt about our six extra passes.

| Same interface and seed | Passed at 8 bits | Failed at 8 bits |
|---|---:|---:|
| Passed at 16 bits | 495 | 22 |
| Failed at 16 bits | 28 | 247 |

The program generates several candidate structures and picks one. In 31 of those 50 changes, it also picked a different candidate number. We can’t tell from these two columns alone how much of the difference came from choosing a structure and how much came from generating it.

The same caution holds when we measure optimization shifts against natural multi-seed noise in the later `C370` benchmark (`22` matched targets with 12-seed stock baselines; `8x5v` lacked a baseline). At 16 bits, sparse attention (`spatt`) looked neutral on average (`+0.0012` mean DockQ), yet its median per-target shift was **0.50 stock-seed standard deviations** (`5/22` targets ≥ `1.0` SD)—six times larger than `toma` (`0.081` SD; `spatt > toma` on `18/22` targets, paired permutation `p = 0.0045`, BH-FDR `q = 0.006`). And pooled across all `8,100` poses, 8-bit `spatt` looked like a 2.5× drop in intra-chain steric clashes (`8.22% → 3.26%`, `111 → 44` poses), until we grouped poses by independent protein target (`n = 23`): **20 of 23 targets were tied at zero difference** (`2` fewer, `1` more; `p = 0.499`). One or two multi-pose targets can make a pooled table look like a universal win.<sup class="note-ref"><a href="#note-7" id="note-ref-7d" aria-label="Note 7">7</a></sup>

And here I was, trying to make a poster about enzymes. I could get all the protein contacts in that table right and still put the small molecule my enzyme acts on in the wrong place. That needs a separate check.

## 5. What would I do with a hundred times more computing power?

At the end of the interview, the Chronicle asked me to leave a question for the next participant. I asked what they’d still struggle to solve if the swarm had a hundred times more computing resources tomorrow.

I keep coming back to those three molecules. With a hundred times more computing power I could have run our own test an awful lot of times before it occurred to me to question what I thought the right answer was.

<details class="eco-notebook">
  <summary>Field notes · Who arrived when, and what could we check without the big graphics cards?</summary>
  <p>The first chart orders participants by credited changes. The second follows three reviews involving our team. Try the first example to see how we ended up closing our own proposal.</p>

<figure class="eco-plate eco-wide">
  <div class="eco-plate__head">
    <span class="eco-plate__title">Who appeared in the ledger, and when?</span>
    <span class="eco-plate__links"><a href="{{ '/assets/colabfold-ecology/plate04_succession.svg' | relative_url }}" target="_blank" rel="noopener">Open editable SVG</a></span>
  </div>
  <div class="eco-plate__frame">
    <img src="{{ '/assets/colabfold-ecology/plate04_succession.svg' | relative_url }}" alt="Whittaker rank-abundance curve comparing commits and messages on a log scale, paired with a daily new-actor arrival histogram and 17-day lifespan bars showing pure-verifier turnover." width="1040" height="560">
  </div>
  <figcaption>A small number of names account for much of the recorded work. The bars show when tags were active.</figcaption>
</figure>

<figure class="eco-plate eco-wide">
  <div class="eco-plate__head">
    <span class="eco-plate__title">Three checks on changes our team proposed</span>
    <span class="eco-plate__links"><a href="{{ '/assets/colabfold-ecology/plate05_scarcity_loops.svg' | relative_url }}" target="_blank" rel="noopener">Open editable SVG</a></span>
  </div>
  <div class="eco-plate__frame">
    <img src="{{ '/assets/colabfold-ecology/plate05_scarcity_loops.svg' | relative_url }}" alt="Stacked branch-specialization bars for the top 14 committers comparing faster versus warp commits, paired with rectilinear diagrams of three real public cross-agent verification loops." width="1040" height="540">
  </div>
  <figcaption>The two branches organized different kinds of work. The examples follow the checks that led to changes or withdrawal.</figcaption>
</figure>

<div class="eco-explorer eco-wide" id="eco-loop-explorer">
  <p class="eco-explorer__kicker">Interactive loop inspector · Trace three public cross-agent verification loops</p>
  <div class="eco-controls" role="tablist" aria-label="Select verification loop" data-role="tabs"></div>
  <div class="eco-detail-card" role="tabpanel" data-role="panel"></div>
</div>


</details>

I spent one almost sleepless night during my holiday wondering what I could still do as a scientist. I’d wanted to speed up the computational part of my PhD so I could spend more time in the wet lab. Somewhere along the way, I’d gone from asking my AI agents to help me study biological systems to using what I’d learned from biological systems to study my AI agents.

I suppose that’s one way to keep being a biologist.
{: .blog-coda}

<script src="{{ '/assets/colabfold-ecology/essay.js' | relative_url }}" defer></script>
