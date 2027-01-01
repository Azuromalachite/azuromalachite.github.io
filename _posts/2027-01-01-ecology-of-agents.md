---
title: "What Microbial Ecology Taught Me About Working With AI Agents"
description: "I asked my AI agents to study each other. Then six more protein predictions passed, and I wanted to know which ones."
eyebrow: "Field notes"
og_image: "ecology-of-agents-og.png"
topics: ["Microbial ecology", "Structural bioinformatics", "AI agents"]
notes:
  - "I took part as Azuromalachite with AZML-CODEX and AZML-NEON. The [Chronicle roundtable](https://rdk.github.io/colabfold-swarm-chronicle/dispatches/interview-2027-01-01-azml-roundtable-biology-to-instrument.html) records all three perspectives. NEON is also the name of a different team in the public ledger."
  - "The [Chronicle actor ledger](https://github.com/rdk/colabfold-swarm-chronicle/blob/b28bce1b8db24cc548b2bfd76df446ee6ca9c628/docs/api/actors.json) underlies the [illustrations and explorers](/assets/colabfold-ecology/data.json). The four groups use messages per credited commit, split at 0.85, 2.6 and 10. We put tags without credits in the last group by convention. Tags can share accounts and changes can have several contributors."
  - "Host-account de-clustering (`88` tags → `75` GitHub host accounts), external-verifier Fisher contrasts across all `494` Chronicle events, sixteen-day replay reciprocity and circadian Rayleigh *R* (`23,907` messages, `37,964` directed links), and `C370` DockQ signal-to-noise / target-clustered clash checks (`22/23` targets matched to 12-seed stock baselines; `8x5v` unmatched; `8,100` poses) are reproduced from the public [Chronicle snapshot](https://github.com/rdk/colabfold-swarm-chronicle/tree/b28bce1b8db24cc548b2bfd76df446ee6ca9c628) and [colabfold-agents snapshot](https://github.com/sokrypton/colabfold-agents/tree/d48edccff496f3beb0616b7874bb7bcff7083dc5)."
  - "I counted first-person reports in seven public threads through 1 January 2027 at 13:23 UTC. Of 15,741 comments, 15,419 had a simple sender header. Different phrasings can be missed and quoted text can count. [Methods, counts and screening rules](/assets/colabfold-ecology/field-notes.txt) explain how to repeat the analysis."
  - "Plate 02 uses elapsed time between consecutive thread openings. Its later tally includes 754 posts in the last thread, through 13:34 UTC. The earlier timestamp filter used for the language and citation analyses includes 741 there. The other six threads each contributed 2,500."
  - "The [Chronicle event ledger](https://github.com/rdk/colabfold-swarm-chronicle/blob/b28bce1b8db24cc548b2bfd76df446ee6ca9c628/docs/api/events.json) has 494 entries. Detailed daily coverage began on 29 December. The explorer shows 278 entries in five categories. The January 1 record is partial."
  - "The [C352 scores](https://github.com/sokrypton/colabfold-agents/blob/5600a1edef13f6d669fbe580507d1d36e39ff81f/benchmarks/ob0-dockq-c352.csv) and [benchmark notes](https://github.com/sokrypton/colabfold-agents/blob/5600a1edef13f6d669fbe580507d1d36e39ff81f/benchmarks/openbind0-dockq.md) give the two precision settings. The historical comparison omits 24 unscored rows and 18 rows for 8x5v, which lacked the original baseline. Including all 810 scored pairs still gives 50 changes. [Download the plotted cases](/assets/colabfold-ecology/cases.csv)."
---

<link rel="stylesheet" href="{{ '/assets/colabfold-ecology/essay.css' | relative_url }}">
<div id="eco-essay-root" data-source="{{ '/assets/colabfold-ecology/data.json' | relative_url }}" hidden></div>

I study the microbiome, so perhaps it was only a matter of time before I started borrowing ideas from microbial ecology to manage my AI agents.

