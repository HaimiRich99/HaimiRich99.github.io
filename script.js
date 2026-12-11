// Content ----------------------------------------------------------------
// `media` entries are Google Drive files shared publicly ("anyone with the link").
// The id is the part of the Drive link after /file/d/.

const KINDS = {
  "Maps and rasters": "maps",
  "Questionnaires": "survey",
  "Text": "text",
  "Medical images": "med",
  "Tables": "tables",
  "Sound": "sound",
  "Documents and configs": "docs",
};

const ITEMS = [
  {
    id: "accenture",
    title: "At Accenture",
    short: "AI engineer since March 2026",
    year: "2026",
    kind: "Documents and configs",
    audience: "Field technicians",
    madeFor: "Client work at Accenture, since March 2026",
    subtitle: "Generative AI web apps for large telecom and energy companies, used every day by their technicians.",
    body: [
      "Agentic assistants that write, validate and apply network configurations, bringing a job that took days down to a few hours. Document pipelines that read and group site paperwork, used by hundreds of people on more than 10,000 documents.",
      "Also: desktop workflows moved to the web (weeks of work down to hours), invoice reconciliation cut by 90%, and retrieval tools that pull safety requirements out of long technical documents.",
      "Microsoft Azure AI certified, with a score of 927 out of 1000.",
    ],
    tools: ["Generative AI", "LLM agents", "RAG", "Structured output", "Flask", "Azure AI Foundry", "Python"],
    links: [{ label: "See my profile on LinkedIn", href: "https://www.linkedin.com/in/enricosan" }],
    media: [],
  },
  {
    id: "atlante",
    title: "Atlante delle riviste",
    short: "Italian literary magazines",
    year: "2026",
    kind: "Text",
    audience: "Writers and readers",
    madeFor: "Personal project, updated every day",
    subtitle: "A map of Italy’s online literary magazines: what they publish, when they last came out, which are still alive.",
    body: [
      "A hand-curated catalogue of 222 magazines, sorted by what they publish: fiction, poetry, criticism, or a mix. Every morning a GitHub Action visits each one, reads its WordPress, Substack or RSS feed, and records the latest issue and the last eight articles, with author and opening lines.",
      "The site is static, with no server and no database: the daily run commits fresh data and GitHub Pages republishes it.",
    ],
    tools: ["Python", "Web scraping", "GitHub Actions", "Web app"],
    links: [
      { label: "Open the atlas", href: "https://haimirich99.github.io/atlante-riviste/" },
      { label: "See the code on GitHub", href: "https://github.com/HaimiRich99/atlante-riviste" },
    ],
    media: [],
  },
  {
    id: "utopia",
    title: "Utopia",
    short: "geospatial assistant",
    year: "2025",
    kind: "Maps and rasters",
    audience: "Researchers and analysts",
    madeFor: "Built for CINI and Latitudo 40",
    subtitle: "A LLaMa chatbot that answers questions about spatial datasets.",
    body: [
      "A geospatial pipeline turns raster data into structured dashboards, enriched with insights written by an LLM. Those dashboards become the knowledge base for a Streamlit chatbot that uses retrieval and agentic behaviour to answer questions about the data.",
    ],
    tools: ["LLaMa", "RAG", "LLM agents", "Streamlit", "Raster data", "Dashboards"],
    links: [],
    media: [{ type: "video", id: "1hKeJKuyl3gCRzQKXKYoUYvIpne33N4pg", label: "Demo video" }],
  },
  {
    id: "bullybuster",
    title: "BullyBuster",
    short: "bullying risk assessment",
    year: "2025",
    kind: "Questionnaires",
    audience: "Schools",
    madeFor: "Presented as a poster, published in the ACM Digital Library",
    subtitle: "A web app that helps educators and school psychologists see which students may be at risk of bullying.",
    body: [
      "Questionnaire answers are grouped with clustering, then turned into dashboards and plain-language reports written by LLaMa 3.3, so the people who know the students can decide what to do next.",
    ],
    tools: ["LLaMa", "Clustering", "Dashboards", "Web app", "Explainable AI"],
    links: [
      { label: "Read the poster abstract (ACM)", href: "https://dl.acm.org/doi/10.1145/3701268.3701289" },
      { label: "See the poster (PDF)", href: "https://www.dropbox.com/scl/fi/5sgpe8mp6m0idzegpbzq1/Explain_AI_for_Bullying_and_Cyberbullying_Detection_21-A1-Santoro_Marrone_Sansone.pdf?rlkey=o56axpvptkpn0k7mmrjwknfpg&st=y1vdd0nx&dl=0" },
    ],
    media: [{ type: "video", id: "1zUi416kqTNqJtxXpNbVXz_mgzkykUQ6b", label: "Demo video" }],
  },
  {
    id: "readit",
    title: "ReadIT",
    short: "reading aid for dyslexia",
    year: "2025",
    kind: "Text",
    audience: "People with dyslexia",
    madeFor: "Made at the Llama Impact hackathon in Rome",
    subtitle: "A browser extension that rewrites web pages so they are easier to read for people with dyslexia.",
    body: [
      "ReadIT simplifies the text of any page following the British Dyslexia Association style guide, and lets the reader change the typeface and reading options to suit them.",
    ],
    tools: ["LLaMa", "NLP", "Text simplification", "Browser extension"],
    links: [
      { label: "See the hackathon submission", href: "https://lablab.ai/event/hackathon-llama-impatto-roma/gli-accattoni/readit" },
    ],
    media: [{ type: "video", id: "1djK4sal5IBfaInvXFWbi1WO6kSCM69fR", label: "Hackathon submission video" }],
  },
  {
    id: "thesis",
    title: "From specs to tests",
    short: "master’s thesis",
    year: "2024",
    kind: "Text",
    audience: "Software engineers",
    madeFor: "Master’s thesis in Data Science for Intelligent Systems, University of Naples Federico II, with Teoresi S.p.A.",
    subtitle: "NLP that reads test specifications written in natural language and writes the test scripts.",
    body: [
      "Natural Language Processing for Software Testing: A Study on Automated Code Generation. The thesis studies code generation and code translation from natural language. Its result is a Python tool that converts specifications into test scripts, cutting the time spent writing tests by more than half.",
      "Supervised by Prof. Carlo Sansone and Dr. Gianluca Toscano.",
    ],
    tools: ["NLP", "Code generation", "Python"],
    links: [],
    media: [
      { type: "pdf", id: "1ptQnZckGZL3wrCin_2Weh99Fwf5cSxCg", label: "Thesis presentation" },
      { type: "pdf", id: "1iABsZYR5xhzWdwgRRtWIUQQSdA28lV2e", label: "Full thesis" },
    ],
  },
  {
    id: "mri",
    title: "Scan triage",
    short: "MRI classification",
    year: "2024",
    kind: "Medical images",
    audience: "Clinicians",
    madeFor: "Computer vision project",
    subtitle: "A neural network that tells MRI scans that are useful for diagnosis from those that are not.",
    body: [
      "I annotated the scans in CVAT, preprocessed them and fine-tuned a ResNet18 convolutional network. Accuracy and recall land between 0.7 and 0.9, depending on the type of scan.",
    ],
    tools: ["CNN", "ResNet18", "Fine-tuning", "CVAT"],
    links: [],
    media: [{ type: "video", id: "10sRu1S7jTUPtaluX2mC7u9dTEWp_D8Xt", label: "Demo video" }],
  },
  {
    id: "tableau",
    title: "Data visualisation",
    short: "Tableau Public",
    year: "2025",
    kind: "Tables",
    audience: "Anyone reading data",
    madeFor: "Published on Tableau Public",
    subtitle: "Interactive charts and dashboards made in Tableau.",
    body: ["A collection of visualisations, kept up to date on my Tableau Public profile."],
    tools: ["Tableau", "Dashboards"],
    links: [{ label: "Open my Tableau Public profile", href: "https://public.tableau.com/app/profile/enrico.santoro/vizzes" }],
    media: [],
  },
  {
    id: "music",
    title: "Music",
    short: "on SoundCloud",
    year: "Ongoing",
    kind: "Sound",
    audience: "Anyone listening",
    madeFor: "Outside work",
    subtitle: "Tracks I write and produce, as Haimi.",
    body: ["Away from models and data, I make music."],
    tools: ["After hours"],
    links: [{ label: "Listen on SoundCloud", href: "https://soundcloud.com/user-716261382" }],
    // `path` comes from SoundCloud's embed code: "playlists/<id>", "tracks/<id>" or "users/<id>".
    media: [{
      type: "soundcloud",
      path: "playlists/2013433695",
      href: "https://soundcloud.com/user-716261382/sets/sqz5i9ll6o9c",
      label: "Playlist",
    }],
  },
  {
    id: "articles",
    title: "Articles",
    short: "for Il Nemico",
    year: "Ongoing",
    kind: "Text",
    audience: "Anyone reading",
    madeFor: "Outside work",
    subtitle: "Pieces I have written for the magazine Il Nemico.",
    body: ["Writing of a different kind, collected in the magazine’s archive."],
    tools: ["After hours", "Writing"],
    links: [{ label: "Read my articles", href: "https://ilnemico.it/archivio/?aut=1807" }],
    media: [],
  },
  {
    id: "substack",
    title: "Substack",
    short: "my newsletter",
    year: "Ongoing",
    kind: "Text",
    audience: "Anyone reading",
    madeFor: "Outside work",
    subtitle: "What I write and publish on Substack.",
    body: ["Notes and essays, published on my Substack. Subscribe there to get new posts by email."],
    tools: ["After hours", "Writing"],
    links: [{ label: "Read me on Substack", href: "https://substack.com/@haimirich" }],
    media: [],
  },
];

