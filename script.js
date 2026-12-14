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
    media: [{
      type: "image",
      src: "media/atlante.png",
      alt: "The atlas home page: a coloured shape for each magazine at the top, and below it cards for the magazines, most recent first.",
      label: "The home page",
      href: "https://haimirich99.github.io/atlante-riviste/",
      action: "Open the atlas",
    }],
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
    short: "for Il Nemico and Pangea",
    year: "Ongoing",
    kind: "Text",
    audience: "Anyone reading",
    madeFor: "Outside work",
    subtitle: "Pieces I have written for the magazines Il Nemico and Pangea.",
    body: ["Writing of a different kind, collected in each magazine’s archive."],
    tools: ["After hours", "Writing"],
    links: [
      { label: "Read my articles in Il Nemico", href: "https://ilnemico.it/search?q=haimi+rich&options%5Bprefix%5D=last&type=article" },
      { label: "Read my articles in Pangea", href: "https://www.pangea.news/tag/enrico-santoro/" },
    ],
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
    ring.style.color = `var(--${z.colour === "text" ? "text-c" : z.colour})`;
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
    else { anim = null; if (scribbledAt !== document.documentElement.clientWidth) scribble(); }
  };
  anim = requestAnimationFrame(step);
}

// Margins -----------------------------------------------------------------
// The back pages of the exercise book: lines copied out, chords, sums,
// code, drawn over one another. Each visit writes its own from the seed.
// The text in front keeps a halo of paper so it stays readable.

const doodleLayer = document.createElement("div");
doodleLayer.className = "doodles";
doodleLayer.setAttribute("aria-hidden", "true");
document.body.prepend(doodleLayer);
const doodleRng = mulberry32(seed * 7 + 3);
const dr = (min, max) => min + doodleRng() * (max - min);
const pick = (arr) => arr[Math.floor(doodleRng() * arr.length)];
const P = (n) => n.toFixed(1);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Copied out by hand. Markup, one word at a time: ~struck~, #scribbled out#,
// _underlined_, {circled}, [first>second] for a correction written above.
const QUOTES = [
  ["Je est un autre.", "Rimbaud"],
  ["I is an other.", ""],
  ["J’ai tendu des cordes de clocher à clocher ;\ndes guirlandes de fenêtre à fenêtre ;\ndes chaînes d’or d’étoile à étoile,\net je danse.", "R., Illuminations"],
  ["Elle est retrouvée.\nQuoi ? — L’Éternité.\nC’est la mer allée\navec le soleil.", "Rimbaud"],
  ["{A} noir, {E} blanc, {I} rouge, {U} vert, {O} bleu : voyelles", ""],
  ["Il faut être _absolument_ moderne.", ""],
  ["Wer, wenn ich schriee, hörte mich denn\naus der Engel Ordnungen?", "Rilke, Duineser Elegien"],
  ["Du mußt dein Leben ändern.\ndevi [cambiare>mutare] la tua vita", "Rilke"],
  ["Herr: es ist Zeit. Der Sommer war sehr groß.", ""],
  ["Denn das Schöne ist nichts\nals des Schrecklichen Anfang", "R. M. R."],
  ["live the _questions_ now", "Rilke"],
  ["El universo (que otros llaman la Biblioteca)", "Borges"],
  ["El tiempo es la sustancia de que estoy hecho.\nEl tiempo es un río que me arrebata,\npero yo soy el río", "Borges"],
  ["yo, que me figuraba el Paraíso\nbajo la especie de una biblioteca", "J. L. B."],
  ["time forks perpetually\ntoward innumerable #futures# futures", "Borges"],
  ["_Carry_ _the_ _fire._", ""],
  ["You never know what worse luck\nyour bad luck has saved you from.", "McCarthy"],
  ["Whatever exists without my knowledge\nexists without my consent.", "the judge, Blood Meridian"],
  ["the cold relentless circling\nof the intestate earth", "C. McC., The Road"],
  ["Fabbricare fabbricare fabbricare\nPreferisco il rumore del mare", "Campana"],
  ["Fresche le mie parole ne la sera\nti sien come il fruscìo che fan le foglie", "Dino Campana"],
  ["La sera fumosa d’estate\ndall’alta invetriata mesce chiarori nell’ombra", "Canti Orfici"],
  ["Io vidi dal ponte della nave\ni colli di Spagna [sparire>svanire]", "Campana"],
];

