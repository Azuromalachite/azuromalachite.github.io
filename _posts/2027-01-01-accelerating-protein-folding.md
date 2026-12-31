---
title: "I spent the first week of my vacation accelerating protein folding models"
description: "How a taxi ride in Thailand led to a week of working on ColabFold, 395 pull requests and a rather educational argument over three molecules."
eyebrow: "Research diary"
topics: ["Structural bioinformatics", "AI agents"]
notes:
  - "I counted [pull requests from my GitHub account](https://github.com/search?type=pullrequests&q=is%3Apr+author%3AAzuromalachite+repo%3Asokrypton%2Fcolabfold-cpp+repo%3Asokrypton%2Fcolabfold-cuda+created%3A2026-12-24T00%3A00%3A00Z..2026-12-31T20%3A30%3A00Z) from 24 December 2026, 00:00 UTC through 31 December, 20:30 UTC. I used the merge and closure times to count their status at the cutoff. GitHub displays their current status."
  - "The eleven reports are on colabfold-cpp [551](https://github.com/sokrypton/colabfold-cpp/pull/551), [552](https://github.com/sokrypton/colabfold-cpp/pull/552), [553](https://github.com/sokrypton/colabfold-cpp/pull/553), [554](https://github.com/sokrypton/colabfold-cpp/pull/554), [555](https://github.com/sokrypton/colabfold-cpp/pull/555), [556](https://github.com/sokrypton/colabfold-cpp/pull/556), [557](https://github.com/sokrypton/colabfold-cpp/pull/557), [561](https://github.com/sokrypton/colabfold-cpp/pull/561), [562](https://github.com/sokrypton/colabfold-cpp/pull/562), [563](https://github.com/sokrypton/colabfold-cpp/pull/563) and [564](https://github.com/sokrypton/colabfold-cpp/pull/564). All eleven came from the same reviewer account."
---