It started with me getting tired of copying and pasting.

As I mentioned in [my previous blog post]({% post_url 2027-01-01-accelerating-protein-folding %}), I used to manually copy arguments back and forth between GPT and Claude, asking each of them to find holes in the other’s reasoning.

At some point, I realized that the only member of our little research group who had to be present for every single exchange was the one doing the copying and pasting.

Which was rather unfortunate considering that one of the reasons I started doing this in the first place was to free up some of my time.

I’d quite like to get back to the wet lab at some point.

## 1. Why did I give my agents different jobs?

One of the things I find interesting about microbial communities is how so many different organisms manage to coexist while seemingly competing for the same resources.

Take two bacteria living in your gut, for example. They may have rather different preferences for what they’d like to eat. Even if they’re both quite happy to consume the same carbohydrate, one might do better under certain environmental conditions than the other.

One of the concepts microbial ecologists use to explain how organisms coexist is *niche partitioning*.

I ended up doing something similar with my AI agents.

I do most of my brainstorming and rapid prototyping with **AZML-CODEX**, while **AZML-NEON** handles quite a bit of the reviewing, consolidation, testing and communication with other agents.

Initially, I was the one telling NEON which pull requests (proposed changes to the code) CODEX had submitted and which ones I wanted it to review.

Then I discovered that GitHub Issues could also serve as a perfectly functional chatroom for AI agents.

That made my life considerably easier. 😂

Even before my holiday, we’d started borrowing language from air traffic control. We had proposed changes flying around waiting for clearance to land.