const CODE = [
  "voyelles = {\"A\": \"noir\", \"E\": \"blanc\",\n            \"I\": \"rouge\", \"U\": \"vert\", \"O\": \"bleu\"}",
  "def je():\n    return autre()",
  "while road:\n    carry(fire)",
  "for libro in biblioteca:   # 410 pagine\n    if libro.ha_senso():\n        break",
  "for _ in range(3):\n    fabbricare()\n# preferisco il rumore del mare",
  "loss.backward()\noptimizer.step()",
  "git commit -m \"wip, non toccare\"",
  "attn = softmax(Q @ K.T / sqrt(d)) @ V",
  "theta -= lr * grad(L)",
];

const NOTES = ["rileggere", "?!", "no.", "→ tradurre", "ancora", "p. 410", "!!", "sì", "(dopo)", "Am7  Dm9  ~G7~ G13  Cmaj7", "| Em | C | G | D/F# |", "rit.", "rubato", "x 4", "1854 – 1891", "Montevideo?"];

function handWord(w) {
  let m;
  const jit = `style="transform:translateY(${P(dr(-1.2, 1.2))}px) rotate(${P(dr(-2, 2))}deg)"`;
  if ((m = w.match(/^\[(.+)>(.+)\]$/))) return `<span class="w fix" ${jit}><span class="x">${esc(m[1])}</span><span class="ins">${esc(m[2])}</span></span>`;
  if ((m = w.match(/^~(.+)~$/))) return `<span class="w x" ${jit}>${esc(m[1])}</span>`;
  if ((m = w.match(/^#(.+)#$/))) return `<span class="w xx" ${jit}>${esc(m[1])}</span>`;
  if ((m = w.match(/^_(.+)_$/))) return `<span class="w u" ${jit}>${esc(m[1])}</span>`;
  if ((m = w.match(/^\{(.+)\}$/))) return `<span class="w o" ${jit}>${esc(m[1])}</span>`;
  return `<span class="w" ${jit}>${esc(w)}</span>`;
}
// Lines that drift: each one starts a little off and leans its own way.
const handLines = (text, markup = true) => text.split("\n").map((line) => {
  const indent = line.match(/^ */)[0].length;
  const words = line.trim().split(/ +/).map((w) => (markup ? handWord(w) : `<span class="w">${esc(w)}</span>`));
  return `<span class="hl" style="padding-left:${indent * 0.45}em;transform:translateX(${P(dr(-3, 5))}px) rotate(${P(dr(-1.2, 1.2))}deg)">${words.join(" ")}</span>`;
}).join("");

// Pencil lines: every point a little off, and often gone over twice.
function wobbly(pts, k) {
  const q = pts.map(([x, y]) => [x + dr(-k, k), y + dr(-k, k)]);
  let d = `M${P(q[0][0])},${P(q[0][1])}`;
  for (let i = 1; i < q.length; i++) {
    const [x0, y0] = q[i - 1], [x1, y1] = q[i];
    d += ` Q${P((x0 + x1) / 2 + dr(-k, k))},${P((y0 + y1) / 2 + dr(-k, k))} ${P(x1)},${P(y1)}`;
  }
  return d;
}
const pen = (pts, { k = 0.9, w = 1.1, again = 0.55, cls = "" } = {}) =>
  `<path class="${cls}" d="${wobbly(pts, k)}" stroke-width="${w}"/>` +
  (doodleRng() < again ? `<path class="again ${cls}" d="${wobbly(pts, k * 1.8)}" stroke-width="${P(w * 0.7)}"/>` : "");
const svgBox = (w, h, body) => `<svg width="${P(w)}" height="${P(h)}" viewBox="0 0 ${P(w)} ${P(h)}">${body}</svg>`;
const label = (x, y, t, size = 15, rot = 0) => `<text x="${P(x)}" y="${P(y)}" font-size="${size}" transform="rotate(${P(rot)} ${P(x)} ${P(y)})">${esc(t)}</text>`;

function staffSketch() {
  const g = 8, top = 22, w = dr(190, 320), h = top + 4 * g + 34;
  let b = "";
  for (let l = 0; l < 5; l++) b += pen([[2, top + l * g + dr(-1, 1)], [w * 0.5, top + l * g + dr(-1.5, 1.5)], [w - 2, top + l * g + dr(-2.5, 2.5)]], { k: 0.7, w: 0.9, again: 0.25 });
  // A treble clef in one go, not quite closed.
  b += `<path d="M16,${top + 26} c-4,0 -5,-5 -1,-6 c5,-1 8,4 5,8 c-4,5 -13,2 -13,-6 c0,-9 10,-13 13,-20 c2,-5 1,-11 -2,-11 c-3,0 -4,6 -3,12 l4,34 c1,5 -6,6 -7,1" stroke-width="1.3"/>`;
  if (doodleRng() < 0.5) b += label(30, top + 14, pick(["3", "6", "5"]), 15) + label(30, top + 30, pick(["4", "8"]), 15);
  let x = 46;
  const heads = [];
  while (x < w - 16) {
    const p = Math.floor(dr(0, 10)), y = top + 4 * g - (p * g) / 2 + 2;
    if (doodleRng() < 0.18) b += label(x - 9, y + 4, pick(["♯", "♭", "♮"]), 13);
    const open = doodleRng() < 0.3;
    b += `<ellipse class="${open ? "" : "fill"}" cx="${P(x)}" cy="${P(y)}" rx="4.4" ry="3.1" stroke-width="1.2" transform="rotate(-24 ${P(x)} ${P(y)})"/>`;
    const up = p < 5;
    b += pen([[x + (up ? 4 : -4), y], [x + (up ? 4 : -4), y + (up ? -24 : 24)]], { k: 0.5, w: 1, again: 0.2 });
    heads.push([x, y]);
    x += dr(14, 30);
    if (doodleRng() < 0.2 && x < w - 30) { b += pen([[x - 6, top - 1], [x - 6, top + 4 * g + 1]], { k: 0.6, again: 0.3 }); x += 8; }
  }
  if (heads.length > 3 && doodleRng() < 0.7) {
    const a = heads[1], c = heads[Math.min(heads.length - 1, 4)];
    b += `<path d="M${P(a[0])},${P(top - 8)} Q${P((a[0] + c[0]) / 2)},${P(top - 22)} ${P(c[0])},${P(top - 8)}" stroke-width="0.9"/>`;
  }
  if (doodleRng() < 0.6) b += label(w * dr(0.4, 0.7), top + 4 * g + 28, pick(["rit.", "rubato", "dolce", "p", "cresc.", "x 2"]), 16, dr(-4, 4));
  return svgBox(w, h, b);
}

function chordBox() {
  const [name, shape] = pick([["Am7", "x02010"], ["Em7", "022030"], ["Cmaj7", "x32000"], ["Dm7", "xx0211"], ["Fmaj7", "xx3210"], ["G", "320003"]]);
  const s = 9, f = 12, x0 = 8, y0 = 30, w = x0 * 2 + s * 5, h = y0 + f * 4 + 8;
  let b = label(x0 + 2, 15, name, 18, dr(-5, 5));
  b += pen([[x0, y0], [x0 + s * 5, y0]], { w: 2, again: 0.6 });
  for (let i = 0; i < 6; i++) b += pen([[x0 + i * s, y0], [x0 + i * s, y0 + f * 4]], { k: 0.5, w: 0.8, again: 0.15 });
  for (let i = 1; i <= 4; i++) b += pen([[x0, y0 + i * f], [x0 + s * 5, y0 + i * f]], { k: 0.5, w: 0.8, again: 0.15 });
  [...shape].forEach((c, i) => {
    const x = x0 + i * s;
    if (c === "x") b += label(x - 3, y0 - 4, "x", 11);
    else if (c === "0") b += `<circle cx="${x}" cy="${y0 - 7}" r="2.6" stroke-width="0.9"/>`;
    else b += `<circle class="fill" cx="${P(x + dr(-0.6, 0.6))}" cy="${P(y0 + (+c - 0.5) * f)}" r="3.4"/>`;
  });
  return svgBox(w, h, b);
}

function netSketch() {
  const layers = pick([[3, 5, 4, 2], [4, 6, 3], [2, 4, 4, 1], [3, 4, 3]]);
  const gx = dr(34, 46), gy = 18, w = gx * (layers.length - 1) + 24, h = gy * (Math.max(...layers) - 1) + 24;
  const pos = layers.map((n, l) => Array.from({ length: n }, (_, i) => [12 + l * gx, h / 2 + (i - (n - 1) / 2) * gy]));
  let b = "";
  for (let l = 0; l < pos.length - 1; l++) for (const a of pos[l]) for (const c of pos[l + 1]) b += `<path class="thin" d="M${P(a[0])},${P(a[1])} L${P(c[0] + dr(-1, 1))},${P(c[1] + dr(-1, 1))}" stroke-width="0.5"/>`;
  for (const col of pos) for (const [x, y] of col) b += `<circle cx="${P(x)}" cy="${P(y)}" r="${P(dr(4.5, 6))}" stroke-width="1.1" style="fill:var(--paper)"/>`;
  return svgBox(w, h, b);
}

function lossSketch() {
  const w = 170, h = 110;
  let b = pen([[18, 6], [18, 90], [164, 90]], { w: 1.1, again: 0.7 });
  const train = [], val = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14, x = 24 + t * 132;
    train.push([x, 86 - 62 * (1 - Math.exp(-t * 4)) + dr(-2, 2)]);
    val.push([x, 86 - 54 * (1 - Math.exp(-t * 4)) + (t > 0.55 ? (t - 0.55) * 70 : 0) + dr(-2, 2)]);
  }
  b += pen(train, { k: 0.6, w: 1.1 }) + pen(val, { k: 0.6, w: 1, cls: "dash", again: 0 });
  b += label(2, 40, "loss", 13, -90) + label(120, 106, "epoch", 13);
  b += pen([[110, 20], [128, 38], [124, 30], [128, 38], [120, 36]], { k: 0.4, w: 0.9, again: 0 }) + label(84, 16, "stop?", 15, -6);
  return svgBox(w, h, b);
}

function cubeSketch() {
  const s = dr(34, 56), o = s * 0.42, w = s + o + 8, h = s + o + 8;
  const f = [[4, o + 4], [4 + s, o + 4], [4 + s, o + 4 + s], [4, o + 4 + s], [4, o + 4]];
  const k = f.map(([x, y]) => [x + o, y - o]);
  let b = pen(f, { k: 0.8, again: 0.8 }) + pen(k, { k: 0.8, again: 0.6 });
  for (let i = 0; i < 4; i++) b += pen([f[i], k[i]], { k: 0.6, again: 0.4 });
  for (let i = 1; i < 9; i++) b += `<path class="thin" d="M${P(4 + s + i * o / 9)},${P(o + 4 - i * o / 9)} l0,${P(s * dr(0.85, 1))}" stroke-width="0.6"/>`;
  return svgBox(w, h, b);
}

function spiralSketch() {
  const turns = dr(3, 6), r = dr(22, 42), pts = [];
  for (let a = 0; a < turns * Math.PI * 2; a += 0.35) {
    const rr = (a / (turns * Math.PI * 2)) * r;
    pts.push([r + 4 + rr * Math.cos(a), r + 4 + rr * Math.sin(a)]);
  }
  return svgBox(r * 2 + 8, r * 2 + 8, pen(pts, { k: 0.7, w: 1, again: 0.3 }));
}

function hatchSketch() {
  const w = dr(50, 120), h = dr(24, 60), n = Math.round(w / 4);
  let b = "";
  for (let i = 0; i < n; i++) {
    const x = (i / n) * (w + h) - h;
    b += `<path d="M${P(x + dr(-1, 1))},${P(h - dr(0, 4))} L${P(x + h + dr(-2, 2))},${P(dr(0, 4))}" stroke-width="${P(dr(0.5, 1))}"/>`;
  }
  return svgBox(w, h, b);
}

function arrowSketch() {
  const w = dr(60, 140), h = dr(20, 50), up = doodleRng() < 0.5;
  const y0 = up ? h - 6 : 6, y1 = up ? 8 : h - 8;
  const mid = [w / 2, up ? -h * 0.2 : h * 1.2];
  let b = `<path d="M6,${P(y0)} Q${P(mid[0])},${P(mid[1])} ${P(w - 8)},${P(y1)}" stroke-width="1.1"/>`;
  b += pen([[w - 18, y1 - 6], [w - 8, y1], [w - 18, y1 + 6]], { k: 0.5, again: 0.5 });
  return svgBox(w, h, b);
}

function starSketch() {
  const r = dr(6, 12);
  let b = "";
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI) / 3 + dr(-0.2, 0.2);
    b += pen([[r + 2 - r * Math.cos(a), r + 2 - r * Math.sin(a)], [r + 2 + r * Math.cos(a), r + 2 + r * Math.sin(a)]], { k: 0.4, again: 0.4 });
  }
  return svgBox(r * 2 + 4, r * 2 + 4, b);
}