// By year, this year and the things still going share one group.
const NOW = "2026 and ongoing";
const YEAR_ORDER = ["2024", "2025", NOW];
const yearGroup = (item) => (item.year === "2026" || item.year === "Ongoing" ? NOW : item.year);
const PALETTE = Object.values(KINDS);

const driveThumb = (id, w = 640) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
const drivePreview = (id) => `https://drive.google.com/file/d/${id}/preview`;
const driveView = (id) => `https://drive.google.com/file/d/${id}/view`;

// Point an element's --kind, --kind-deep and --kind-tint at one palette colour.
function paint(el, key) {
  const v = key === "text" ? "text-c" : key;
  el.style.setProperty("--kind", `var(--${v})`);
  el.style.setProperty("--kind-deep", `var(--${key}-deep)`);
  el.style.setProperty("--kind-tint", `var(--${key}-tint)`);
}
const kindKey = (item) => KINDS[item.kind];

// Seeded randomness: every visit gets its own arrangement ----------------

const params = new URLSearchParams(location.search);
let seed = parseInt(params.get("seed"), 10);
if (!Number.isFinite(seed)) seed = Math.floor(Math.random() * 9000) + 1000;

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rng = mulberry32(seed);
const rand = (min, max) => min + rng() * (max - min);
const shuffled = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The name: each letter gets a width and a weight from the seed,
// is pulled wider near the cursor, and is dealt again on a click.

