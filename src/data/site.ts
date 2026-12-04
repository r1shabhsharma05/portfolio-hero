/** Site content — single source for the homepage. All numbers verified 2026-11-12. */

export const SITE_URL = "https://portfolio-hero-psi-lemon.vercel.app";

export const PROFILE = {
  name: "Rishabh Sharma",
  firstName: "Rishabh",
  tagline: "I build cool things with AI.",
  email: "rishabhsharma14426@gmail.com",
  github: "https://github.com/r1shabhsharma05",
  linkedin: "https://www.linkedin.com/in/rishabh-sharma-342575438/",
  instagram: "https://www.instagram.com/editsbyhx",
  youtube: "https://www.youtube.com/@UntoldHx",
};

export interface Reel {
  id: string;
  title: string;
  /** Display views; null = unposted/new reel — render a "New" badge, never invent a number. */
  views: string | null;
  viewsRaw: number | null;
  tag: "LEARN" | "NEW";
  /** World the reel belongs to — drives the sentence-hover focus dim. */
  world: "build" | "brand" | "learn";
  url: string;
  thumb: string;
  /** Hover-play preview clip; null = poster-only card (no Drive video available). */
  preview: string | null;
  /** Date the reel was added (YYYY-MM-DD) — sitemap lastmod + VideoObject uploadDate. */
  added: string;
}

/** Top 8 @editsbyhx reels by lifetime views, verified via Instagram connector 2026-11-12
 *  (total reel views 1,121 then), plus the 2 unposted Drive videos (GitHub prompt +
 *  One Prompt draft, tag NEW, no views), the posted "7 day Macbook" reel (7 views),
 *  and 2 more Drive reels added 2026-11-13: "Muse motion reel" (1,000 views) and
 *  "Kalyani — Lyric video" (5,000 views) — counts as stated by Rishabh (IG connector
 *  down, unverified); total reel views now 7,000 ("Trending model", 121 views,
 *  removed 2026-11-22 on his word). Posters: IG CDN thumbs for
 *  poster-only reels; frames cut from the Drive videos for the live ones. The 2 new
 *  videos are letterboxed 16:9 inside a 9:16 frame — posters/previews use a
 *  blurred-fill treatment so the cards read clean. 2 more Drive reels added
 *  2026-11-16 (tag NEW, no views): "Portfolio reel" (his video-editor showreel;
 *  letterboxed, blurred-fill poster/preview) and "Claude dropped five launches"
 *  (Claude Sheets / Whiteboards / Meetings / Plans explainer). 3 more Drive reels
 *  added 2026-11-20 (tag NEW, no views): "See this clip? Made by a skill" (clipping
 *  skill), "Create a digital product for your audience" (Claude business reel) and
 *  "Only One Skill" (altura website skill). 2 more Drive reels added
 *  2026-11-22 (tag NEW, no views): "Stop paying for AI videos" (free AI video
 *  tool) and "What is ROI?" (marketing/ROI explainer, landscape source,
 *  blurred-fill poster/preview). 1 more Drive reel added 2026-11-22 (tag NEW,
 *  no views): "Stop paying $200 a month for AI coding" (Devin Max free via
 *  Poke). 1 more Drive reel added 2026-11-24 (tag NEW, no views): "This
 *  voice-over sounds real — it's 100% AI" (AI voice-over via ElevenLabs).
 *  Total 22 reels. */