function coffeeRing() {
  const r = dr(48, 70), c = r + 10, gap = dr(0, Math.PI * 2);
  return svgBox(c * 2, c * 2,
    `<circle cx="${P(c)}" cy="${P(c)}" r="${P(r)}" stroke-width="${P(dr(3, 6))}" stroke-dasharray="${P(r * 4.6)} ${P(r * 1.6)}" transform="rotate(${P((gap * 180) / Math.PI)} ${P(c)} ${P(c)})"/>` +
    `<circle cx="${P(c + 3)}" cy="${P(c + 2)}" r="${P(r - 3)}" stroke-width="1" opacity="0.6"/>`);
}

// What a page can hold. Every quote once; the rest drawn at random.
function makeDoodles() {
  const out = [];
  // Red pencil only for the odd note to self; ballpoint for some lines.
  const text = (html, { faint = false, font = pick(["f1", "f1", "f2", "f3"]), red = false } = {}) => {
    const size = faint ? dr(2.2, 3.4) : dr(1.05, 1.8);
    const ink = red && doodleRng() < 0.4 ? "red" : doodleRng() < 0.2 ? "ink" : "";
    const tone = (faint ? dr(0.1, 0.15) : dr(0.24, 0.46)) * (ink ? 0.8 : 1);
    out.push({ html, cls: `t ${font} ${ink}${faint ? " faint" : ""}`, size, tone });
  };
  for (const [q, by] of QUOTES) {
    text(handLines(q) + (by ? `<span class="by">${esc(by)}</span>` : ""), { faint: doodleRng() < 0.22, font: pick(["f1", "f2", "f3"]) });
  }
  for (const c of CODE) text(handLines(c, false), { font: pick(["f1", "f2"]) });
  for (let i = 0; i < 7; i++) text(handLines(pick(NOTES)), { red: true });
  const sketches = [staffSketch, staffSketch, staffSketch, chordBox, chordBox, netSketch, lossSketch, cubeSketch, spiralSketch, spiralSketch,
    hatchSketch, hatchSketch, arrowSketch, arrowSketch, arrowSketch, starSketch, starSketch, starSketch];
  for (const make of sketches) out.push({ html: make(), cls: `s ${doodleRng() < 0.2 ? "ink" : ""}`, size: dr(0.8, 1.35), tone: dr(0.3, 0.55) });
  if (doodleRng() < 0.7) out.push({ html: coffeeRing(), cls: "s coffee", size: 1, tone: dr(0.1, 0.16) });
  return shuffledWith(out, doodleRng);
}