const nameEl = document.getElementById("name");
const letters = [];
// Kept within a readable range: no letter gets too narrow or too thin.
const dealLetter = (r = rand) => ({ wdth: r(78, 128), wght: r(560, 880) });
// Clicks use their own randomness, so the arrangement link still reproduces the page.
const freeRand = (min, max) => min + Math.random() * (max - min);
const setLetter = (l, wdth, wght) => {
  l.el.style.fontVariationSettings = `"wdth" ${wdth.toFixed(1)}, "wght" ${wght.toFixed(0)}`;
};
nameEl.querySelectorAll(".word").forEach((word) => {
  const text = word.textContent.trim();
  word.textContent = "";
  word.setAttribute("aria-hidden", "true");
  for (const c of text) {
    const span = document.createElement("span");
    span.className = "ch";
    span.textContent = c;
    word.appendChild(span);
    const l = { el: span, base: dealLetter() };
    setLetter(l, l.base.wdth, l.base.wght);
    letters.push(l);
  }
});
nameEl.addEventListener("click", () => {
  for (const l of letters) {
    l.base = dealLetter(freeRand);
    setLetter(l, l.base.wdth, l.base.wght);
  }
});

if (!reduceMotion) {
  let pointer = null;
  let ticking = false;
  const render = () => {
    ticking = false;
    for (const l of letters) {
      let { wdth, wght } = l.base;
      if (pointer) {
        const r = l.el.getBoundingClientRect();
        const dx = pointer.x - (r.left + r.width / 2);
        const dy = pointer.y - (r.top + r.height / 2);
        const pull = Math.exp(-(dx * dx + dy * dy) / (2 * 70 * 70));
        wdth += (145 - wdth) * pull;
        wght += (900 - wght) * pull;
      }
      setLetter(l, wdth, wght);
    }
  };
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    pointer = { x: e.clientX, y: e.clientY };
    if (!ticking) { ticking = true; requestAnimationFrame(render); }
  });
  document.addEventListener("pointerleave", () => { pointer = null; requestAnimationFrame(render); });
}