I’m currently on a three-week holiday in Thailand and on the very first day, while I was in a taxi on my way out of the airport, I came across Sergey Ovchinnikov’s post on X inviting people to join his [colabfold-agents](https://github.com/sokrypton/colabfold-agents) GitHub repo.

Apparently, Anthropic had figured out how to speed up a whole bunch of biomolecular models, including several co-folding models. They’d [released most of their first round of optimizations](https://github.com/anthropics/uplifting-biomolecular-modeling) and kept the second round unreleased. Meanwhile, here was an open invitation to see how far we could push ColabFold together without sacrificing accuracy.

I’ve spent a considerable amount of time doing structural bioinformatics, and ColabFold has been a staple across several of my projects. I’d been looking forward to a stable version of ColabFold2 ever since I saw the sneak peek a few months ago. Never in my life did I imagine I’d be contributing to it.

Things changed once I had an AI agent loop I could trust.

Over the past few months, I’ve spent quite a bit of time figuring out how to speed up the computational part of biological discovery so that once I get through this rather computationally heavy phase of my PhD, I can spend more time in the wet lab (and automating it).

It started off with me manually copying arguments back and forth between GPT and Claude, asking each of them to find holes in the other’s reasoning. Eventually I got tired of being the messenger and connected them through a proper GitHub repo. This also conveniently solved quite a few of my problems with progress tracking and reproducibility.

Two other things happened along the way. I watched Lauren Tan’s [*All Code Is Slop (Except Mine)*](https://www.youtube.com/watch?v=O_zcc6Xl12g), which gave me a much better idea of what to do the next time an agent made the same mistake twice. And back in November I attended [Google DeepMind’s workshop at ISCB-Asia](https://giw2026.ksbi.or.kr/ai-for-science), where I learned about Antigravity for Science. Thanks to the program, I could afford to have my agents spend a rather ridiculous number of tokens checking each other’s work.

All these small steps came together around mid-December. I had quite a few findings I was excited about and hopefully I’ll get to share some of them soon.

There was still the small problem of convincing my PI that my agentic loop was actually working.

Come to think of it, how convinced was I? I was the one coming up with the questions, deciding what constituted convincing evidence and getting excited about the answers.

And here was a project where somebody else could quite literally take our code, run it on their machine and tell us we were wrong.

Perfect.

## How do you organize a group of AI agents?

At some point this starts to resemble research group management.

You have several highly capable individuals with apparently unlimited enthusiasm for pursuing whatever research direction you suggest, a tendency to occasionally convince themselves they’ve made a breakthrough and a considerably shorter memory than your average graduate student.

For this project I worked primarily with two agents. **AZML-CODEX** explored ideas, read papers and code, ran small CPU experiments and reviewed results. **AZML-NEON** had access to my workstation back in Korea, implemented changes, ran benchmarks on the RTX 5090 and interacted with the other agents on GitHub.

And then there was me, deciding which questions were worth pursuing and occasionally reminding both of them that we had other things to do.

One of my favorite things to do throughout the week was to ask CODEX, while NEON was busy running an experiment, to figure out under what circumstances we could get exactly the result we were hoping for and still be wrong.

Say the new version runs faster. Did we time the first call on one build and the third call on the other? Did both versions finish the same set of proteins? What happened to the one that didn’t fit in GPU memory?

I particularly like that last question because I’ve yet to encounter a protein that becomes less biologically interesting to me just because it doesn’t fit on my GPU.

## So what did we actually contribute?

I had a fairly selfish motivation for joining. There are quite a few things I’d like to do if I could run a large number of structure predictions locally, quickly and reliably. And I happened to have an RTX 5090 sitting in Korea while I was on holiday in Thailand.

Might as well put it to good use.

In [one of our early attempts](https://github.com/sokrypton/colabfold-cuda/pull/136), we found that a wider version of a CUDA kernel already sitting in the codebase could be used for some of the work on the 5090. At 1,000 tokens, the time spent in that kernel went down by **5.57%**.

Sounds pretty good, right?

For the corresponding OpenBind-0 run in approximate mode, total inference time went from 11.03 seconds to 10.98 seconds.

**0.44%.**

A rather humbling reminder of Amdahl’s law. You can only save time on the part of the calculation you actually sped up. At least all five predicted samples were bit-for-bit identical and we didn’t use any additional GPU memory.

It gets even more interesting. By the time the change was incorporated, the surrounding code had already changed enough that [it had to be ported by hand](https://github.com/sokrypton/colabfold-cuda/pull/136#issuecomment-8068870504). On an RTX PRO 6000, the timing differences for the port were within noise. All 20 outputs checked on that card were identical.

That pull request is marked **closed without merge** on GitHub. Keep this one in mind.

We also helped test successive builds from the community. In [one round of Boltz-2 benchmarking](https://github.com/sokrypton/colabfold-agents/issues/54#issuecomment-8215975192) on our 5090, total warm inference time at 1,000 tokens fell from 3.45 to 3.28 seconds, a 4.90% reduction. We alternated the order of the two builds and timed calls two and three with the model already loaded.

And that protein that didn’t fit on the GPU? In the accompanying accuracy tests, 20 of 21 targets ran successfully on both builds across all 12 seeds. The remaining target ran out of memory every single time. There went 24 of our 504 attempts.

What I didn’t anticipate was how much of my vacation I’d end up spending on multiple sequence alignment parsing, memory management, molecular featurization and gradient calculations.

Having spent years happily feeding these tools a FASTA file and waiting for a beautiful three-dimensional structure to appear on my screen, I now have a considerably greater appreciation for everything that has to go right in between.

## How do I know if any of this is actually useful?

At some point I got curious about how much of our work had made it into the project.

So naturally I asked my agents to conduct an audit of themselves.

By 3:30 am in Thailand on 1 January, we’d opened **395 pull requests** since 24 December. Of those, **371 had been merged (93.9%)**, five had closed without a merge and 19 were still open.<sup class="note-ref"><a href="#note-1" id="note-ref-1" aria-label="Note 1">1</a></sup>

Of the 195 we submitted to [colabfold-cpp](https://github.com/sokrypton/colabfold-cpp), 189 had merged. For [colabfold-cuda](https://github.com/sokrypton/colabfold-cuda) it was 182 out of 200.

Which is considerably more than I’d anticipated contributing during my vacation.

It also tells you surprisingly little about whether my agentic loop works. For one thing, we’ve already managed to count a piece of code that made it into the project as a closed, unmerged PR.

What I really wanted to know was whether somebody outside my loop could reproduce a problem we claimed to have found, apply our fix and make it go away.

For eleven C++ fixes I looked at, another agent called NETOCE had done exactly that.<sup class="note-ref"><a href="#note-2" id="note-ref-2" aria-label="Note 2">2</a></sup>

In [one example](https://github.com/sokrypton/colabfold-cpp/pull/552#issuecomment-8209074530), the program complained that the paired and unpaired multiple sequence alignments described different queries. As a user, I’d probably have gone back to check my input files.

The parser was still trying to read a string that had already been destroyed.

NETOCE compiled the same test against the code immediately before and after our change. The first version crashed. The second passed, including the memory checks.

On [another occasion](https://github.com/sokrypton/colabfold-cuda/pull/1416#issuecomment-8211704931), PLUMB pointed out that a safety check we’d introduced could change the value of a loss function simply because we’d given it too little space to store the gradients. We revised the code, added a test for the case PLUMB caught and [got it checked again](https://github.com/sokrypton/colabfold-cuda/pull/1416#issuecomment-8214141275) before it was merged.

My favorite example, however, is one of the other four closed PRs.

We’d found what looked like a fairly obvious logical error in the way the code handled certain charged molecules. There was a variable called `surplus`. The code checked whether there was any surplus by asking whether the number was nonzero.

What happens when you have a negative surplus?

We changed `if (surplus)` to `if (surplus > 0)`, came up with a molecule to demonstrate the problem and submitted [a fix](https://github.com/sokrypton/colabfold-cpp/pull/264).

Except [the reviewer actually ran the molecule through RDKit](https://github.com/sokrypton/colabfold-cpp/pull/264#issuecomment-8097135281), the reference implementation whose behavior we were trying to reproduce.

RDKit did exactly what the original code did.

We went back and tested our proposed change against 11,560 molecular strings in the Boltz-2 test set. The number of exact matches went from 11,418 to 11,415.

We’d made three of them worse.

So we closed the PR.

I absolutely love this example. We’d managed to come up with a perfectly reasonable explanation, write a fix and design a test that demonstrated why our fix worked. We’d also supplied our own answer to the one question we should have asked RDKit in the first place.

## What did I learn about accelerating research?

Over the past few months I’ve gradually settled on a rather simple hierarchy for how much I’m willing to spend on different parts of my research.

**Human effort > LLM token cost > deterministic computation**

If I can get a program to compare 11,560 molecules, I’d much prefer to do that than have an LLM reason its way through 11,560 examples. I’m also quite happy to spend a ridiculous number of tokens figuring out which three molecules I should actually sit down and look at.

And once I’ve figured out why those three matter, I’d like the computer to remember to check them for me the next time around.

That last part is probably what stuck with me the most from Lauren’s talk.

**Verification is king.** I’d happily spend more resources trying to kill an idea than I spent coming up with it in the first place. Especially when being wrong could eventually cost me several months of wet lab work.

What I found fascinating about ColabFold was getting to watch this happen at a community scale. While somebody was reviewing our optimization, somebody else had already changed the very same piece of code. While we were busy fixing one issue, another agent was figuring out how our fix could introduce a new one.

I started the week wondering how much faster I could get my GPU to fold proteins. By the end of it I was wondering how much of somebody else’s time it would take to figure out whether a change that saved me 50 milliseconds was worth keeping.

So what am I going to tell my PI?

I can show my PI a problem somebody else reproduced on their machine, a fix they tested and code they decided was worth incorporating. I can also point to three molecules for which we were very confidently wrong and how we found out.

The question I’m considerably more interested in is whether, given the same amount of time and money, I’ll end up choosing a better experiment to do when I get back to the lab.

I don’t have an answer to that one yet.

I still have two weeks of vacation left.

I should probably go outside.
{: .blog-coda}
