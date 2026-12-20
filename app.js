/* ==========================================================================
   Meridian — Editorial Data & Client-Side Interactions
   Zero external dependencies. Local-only bookmark storage.
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "meridian_saved_stories_v1";

  const TOPICS = [
    "All",
    "Global Affairs",
    "Investigations",
    "Tech & Privacy",
    "Culture",
    "Explainers",
  ];

  /* ------------------------------------------------------------------------
     Bespoke Editorial SVG Artwork (print-inspired geometric compositions)
     ------------------------------------------------------------------------ */
  function getArtworkSVG(kind, label) {
    const safeLabel = escapeHtml(label || "Editorial illustration");
    const common = `class="editorial-svg" viewBox="0 0 640 360" role="img" aria-label="${safeLabel}"`;

    switch (kind) {
      case "cables":
        return `
        <svg ${common} xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="360" fill="#17171a"/>
          <g stroke="rgba(236,234,228,0.06)" stroke-width="1">
            <line x1="0" y1="60" x2="640" y2="60"/><line x1="0" y1="120" x2="640" y2="120"/>
            <line x1="0" y1="180" x2="640" y2="180"/><line x1="0" y1="240" x2="640" y2="240"/>
            <line x1="0" y1="300" x2="640" y2="300"/>
            <line x1="128" y1="0" x2="128" y2="360"/><line x1="256" y1="0" x2="256" y2="360"/>
            <line x1="384" y1="0" x2="384" y2="360"/><line x1="512" y1="0" x2="512" y2="360"/>
          </g>
          <path d="M-20 265 C140 245, 195 140, 320 185 C445 230, 505 110, 660 120" fill="none" stroke="#eceae4" stroke-opacity="0.22" stroke-width="1.5"/>
          <path d="M-20 230 C130 165, 210 265, 340 165 C460 72, 535 200, 660 165" fill="none" stroke="#d99148" stroke-width="2.2" stroke-dasharray="6 5"/>
          <path d="M-20 190 C110 295, 250 110, 360 215 C450 300, 540 155, 660 95" fill="none" stroke="#e05a3a" stroke-width="3.5"/>
          <circle cx="192" cy="186" r="34" fill="#121214" stroke="#e05a3a" stroke-width="2"/>
          <circle cx="192" cy="186" r="14" fill="#e05a3a" fill-opacity="0.25"/>
          <circle cx="192" cy="186" r="5" fill="#f6f4ef"/>
          <circle cx="340" cy="165" r="9" fill="#d99148"/>
          <circle cx="486" cy="168" r="24" fill="none" stroke="#eceae4" stroke-opacity="0.45" stroke-width="1.5"/>
          <circle cx="486" cy="168" r="6" fill="#eceae4"/>
          <path d="M320 40 L320 320" stroke="rgba(236,234,228,0.12)" stroke-width="1"/>
          <text x="28" y="34" fill="#aba69c" font-family="ui-monospace,monospace" font-size="11" letter-spacing="2">SUBSEA TRANSIT · 58.4°N 14.2°E</text>
          <text x="28" y="336" fill="#e05a3a" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.5">FIG. 01 — FIBER CORRIDOR AUDIT</text>
        </svg>`;

      case "archive":
        return `
        <svg ${common} xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="360" fill="#161619"/>
          <rect x="64" y="48" width="160" height="264" fill="#201f24" stroke="rgba(236,234,228,0.15)"/>
          <rect x="240" y="76" width="160" height="236" fill="#1b1a1f" stroke="rgba(236,234,228,0.15)"/>
          <rect x="416" y="48" width="160" height="264" fill="#222026" stroke="rgba(236,234,228,0.18)"/>
          <g fill="#e05a3a" opacity="0.88">
            <rect x="84" y="78" width="120" height="10"/>
            <rect x="260" y="106" width="84" height="10"/>
            <rect x="436" y="218" width="120" height="10"/>
          </g>
          <g fill="#eceae4" opacity="0.22">
            <rect x="84" y="106" width="112" height="5"/>
            <rect x="84" y="122" width="90" height="5"/>
            <rect x="84" y="150" width="120" height="5"/>
            <rect x="84" y="166" width="102" height="5"/>
            <rect x="260" y="136" width="120" height="5"/>
            <rect x="260" y="152" width="96" height="5"/>
            <rect x="436" y="82" width="120" height="5"/>
            <rect x="436" y="98" width="88" height="5"/>
            <rect x="436" y="114" width="110" height="5"/>
          </g>
          <rect x="84" y="214" width="120" height="64" fill="#d99148" opacity="0.18" stroke="#d99148"/>
          <circle cx="320" cy="238" r="36" fill="none" stroke="#d99148" stroke-width="2.2"/>
          <path d="M294 238 L346 238 M320 212 L320 264" stroke="#d99148" stroke-width="1.4" opacity="0.7"/>
          <rect x="436" y="246" width="120" height="36" fill="#eceae4" opacity="0.08"/>
          <text x="64" y="336" fill="#aba69c" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.5">DECENTRALIZED MIRRORS · LEDGER 04</text>
        </svg>`;

      case "grid":
        return `
        <svg ${common} xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="360" fill="#18171b"/>
          <circle cx="320" cy="180" r="128" fill="none" stroke="rgba(236,234,228,0.12)" stroke-width="1.2"/>
          <circle cx="320" cy="180" r="88" fill="none" stroke="#d99148" stroke-opacity="0.55" stroke-width="1.8" stroke-dasharray="10 8"/>
          <circle cx="320" cy="180" r="46" fill="#e05a3a" fill-opacity="0.16" stroke="#e05a3a" stroke-width="2.2"/>
          <polygon points="320,66 344,180 320,294 296,180" fill="#eceae4" fill-opacity="0.88"/>
          <polygon points="320,66 344,180 320,180" fill="#e05a3a"/>
          <line x1="90" y1="180" x2="550" y2="180" stroke="rgba(236,234,228,0.22)" stroke-width="1"/>
          <circle cx="192" cy="180" r="6" fill="#d99148"/>
          <circle cx="448" cy="180" r="6" fill="#7fa08b"/>
          <text x="32" y="36" fill="#aba69c" font-family="ui-monospace,monospace" font-size="11" letter-spacing="2">ENERGY INTERCONNECTS · WINTER</text>
        </svg>`;

      case "radio":
        return `
        <svg ${common} xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="360" fill="#17161a"/>
          <g fill="none" stroke-linecap="round">
            <path d="M210 260 A130 130 0 0 1 430 260" stroke="#e05a3a" stroke-width="2.5" opacity="0.9"/>
            <path d="M162 276 A180 180 0 0 1 478 276" stroke="#d99148" stroke-width="2" opacity="0.65"/>
            <path d="M112 292 A234 234 0 0 1 528 292" stroke="#eceae4" stroke-width="1.2" opacity="0.28"/>
            <path d="M64 306 A286 286 0 0 1 576 306" stroke="#eceae4" stroke-width="1" opacity="0.14"/>
          </g>
          <polygon points="320,145 276,315 364,315" fill="none" stroke="#eceae4" stroke-width="2.2"/>
          <line x1="296" y1="230" x2="344" y2="230" stroke="#eceae4" stroke-width="1.6"/>
          <line x1="286" y1="274" x2="354" y2="274" stroke="#eceae4" stroke-width="1.6"/>
          <circle cx="320" cy="142" r="9" fill="#e05a3a"/>
          <text x="32" y="336" fill="#d99148" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6">SHORTWAVE BAND · 9.480 MHz</text>
        </svg>`;

      case "press":
        return `
        <svg ${common} xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="360" fill="#19181c"/>
          <rect x="86" y="64" width="468" height="232" rx="4" fill="#121214" stroke="rgba(236,234,228,0.2)"/>
          <rect x="114" y="92" width="176" height="176" fill="#e05a3a" opacity="0.9"/>
          <circle cx="202" cy="180" r="56" fill="#121214"/>
          <circle cx="202" cy="180" r="22" fill="#eceae4"/>
          <g fill="#eceae4">
            <rect x="318" y="96" width="196" height="14" opacity="0.88"/>
            <rect x="318" y="122" width="150" height="14" opacity="0.88"/>
            <rect x="318" y="156" width="196" height="6" opacity="0.28"/>
            <rect x="318" y="172" width="176" height="6" opacity="0.28"/>
            <rect x="318" y="188" width="192" height="6" opacity="0.28"/>
            <rect x="318" y="218" width="132" height="8" fill="#d99148"/>
            <rect x="318" y="238" width="184" height="5" opacity="0.22"/>
            <rect x="318" y="252" width="144" height="5" opacity="0.22"/>
          </g>
          <text x="86" y="42" fill="#aba69c" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.8">SMALL PRESS · INDEPENDENT PRINT</text>
        </svg>`;

      case "map":
        return `
        <svg ${common} xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="360" fill="#151618"/>
          <path d="M90 250 Q170 110 290 140 T490 95 L560 175 Q460 270 310 235 T90 250 Z" fill="#232227" stroke="rgba(236,234,228,0.22)" stroke-width="1.5"/>
          <path d="M135 225 L235 162 L338 188 L470 122" fill="none" stroke="#d99148" stroke-width="2.5" stroke-dasharray="5 5"/>
          <circle cx="135" cy="225" r="7" fill="#e05a3a"/>
          <circle cx="235" cy="162" r="7" fill="#eceae4"/>
          <circle cx="338" cy="188" r="7" fill="#d99148"/>
          <circle cx="470" cy="122" r="9" fill="#e05a3a"/>
          <circle cx="470" cy="122" r="22" fill="none" stroke="#e05a3a" stroke-opacity="0.45" stroke-width="1.5"/>
          <text x="32" y="336" fill="#aba69c" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6">CORRIDOR DISPATCH · FREIGHT RAIL</text>
        </svg>`;

      case "cipher":
      default:
        return `
        <svg ${common} xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="360" fill="#16161a"/>
          <g fill="none" stroke="rgba(236,234,228,0.14)" stroke-width="1.2">
            <rect x="110" y="70" width="420" height="220" rx="8"/>
            <rect x="150" y="102" width="340" height="156" rx="6"/>
            <rect x="190" y="132" width="260" height="96" rx="4"/>
          </g>
          <path d="M270 180 V142 A50 50 0 0 1 370 142 V180" fill="none" stroke="#d99148" stroke-width="8" stroke-linecap="round"/>
          <rect x="248" y="176" width="144" height="96" rx="6" fill="#e05a3a"/>
          <circle cx="320" cy="218" r="13" fill="#121214"/>
          <rect x="315" y="220" width="10" height="26" rx="2" fill="#121214"/>
          <text x="32" y="336" fill="#d99148" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6">END-TO-END PROTOCOL · AUDIT</text>
        </svg>`;
    }
  }

  /* ------------------------------------------------------------------------
     Original Editorial Dataset
     ------------------------------------------------------------------------ */
  const STORIES = [
    {
      id: "subsea-cables",
      role: "lead",
      topic: "Investigations",
      badge: "SPECIAL INVESTIGATION",
      title: "Who Maps the Dark Fiber Beneath Our Shared Seas?",
      deck: "Six months of port logs, maritime transponders, and public tender filings trace how a handful of private consortia quietly govern the chokepoints of global speech.",
      author: "Elena Morozova",
      location: "Tallinn & Lisbon",
      date: "Dec 20, 2026",
      readTime: "14 min read",
      art: "cables",
      caption: "Illustration: Meridian Graphics Desk — conceptual fiber routing map",
      body: [
        "More than ninety-eight percent of intercontinental internet traffic still crosses oceans inside garden-hose-thick bundles of glass laid over silt, ridges, and disputed continental shelves. Whenever a cable goes quiet, repair vessels answer to an opaque mix of telecom syndicates, sovereign insurers, and regional regulators.",
        "To understand how resilient that backbone actually is, Meridian reviewed 412 vessel-repair advisories issued between January 2024 and November 2026 alongside municipal landing-station permits in six coastal states. The pattern that emerged was less about dramatic sabotage than quiet concentration: nearly two-thirds of new capacity on key east-west routes is now booked by just four cloud operators.",
        "Independent journalists and civil-society archivists rely on those same corridors to publish without geographic censorship. When redundancy thins—or when a single landing station imposes traffic inspection mandates—the cost falls hardest on small, reader-supported newsrooms operating outside major hubs.",
        "Engineers we interviewed argued that transparency is the simplest starting point. Publishing non-sensitive outage timelines, diversifying inland backhaul paths, and funding cooperative repair charters would make the physical internet harder to silently throttle."
      ]
    },
    {
      id: "mirror-archives",
      role: "featured",
      topic: "Tech & Privacy",
      title: "The Librarians Building Indestructible Mirrors of the Open Web",
      deck: "Across university basements and modest home servers, volunteer archivists are preserving independent newsrooms before link rot or pressure erases them.",
      author: "Tomasz Kowalski",
      location: "Gdańsk",
      date: "Dec 19, 2026",
      readTime: "9 min read",
      art: "archive",
      body: [
        "Every week, thousands of local articles disappear quietly—not always because of censorship, but because a domain expires, a CMS changes, or a funding grant lapses. In response, a loose federation of archivists has adopted simple static HTML snapshots distributed across continents.",
        "The design philosophy is deliberately unglamorous: plain files, verifiable checksums, zero database lock-in, and creative commons licensing that makes re-hosting legal from the moment a story goes live.",
        "When an independent newspaper in Eastern Europe shut down its primary server earlier this year, seventeen verified mirrors stayed reachable within an hour—serving clean text and original images on connections as modest as 3G."
      ]
    },
    {
      id: "winter-grids",
      role: "featured",
      topic: "Global Affairs",
      title: "Neighborhood Microgrids Reshape How Cities Survive Winter Shocks",
      deck: "From municipal cooperatives in the Alps to apartment-block battery banks in Kyiv and Vilnius, energy resilience is moving down to street level.",
      author: "Hannah Lindqvist",
      location: "Helsinki",
      date: "Dec 18, 2026",
      readTime: "11 min read",
      art: "grid",
      body: [
        "Centralized power plants remain essential, yet the past four winters revealed how decisively small local backups change daily life. When substations trip during storms or grid attacks, the difference between an inconvenience and an emergency often comes down to whether a district clinic or heating pump stays online.",
        "Municipal planners in northern and central Europe are now rewriting building codes to treat rooftop storage and district heat-pumps as shared civic infrastructure rather than luxury upgrades.",
        "Critics warn that without public financing, resilience risks dividing cities along income lines. Several cooperatives have countered with sliding-scale bonds backed directly by municipal credit unions."
      ]
    },
    {
      id: "shortwave-return",
      role: "featured",
      topic: "Culture",
      title: "Why Shortwave Radio Is Having an Unlikely Newsroom Revival",
      deck: "In an era of algorithmic feeds and blackouts, analog signals bouncing off the ionosphere still carry calm, human voices across borders.",
      author: "David Okafor",
      location: "Prague & Accra",
      date: "Dec 17, 2026",
      readTime: "8 min read",
      art: "radio",
      body: [
        "For decades, shortwave masts were dismantled as relics of an older broadcast century. Yet a new generation of independent editors is discovering what analog engineers never forgot: a single transmitter requires no app store approval, no subscriber login, and no mobile tower inside the receiving country.",
        "Listeners tune in with battery-powered receivers costing less than a pair of earbuds. Audio scripts are written tighter, slower, and closer to radio essays—an antidote to frantic push notifications.",
        "Several newsrooms now pair shortwave nightly bulletins with downloadable low-bandwidth transcripts mirrored on static web pages."
      ]
    },
    {
      id: "small-press-boom",
      role: "feed",
      topic: "Culture",
      title: "Print Isn’t Dead—It Just Got Smaller, Slower, and Fiercely Independent",
      deck: "Reader-funded quarterly zines and risograph newspapers are quietly thriving by trading breaking velocity for tactile permanence.",
      author: "Claire Beaumont",
      location: "Lyon",
      date: "Dec 16, 2026",
      readTime: "7 min read",
      art: "press",
      body: [
        "Walk into an independent bookshop in almost any mid-sized European or North American city and the magazine rack looks unexpectedly crowded. Thin-paper essays, investigative pamphlets, and neighborhood almanacs are finding young readers tired of infinite scroll.",
        "What unites these small presses is modest economics: print runs between 1,000 and 5,000 copies, direct reader mailings, and no pressure to chase viral clicks to satisfy an ad auction."
      ]
    },
    {
      id: "freight-rail-map",
      role: "feed",
      topic: "Global Affairs",
      title: "Inside the Quiet Rewiring of Eurasia’s Freight Rail Corridors",
      deck: "New gauge-change stations, inland ports, and border paperwork bottlenecks are redrawing trade maps far from headline summits.",
      author: "Nadia Al-Mansoor",
      location: "Baku",
      date: "Dec 15, 2026",
      readTime: "10 min read",
      art: "map",
      body: [
        "Cargo containers tell a blunter story than diplomatic communiqués. Along secondary rail sidings stretching from the Caspian to the Adriatic, customs brokers report double-digit jumps in transit volume—paired with aging signaling gear struggling to keep pace.",
        "Shipping delays that once looked temporary are reshaping warehouse geography, favoring inland hubs with reliable cross-border customs treaties."
      ]
    },
    {
      id: "metadata-explainer",
      role: "feed",
      topic: "Explainers",
      title: "Explainer: What End-to-End Encryption Hides—and What Metadata Still Reveals",
      deck: "A plain-language field guide for everyday readers, sources, and journalists trying to understand timing, headers, and contact graphs.",
      author: "Samir Patel",
      location: "Berlin",
      date: "Dec 14, 2026",
      readTime: "6 min read",
      art: "cipher",
      body: [
        "When people hear a message is end-to-end encrypted, they often assume every trace of the conversation vanishes. In practice, encryption locks the envelope—protecting the words inside—while routing metadata can still show who contacted whom, when, and how often.",
        "Good operational hygiene pairs audited encryption tools with realistic expectations: minimizing retention windows, avoiding unnecessary cloud backups, and keeping sensitive drafts off synced devices."
      ]
    },
    {
      id: "municipal-ai-audits",
      role: "feed",
      topic: "Investigations",
      title: "How Three Cities Audited Automated Benefit Decisions—and Reversed Thousands",
      deck: "Public-records requests obtained by local reporters revealed opaque scoring rules that disproportionately flagged low-income applicants.",
      author: "Marta Silva",
      location: "Rotterdam",
      date: "Dec 12, 2026",
      readTime: "12 min read",
      art: "archive",
      body: [
        "When municipal agencies introduced automated triage tools to clear housing and welfare backlogs, officials promised faster fairness. Instead, appeal letters began piling up with identical boilerplate explanations.",
        "By cross-referencing redacted audit memos with open-source statistical checks, local reporters showed how missing postal codes triggered automatic risk flags. Two of the three cities have since restored mandatory human review."
      ]
    },
    {
      id: "static-news-stack",
      role: "feed",
      topic: "Tech & Privacy",
      title: "Why More Independent Newsrooms Are Returning to Plain HTML and RSS",
      deck: "Dropping heavy trackers and JavaScript bundles cuts hosting bills, protects reader privacy, and makes sites load reliably on weak networks.",
      author: "Jonas Richter",
      location: "Zurich",
      date: "Dec 10, 2026",
      readTime: "5 min read",
      art: "press",
      body: [
        "Modern publishing platforms often ship megabytes of ad-tech scripts before a reader sees a single headline. A growing wave of cooperative outlets is testing the opposite thesis: treat an article as a lightweight document first.",
        "The benefits are immediate—instant mobile rendering, effortless offline saving, minimal server costs, and RSS feeds that put curation back in the reader’s hands."
      ]
    },
    {
      id: "open-license-guide",
      role: "feed",
      topic: "Explainers",
      title: "Explainer: How Creative Commons Licensing Lets Reporting Travel Further",
      deck: "What CC BY-SA 4.0 permits, how attribution works in practice, and why open licenses deter quiet legal takedowns.",
      author: "Anja Petrova",
      location: "Vienna",
      date: "Dec 08, 2026",
      readTime: "5 min read",
      art: "grid",
      body: [
        "Traditional copyright keeps reporting locked on a single domain, making it fragile when a publisher faces pressure or financial trouble. Libre licensing flips that incentive: anyone can translate, republish, or archive the story as long as they credit the author and preserve the same open terms.",
        "For independent journalists, syndication becomes a distribution shield rather than a revenue threat."
      ]
    }
  ];

  const DISPATCHES = [
    { time: "19:42", region: "EUROPE", title: "Nordic grid operators publish joint winter reserve transparency report", storyId: "winter-grids" },
    { time: "18:15", region: "TECH", title: "Volunteer archive network surpasses 1.4 million mirrored independent articles", storyId: "mirror-archives" },
    { time: "16:50", region: "INVESTIGATION", title: "Coastal regulators open public consultation on subsea cable repair logs", storyId: "subsea-cables" },
    { time: "15:08", region: "CULTURE", title: "Prague independent radio collective adds evening shortwave digest in English", storyId: "shortwave-return" },
    { time: "13:26", region: "POLICY", title: "City council mandates human review for automated housing eligibility appeals", storyId: "municipal-ai-audits" },
    { time: "11:04", region: "GLOBAL", title: "Customs treaty update targets bottlenecks along inland Caspian rail crossings", storyId: "freight-rail-map" }
  ];

  /* ------------------------------------------------------------------------
     State & Persistence
     ------------------------------------------------------------------------ */
  const state = {
    topic: "All",
    query: "",
    savedOnly: false,
    savedIds: loadSavedIds(),
    activeStoryId: null,
    lastFocusEl: null,
  };

  function loadSavedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function persistSavedIds() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.savedIds]));
    } catch {
      // Storage unavailable (private mode or policy); keep in memory only.
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function getStoryById(id) {
    return STORIES.find((s) => s.id === id) || null;
  }

  function bookmarkIconSvg(filled) {
    return `<svg viewBox="0 0 24 24" width="14" height="14" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4V4z"/></svg>`;
  }

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const el = {
    editionDate: document.getElementById("edition-date"),
    tickerViewport: document.getElementById("ticker-viewport"),
    tickerTrack: document.getElementById("ticker-track"),
    tickerToggle: document.getElementById("ticker-toggle"),
    leadStory: document.getElementById("lead-story"),
    dispatchList: document.getElementById("dispatch-list"),
    featuredGrid: document.getElementById("featured-grid"),
    topicPills: document.getElementById("topic-pills"),
    searchInput: document.getElementById("search-input"),
    clearSearch: document.getElementById("clear-search"),
    jumpSearch: document.getElementById("jump-search"),
    savedToggle: document.getElementById("saved-toggle"),
    savedCount: document.getElementById("saved-count"),
    feedStatus: document.getElementById("feed-status"),
    articleFeed: document.getElementById("article-feed"),
    emptyState: document.getElementById("empty-state"),
    resetFilters: document.getElementById("reset-filters"),
    readerOverlay: document.getElementById("reader-overlay"),
    readerDialog: document.querySelector(".reader-dialog"),
    readerScroll: document.getElementById("reader-scroll"),
    readerProgress: document.getElementById("reader-progress"),
    readerKicker: document.getElementById("reader-kicker"),
    readerTitle: document.getElementById("reader-title"),
    readerDeck: document.getElementById("reader-deck"),
    readerByline: document.getElementById("reader-byline"),
    readerArt: document.getElementById("reader-art"),
    readerBody: document.getElementById("reader-body"),
    readerSaveBtn: document.getElementById("reader-save-btn"),
    readerSaveLabel: document.getElementById("reader-save-label"),
    readerClose: document.getElementById("reader-close"),
  };

  /* ------------------------------------------------------------------------
     Render Functions
     ------------------------------------------------------------------------ */
  function renderEditionDate() {
    try {
      const formatted = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(new Date());
      el.editionDate.textContent = formatted.toUpperCase();
    } catch {
      // Leave fallback date text from HTML.
    }
  }

  function renderTicker() {
    const itemsHtml = DISPATCHES.map(
      (d) => `
      <li class="ticker-item">
        <span class="ticker-time">${escapeHtml(d.time)}</span>
        <button type="button" class="ticker-link" data-open-story="${escapeHtml(d.storyId)}">
          ${escapeHtml(d.title)}
        </button>
        <span class="ticker-sep" aria-hidden="true">◆</span>
      </li>`
    ).join("");
    // Duplicate list once for seamless continuous CSS marquee loop.
    el.tickerTrack.innerHTML = itemsHtml + itemsHtml;
  }

  function renderLeadStory() {
    const lead = STORIES.find((s) => s.role === "lead") || STORIES[0];
    const isSaved = state.savedIds.has(lead.id);

    el.leadStory.innerHTML = `
      <div class="lead-kicker-row">
        <span class="lead-badge">${escapeHtml(lead.badge || "LEAD STORY")}</span>
        <span class="topic-tag amber">${escapeHtml(lead.topic)}</span>
      </div>
      <button type="button" class="lead-title-btn" data-open-story="${escapeHtml(lead.id)}">
        <h1 class="lead-title">${escapeHtml(lead.title)}</h1>
      </button>
      <p class="lead-deck">${escapeHtml(lead.deck)}</p>
      <div class="lead-meta mono">
        <div class="lead-meta-left">
          <span class="lead-author">${escapeHtml(lead.author)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(lead.location)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(lead.date)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(lead.readTime)}</span>
        </div>
        <button type="button" class="bookmark-btn" data-toggle-save="${escapeHtml(lead.id)}" aria-pressed="${isSaved}">
          ${bookmarkIconSvg(isSaved)}
          <span>${isSaved ? "Saved" : "Save"}</span>
        </button>
      </div>
      <button type="button" class="lead-art-btn" data-open-story="${escapeHtml(lead.id)}" aria-label="Open lead investigation: ${escapeHtml(lead.title)}">
        ${getArtworkSVG(lead.art, lead.title)}
      </button>
      <div class="lead-caption mono">
        <span>${escapeHtml(lead.caption || "")}</span>
        <button type="button" class="read-link-btn" data-open-story="${escapeHtml(lead.id)}">Read full report &rarr;</button>
      </div>
    `;
  }

  function renderDispatches() {
    el.dispatchList.innerHTML = DISPATCHES.map(
      (d) => `
      <li class="dispatch-item">
        <button type="button" class="dispatch-btn" data-open-story="${escapeHtml(d.storyId)}">
          <span class="dispatch-time">${escapeHtml(d.time)}</span>
          <span>
            <span class="dispatch-title">${escapeHtml(d.title)}</span>
            <span class="dispatch-region">${escapeHtml(d.region)}</span>
          </span>
        </button>
      </li>`
    ).join("");
  }

  function renderFeatured() {
    const featured = STORIES.filter((s) => s.role === "featured");
    el.featuredGrid.innerHTML = featured
      .map((s) => {
        const isSaved = state.savedIds.has(s.id);
        return `
        <article class="feature-card">
          <button type="button" class="feature-media-btn" data-open-story="${escapeHtml(s.id)}" aria-label="Read ${escapeHtml(s.title)}">
            ${getArtworkSVG(s.art, s.title)}
          </button>
          <div class="feature-body">
            <div class="feature-meta-top">
              <span class="topic-tag">${escapeHtml(s.topic)}</span>
              <span class="mono tiny muted">${escapeHtml(s.readTime)}</span>
            </div>
            <button type="button" class="feature-title-btn" data-open-story="${escapeHtml(s.id)}">
              <h3 class="feature-title">${escapeHtml(s.title)}</h3>
            </button>
            <p class="feature-excerpt">${escapeHtml(s.deck)}</p>
            <div class="feature-footer">
              <div>
                <span class="feature-author">${escapeHtml(s.author)}</span>
                <span aria-hidden="true"> · </span>
                <span class="mono">${escapeHtml(s.date)}</span>
              </div>
              <button type="button" class="bookmark-btn" data-toggle-save="${escapeHtml(s.id)}" aria-pressed="${isSaved}" aria-label="${isSaved ? "Remove bookmark for" : "Save"} ${escapeHtml(s.title)}">
                ${bookmarkIconSvg(isSaved)}
              </button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderTopicPills() {
    el.topicPills.innerHTML = TOPICS.map((topic) => {
      const isActive = state.topic === topic;
      return `<button type="button" class="topic-pill${isActive ? " is-active" : ""}" data-topic="${escapeHtml(topic)}" aria-pressed="${isActive}">${escapeHtml(topic)}</button>`;
    }).join("");
  }

  function getFilteredStories() {
    const q = state.query.trim().toLowerCase();
    return STORIES.filter((story) => {
      if (state.topic !== "All" && story.topic !== state.topic) return false;
      if (state.savedOnly && !state.savedIds.has(story.id)) return false;
      if (!q) return true;
      const haystack = `${story.title} ${story.deck} ${story.author} ${story.topic} ${story.location}`.toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderFeed() {
    const filtered = getFilteredStories();
    el.savedCount.textContent = String(state.savedIds.size);
    el.savedToggle.setAttribute("aria-pressed", String(state.savedOnly));
    el.clearSearch.hidden = state.query.length === 0;

    const parts = [];
    parts.push(`SHOWING ${filtered.length} OF ${STORIES.length} ${filtered.length === 1 ? "STORY" : "STORIES"}`);
    if (state.topic !== "All") parts.push(`TOPIC: ${state.topic.toUpperCase()}`);
    if (state.savedOnly) parts.push("SAVED ONLY");
    if (state.query.trim()) parts.push(`QUERY: "${state.query.trim().toUpperCase()}"`);
    el.feedStatus.textContent = parts.join(" · ");

    if (filtered.length === 0) {
      el.articleFeed.innerHTML = "";
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;
    el.articleFeed.innerHTML = filtered
      .map((s) => {
        const isSaved = state.savedIds.has(s.id);
        return `
        <article class="feed-row">
          <div>
            <div class="feed-row-meta">
              <span class="topic-tag">${escapeHtml(s.topic)}</span>
              <span aria-hidden="true">·</span>
              <span class="feed-row-author">${escapeHtml(s.author)}</span>
              <span aria-hidden="true">·</span>
              <span class="mono">${escapeHtml(s.location)}</span>
              <span aria-hidden="true">·</span>
              <span class="mono">${escapeHtml(s.date)}</span>
            </div>
            <button type="button" class="feed-row-title-btn" data-open-story="${escapeHtml(s.id)}">
              <h3 class="feed-row-title">${escapeHtml(s.title)}</h3>
            </button>
            <p class="feed-row-excerpt">${escapeHtml(s.deck)}</p>
            <div class="feed-row-actions">
              <button type="button" class="read-link-btn" data-open-story="${escapeHtml(s.id)}">Read story &rarr;</button>
              <span class="mono">${escapeHtml(s.readTime)}</span>
              <button type="button" class="bookmark-btn" data-toggle-save="${escapeHtml(s.id)}" aria-pressed="${isSaved}">
                ${bookmarkIconSvg(isSaved)}
                <span>${isSaved ? "Saved" : "Save"}</span>
              </button>
            </div>
          </div>
          <button type="button" class="feed-thumb-btn" data-open-story="${escapeHtml(s.id)}" aria-label="Open ${escapeHtml(s.title)}">
            ${getArtworkSVG(s.art, s.title)}
          </button>
        </article>`;
      })
      .join("");
  }

  function syncSavedUI() {
    renderLeadStory();
    renderFeatured();
    renderFeed();
    if (state.activeStoryId) {
      const isSaved = state.savedIds.has(state.activeStoryId);
      el.readerSaveBtn.setAttribute("aria-pressed", String(isSaved));
      el.readerSaveLabel.textContent = isSaved ? "Saved" : "Save";
    }
  }

  function toggleSave(id) {
    if (!id) return;
    if (state.savedIds.has(id)) {
      state.savedIds.delete(id);
    } else {
      state.savedIds.add(id);
    }
    persistSavedIds();
    syncSavedUI();
  }

  /* ------------------------------------------------------------------------
     Reader Modal
     ------------------------------------------------------------------------ */
  function openReader(id) {
    const story = getStoryById(id);
    if (!story) return;

    state.lastFocusEl = document.activeElement;
    state.activeStoryId = id;

    el.readerKicker.textContent = `${story.topic} · ${story.readTime}`;
    el.readerTitle.textContent = story.title;
    el.readerDeck.textContent = story.deck;
    el.readerByline.textContent = `${story.author} · ${story.location} · ${story.date}`;
    el.readerArt.innerHTML = getArtworkSVG(story.art, story.title);
    el.readerBody.innerHTML = story.body.map((p) => `<p>${escapeHtml(p)}</p>`).join("");

    const isSaved = state.savedIds.has(story.id);
    el.readerSaveBtn.setAttribute("aria-pressed", String(isSaved));
    el.readerSaveLabel.textContent = isSaved ? "Saved" : "Save";

    el.readerOverlay.hidden = false;
    el.readerScroll.scrollTop = 0;
    el.readerProgress.style.width = "0%";
    document.body.classList.add("modal-open");
    el.readerDialog.focus();
  }

  function closeReader() {
    if (el.readerOverlay.hidden) return;
    el.readerOverlay.hidden = true;
    state.activeStoryId = null;
    document.body.classList.remove("modal-open");
    el.readerProgress.style.width = "0%";
    if (state.lastFocusEl && typeof state.lastFocusEl.focus === "function") {
      state.lastFocusEl.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  function bindEvents() {
    document.addEventListener("click", (event) => {
      const openBtn = event.target.closest("[data-open-story]");
      if (openBtn) {
        openReader(openBtn.getAttribute("data-open-story"));
        return;
      }

      const saveBtn = event.target.closest("[data-toggle-save]");
      if (saveBtn) {
        toggleSave(saveBtn.getAttribute("data-toggle-save"));
        return;
      }

      const topicBtn = event.target.closest("[data-topic]");
      if (topicBtn) {
        state.topic = topicBtn.getAttribute("data-topic") || "All";
        renderTopicPills();
        renderFeed();
      }
    });

    el.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderFeed();
    });

    el.clearSearch.addEventListener("click", () => {
      state.query = "";
      el.searchInput.value = "";
      el.searchInput.focus();
      renderFeed();
    });

    el.jumpSearch.addEventListener("click", () => {
      document.getElementById("feed").scrollIntoView({ behavior: "smooth" });
      window.setTimeout(() => el.searchInput.focus({ preventScroll: true }), 350);
    });

    el.savedToggle.addEventListener("click", () => {
      state.savedOnly = !state.savedOnly;
      renderFeed();
    });

    el.resetFilters.addEventListener("click", () => {
      state.topic = "All";
      state.query = "";
      state.savedOnly = false;
      el.searchInput.value = "";
      renderTopicPills();
      renderFeed();
    });

    el.tickerToggle.addEventListener("click", () => {
      const paused = el.tickerViewport.classList.toggle("is-paused");
      el.tickerToggle.setAttribute("aria-pressed", String(paused));
      el.tickerToggle.textContent = paused ? "Resume" : "Pause";
      el.tickerToggle.setAttribute("aria-label", paused ? "Resume news ticker" : "Pause news ticker");
    });

    el.readerSaveBtn.addEventListener("click", () => {
      if (state.activeStoryId) toggleSave(state.activeStoryId);
    });

    el.readerClose.addEventListener("click", closeReader);

    el.readerOverlay.addEventListener("click", (event) => {
      if (event.target === el.readerOverlay) closeReader();
    });

    el.readerScroll.addEventListener("scroll", () => {
      const { scrollTop, scrollHeight, clientHeight } = el.readerScroll;
      const max = scrollHeight - clientHeight;
      const pct = max > 0 ? Math.min(100, (scrollTop / max) * 100) : 100;
      el.readerProgress.style.width = `${pct.toFixed(1)}%`;
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !el.readerOverlay.hidden) {
        closeReader();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  renderEditionDate();
  renderTicker();
  renderLeadStory();
  renderDispatches();
  renderFeatured();
  renderTopicPills();
  renderFeed();
  bindEvents();
})();