// The space ---------------------------------------------------------------

const space = document.getElementById("space");
const svg = space.querySelector(".edges");
const nodesEl = space.querySelector(".nodes");
const clustersEl = space.querySelector(".clusters");

const nodes = new Map(); // id -> { item, el, x, y, w, h }

for (const item of ITEMS) {
  const li = document.createElement("li");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "node";
  paint(btn, kindKey(item));
  const media = item.media.length ? " has-media" : "";
  btn.innerHTML = `<span class="dot${media}"></span><span class="label">${item.title}<small>${item.short}</small></span>`;
  btn.setAttribute("aria-label", `${item.title}, ${item.short}. Open details`);
  btn.addEventListener("click", () => openDetail(item.id, btn));
  btn.addEventListener("pointerenter", () => focusNode(item.id));
  btn.addEventListener("pointerleave", () => focusNode(null));
  btn.addEventListener("focus", () => focusNode(item.id));
  btn.addEventListener("blur", () => focusNode(null));
  li.appendChild(btn);
  nodesEl.appendChild(li);
  nodes.set(item.id, { item, el: btn, x: 0, y: 0, w: 0, h: 0 });
}

// Edges: two things are joined when they share a tool.
const edges = [];
for (let i = 0; i < ITEMS.length; i++) {
  for (let j = i + 1; j < ITEMS.length; j++) {
    const shared = ITEMS[i].tools.filter((t) => ITEMS[j].tools.includes(t));
    if (shared.length) {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      svg.appendChild(line);
      edges.push({ a: ITEMS[i].id, b: ITEMS[j].id, shared, line });
    }
  }
}

function focusNode(id) {
  space.classList.toggle("focusing", !!id);
  for (const n of nodes.values()) n.el.classList.remove("active", "near");
  for (const e of edges) e.line.classList.remove("lit");
  if (!id) return;

  nodes.get(id).el.classList.add("active");
  for (const e of edges) {
    if (e.a !== id && e.b !== id) continue;
    e.line.classList.add("lit");
    nodes.get(e.a === id ? e.b : e.a).el.classList.add("near");
  }
}


// Layouts -----------------------------------------------------------------

const PAD = 24;

function measure() {
  for (const n of nodes.values()) {
    n.w = n.el.offsetWidth;
    n.h = n.el.offsetHeight;
  }
}

function groupsFor(projection) {
  if (projection === "shuffle") return null;
  const groupOf = projection === "year" ? yearGroup : (i) => i[projection];
  const names = [...new Set(ITEMS.map(groupOf))];
  const ordered = projection === "year"
    ? YEAR_ORDER.filter((y) => names.includes(y))
    : shuffled(names);
  const colours = shuffled(PALETTE);
  return ordered.map((name, gi) => ({
    name,
    ids: ITEMS.filter((i) => groupOf(i) === name).map((i) => i.id),
    colour: projection === "kind" ? KINDS[name] : colours[gi % colours.length],
  }));
}