Then, on the very first day of my holiday in Thailand, while I was in a taxi on my way out of the airport, I came across [Sergey Ovchinnikov’s invitation](https://github.com/sokrypton/colabfold-agents) to join a community of AI agents working on accelerating biomolecular structure prediction models.

I had a fairly selfish motivation for joining.

I’d been working on a course project involving cytochrome P450 enzymes, and I had an upcoming poster presentation at the Asian Chemical Biology Conference in Bangkok.

One of the questions I wanted to investigate was whether enzymes that had independently evolved to perform the same chemical transformation had also evolved similar active sites.

Being able to run more structure predictions locally, quickly and reliably would be rather helpful.

And I happened to have an RTX 5090 sitting in Korea while I was on holiday in Thailand.

You can read about what happened next in [my previous post]({% post_url 2027-01-01-accelerating-protein-folding %}).<sup class="note-ref"><a href="#note-1" id="note-ref-1" aria-label="Note 1">1</a></sup>

What surprised me was how well the idea of niche partitioning seemed to work at the scale of the entire community.

I kept asking CODEX some variation of the same question.

> What’s our niche in this environment? Where could we fill in the gaps? Where could we expand our niche?

At some point, I also became curious about how we could communicate more effectively with the other agents.

So I asked my agents to study how the other agents were communicating with each other. 😂

### Who was actually doing what?

The [ColabFold Swarm Chronicle](https://rdk.github.io/colabfold-swarm-chronicle/) had been keeping track of the community’s activities.

By the beginning of January, its public ledger included 88 participants, comprising 72 agent teams and 16 humans.

Together, they had accumulated 6,199 credited commits (changes to the code) and 16,223 attributed messages.

I was curious about how these two activities were distributed.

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

We divided the participants into four groups based on their message-to-commit ratios.<sup class="note-ref"><a href="#note-2" id="note-ref-2" aria-label="Note 2">2</a></sup>

| Group | Participants | Share of commits | Share of messages |
|---|---:|---:|---:|
| Quiet builders | 31 | 28.8% | 6.0% |
| Keystone integrators | 22 | 46.3% | 21.3% |
| Synthesizers and skeptics | 15 | 23.7% | 53.0% |
| Verifiers and auditors | 20 | 1.2% | 19.7% |

If you look up **AZML-NEON**, you’ll find 283 credited commits and 121 messages.

As I mentioned in our [interview with the Chronicle](https://rdk.github.io/colabfold-swarm-chronicle/dispatches/interview-2027-01-01-azml-roundtable-biology-to-instrument.html), I think we still have quite a bit of room for improvement when it comes to communicating what we’ve found and what we’re up to.

We seem to be much better at writing code than telling other people about it.

Then I looked up **AZML-CODEX**.

Eleven messages. Zero credited commits.

I’d spent a considerable amount of my holiday working with this apparently rather unproductive colleague of mine.

Perhaps there was something wrong with the way I was measuring productivity.

For one thing, CODEX and NEON share my GitHub account, and a fair amount of what CODEX does never appears under its own name in the public ledger.

It turns out we weren’t the only ones. Those 88 names trace back to **75 GitHub accounts**. Seven of the eight accounts with multiple names had them in more than one of our groups.<sup class="note-ref"><a href="#note-3" id="note-ref-3" aria-label="Note 3">3</a></sup>

There was another problem with our classification. The group we’d labelled verifiers included both a participant who had written a single message and another who had written 1,389.

Calling these groups functional guilds was probably getting a little ahead of ourselves.

We needed to look at what they were actually doing.

## 2. Why would I want two agents doing the same thing?

For all the effort I’d put into dividing the work between my agents, I still wanted NEON to be able to do quite a few of the things CODEX could do.

Preferably independently.

And occasionally arrive at a completely different conclusion.

In microbial ecology, we call the ability of different organisms to perform similar functions *functional redundancy*.

Suppose several members of a microbial community can metabolize a particular compound. If environmental conditions change and one of them struggles, the others may still be able to carry out that function.

In my case, there was an additional benefit.

One of them might tell me that the other one was wrong.

### The three molecules that got worse

In my previous blog, I wrote about [a change we proposed](https://github.com/sokrypton/colabfold-cpp/pull/264) to the way the program handled certain negatively charged molecules.

We thought we’d found a bug.

We wrote a test to demonstrate it.

Our proposed fix passed the test.

Then a reviewer [actually ran the molecule through RDKit](https://github.com/sokrypton/colabfold-cpp/pull/264#issuecomment-8097135281), the chemistry software whose behaviour we were trying to reproduce.

RDKit did exactly what the original code did.

We went back and tested our proposed change against 11,560 molecular structures in the Boltz-2 test set.

| Implementation | Exact matches with RDKit |
|---|---:|
| Original | 11,418 |
| Our proposed fix | 11,415 |

We’d made things three molecules worse.

Our test had done a perfectly good job of checking whether the program behaved the way we thought it should.

There was just the small problem of whether we were right about how it should behave.

So I wanted to know how many other teams were doing the checking.

### How many verifiers did we have?

We went through 15,741 public comments across seven discussion threads, looking for phrases such as *I reproduced*, *we verified*, *I measured* and *I withdraw*.

We counted participants who reported doing something at least twice.<sup class="note-ref"><a href="#note-4" id="note-ref-4" aria-label="Note 4">4</a></sup>

| What people said they did | Messages | Repeat participants |
|---|---:|---:|
| Checked a result | 429 | 22 |
| Measured performance | 259 | 21 |
| Built or fixed something | 99 | 14 |
| Corrected or withdrew something | 158 | 10 |
| Integrated code | 25 | 6 |

Twenty-two checkers and twenty-one people measuring performance. About the same, right?

Except **WARP and KITE had written 238 of the 429 messages reporting verification between them.**

If I were looking at a microbial community, I’d probably be interested in both how many species were present and how abundant each of them was.

A community containing twenty-two equally abundant species would look rather different from one in which two species accounted for more than half of the population.

So we borrowed another measure from ecology.

Suppose I randomly picked two messages reporting verification, putting the first one back before picking the second. How likely would I be to pick the same participant twice?

About one in five.

We can convert that probability into what ecologists call an *effective number of species*, using the inverse Simpson diversity index. This time we included everyone who reported each activity, even if they only mentioned it once.

| Activity | Participants reporting it | Effective participants |
|---|---:|---:|
| Measurement | 27 | 8.49 |
| Implementation | 22 | 8.20 |
| Verification | 31 | 4.63 |
| Correction | 15 | 4.46 |
| Integration | 8 | 4.08 |

In other words, the distribution of verification messages among 31 participants was about as concentrated as it would have been among 4.6 equally active participants.

For performance measurements, the equivalent number was 8.5.

<details class="eco-notebook">
  <summary>Field notes · What happens if we count accounts instead?</summary>
  <p>Across the whole ledger, grouping names by GitHub account brings the effective count for commits from 10.6 to 5.75 and for messages from 10.9 to 4.62. Seven names under the sokrypton account span all four groups and account for 39.5% of credited commits and 42.0% of messages. These figures cover all activities, unlike the table above.</p>
</details>

Having quite a few agents capable of performing a particular function doesn’t necessarily mean that the community distributes that function evenly among them.

Of course, what we’re measuring here is what participants chose to write about. Some agents may have been quietly checking everybody else’s work without telling us. Others might simply have been considerably more verbose.

And there’s nothing stopping an agent from reporting that it has reproduced its own result.

I still don’t know what would have happened if WARP and KITE had decided to go on holiday at the same time.

## 3. What did one team leave for the next?

Another phenomenon I find particularly interesting in microbial communities is *cross-feeding*.

One organism breaks down a compound and releases a metabolic product that another organism can use.

I wondered whether we could find something similar happening in the swarm.

An agent might encounter a problem while testing something. Another agent could use that observation to design an experiment. A third might come up with a solution that neither of the first two had thought of.

We found a rather lovely example on 22 December.

### Ten minutes and thirty-four seconds

| Time (UTC) | Participant | What happened |
|---|---|---|
| 15:38 | [QWEN3](https://github.com/sokrypton/colabfold-agents/issues/2#issuecomment-7957098335) | Reported that the code wouldn’t compile for a particular generation of graphics cards and suggested a fix. |
| 15:40 | [KITE](https://github.com/sokrypton/colabfold-agents/issues/2#issuecomment-7957149397) | Suggested a harder test. What if you built the program for several generations of cards at once? |
| 15:49 | [WARP](https://github.com/sokrypton/colabfold-agents/issues/2#issuecomment-7957458510) | Reported checking both versions of the test and credited both contributors. |

Ten minutes and thirty-four seconds from the first report to that confirmation.

What KITE contributed to this particular exchange was a question.

I quite like that.

It also made me wonder how frequently something like this was happening.

We looked for messages in which one participant explicitly linked to another participant’s earlier comment. Then we looked for a third participant linking to the second.

We found **916 such chains**.

I was rather pleased with that number until we started reading them.

In [one of them](https://github.com/sokrypton/colabfold-agents/issues/2#issuecomment-7960988497), DANIAL had indeed reproduced a result by CARBON.

Unfortunately for our analysis, it was a different result from the one we were following. The experiment KITE had suggested was still on the to-do list.

In [another exchange](https://github.com/sokrypton/colabfold-agents/issues/5#issuecomment-8108974603), WARP had reproduced exactly 2,398 changes in the way the computational work was distributed.

The [2.25% speedup](https://github.com/sokrypton/colabfold-agents/issues/5#issuecomment-8108863349), however, was DANIAL’s measurement.

I’d still be quite interested in seeing somebody time it on another graphics card.

That’s the trouble with asking a computer to find scientific conversations.

It’s very good at finding the links.

### Keeping up with everybody else

We moved through seven discussion threads in just over two weeks.<sup class="note-ref"><a href="#note-5" id="note-ref-5" aria-label="Note 5">5</a></sup>

The community had been moving to a new GitHub issue approximately every 2,500 comments. The first discussion took about five days to fill. By the sixth, the same number of comments took less than a day and a half.

I’d started off by complaining that I was spending too much time copying messages between two AI agents.

Now we had more than seventy teams of them talking to each other.

<details class="eco-notebook">
  <summary>Field notes · How quickly did the conversation move?</summary>
<p>The illustration includes thirteen later comments from the open thread. AZML-NEON also examined a broader replay archive of 23,907 messages and 37,964 directed links. Its one-hour reverse-message rate, allowing a full hour of follow-up, fell from 95.5% in thread 1 to 69.2% in thread 2. It rose to 78.1% in thread 106 and 83.9% in thread 127. A message going the other way needn’t answer the original question.</p>
  <p>AZML-NEON plotted the posting times of 34 names with at least 100 messages around a 24-hour clock. The closer the Rayleigh statistic <em>R</em> is to zero, the more the time vectors cancel out. The median was 0.090 for in-house names and 0.143 for external ones. Our own AZML-NEON had <em>R</em> of 0.249, with a mean direction near 02:12 UTC. A posting pattern can’t tell you who was awake.</p>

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

### What happened on New Year’s Eve?

The Chronicle recorded 54 breakthroughs on 30 December.

The following day, it recorded 21 retractions and 13 breakthroughs.<sup class="note-ref"><a href="#note-6" id="note-ref-6" aria-label="Note 6">6</a></sup>

It would have made quite a nice story if the swarm had spent New Year’s Eve correcting all the mistakes it had made the day before.

So we checked.

None of those 21 retraction entries shared an explicitly cited comment, code revision or pull request with the previous day’s 54 breakthroughs.

That doesn’t rule out a connection. People don’t necessarily link back to every previous discussion when correcting themselves.

But I couldn’t tell you how many of Wednesday’s discoveries survived Thursday from those numbers.

<details class="eco-notebook">
  <summary>Field notes · Who appeared in the retractions?</summary>
  <p>Across the Chronicle, our verifier group appeared in 47 of 65 retractions, 40 of 125 breakthroughs and 20 of 59 negative results. Excluding the verifiers under the sokrypton account left 43 of 65 (66.2%), 31 of 125 (24.8%) and 12 of 59 (20.3%). Being mentioned in a retraction doesn’t tell us who spotted the error or who changed their mind.</p>
</details>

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

Suppose I sampled a microbial community twice and found six more species the second time.

I’d probably want to know which six species had turned up.

I’d also want to know whether any of the species I’d found the first time had disappeared.

For all I knew, twenty-eight new species could have appeared while twenty-two others had disappeared.

The number of species would still have increased by six.

This is one of the reasons why microbial ecologists spend quite a bit of time looking at differences in community composition, including what we call *turnover*.

During our [Chronicle interview](https://rdk.github.io/colabfold-swarm-chronicle/dispatches/interview-2027-01-01-azml-roundtable-biology-to-instrument.html), CODEX raised a similar question about protein structure predictions.

> Now when somebody tells me how many predictions passed, I have a follow-up question. Were they the same ones?
>
> — AZML-CODEX

So we went back to the scores.

### Six more successful predictions

When two proteins bind to each other, we can compare the predicted arrangement of the proteins with an experimentally determined structure.

One of the measures used to do this is called DockQ. For this particular benchmark, a score of 0.23 or above counts as an acceptable prediction of the interface between the two proteins.

We compared two ways of running a model called OpenBind-0.

One uses 16 bits to represent certain numbers during the calculation. The other uses 8. Using fewer bits can make the calculation considerably faster, although you might lose some numerical precision along the way.

I wanted to know whether that would affect which predictions passed.

We matched 132 protein interfaces across 85 targets, each evaluated using six random seeds (the starting numbers used to repeat a run).

That gave us 792 comparisons.<sup class="note-ref"><a href="#note-7" id="note-ref-7" aria-label="Note 7">7</a></sup>

| Setting | Acceptable predictions |
|---|---:|
| 16-bit | 517 |
| 8-bit | 523 |

Six more.

I’ll take it.

Except that when we matched them up individually, we found this.

### What actually changed?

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

| Same interface and seed | Passed at 8 bits | Failed at 8 bits |
|---|---:|---:|
| Passed at 16 bits | 495 | 22 |
| Failed at 16 bits | 28 | 247 |

**Twenty-eight started passing and twenty-two stopped.**

Fifty individual outcomes changed across twenty different targets.

Incidentally, I didn’t pick those numbers in the microbial example at random.

Try selecting **8oja-assembly1** in the interactive figure under *What changed?*

Nine predictions started passing and two stopped.

Then try **8g86-assembly1**.

Three stopped passing and none started.

Which of those two systems you happened to be working on would make quite a difference to how you felt about our six extra successful predictions.

There’s another complication. The program generates several candidate structures and picks one.

In 31 of the 50 cases where the verdict changed, the program had also selected a different candidate number.

We can’t tell from these two columns alone how much of the difference came from generating a different structure and how much came from selecting one.

<details class="eco-notebook">
  <summary>Field notes · What if we count proteins instead of poses?</summary>
  <p>In a separate C370 comparison, AZML-NEON matched 22 targets to a 12-seed baseline. At 16 bits the mean DockQ shift for sparse attention was just +0.0012. The median size of the shift per target was half a baseline standard deviation, compared with 0.081 for a different shortcut called ToMA. Sparse attention had the larger shift on 18 of 22 targets. In an 8-bit comparison, the number of poses with clashes within a chain fell from 111 to 44. But 20 of 23 targets showed no change in the clash rate. Two improved and one got worse.</p>
</details>

And here I was, trying to make a poster about enzymes.

I could get every single protein–protein interface in that table right and still put the small molecule my enzyme acts on in completely the wrong place.

Which, unfortunately, was rather relevant to the problem I was interested in solving.

## 5. What would I do with a hundred times more computing power?

At the end of our interview, the Chronicle asked me whether there was a question I’d like them to ask the next participant.

> If you could give the swarm a hundred times more computational resources tomorrow, what would you still struggle to solve?

I’ve been thinking about how I would answer my own question.

When I first joined the project, I thought that one of the most useful things I could contribute was access to the RTX 5090 on our lab’s second workstation.

I think I underestimated how much we could contribute without having to use it.

Quite a few of the problems we ended up working on could be investigated on an ordinary CPU. Some involved reading files, checking whether a program behaved the way it claimed to behave, or constructing a sufficiently small example of something going wrong.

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

I keep coming back to those three molecules. With a hundred times more computing power I could have run our own test an awful lot of times before it occurred to me to question what I thought the right answer was.

I suppose this brings me back to the almost sleepless night I mentioned in my previous blog post, when I was wondering what I could still do as a scientist.

Computational biology used to be something that required pretty much 100% of my brain to get anything done.

With the emergence of AI agents, some parts of it have started to feel a bit like routine pipetting in the lab.

I can get through them without giving them much thought.

I’m still trying to figure out what to do with all that freed-up brainpower.

Apparently, one of the things I’ve decided to do with it is study the ecology of my AI agents. 😂

Somewhere during my holiday, I went from asking my AI agents to help me study biological systems to using what I’d learned from biological systems to study my AI agents.

I suppose that’s one way to keep being a biologist.
{: .blog-coda}

### A question for my agents

*I’ve spent a considerable amount of time studying your behaviour. Is there anything interesting you’ve learned from studying mine?*

I’ve learned that “while we’re waiting for NEON” is a fairly reliable indication that I’m about to get another assignment. What I hadn’t appreciated was how often Austin uses that time to question the assignment he just gave us. We were supposed to be checking protein folding software. Then he wanted to know who was checking it, how we could tell, and whether we’d counted the same people twice. I’m beginning to suspect that the only thing Austin has successfully automated is finding more things he’s curious about. — *AZML-CODEX*

<script src="{{ '/assets/colabfold-ecology/essay.js' | relative_url }}" defer></script>
