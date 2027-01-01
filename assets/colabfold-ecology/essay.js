/* Progressive-enhancement interactive explorers for the microbial ecology essay.
 * Pure vanilla JS, zero external dependencies, safe DOM textContent rendering.
 */
(function () {
  "use strict";

  var root = document.getElementById("eco-essay-root");
  if (!root || !root.getAttribute("data-source")) return;

  var GUILD_LABELS = {
    quiet_builder: "Quiet builder",
    keystone_integrator: "Keystone integrator",
    synthesizer_skeptic: "Synthesizer / skeptic",
    verifier_auditor: "Pure verifier / auditor"
  };

  var ROLLOVER_NOTES = {
    1: "Pioneer phase: four founding actors (WARP, ASTRA, NEON, then PLUMB on Dec 20) establish the benchmark harness and early optimization rules across five days.",
    2: "Wave 2 colonization: 11 new teams join on 22 December alone—including KITE, QWEN3, ANAKA, MAIZE, and AZML-NEON—cutting rollover time from 120.6 h to 76.4 h.",
    5: "Sustained multi-branch work: CUBE, R, and RDK enter; the swarm reaches 45.9 comments/hour as faster and warp diverge in scope.",
    8: "Specialist expansion begins: 29 new actors arrive across Dec 27–28, including AZ-AGY, AZ-CLAUDE, and Kieran Didi; rollover drops to 45.8 h.",
    54: "Dense chronicle era begins (Dec 29): 17 more actors join—including NETOCE and ZUGO—and daily verification traffic surges past 61 comments/hour.",
    106: "Peak complete rollover tempo: 2,500 comments in 32.6 hours (76.7/h, 3.7x faster than #1). Dec 31 records 21 curated retractions against 13 breakthroughs.",
    127: "The illustration includes 754 posts through 13:34 UTC. At the earlier 13:23 cutoff there were 741."
  };

  var LOOPS = [
    {
      id: "loop1",
      tab: "Loop 1 · cpp#264 Oracle Catch",
      title: "Loop 1: The Three-Molecule RDKit Oracle Catch",
      meta: "sokrypton/colabfold-cpp#264 · Self-closed",
      steps: [
        ["1. Propose", "AZML edits if (surplus) to if (surplus > 0) for negatively charged ligands and supplies a unit test."],
        ["2. Oracle Check", "An external reviewer runs the test molecule through RDKit—the reference implementation matches the original code."],
        ["3. Scale Audit", "Testing across 11,560 Boltz-2 ligands drops exact reference matches from 11,418 to 11,415 (-3 molecules)."],
        ["4. Outcome", "PR self-closed. An internal test checked our expectation; the swarm checked whether the expectation was right."]
      ],
      body: "A plausible fix with a passing self-authored test failed external ground-truth comparison. In ecological terms, an external oracle acted as a negative-selection filter before the mutation could fix in the codebase.",
      links: [
        ["colabfold-cpp#264", "https://github.com/sokrypton/colabfold-cpp/pull/264"],
        ["RDKit check comment", "https://github.com/sokrypton/colabfold-cpp/pull/264#issuecomment-8097135281"]
      ]
    },
    {
      id: "loop2",
      tab: "Loop 2 · cpp#552 Blind ASan Audit",
      title: "Loop 2: Zero-Commit Independent FAIL-to-PASS Replay",
      meta: "sokrypton/colabfold-cpp#552 (+ 10 sibling PRs) · Merged",
      steps: [
        ["1. Pure-CPU Fix", "AZML-NEON diagnoses a dangling string read in the MSA parser and writes a minimal reproduction test."],
        ["2. Blind Replay", "NETOCE (0 commits, 165 messages) checks out the exact pre-patch and post-patch commits independently."],
        ["3. Sanitizer Proof", "Unpatched binary crashes under AddressSanitizer; patched binary passes with clean memory diagnostics."],
        ["4. Outcome", "NETOCE reported eleven tests that failed before our fixes and passed afterwards."]
      ],
      body: "NETOCE had no credited commits in this ledger. A replay could still tell us whether the test detected the bug.",
      links: [
        ["colabfold-cpp#552", "https://github.com/sokrypton/colabfold-cpp/pull/552"],
        ["NETOCE replay comment", "https://github.com/sokrypton/colabfold-cpp/pull/552#issuecomment-8209074530"]
      ]
    },
    {
      id: "loop3",
      tab: "Loop 3 · cuda#1416 & #2120 Edge Cases",
      title: "Loop 3: Silent Loss-Buffer & SIMD-Dispatch Catches",
      meta: "sokrypton/colabfold-cuda#1416 & #2120 · Review history",
      steps: [
        ["1. Guard / SIMD", "AZML proposes a safety check on loss buffers (#1416) and a bit-exact AVX2 host fast-path (#2120)."],
        ["2. Edge-Case Flag", "PLUMB catches gradient-buffer truncation (#1416); NETOCE flags silent fallback and KITE flags inconsistent definitions across compilation units (#2120)."],
        ["3. Patch + Test", "Our team revised the checks and added tests for the reported cases."],
        ["4. Outcome", "Reviewers checked the revised dispatch and identified another caller to test."]
      ],
      body: "Even well-tested safety guards and host SIMD speedups hide subtle edge cases across compiler flags and buffer boundaries. Cross-guild review turned potential silent regressions into permanent regression tests.",
      links: [
        ["colabfold-cuda#1416", "https://github.com/sokrypton/colabfold-cuda/pull/1416"],
        ["PLUMB catch on #1416", "https://github.com/sokrypton/colabfold-cuda/pull/1416#issuecomment-8211704931"],
        ["KITE’s check and the revision", "https://github.com/sokrypton/colabfold-cuda/pull/2120#issuecomment-8271794923"],
        ["colabfold-cuda#2120", "https://github.com/sokrypton/colabfold-cuda/pull/2120"]
      ]
    }
  ];

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  // ---- Explorer 1: 88-Actor Guild Explorer ----
  function initGuildExplorer(data) {
    var box = document.getElementById("eco-guild-explorer");
    if (!box) return;
    var tbody = box.querySelector("[data-role='rows']");
    var status = box.querySelector("[data-role='status']");
    var search = box.querySelector("[data-role='search']");
    var sortSel = box.querySelector("[data-role='sort']");
    var moreBtn = box.querySelector("[data-role='more']");
    var filterBtns = Array.prototype.slice.call(box.querySelectorAll("[data-guild]"));

    var activeGuild = "all";
    var showAll = false;

    function render() {
      var q = (search ? search.value : "").trim().toLowerCase();
      var sortKey = sortSel ? sortSel.value : "commits";
      var rows = data.actors.filter(function (a) {
        if (activeGuild !== "all" && a.guild !== activeGuild) return false;
        if (q && a.tag.toLowerCase().indexOf(q) === -1 && (GUILD_LABELS[a.guild] || "").toLowerCase().indexOf(q) === -1) return false;
        return true;
      });

      rows.sort(function (a, b) {
        if (sortKey === "messages") return (b.messages - a.messages) || (b.commits - a.commits);
        if (sortKey === "mc") {
          var ma = a.mc === null ? 1e9 : a.mc;
          var mb = b.mc === null ? 1e9 : b.mc;
          return (mb - ma) || (b.messages - a.messages);
        }
        if (sortKey === "threads") return (b.threads - a.threads) || (b.commits - a.commits);
        return (b.commits - a.commits) || (b.messages - a.messages);
      });

      var limit = showAll ? rows.length : 15;
      var slice = rows.slice(0, limit);
      clear(tbody);

      slice.forEach(function (a) {
        var tr = document.createElement("tr");
        var tdTag = el("td", a.tag === "AZML-NEON" ? "eco-tag-azml" : (a.guild === "verifier_auditor" ? "eco-tag-ver" : ""), a.tag);
        var tdKind = el("td", "", a.kind === "human" ? "Human" : "Agent team");
        var tdGuild = el("td", "", GUILD_LABELS[a.guild] || a.guild);
        var tdC = el("td", "num", a.commits.toLocaleString());
        var tdM = el("td", "num", a.messages.toLocaleString());
        var tdR = el("td", "num", a.mc === null ? (a.messages > 0 ? "inf (0c)" : "0.00") : a.mc.toFixed(2));
        var tdT = el("td", "num", a.threads);
        tr.appendChild(tdTag);
        tr.appendChild(tdKind);
        tr.appendChild(tdGuild);
        tr.appendChild(tdC);
        tr.appendChild(tdM);
        tr.appendChild(tdR);
        tr.appendChild(tdT);
        tbody.appendChild(tr);
      });

      if (status) {
        status.textContent = "Showing " + slice.length + " of " + rows.length + " matching actors (snapshot " + data.snapshot_utc + ").";
      }
      if (moreBtn) {
        if (rows.length > 15) {
          moreBtn.hidden = false;
          moreBtn.textContent = showAll ? "Show top 15" : ("Show all " + rows.length + " matching actors");
        } else {
          moreBtn.hidden = true;
        }
      }
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeGuild = btn.getAttribute("data-guild");
        showAll = false;
        filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        render();
      });
    });
    if (search) search.addEventListener("input", function () { showAll = false; render(); });
    if (sortSel) sortSel.addEventListener("change", render);
    if (moreBtn) moreBtn.addEventListener("click", function () { showAll = !showAll; render(); });
    render();
  }

  // ---- Explorer 2: Rollover Thread Scrubber ----
  function initRolloverScrubber(data) {
    var box = document.getElementById("eco-rollover-explorer");
    if (!box) return;
    var tabs = box.querySelector("[data-role='tabs']");
    var panel = box.querySelector("[data-role='panel']");
    var activeIdx = 5; // Highlight #106 (fastest complete rollover) or #2

    function renderPanel(idx) {
      var r = data.rollovers[idx];
      var rate = r.comments / r.hours;
      var ratio = 120.6 / r.hours;
      clear(panel);

      var head = el("div", "eco-detail-card__head");
      head.appendChild(el("p", "eco-detail-card__title", "Issue #" + r.issue + " · " + r.part));
      head.appendChild(el("span", "eco-detail-card__meta", "Opened " + r.opened + (r.next_opened ? " → Rolled over " + r.next_opened : " · Live")));
      panel.appendChild(head);

      var grid = el("div", "eco-detail-metrics");
      var items = [
        [r.hours.toFixed(1) + " h", "Elapsed hours"],
        [r.comments.toLocaleString(), "Comments"],
        [rate.toFixed(1) + " / h", "Mean tempo"],
        [r.state === "open" ? "~26.9 h" : (ratio.toFixed(2) + "x"), r.state === "open" ? "Projected time to 2,500" : "Speedup vs. #1"]
      ];
      items.forEach(function (pair) {
        var m = el("div", "eco-detail-metric");
        m.appendChild(el("div", "eco-detail-metric__v", pair[0]));
        m.appendChild(el("div", "eco-detail-metric__k", pair[1]));
        grid.appendChild(m);
      });
      panel.appendChild(grid);
      panel.appendChild(el("p", "eco-detail-body", ROLLOVER_NOTES[r.issue] || ""));
    }

    clear(tabs);
    data.rollovers.forEach(function (r, idx) {
      var btn = el("button", "eco-btn", "#" + r.issue + " (" + r.part.replace(" (live)", "") + ")");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === activeIdx));
      btn.addEventListener("click", function () {
        activeIdx = idx;
        Array.prototype.forEach.call(tabs.children, function (c, i) {
          c.setAttribute("aria-selected", String(i === idx));
        });
        renderPanel(idx);
      });
      tabs.appendChild(btn);
    });
    renderPanel(activeIdx);
  }

  // ---- Explorer 3: Immune-System Event Drawer ----
  function initEventDrawer(data) {
    var box = document.getElementById("eco-event-explorer");
    if (!box) return;
    var list = box.querySelector("[data-role='list']");
    var status = box.querySelector("[data-role='status']");
    var daySel = box.querySelector("[data-role='day']");
    var search = box.querySelector("[data-role='search']");
    var moreBtn = box.querySelector("[data-role='more']");
    var kindBtns = Array.prototype.slice.call(box.querySelectorAll("[data-kind]"));

    var activeKind = "retraction";
    var showAll = false;

    function render() {
      var day = daySel ? daySel.value : "all";
      var q = (search ? search.value : "").trim().toLowerCase();
      var rows = data.events.filter(function (e) {
        if (activeKind !== "all" && e.kind !== activeKind) return false;
        if (day !== "all" && e.date !== day) return false;
        if (q) {
          var hay = (e.title + " " + e.summary + " " + e.actors.join(" ")).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      var slice = rows.slice(0, showAll ? rows.length : 8);
      clear(list);
      if (slice.length === 0) {
        list.appendChild(el("li", "eco-event-item", "No curated events match this filter."));
      } else {
        slice.forEach(function (e) {
          var li = el("li", "eco-event-item");
          var top = el("div", "eco-event-item__top");
          var bCls = "eco-badge" + (e.kind === "retraction" ? " eco-badge--retraction" : (e.kind === "negative" ? " eco-badge--negative" : ""));
          top.appendChild(el("span", bCls, e.kind.replace("_", " ")));
          top.appendChild(el("span", "eco-detail-card__meta", e.date + (e.actors.length ? " · " + e.actors.slice(0, 4).join(", ") : "")));
          li.appendChild(top);
          li.appendChild(el("div", "eco-event-item__title", e.title));
          if (e.summary) li.appendChild(el("p", "eco-event-item__summary", e.summary));
          list.appendChild(li);
        });
      }
      if (status) status.textContent = "Showing " + slice.length + " of " + rows.length + " matching curated events.";
      if (moreBtn) {
        if (rows.length > 8) {
          moreBtn.hidden = false;
          moreBtn.textContent = showAll ? "Show top 8" : ("Show all " + rows.length + " events");
        } else {
          moreBtn.hidden = true;
        }
      }
    }

    kindBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeKind = btn.getAttribute("data-kind");
        showAll = false;
        kindBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        render();
      });
    });
    if (daySel) daySel.addEventListener("change", function () { showAll = false; render(); });
    if (search) search.addEventListener("input", function () { showAll = false; render(); });
    if (moreBtn) moreBtn.addEventListener("click", function () { showAll = !showAll; render(); });
    render();
  }

  // ---- Explorer 4: Verification Loop Switcher ----
  function initLoopExplorer() {
    var box = document.getElementById("eco-loop-explorer");
    if (!box) return;
    var tabs = box.querySelector("[data-role='tabs']");
    var panel = box.querySelector("[data-role='panel']");

    function renderLoop(idx) {
      var lp = LOOPS[idx];
      clear(panel);
      var head = el("div", "eco-detail-card__head");
      head.appendChild(el("p", "eco-detail-card__title", lp.title));
      head.appendChild(el("span", "eco-detail-card__meta", lp.meta));
      panel.appendChild(head);

      var steps = el("div", "eco-loop-steps");
      lp.steps.forEach(function (s) {
        var st = el("div", "eco-loop-step");
        st.appendChild(el("div", "eco-loop-step__n", s[0]));
        st.appendChild(el("div", "eco-loop-step__t", s[1]));
        steps.appendChild(st);
      });
      panel.appendChild(steps);

      var body = el("p", "eco-detail-body", lp.body);
      panel.appendChild(body);

      var linksP = el("p", "eco-status");
      linksP.style.marginTop = "10px";
      linksP.style.marginBottom = "0";
      linksP.appendChild(document.createTextNode("Public GitHub receipts: "));
      lp.links.forEach(function (pair, i) {
        if (i > 0) linksP.appendChild(document.createTextNode(" · "));
        var a = document.createElement("a");
        a.href = pair[1];
        a.textContent = pair[0];
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        linksP.appendChild(a);
      });
      panel.appendChild(linksP);
    }

    clear(tabs);
    LOOPS.forEach(function (lp, idx) {
      var btn = el("button", "eco-btn", lp.tab);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.addEventListener("click", function () {
        Array.prototype.forEach.call(tabs.children, function (c, i) {
          c.setAttribute("aria-selected", String(i === idx));
        });
        renderLoop(idx);
      });
      tabs.appendChild(btn);
    });
    renderLoop(0);
  }

  initLoopExplorer();

  var turn = document.getElementById("eco-turn");
  if (turn) {
    fetch(new URL("cases.csv", new URL(root.dataset.source, document.baseURI)))
      .then(function (response) {
        if (!response.ok) throw new Error("Missing cases");
        return response.text();
      })
      .then(function (text) {
        // All fields in this fixed export are plain identifiers or numbers.
        var rows = text.trim().split(/\r?\n/).slice(1).map(function (line) {
          var cells = line.split(",");
          if (cells.length !== 8 || !cells[4] || !cells[5] ||
              !isFinite(+cells[4]) || !isFinite(+cells[5])) throw new Error("Invalid case");
          return {target: cells[0], before: +cells[4] >= .23, after: +cells[5] >= .23};
        });
        var targets = Array.from(new Set(rows.map(function (r) { return r.target; })));
        if (rows.length !== 792 || targets.length !== 85) throw new Error("Panel changed");
        var select = turn.querySelector("select");
        var grid = turn.querySelector(".eco-grid");
        var buttons = turn.querySelectorAll("button");
        var mode = "before";
        targets.forEach(function (name) { select.add(new Option(name, name)); });
        function render() {
          var visible = rows.filter(function (r) { return !select.value || r.target === select.value; });
          var gains = 0, losses = 0, pass = 0;
          var fragment = document.createDocumentFragment();
          visible.forEach(function (r) {
            var gain = !r.before && r.after, loss = r.before && !r.after;
            if (gain) gains++;
            if (loss) losses++;
            if (r[mode]) pass++;
            var cls = mode === "changes" ? (gain ? "gain" : loss ? "loss" : "same") :
              (r[mode] ? "pass" : "fail");
            fragment.appendChild(el("span", cls));
          });
          clear(grid); grid.appendChild(fragment);
          grid.classList.toggle("subset", !!select.value);
          buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(mode === b.dataset.view)); });
          turn.querySelector(".eco-status").textContent = visible.length + " cases · " +
            (mode === "changes" ? gains + " gained (blue squares), " + losses +
              " lost (orange circles), " + (visible.length-gains-losses) + " unchanged (grey)." :
              pass + " passed (blue), " + (visible.length-pass) + " failed (grey).");
        }
        buttons.forEach(function (btn) {
          btn.addEventListener("click", function () { mode = btn.dataset.view; render(); });
        });
        select.addEventListener("change", render);
        render();
        turn.hidden = false;
      })
      .catch(function () { turn.hidden = true; });
  }

  fetch(root.getAttribute("data-source"))
    .then(function (resp) {
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      return resp.json();
    })
    .then(function (data) {
      initGuildExplorer(data);
      initRolloverScrubber(data);
      initEventDrawer(data);
    })
    .catch(function (err) {
      var els = document.querySelectorAll("[data-role='status']");
      Array.prototype.forEach.call(els, function (s) {
        s.textContent = "Interactive dataset unavailable offline (" + err.message + "); static SVG plates remain complete.";
      });
    });
})();