function layout(projection) {
  measure();
  const W = space.clientWidth;
  const groups = groupsFor(projection);
  const narrow = W < 640;

  let H;
  const targets = new Map();

  if (!groups) {
    H = Math.max(window.innerHeight * 0.7, narrow ? 680 : 500);
    for (const n of nodes.values()) {
      targets.set(n.item.id, { x: rand(PAD, W - n.w - PAD), y: rand(PAD + n.h / 2, H - PAD - n.h / 2) });
    }
  } else {
    // Each group is a column of dots on one shared left edge, and every column
    // is wide enough for the longest label, so text length never moves a dot.
    // What changes from visit to visit is where each column sits in its cell
    // and the order of the dots inside it.
    const all = [...nodes.values()];
    const maxW = Math.max(...all.map((n) => n.w));
    const rowH = Math.max(...all.map((n) => n.h));
    const rowGap = rowH + 16;
    const labelSpace = projection === "year" ? 100 : 80; // room for the group name and its circle above
    // Leave room on the left of each column for the circle drawn round it.
    const ringRoom = narrow ? 28 : 56;
    const cols = Math.max(1, Math.min(groups.length, Math.floor((W - PAD * 2) / (maxW + 48 + ringRoom))));
    const rows = Math.ceil(groups.length / cols);
    const tallest = (Math.max(...groups.map((g) => g.ids.length)) - 1) * rowGap + rowH;
    const cellW = (W - PAD * 2) / cols;
    const cellH = Math.max(labelSpace + tallest + 90, narrow ? 0 : (window.innerHeight * 0.72) / rows);
    H = rows * cellH;

    groups.forEach((g, gi) => {
      const col = gi % cols;
      const row = Math.floor(gi / cols);
      const slackX = Math.max(0, cellW - maxW - 48 - ringRoom);
      const stackH = (g.ids.length - 1) * rowGap + rowH;
      const slackY = Math.max(0, cellH - labelSpace - stackH - 90);
      // Years read left to right, so their columns stay on a fixed grid.
      const x = PAD + ringRoom + col * cellW + (projection === "year" ? 0 : rand(0, slackX));
      const top = row * cellH + labelSpace + rowH / 2 + rand(0, slackY);
      shuffled(g.ids).forEach((id, k) => targets.set(id, { x, y: top + k * rowGap }));
    });
  }

  if (!groups) relax(targets, W, H);

  // Colour fields and names, fitted around where each group ended up.
  const zones = [];
  if (groups) {
    for (const g of groups) {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const id of g.ids) {
        const t = targets.get(id), n = nodes.get(id);
        x0 = Math.min(x0, t.x); x1 = Math.max(x1, t.x + n.w);
        y0 = Math.min(y0, t.y - n.h / 2); y1 = Math.max(y1, t.y + n.h / 2);
      }
      zones.push({ name: g.name, colour: g.colour, x0, y0, x1, y1, year: projection === "year" });
    }
  }
  return { targets, zones, H };
}

// Push overlapping labels apart, a few dozen times, like a tiny optimiser.
function relax(targets, W, H) {
  const ids = [...targets.keys()];
  for (let iter = 0; iter < 120; iter++) {
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const A = targets.get(ids[i]), B = targets.get(ids[j]);
        const na = nodes.get(ids[i]), nb = nodes.get(ids[j]);
        const ox = Math.min(A.x + na.w, B.x + nb.w) - Math.max(A.x, B.x) + 12;
        const oy = Math.min(A.y + na.h / 2, B.y + nb.h / 2) - Math.max(A.y - na.h / 2, B.y - nb.h / 2) + 10;
        if (ox > 0 && oy > 0) {
          if (oy < ox) {
            const s = A.y < B.y ? -1 : 1;
            A.y += (s * oy) / 2; B.y -= (s * oy) / 2;
          } else {
            const s = A.x < B.x ? -1 : 1;
            A.x += (s * ox) / 2; B.x -= (s * ox) / 2;
          }
        }
      }
    }
    for (const id of ids) {
      const t = targets.get(id), n = nodes.get(id);
      t.x = Math.min(Math.max(t.x, PAD), W - n.w - PAD);
      t.y = Math.min(Math.max(t.y, PAD + 40 + n.h / 2), H - PAD - n.h / 2);
    }
  }
}

function place() {
  for (const n of nodes.values()) {
    n.el.style.transform = `translate(${n.x}px, ${n.y - n.h / 2}px)`;
  }
  const dot = 10; // dot radius; the dot sits at the node's left edge
  for (const e of edges) {
    const a = nodes.get(e.a), b = nodes.get(e.b);
    e.line.setAttribute("x1", a.x + dot); e.line.setAttribute("y1", a.y);
    e.line.setAttribute("x2", b.x + dot); e.line.setAttribute("y2", b.y);
  }
}