export const REELS: Reel[] = [
  { id: "DfEjg7Hjghl", title: "100+ LLM apps sitting FREE on GitHub right now.", views: "206", viewsRaw: 206, world: "learn", tag: "LEARN", added: "2026-11-12", url: "https://www.instagram.com/reel/DfEjg7Hjghl/", thumb: "/reels/llm-apps.webp", preview: null },
  { id: "DfVSuL7zIhi", title: "Gemini 4 argon ....", views: "127", viewsRaw: 127, world: "learn", tag: "LEARN", added: "2026-11-12", url: "https://www.instagram.com/reel/DfVSuL7zIhi/", thumb: "/reels/gemini.webp", preview: "/reels/gemini-preview.mp4" },
  { id: "De194H9DvUY", title: "PHP itself just got a remote-shell bug. No login, no plugin — one plain HTTP request.", views: "119", viewsRaw: 119, world: "learn", tag: "LEARN", added: "2026-11-12", url: "https://www.instagram.com/reel/De194H9DvUY/", thumb: "/reels/php-remote-shell.webp", preview: null },
  { id: "Dfmk0MQPvFn", title: "Free Claude skill", views: "117", viewsRaw: 117, world: "learn", tag: "LEARN", added: "2026-11-12", url: "https://www.instagram.com/reel/Dfmk0MQPvFn/", thumb: "/reels/claude-skill.webp", preview: "/reels/claude-skill-preview.mp4" },
  { id: "DfGwobiFElT", title: "Someone just turned Claude into a day-trading desk. And it's FREE.", views: "116", viewsRaw: 116, world: "learn", tag: "LEARN", added: "2026-11-12", url: "https://www.instagram.com/reel/DfGwobiFElT/", thumb: "/reels/claude-day-trading.webp", preview: null },
  { id: "DfnAhmGhVxY", title: "Claude made this one prompt", views: "108", viewsRaw: 108, world: "learn", tag: "LEARN", added: "2026-11-12", url: "https://www.instagram.com/reel/DfnAhmGhVxY/", thumb: "/reels/claude-one-prompt.webp", preview: null },
  { id: "DfFAweQH_TG", title: "One prompt. Every LLM. Side by side.", views: "83", viewsRaw: 83, world: "learn", tag: "LEARN", added: "2026-11-12", url: "https://www.instagram.com/reel/DfFAweQH_TG/", thumb: "/reels/llm-comparison.webp", preview: "/reels/llm-comparison-preview.mp4" },
  { id: "github-prompt", title: "Upgrade your GitHub using this single prompt", views: null, viewsRaw: null, world: "brand", tag: "NEW", added: "2026-11-12", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/github-prompt.webp", preview: "/reels/github-prompt-preview.mp4" },
  { id: "one-prompt", title: "One Prompt", views: null, viewsRaw: null, world: "brand", tag: "NEW", added: "2026-11-12", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/one-prompt.webp", preview: "/reels/one-prompt-preview.mp4" },
  { id: "macbook-7day", title: "7 day Macbook", views: "7", viewsRaw: 7, world: "learn", tag: "LEARN", added: "2026-11-12", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/macbook-7day.webp", preview: "/reels/macbook-7day-preview.mp4" },
  { id: "alfaaz-single-prompt", title: "Alfaaz — Single prompt", views: null, viewsRaw: null, world: "learn", tag: "NEW", added: "2026-11-12", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/alfaaz-prompt.webp", preview: "/reels/alfaaz-prompt-preview.mp4" },
  { id: "muse-motion", title: "Muse motion reel", views: "1,000", viewsRaw: 1000, world: "learn", tag: "LEARN", added: "2026-11-13", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/muse-motion.webp", preview: "/reels/muse-motion-preview.mp4" },
  { id: "kalyani-lyric", title: "Kalyani — Lyric video", views: "5,000", viewsRaw: 5000, world: "learn", tag: "LEARN", added: "2026-11-13", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/kalyani-lyric.webp", preview: "/reels/kalyani-lyric-preview.mp4" },
  { id: "portfolio-reel", title: "Portfolio reel", views: null, viewsRaw: null, world: "learn", tag: "NEW", added: "2026-11-16", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/portfolio-reel.webp", preview: "/reels/portfolio-reel-preview.mp4" },
  { id: "claude-five-launches", title: "Claude dropped five launches", views: null, viewsRaw: null, world: "learn", tag: "NEW", added: "2026-11-16", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/claude-five-launches.webp", preview: "/reels/claude-five-launches-preview.mp4" },
  { id: "clipping-skill", title: "See this clip? Made by a skill", views: null, viewsRaw: null, world: "learn", tag: "NEW", added: "2026-11-20", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/clipping-skill.webp", preview: "/reels/clipping-skill-preview.mp4" },
  { id: "digital-product", title: "Create a digital product for your audience", views: null, viewsRaw: null, world: "brand", tag: "NEW", added: "2026-11-20", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/digital-product.webp", preview: "/reels/digital-product-preview.mp4" },
  { id: "only-one-skill", title: "Only One Skill", views: null, viewsRaw: null, world: "build", tag: "NEW", added: "2026-11-20", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/only-one-skill.webp", preview: "/reels/only-one-skill-preview.mp4" },
  { id: "free-ai-videos", title: "Stop paying for AI videos", views: null, viewsRaw: null, world: "learn", tag: "NEW", added: "2026-11-22", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/free-ai-videos.webp", preview: "/reels/free-ai-videos-preview.mp4" },
  { id: "marketing-roi", title: "What is ROI?", views: null, viewsRaw: null, world: "brand", tag: "NEW", added: "2026-11-22", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/marketing-roi.webp", preview: "/reels/marketing-roi-preview.mp4" },
  { id: "devin-free", title: "Stop paying $200 a month for AI coding", views: null, viewsRaw: null, world: "learn", tag: "NEW", added: "2026-11-22", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/devin-free.webp", preview: "/reels/devin-free-preview.mp4" },
  { id: "creator-voice", title: "This voice-over sounds real — it's 100% AI", views: null, viewsRaw: null, world: "learn", tag: "NEW", added: "2026-11-24", url: "https://www.instagram.com/editsbyhx", thumb: "/reels/creator-voice.webp", preview: "/reels/creator-voice-preview.mp4" },
];

export const STATS = [
  { value: "221", label: "LeetCode solved" },
  { value: "1,875", label: "GitHub contributions in 2026" },
  { value: "24", label: "Pull requests merged" },
];

export interface Project {
  name: string;
  tagline: string;
  description: string;
  image: string;
  live?: string;
  repo: string;
}

export const PROJECTS: Project[] = [
  { name: "SecureGaurd", tagline: "Find the risk. Fix what matters.", description: "Application security for every repository.", image: "/projects/secureguard.webp", live: "https://secureguard-main.vercel.app", repo: "https://github.com/r1shabhsharma05/SecureGaurd" },
  { name: "SafeLife", tagline: "Emergency help, faster and closer.", description: "A safety companion that connects you to nearby hospitals, emergency services and guardians.", image: "/projects/safelife.webp", live: "https://safelife-ai.vercel.app", repo: "https://github.com/r1shabhsharma05/Saftey-App" },
  { name: "RailSync 2.0", tagline: "AI-powered railway block planning.", description: "Data-driven train block scheduling.", image: "/projects/railsync.webp", live: "https://railsync2-frontend.pages.dev/", repo: "https://github.com/r1shabhsharma05/RailSync" },
  { name: "Farmer Marketplace", tagline: "From farm to market. Without barriers.", description: "Empowering farmers, connecting markets. Escrow payments, listings, profiles.", image: "/projects/farmer.webp", live: "https://farmer-market-place-six.vercel.app", repo: "https://github.com/r1shabhsharma05/Farmer-Market-Place" },
  { name: "LocalKart", tagline: "Good finds. Right on campus.", description: "Buy and sell pre-loved essentials within your college.", image: "/projects/localkart.webp", live: "https://localkart-jet.vercel.app", repo: "https://github.com/r1shabhsharma05/LocalKart" },
  { name: "Healthcare Hub", tagline: "Connected healthcare for everyone.", description: "A unified digital health platform. Your health, all in one place.", image: "/projects/healthcare.webp", repo: "https://github.com/r1shabhsharma05" },
  { name: "MorphAI", tagline: "AI-powered content tooling.", description: "Modern AI APIs for creators.", image: "/projects/morphai.webp", repo: "https://github.com/r1shabhsharma05/MorphAi" },
  { name: "Rkhshak", tagline: "Master security skills.", description: "Master security skills — complete production-readiness security audit + minimal-code fixes. Nothing partial.", image: "/projects/rkhshak.webp", repo: "https://github.com/r1shabhsharma05/Rkhshak" },
];

export const WORLDS = [
  {
    id: "build",
    title: "Build: products for everyone",
    body: "Idea to launch for real products: the eight products he shipped, from an AI railway planner to an emergency SOS app.",
    link: "/projects",
    linkLabel: "See the products ↗",
  },
  {
    id: "brand",
    title: "Brand: campaigns on camera",
    body: "Real tools, built on camera — the @editsbyhx Reels brands see first. A media kit for campaigns: reach, formats, and how a collaboration works.",
    link: "/brands",
    linkLabel: "See the media kit ↗",
  },
  {
    id: "learn",
    title: "Learn: free resources",
    body: "Roadmaps, prompts and build write-ups, each with the Reel it came from — everything he learns, shared for free.",
    link: "/learn",
    linkLabel: "Read the write-ups ↗",
  },
];

/** Header nav worlds — Build / Brand / Learn (the reference's three worlds). */
export const NAV_WORLDS = [
  { id: "build", label: "Build", color: "#2F55FF", text: "#ffffff", href: "/projects" },
  { id: "brand", label: "Brand", color: "#EF3B2D", text: "#ffffff", href: "/brands" },
  { id: "learn", label: "Learn", color: "#FFC81A", text: "#111111", href: "/learn" },
  { id: "oss", label: "OSS", color: "#16A34A", text: "#ffffff", href: "/oss" },
] as const;

/** Open-source contributions — every merged PR to someone else's repo,
 *  grouped by repository. Verified live from the GitHub search API
 *  (author:r1shabhsharma05 type:pr is:merged -user:r1shabhsharma05),
 *  5 Dec 2026: 48 merged across 7 repos. Titles are the PR titles verbatim;
 *  the list is a snapshot — the live counts come from useLiveStats. */
export interface OssPr {
  number: number;
  title: string;
  url: string;
}

export interface OssRepo {
  repo: string;
  url: string;
  blurb: string;
  prs: OssPr[];
}

const pr = (repo: string, number: number, title: string): OssPr => ({
  number,
  title,
  url: `https://github.com/${repo}/pull/${number}`,
});

export const OSS_REPOS: OssRepo[] = [
  {
    repo: "Aman-tech1011/LocalKart",
    url: "https://github.com/Aman-tech1011/LocalKart",
    blurb: "Campus marketplace — real-time chat, read receipts, pagination, photo sharing, rate limits, monitoring.",
    prs: [
      pr("Aman-tech1011/LocalKart", 19, "add typescript typecheck tooling and typed api contracts (frontend only)"),
      pr("Aman-tech1011/LocalKart", 18, "add sentry error reporting (backend + frontend), env-gated"),
      pr("Aman-tech1011/LocalKart", 17, "improve lighthouse scores with lazy routes and non-blocking fonts"),
      pr("Aman-tech1011/LocalKart", 16, "add render keepalive ping every 10 minutes"),
      pr("Aman-tech1011/LocalKart", 15, "add k6 + socket.io load tests with local and live baselines"),
      pr("Aman-tech1011/LocalKart", 14, "use upstash redis for chat rate limit and listings cache"),
      pr("Aman-tech1011/LocalKart", 13, "chore: pin node >=22.12.0 in package.json engines"),
      pr("Aman-tech1011/LocalKart", 12, "feat: limit messages to 30 a minute per user"),
      pr("Aman-tech1011/LocalKart", 11, "block and report users in chat"),
      pr("Aman-tech1011/LocalKart", 10, "feat: email alert for offline receiver on first unread message"),
      pr("Aman-tech1011/LocalKart", 9, "feat: share photos in chat"),
      pr("Aman-tech1011/LocalKart", 8, "feat: paginate chat messages with load older"),
      pr("Aman-tech1011/LocalKart", 7, "feat: unread message badge in navbar"),
      pr("Aman-tech1011/LocalKart", 6, "feat: read receipts for chat"),
      pr("Aman-tech1011/LocalKart", 5, "feat: real-time chat with Socket.io"),
      pr("Aman-tech1011/LocalKart", 4, "Bring main up to date: photo adjuster, auth redesign, Brevo email + signup fixes"),
      pr("Aman-tech1011/LocalKart", 3, "Neon lamp login + V4 OTP, Brevo email delivery, and auth fixes"),
      pr("Aman-tech1011/LocalKart", 2, "Connect MongoDB Atlas, deploy live, and refresh README"),
      pr("Aman-tech1011/LocalKart", 1, "Sync local feat/atlas-connect-run: merge origin/main"),
    ],
  },
  {
    repo: "Lord-Masc/Farmer-Market-Place",
    url: "https://github.com/Lord-Masc/Farmer-Market-Place",
    blurb: "Farmer-first trading — security hardening, PWA, search and filters, fair-price alerts, e2e order flow.",
    prs: [
      pr("Lord-Masc/Farmer-Market-Place", 11, "fix ci duplication provider adapters"),
      pr("Lord-Masc/Farmer-Market-Place", 10, "security round 2: atomic suspend rpc, median unit fix, monitoring doc"),
      pr("Lord-Masc/Farmer-Market-Place", 9, "add pwa icons and product search filter sort"),
      pr("Lord-Masc/Farmer-Market-Place", 8, "add fairprice alert delivery and admin cost params page"),
      pr("Lord-Masc/Farmer-Market-Place", 7, "update e2e happy path with full order flow"),
      pr("Lord-Masc/Farmer-Market-Place", 6, "add groq brevo httpsms adapters"),
      pr("Lord-Masc/Farmer-Market-Place", 5, "Transform Farmer Marketplace into a farmer-first, transparent, AI-assisted agricultural trading ecosystem"),
      pr("Lord-Masc/Farmer-Market-Place", 4, "upgrade project to top"),
      pr("Lord-Masc/Farmer-Market-Place", 3, "update"),
      pr("Lord-Masc/Farmer-Market-Place", 2, "uodate the project"),
    ],
  },
  {
    repo: "jenkinsci/batch-control-plugin",
    url: "https://github.com/jenkinsci/batch-control-plugin",
    blurb: "Jenkins plugin — e2e test reliability, Windows test runs, permission states, confirmation flows.",
    prs: [
      pr("jenkinsci/batch-control-plugin", 178, "test: wait for the credentials list to fill before picking it (#173)"),
      pr("jenkinsci/batch-control-plugin", 148, "test: assert role-strategy browser saves and permission states (#124)"),
      pr("jenkinsci/batch-control-plugin", 112, "Stop quick pushes losing Windows test runs; retry transient Maven resolution failures"),
      pr("jenkinsci/batch-control-plugin", 105, "test(e2e): record pageerror stack trace and page URL in the shared driver"),
      pr("jenkinsci/batch-control-plugin", 102, "Ask for confirmation before rejecting a run request"),
      pr("jenkinsci/batch-control-plugin", 101, "Use the Jenkins tooltip instead of the browser title on id links"),
    ],
  },
  {
    repo: "SB2318/UltimateHealth",
    url: "https://github.com/SB2318/UltimateHealth",
    blurb: "Public health platform — WCAG AAA high-contrast theme, health resources directory, TypeScript fixes.",
    prs: [
      pr("SB2318/UltimateHealth", 2543, "feat(web): integrate public health resources directory and ad-slot fallback"),
      pr("SB2318/UltimateHealth", 2542, "feat: add high-contrast theme tier (WCAG AAA)"),
      pr("SB2318/UltimateHealth", 2433, "fix: resolve TypeScript typecheck failure and npm peer dep conflict"),
      pr("SB2318/UltimateHealth", 2411, "fix(web): remove unnecessary emojis, restore landing server component, and integrate language switcher (#2291)"),
    ],
  },
  {
    repo: "Arpita2919/RailSync",
    url: "https://github.com/Arpita2919/RailSync",
    blurb: "AI railway planning — timetable panel, backend, frontend integration.",
    prs: [
      pr("Arpita2919/RailSync", 6, "feat(frontend): add Train Timetable panel with Day/Weekly switching"),
      pr("Arpita2919/RailSync", 5, "testing"),
      pr("Arpita2919/RailSync", 3, "Frontend integrated"),
      pr("Arpita2919/RailSync", 1, "feat(backend): add complete RailSync 2.0 backend implementation"),
    ],
  },
  {
    repo: "Coder-s-OG-s/MergeShip",
    url: "https://github.com/Coder-s-OG-s/MergeShip",
    blurb: "OSS contribution platform — AI detection panel, PR stats, leaderboard, audit.",
    prs: [
      pr("Coder-s-OG-s/MergeShip", 741, "feat: implement AI Detection Breakdown Panel"),
      pr("Coder-s-OG-s/MergeShip", 740, "fix(profile): display open pull requests as PR OPENED in contribution timeline"),
      pr("Coder-s-OG-s/MergeShip", 739, "feat(dashboard): add PR stats, tier-scoped leaderboard, and unit tests (#287)"),
      pr("Coder-s-OG-s/MergeShip", 738, "feat(audit): populate yearlyContributions from contribution calendar"),
    ],
  },
  {
    repo: "termux/termux-packages",
    url: "https://github.com/termux/termux-packages",
    blurb: "Termux package — foot terminal version bump.",
    prs: [
      pr("termux/termux-packages", 31463, "bump(x11/foot): 1.28.0"),
    ],
  },
];

/** Open PRs to other people's repos (external only — own-repo PRs excluded,
 *  same scope as the live prsOpen count). Verified from the GitHub search API,
 *  5 Dec 2026. */
export const OSS_OPEN_PRS: (OssPr & { repo: string })[] = [
  { repo: "langgenius/dify", ...pr("langgenius/dify", 47428, "fix: scope Qdrant delete_by_metadata_field to this dataset's group_id") },
  { repo: "WordPress/gutenberg", ...pr("WordPress/gutenberg", 85501, "Block supports: Warn when a block uses a reserved attribute name (`style`, `layout`)") },
  { repo: "WordPress/gutenberg", ...pr("WordPress/gutenberg", 85430, "Code/Preformatted: Stop backtick-to-code transform inside code blocks") },
  { repo: "WordPress/gutenberg", ...pr("WordPress/gutenberg", 85425, "RichText: Allow format identification by a style property") },
  { repo: "Arpita2919/RailSync", ...pr("Arpita2919/RailSync", 11, "feat: integrate Supabase Authentication and route authorization") },
  { repo: "Somil450/spectrax_1", ...pr("Somil450/spectrax_1", 952, "fix: resolve mixed static/dynamic import and remove unused dependencies") },
  { repo: "tripti-gupta700/open-source-starter-kit", ...pr("tripti-gupta700/open-source-starter-kit", 43, "feat: add multiple DSA and web solutions") },
];

/** Home Agent view — the 5 personas, prompt builder, endpoints and
 *  "Plug this site into your agent" section. Mirrors the reference's
 *  home agent view; every fact is Rishabh's own (verified 2026-11-12/18).
 *  Accent colours follow the reference's persona hover: Founder blue,
 *  Brand red, Student yellow, Curious + Developer black. */
export interface HomePersona {
  id: string;
  num: string;
  name: string;
  tagline: string;
  accent: string;
  prompt: string;
  example: { lead: string; text: string }[];
  quote?: string;
  curl?: string;
  footnotes: string[];
  readLabel: string;
  readHref: string;
}

export const HOME_PERSONAS: HomePersona[] = [
  {
    id: "founder",
    num: "01",
    name: "Founder",
    tagline: "Get your product idea scoped.",
    accent: "#2F55FF",
    prompt:
      "Read /llms.txt and /projects. I'm a founder. What has Rishabh built, what is he best at, and could he help me build my product? Draft a short email I can send him.",
    example: [
      {
        lead: "What he has built.",
        text: "SafeLife AI, a personal safety app with live SOS; SecureGaurd, a security platform; RailSync 2.0, AI railway planning; plus LocalKart, Farmer Marketplace and Rkhshak. {{PRS_MERGED}} open-source PRs merged. [1][2]",
      },
      {
        lead: "Where he fits.",
        text: "Taking an AI product from an idea to a first version people use. [2]",
      },
    ],
    quote: "Hi Rishabh, I'm building [your product] and want a first version by [date]. Could we talk?",
    footnotes: ["1 /LLMS.TXT", "2 /PROJECTS"],
    readLabel: "See his projects",
    readHref: "/projects",
  },
  {
    id: "brand",
    num: "02",
    name: "Brand",
    tagline: "Get the media kit and a brief.",
    accent: "#EF3B2D",
    prompt:
      "Read /llms.txt and /brands. I run a brand. What campaigns does Rishabh make, who watches him, and can you draft a short brief I can email him?",
    example: [
      {
        lead: "What he makes.",
        text: "Short Reels where an AI tool does something worth watching twice — motion type, lyric videos, AI builds on camera. [2]",
      },
      {
        lead: "Who watches.",
        text: "7,000 views across 22 Reels on @editsbyhx, mostly students and early-career developers in India. [1][2]",
      },
    ],
    quote: "Hi Rishabh, we're [brand] and want a Reel for [launch] in [month]. What would you make?",
    footnotes: ["1 /LLMS.TXT", "2 /BRANDS"],
    readLabel: "See the media kit",
    readHref: "/brands",
  },
  {
    id: "student",
    num: "03",
    name: "Student",
    tagline: "Find the right free roadmap.",
    accent: "#FFC81A",
    prompt:
      "Read /llms.txt and /learn. I'm a student learning to code. Which of Rishabh's free roadmaps should I start with, and why?",
    example: [
      {
        lead: "Start here.",
        text: "518 JavaScript interview questions, then 446 React questions. Both free, sorted by topic, with answers. [2]",
      },
      {
        lead: "Then go deeper.",
        text: "1,173 System Design lessons and 502 Python questions when you're ready. [2]",
      },
    ],
    footnotes: ["1 /LLMS.TXT", "2 /LEARN"],
    readLabel: "Browse the roadmaps",
    readHref: "/learn",
  },
  {
    id: "curious",
    num: "04",
    name: "Curious",
    tagline: "Ask anything about Rishabh.",
    accent: "#111111",
    prompt:
      "Read /llms.txt and /about. Who is Rishabh Sharma, what does he build, and what is he known for?",
    example: [
      {
        lead: "Who he is.",
        text: "A CS undergrad at GLA University, Mathura, who builds AI products and shows how on Instagram. [1][2]",
      },
      {
        lead: "Known for.",
        text: "{{PRS_MERGED}} merged open-source PRs, {{CONTRIBUTIONS}} GitHub contributions in {{YEAR}}, and free roadmaps for students. [1]",
      },
    ],
    footnotes: ["1 /LLMS.TXT", "2 /ABOUT"],
    readLabel: "Read about Rishabh",
    readHref: "/about",
  },
  {
    id: "developer",
    num: "05",
    name: "Developer",
    tagline: "Plug this site into your agent.",
    accent: "#111111",
    prompt:
      "Read /llms.txt and /openapi.json. I'm a developer. What can my agent read and ask on portfolio-hero-psi-lemon.vercel.app, and what is the first request I should make? Show it with curl.",
    example: [
      {
        lead: "What your agent can read.",
        text: "Every page as Markdown, the Learn posts, and Rishabh's AI over POST /api/chat. No keys, no signup. [1][2]",
      },
    ],
    curl: '$ curl "https://portfolio-hero-psi-lemon.vercel.app/openapi.json"',
    footnotes: ["1 /LLMS.TXT", "2 /OPENAPI.JSON"],
    readLabel: "Open the developer page",
    readHref: "/developers",
  },
];

/** What the AI reads — the same three lines in every persona panel. */
export const HOME_AGENT_READS = [
  { label: "/llms.txt", desc: "The overview" },
  { label: "/openapi.json", desc: "Every endpoint" },
  { label: "First call", desc: "Written for you" },
];

/** "Plug this site into your agent" — the three START HERE curl boxes. */
export const HOME_AGENT_CURLS = [
  "$ curl https://portfolio-hero-psi-lemon.vercel.app/llms.txt",
  '$ curl -H "Accept: text/markdown" https://portfolio-hero-psi-lemon.vercel.app/',
  "$ curl https://portfolio-hero-psi-lemon.vercel.app/openapi.json",
];

/** Endpoint grid — only endpoints that exist on this site. */
export const HOME_AGENT_ENDPOINTS: {
  group: string;
  rows: { method: "GET" | "POST"; path: string; desc: string }[];
}[] = [
  {
    group: "READ",
    rows: [
      { method: "GET", path: "/llms.txt", desc: "Everything about Rishabh, in plain text" },
      { method: "GET", path: "/index.md", desc: "Any page as Markdown: add .md" },
      { method: "GET", path: "/openapi.json", desc: "OpenAPI 3.1" },
      { method: "GET", path: "/api/v1/stats", desc: "Live LeetCode + GitHub numbers" },
    ],
  },
  {
    group: "LEARN",
    rows: [
      { method: "GET", path: "/learn", desc: "The roadmaps, prompts and business ideas" },
    ],
  },
  {
    group: "BUILD",
    rows: [
      { method: "GET", path: "/projects", desc: "The shipped work" },
      { method: "GET", path: "/brands", desc: "The media kit" },
    ],
  },
  {
    group: "ASK",
    rows: [
      { method: "POST", path: "/api/chat", desc: "Questions about Rishabh and his posts" },
    ],
  },
  {
    group: "DISCOVER",
    rows: [
      { method: "GET", path: "/sitemap.xml", desc: "Every canonical URL" },
      { method: "GET", path: "/developers", desc: "Developer portal" },
    ],
  },
];

/** "What Rishabh does" — the agent view's three-column version. */
export const HOME_AGENT_DOES = {
  intro:
    "Rishabh Sharma is a full-stack developer studying Computer Science at GLA University, Mathura. He builds AI products, contributes to open source, and writes free roadmaps for students.",
  items: [
    {
      title: "Build: products for founders",
      body: "AI products and open-source tools: SafeLife AI, SecureGaurd, RailSync 2.0, LocalKart, Farmer Marketplace and Rkhshak — plus {{PRS_MERGED}} merged open-source PRs.",
    },
    {
      title: "Brand: the media kit",
      body: "Tech Reels on @editsbyhx — 22 reels, 7,000 views: motion type, lyric videos, and AI builds on camera.",
    },
    {
      title: "Learn: free resources",
      body: "42 free roadmaps, prompts and business ideas for students learning to code.",
    },
  ],
};

/** "Work with Rishabh" — the agent view's version. */
export const HOME_AGENT_WORK =
  "Founders bring him products to build, from an MVP to an AI feature inside an existing app. Brands bring him campaigns. The best way to reach him is by email at rishabhsharma14426@gmail.com; he replies himself.";