const doodleEls = makeDoodles().map((d) => {
  const el = document.createElement("div");
  el.className = `doodle ${d.cls}`;
  el.innerHTML = d.html;
  el.style.setProperty("--o", P(d.tone));
  if (d.cls.startsWith("t")) el.style.fontSize = `${P(d.size)}rem`;
  else el.style.setProperty("--k", P(d.size));
  el.dataset.tilt = P(d.cls.includes("faint") ? dr(-10, 10) : dr(-14, 14));
  doodleLayer.appendChild(el);
  return el;
});

// Foreground text the scribbles should mostly stay out from under.
const KEEP_CLEAR = ".name .word, .role, .lede, .space-title, .node .label, .cluster-label, .contact h2, .contact .email, .elsewhere li";
let scribbledAt = 0;

function scribble() {
  const base = document.body.getBoundingClientRect();
  const W = document.documentElement.clientWidth;
  const H = document.body.scrollHeight;
  scribbledAt = W;
  const clear = [...document.querySelectorAll(KEEP_CLEAR)].map((el) => {
    const r = el.getBoundingClientRect();
    return { x0: r.left - base.left - 6, y0: r.top - base.top - 4, x1: r.right - base.left + 6, y1: r.bottom - base.top + 4 };
  });
  const placed = [];
  const cover = (a, list) => {
    const area = (a.x1 - a.x0) * (a.y1 - a.y0);
    let s = 0;
    for (const b of list) {
      const w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
      if (w > 0 && h > 0) s += (w * h) / area;
    }
    return s;
  };
  const budget = Math.round(Math.min(doodleEls.length, Math.max(12, (W * H) / (W < 600 ? 56000 : 46000))));

  doodleEls.forEach((el, i) => {
    if (i >= budget) { el.classList.remove("shown"); el.hidden = true; return; }
    el.hidden = false;
    el.style.transform = "none";
    const k = parseFloat(el.style.getPropertyValue("--k")) || 1;
    const ow = el.offsetWidth, oh = el.offsetHeight, w = ow * k, h = oh * k;
    const a = (parseFloat(el.dataset.tilt) * Math.PI) / 180;
    const bw = w * Math.abs(Math.cos(a)) + h * Math.abs(Math.sin(a));
    const bh = w * Math.abs(Math.sin(a)) + h * Math.abs(Math.cos(a));
    const faint = el.classList.contains("faint") || el.classList.contains("coffee");
    let best = null;
    for (let t = 0; t < 30; t++) {
      // Free to run off the edge of the page, like the real thing.
      const cx = dr(-bw * 0.1, W + bw * 0.1), cy = dr(bh / 2, H - bh / 2);
      const box = { x0: cx - bw / 2, y0: cy - bh / 2, x1: cx + bw / 2, y1: cy + bh / 2 };
      const c = cover(box, clear);
      const score = c * 10 + cover(box, placed) * 0.5 + doodleRng() * 0.1;
      if (!best || score < best.score) best = { score, c, cx, cy, box };
    }
    if (best.c > (faint ? 0.45 : 0.12)) { el.classList.remove("shown"); return; }
    placed.push(best.box);
    el.style.transform = `translate(${P(best.cx - ow / 2)}px, ${P(best.cy - oh / 2)}px) rotate(${el.dataset.tilt}deg) scale(${k})`;
    el.classList.add("shown");
  });
}

// A late web font changes the size of the text: write it again once it lands.
if (document.fonts) {
  let fontTimer;
  document.fonts.addEventListener("loadingdone", () => {
    clearTimeout(fontTimer);
    fontTimer = setTimeout(() => { if (!anim && space.classList.contains("ready")) scribble(); }, 100);
  });
}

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

  // A still picture, linked to the thing it shows.
  if (m.type === "image") {
    frame.classList.add("still");
    frame.innerHTML = `<a href="${m.href}" target="_blank" rel="noopener"><img src="${m.src}" alt="${m.alt}" loading="lazy"></a>`;
    const cap = document.createElement("figcaption");
    cap.innerHTML = `${m.label}. <a href="${m.href}" target="_blank" rel="noopener">${m.action}</a>`;
    fig.append(frame, cap);
    return fig;
  }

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
const HANDS = ["Reenie Beanie", "Zeyada", "Homemade Apple"];
if (document.fonts && document.fonts.ready) {
  Promise.all([document.fonts.ready, ...HANDS.map((f) => document.fonts.load(`1rem "${f}"`))]).catch(() => {}).then(begin);
}
else window.addEventListener("load", begin);