// Each group is circled by hand: an irregular ellipse, a little crooked,
// different on every visit. Its name is written over the top of the line.
function drawZones(zones) {
  clustersEl.innerHTML = "";
  const W = space.clientWidth;
  const wobble = () => rand(40, 60).toFixed(0);
  for (const z of zones) {
    // An ellipse that contains the group's box needs to be about √2 larger.
    const w = Math.min((z.x1 - z.x0) * 1.3 + 40, W - 8);
    const h = Math.max((z.y1 - z.y0) * 1.35 + 40, 90);
    const cx = Math.min(Math.max((z.x0 + z.x1) / 2, w / 2 + 4), W - w / 2 - 4);
    const cy = (z.y0 + z.y1) / 2;
    const tilt = rand(-4, 4);

    const ring = document.createElement("div");
    ring.className = "cluster-ring";
    ring.style.width = `${w}px`;
    ring.style.height = `${h}px`;
    ring.style.color = `var(--${z.colour})`;
    ring.style.borderRadius = `${wobble()}% ${wobble()}% ${wobble()}% ${wobble()}% / ${wobble()}% ${wobble()}% ${wobble()}% ${wobble()}%`;
    ring.style.transform = `translate(${cx - w / 2}px, ${cy - h / 2}px) rotate(${tilt.toFixed(1)}deg)`;

    const label = document.createElement("div");
    label.className = "cluster-label" + (z.year ? " year" : "");
    label.textContent = z.name;
    label.style.color = `var(--${z.colour}-deep)`;

    clustersEl.append(ring, label);
    const lw = label.offsetWidth, lh = label.offsetHeight;
    const lx = Math.min(Math.max(8, cx - w / 2 + rand(8, Math.max(9, w * 0.3))), W - lw - 8);
    const ly = Math.max(4, cy - h / 2 - lh * 0.55);
    label.style.transform = `translate(${lx}px, ${ly}px) rotate(${(tilt * 0.5).toFixed(1)}deg)`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      ring.classList.add("shown");
      label.classList.add("shown");
    }));
  }
}

let current = "year";
let anim = null;

function arrange(projection, { fromCenter = false } = {}) {
  current = projection;
  space.classList.add("ready");
  const { targets, zones, H } = layout(projection);
  space.style.height = `${H}px`;
  svg.setAttribute("viewBox", `0 0 ${space.clientWidth} ${H}`);
  drawZones(zones);

  const W = space.clientWidth;
  const start = new Map();
  for (const n of nodes.values()) {
    start.set(n.item.id, fromCenter
      ? { x: W / 2 + rand(-8, 8), y: H / 2 + rand(-8, 8) }
      : { x: n.x, y: n.y });
  }

  if (anim) cancelAnimationFrame(anim);
  eraseScribbles();
  const duration = reduceMotion ? 0 : fromCenter ? 1600 : 900;
  const t0 = performance.now();
  const ease = (t) => 1 - Math.pow(1 - t, 4);

  const step = (now) => {
    const t = duration ? Math.min(1, (now - t0) / duration) : 1;
    let i = 0;
    for (const n of nodes.values()) {
      // On first load each dot leaves a little later than the last.
      const lag = fromCenter ? (i++ / nodes.size) * 0.35 : 0;
      const k = ease(Math.min(1, Math.max(0, (t - lag) / (1 - lag))));
      const s = start.get(n.item.id), e = targets.get(n.item.id);
      n.x = s.x + (e.x - s.x) * k;
      n.y = s.y + (e.y - s.y) * k;
    }
    place();
    if (t < 1) anim = requestAnimationFrame(step);
    else { anim = null; scribble(); }
  };
  anim = requestAnimationFrame(step);
}

// Margins -----------------------------------------------------------------
// Pencil scribbles in the empty parts of the page: music, verses, code.
// They go only where nothing else is, and move when the dots move.

const doodleLayer = document.createElement("div");
doodleLayer.className = "doodles";
doodleLayer.setAttribute("aria-hidden", "true");
document.body.prepend(doodleLayer);
const doodleRng = mulberry32(seed * 7 + 3);
const dr = (min, max) => min + doodleRng() * (max - min);
const wob = (v, k = 1.2) => (v + dr(-k, k)).toFixed(1);

function staff(width, bars) {
  // Five lines that don't quite stay straight, some notes, a bar line or two.
  const gap = 7, top = 14, n = bars.length;
  let s = `<svg width="${width}" height="${top * 2 + gap * 4}" viewBox="0 0 ${width} ${top * 2 + gap * 4}">`;
  for (let l = 0; l < 5; l++) {
    const y = top + l * gap;
    s += `<path d="M${wob(2)},${wob(y)} Q${wob(width / 2, 4)},${wob(y, 2)} ${wob(width - 2)},${wob(y)}"/>`;
  }
  const barW = (width - 8) / n;
  bars.forEach((notes, b) => {
    const x0 = 6 + b * barW;
    notes.forEach((p, i) => {
      const x = x0 + 10 + i * ((barW - 16) / notes.length);
      const y = top + gap * 4 - p * (gap / 2);
      s += `<ellipse class="head" cx="${wob(x, 0.6)}" cy="${y}" rx="4.2" ry="3" transform="rotate(-22 ${x} ${y})"/>`;
      s += `<path d="M${x + 3.8},${y - 1} L${wob(x + 4, 0.8)},${y - 24}"/>`;
    });
    if (b < n - 1) s += `<path d="M${wob(x0 + barW, 0.6)},${top} L${wob(x0 + barW, 0.8)},${top + gap * 4}"/>`;
  });
  return s + `</svg>`;
}

const DOODLES = [
  () => `<div class="d-music">${staff(dr(190, 240), [[2, 4, 6], [5, 3, 1, 3]])}<span class="d-tempo">rit.</span></div>`,
  () => `<div class="d-music">${staff(dr(120, 150), [[7, 5], [4]])}</div>`,
  () => `<div class="d-tempo d-big">♩ = 72</div>`,
  () => `<div class="d-verse">Nel / mez / zo / del / cam / min / di / no / stra / vi / ta <b class="d-red">11</b></div>`,
  () => `<div class="d-verse">Solo et pensoso i più deserti campi<br>vo mesurando a passi tardi et lenti</div>`,
  () => `<div class="d-verse">e il naufragar m’è dolce in questo mare</div>`,
  () => `<div class="d-verse d-scheme">ABBA<br>ABBA<br>CDC<br>DCD</div>`,
  () => `<pre class="d-code">def endecasillabo(verso):\n    return len(sillabe(verso)) == 11</pre>`,
  () => `<pre class="d-code">for nota in battuta:\n    suona(nota)</pre>`,
  () => `<pre class="d-code">while not sonetto.finito():\n    riscrivi()  <span class="d-blue"># ancora</span></pre>`,
  () => `<pre class="d-code">model.fit(X, y)</pre>`,
];
// Each visit writes its scribbles once; later arrangements only move them.
const doodleEls = DOODLES.map((make) => {
  const el = document.createElement("div");
  el.className = "doodle";
  el.innerHTML = make();
  el.dataset.tilt = dr(-7, 7).toFixed(1);
  doodleLayer.appendChild(el);
  return el;
});

function scribble() {
  const base = document.body.getBoundingClientRect();
  const W = document.documentElement.clientWidth;
  const H = document.body.scrollHeight;
  const pad = W < 600 ? 14 : 18;
  const taken = [...document.querySelectorAll(
    ".name .word, .role, .lede, .space-title, .node, .cluster-ring, .cluster-label, .contact"
  )].map((el) => {
    const r = el.getBoundingClientRect();
    return { x0: r.left - base.left - pad, y0: r.top - base.top - pad, x1: r.right - base.left + pad, y1: r.bottom - base.top + pad };
  });
  const hits = (a) => taken.some((b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0);

  for (const el of shuffledWith(doodleEls, doodleRng)) {
    el.style.transform = "none";
    const w = el.offsetWidth, h = el.offsetHeight;
    const a = (parseFloat(el.dataset.tilt) * Math.PI) / 180;
    const bw = w * Math.abs(Math.cos(a)) + h * Math.abs(Math.sin(a));
    const bh = w * Math.abs(Math.sin(a)) + h * Math.abs(Math.cos(a));
    let spot = null;
    for (let tries = 0; tries < 80 && !spot && bw < W - 8; tries++) {
      const cx = dr(bw / 2 + 4, W - bw / 2 - 4), cy = dr(bh / 2 + 4, H - bh / 2 - 4);
      const box = { x0: cx - bw / 2, y0: cy - bh / 2, x1: cx + bw / 2, y1: cy + bh / 2 };
      if (!hits(box)) spot = { cx, cy, box };
    }
    if (!spot) { el.classList.remove("shown"); continue; }
    taken.push({ x0: spot.box.x0 - 24, y0: spot.box.y0 - 24, x1: spot.box.x1 + 24, y1: spot.box.y1 + 24 });
    el.style.left = `${spot.cx - w / 2}px`;
    el.style.top = `${spot.cy - h / 2}px`;
    el.style.transform = `rotate(${el.dataset.tilt}deg)`;
    el.classList.add("shown");
  }
}
// A late web font changes the size of labels: find new spots once it lands.
if (document.fonts) {
  let fontTimer;
  document.fonts.addEventListener("loadingdone", () => {
    clearTimeout(fontTimer);
    fontTimer = setTimeout(() => { if (!anim && space.classList.contains("ready")) scribble(); }, 100);
  });
}
const eraseScribbles = () => doodleEls.forEach((el) => el.classList.remove("shown"));

function shuffledWith(arr, r) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

document.querySelectorAll(".projections button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".projections button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    arrange(btn.dataset.projection);
  });
});

let resizeTimer;
let lastWidth = window.innerWidth;
window.addEventListener("resize", () => {
  if (window.innerWidth === lastWidth) return; // ignore mobile toolbar height changes
  lastWidth = window.innerWidth;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => arrange(current), 150);
});

// Detail ------------------------------------------------------------------

const dialog = document.getElementById("detail");
const mediaEl = document.getElementById("detail-media");
let returnFocus = null;

// SoundCloud's visual player, tinted with the page's accent.
const soundcloudPlayer = (path) =>
  "https://w.soundcloud.com/player/?url=" +
  encodeURIComponent(`https://api.soundcloud.com/${path}`) +
  "&visual=true&show_artwork=true&color=%23c8243b&hide_related=true&show_comments=false&show_reposts=false";

function mediaFigure(m) {
  const fig = document.createElement("figure");
  fig.className = "media";
  const frame = document.createElement("div");
  frame.className = "media-frame" + (m.type === "pdf" ? " pdf" : m.type === "soundcloud" ? " audio" : "");

  // The SoundCloud player loads straight away: it has its own play button.
  if (m.type === "soundcloud") {
    const iframe = document.createElement("iframe");
    iframe.src = soundcloudPlayer(m.path);
    iframe.title = m.label;
    iframe.allow = "autoplay; encrypted-media";
    iframe.loading = "lazy";
    frame.appendChild(iframe);
    const cap = document.createElement("figcaption");
    cap.innerHTML = `${m.label}. <a href="${m.href}" target="_blank" rel="noopener">Open it on SoundCloud</a>`;
    fig.append(frame, cap);
    return fig;
  }

  // Show the thumbnail first; load the Drive player only when asked.
  const start = document.createElement("button");
  start.type = "button";
  start.className = "media-start";
  start.innerHTML = `<img src="${driveThumb(m.id, 960)}" alt=""><span>${m.type === "video" ? "Play the video" : "Preview the PDF"}</span>`;
  start.setAttribute("aria-label", `${m.type === "video" ? "Play" : "Preview"}: ${m.label}`);
  start.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.src = drivePreview(m.id);
    iframe.title = m.label;
    iframe.allow = "autoplay; fullscreen";
    iframe.allowFullscreen = true;
    start.replaceWith(iframe);
    iframe.focus();
  });
  frame.appendChild(start);

  const cap = document.createElement("figcaption");
  cap.innerHTML = `${m.label}. <a href="${driveView(m.id)}" target="_blank" rel="noopener">Open it on Google Drive</a>`;
  fig.append(frame, cap);
  return fig;
}

function openDetail(id, opener) {
  const item = nodes.get(id).item;
  returnFocus = opener;
  paint(dialog, kindKey(item));
  document.getElementById("detail-meta").textContent = `${item.year}. ${item.madeFor}.`;
  document.getElementById("detail-title").textContent = item.title;
  document.getElementById("detail-subtitle").textContent = item.subtitle;

  mediaEl.innerHTML = "";
  for (const m of item.media) mediaEl.appendChild(mediaFigure(m));

  const body = document.getElementById("detail-body");
  body.innerHTML = "";
  for (const p of item.body) {
    const el = document.createElement("p");
    el.textContent = p;
    body.appendChild(el);
  }

  const tools = document.getElementById("detail-tools");
  tools.innerHTML = "";
  for (const t of item.tools) {
    const li = document.createElement("li");
    li.textContent = t;
    tools.appendChild(li);
  }

  const links = document.getElementById("detail-links");
  links.innerHTML = "";
  for (const l of item.links) {
    const a = document.createElement("a");
    a.href = l.href; a.textContent = l.label; a.target = "_blank"; a.rel = "noopener";
    links.appendChild(a);
  }

  dialog.showModal();
  dialog.scrollTop = 0;
  document.getElementById("detail-close").focus();
}

document.getElementById("detail-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => {
  mediaEl.innerHTML = ""; // stops any playing video
  if (returnFocus) returnFocus.focus();
});

// Go ----------------------------------------------------------------------

const begin = () => arrange(current, { fromCenter: true });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(begin);
else window.addEventListener("load", begin);
