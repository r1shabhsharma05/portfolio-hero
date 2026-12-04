import { useLayoutEffect, useRef, useState } from "react";
import { PROFILE, PROJECTS, REELS, WORLDS } from "../data/site";
import { LEARN_POSTS } from "../data/learn";
import ReelCard from "../components/ReelCard";
import AgentView, { DevPortal } from "../components/AgentView";
import { useLiveStats } from "../hooks/useLiveStats";
import { HaloRingHero } from "@/components/ui/halo-ring-hero";
import {
  openAgentTransition,
  openWorldTransition,
  preloadWorldScene,
  WORLD_SCENES,
  type WorldId,
} from "../components/WorldTransition";

export default function Home({ onOpenChat }: { onOpenChat: () => void }) {
  const live = useLiveStats();
  const [view, setView] = useState<"human" | "agent">("human");
  // The site header stays hidden while the halo loading plays and fades in
  // once the intro has framed the page (onIntroEnd, T.end).
  const [introDone, setIntroDone] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const [headerH, setHeaderH] = useState(68);
  // The halo hero is 100svh tall but sits below the sticky header in flow,
  // so measure the header and subtract it — otherwise the headline/stats
  // bar clips below the fold.
  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const update = () => setHeaderH(Math.round(el.getBoundingClientRect().height));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <header ref={headerRef} className="site-header" data-home style={{ opacity: introDone ? 1 : 0, transition: "opacity .5s ease", pointerEvents: introDone ? "auto" : "none", position: introDone ? undefined : "absolute" }}>
        <div className="site-left" data-home>
          <a className="site-mark" href="/" aria-label="Rishabh Sharma, home">
            <span className="site-wordmark" aria-hidden="true">
              <span className="wordmark-name">
                <span className="wordmark-first">Rishabh</span>
                <span className="wordmark-last"> Sharma</span>.
              </span>
              <span className="wordmark-name wordmark-line">I build cool things with AI.</span>
            </span>
          </a>
          <nav className="world-nav" aria-label="Worlds">
            <span className="world-option">
              <span className="mode-slash" aria-hidden="true">/</span>
              <a className="world-link" style={{ "--world": "#2F55FF", "--world-on": "#FFFFFF" } as React.CSSProperties} href="/projects" onMouseEnter={() => preloadWorldScene()} onClick={(e) => { e.preventDefault(); openWorldTransition("/projects"); }}>Build</a>
            </span>
            <span className="world-option">
              <span className="mode-slash" aria-hidden="true">/</span>
              <a className="world-link" style={{ "--world": "#EF3B2D", "--world-on": "#FFFFFF" } as React.CSSProperties} href="/brands" onMouseEnter={() => preloadWorldScene(WORLD_SCENES.brand.scene)} onClick={(e) => { e.preventDefault(); openWorldTransition("/brands", "brand"); }}>Brand</a>
            </span>
            <span className="world-option">
              <span className="mode-slash" aria-hidden="true">/</span>
              <a className="world-link" style={{ "--world": "#FFC81A", "--world-on": "#111111" } as React.CSSProperties} href="/learn" onMouseEnter={() => preloadWorldScene(WORLD_SCENES.learn.scene)} onClick={(e) => { e.preventDefault(); openWorldTransition("/learn", "learn"); }}>Learn</a>
            </span>
            <span className="world-option">
              <span className="mode-slash" aria-hidden="true">/</span>
              <a className="world-link" style={{ "--world": "#16A34A", "--world-on": "#FFFFFF" } as React.CSSProperties} href="/oss" onMouseEnter={() => preloadWorldScene(WORLD_SCENES.oss.scene)} onClick={(e) => { e.preventDefault(); openWorldTransition("/oss", "oss"); }}>OSS</a>
            </span>
            <span className="world-option">
              <span className="mode-slash" aria-hidden="true">/</span>
              <a className="world-link" style={{ "--world": "#111111", "--world-on": "#F3F3F1" } as React.CSSProperties} href="/rishabh-sharma-resume.pdf" download="Rishabh-Sharma-Resume.pdf">Resume</a>
            </span>
          </nav>
        </div>
        <div className="mode-switch" data-mode={view} role="group" aria-label="View this page as">
          <span className="mode-option">
            <button
              type="button"
              aria-pressed={view === "human"}
              onClick={() => {
                setView("human");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Human
            </button>
          </span>
          <span className="mode-option">
            <span className="mode-slash" aria-hidden="true">/</span>
            <button
              type="button"
              aria-pressed={view === "agent"}
              onClick={() => { if (view !== "agent") openAgentTransition(() => setView("agent")); }}
              onMouseEnter={() => preloadWorldScene("/sky-agent.webp")}
            >
              Agent
            </button>
          </span>
        </div>
      </header>

      <main>
        <h1 className="visually-hidden">Rishabh Sharma — Full-stack Developer &amp; Creator</h1>
        {view === "human" ? (
          <>
            {/* hero — Halo Ring Hero, exactly as the component ships it:
                loading count + ring of reel posters + sky + dive, then the
                page frames itself (nav, headline, live stats). */}
            <HaloRingHero
              height={introDone ? `calc(100svh - ${headerH}px)` : "100svh"}
              name="Rishabh"
              nameSuffix=" Sharma"
              cards={REELS.map((r) => r.thumb)}
              cardColors={REELS.map((r) => (r.world === "build" ? "#2f55ff" : r.world === "brand" ? "#ef3b2d" : "#ffc81a"))}
              cardLinks={REELS.map((r) => r.url)}
              sky="/sky.webp"
              links={[
                { label: "Build", href: "/projects" },
                { label: "Brand", href: "/brands" },
                { label: "Learn", href: "/learn" },
              ]}
              headline={[
                [
                  { text: "I build products for " },
                  {
                    text: "founders",
                    underline: true,
                    color: "#2f55ff",
                    fillText: "#fff",
                    href: "/projects",
                    sup: "01",
                    preview: {
                      kind: "card",
                      world: "BUILD",
                      image: "/projects/secureguard.webp",
                      video: null,
                      views: null,
                      caption: "SecureGaurd · SafeLife · RailSync — 8 products, shipped.",
                    },
                  },
                  { text: ", campaigns for " },
                  {
                    text: "brands",
                    underline: true,
                    color: "#ef3b2d",
                    fillText: "#fff",
                    href: "/brands",
                    sup: "02",
                    preview: {
                      kind: "card",
                      world: "BRAND",
                      image: "/reels/portfolio-reel.webp",
                      video: "/reels/portfolio-reel-preview.mp4",
                      views: null,
                      caption: "The @editsbyhx showreel — motion type, lyric videos, AI builds on camera.",
                    },
                  },
                ],
                [
                  { text: "and free roadmaps for " },
                  {
                    text: "students",
                    underline: true,
                    color: "#ffc81a",
                    fillText: "#111",
                    href: "/learn",
                    sup: "03",
                    preview: {
                      kind: "card",
                      world: "LEARN",
                      image: "/reels/gemini.webp",
                      video: "/reels/gemini-preview.mp4",
                      views: "127",
                      caption: "Free roadmaps, prompts and build write-ups.",
                    },
                  },
                  { text: ". Or just " },
                  {
                    text: "talk to my AI",
                    underline: true,
                    color: "#111",
                    fillText: "#f3f3f1",
                    action: "chat",
                    sup: "04",
                    preview: {
                      kind: "ai",
                      ask: "What are you working on?",
                      meta: "Rishabh's AI · ask about a build, an open-source project or where to start learning",
                    },
                  },
                  { text: "." },
                ],
              ]}
              stats={[
                { value: live.leetcode, label: "LeetCode solved" },
                { value: live.contributions, label: `GitHub contributions in ${live.year}` },
                { value: live.prsMerged, label: "Pull requests merged" },
              ]}
              loadingLabel="Loading reels"
              nav={false}
              onIntroEnd={() => setIntroDone(true)}
              onTalkToAi={onOpenChat}
            />

            {/* reels grid */}
            <section className="section" id="reels" aria-label="Reels">
              <p className="section-label">Reels — @editsbyhx</p>
              <h2 className="section-title">Tech, explained in 60 seconds.</h2>
              <p className="section-body">
                Short Reels on AI tools, open source and what is actually happening in tech — view
                counts are live totals per Reel.
              </p>
              <div className="reels-grid">
                {REELS.map((reel) => (
                  <ReelCard key={reel.id} reel={reel} />
                ))}
              </div>
            </section>

            {/* what Rishabh does */}
            <section className="section" id="about" aria-label="What Rishabh does">
              <p className="section-label">What Rishabh does</p>
              <h2 className="section-title">Full-stack developer. Open-source contributor. Creator.</h2>
              <p className="section-body">
                Rishabh Sharma is a 19-year-old full-stack developer studying Computer Science at GLA
                University, Mathura. He ships real products — a safety app with live SOS, a campus
                marketplace, an escrow-backed farmer platform — and contributes to open source:{" "}
                <strong>{live.prsMerged} pull requests merged</strong> across Jenkins, WordPress/Gutenberg and
                more. He also makes tech Reels as <strong>@editsbyhx</strong> and runs a faceless
                history channel on YouTube. No internship yet — everything here is built, not claimed.
              </p>
            </section>

            {/* worlds */}
            <section className="section" id="worlds" aria-label="Three worlds">
              <p className="section-label">Three worlds</p>
              <h2 className="section-title">Build. Brand. Learn.</h2>
              <div className="worlds-grid">
                {WORLDS.map((w) => (
                  <a
                    key={w.id}
                    className="world-card"
                    href={w.link}
                    style={{ "--world": w.id === "build" ? "var(--world-build)" : w.id === "brand" ? "var(--world-brand)" : "var(--world-learn)" } as React.CSSProperties}
                    onMouseEnter={() => preloadWorldScene(WORLD_SCENES[w.id as WorldId].scene)}
                    onClick={(e) => { e.preventDefault(); openWorldTransition(w.link, w.id as WorldId); }}
                  >
                    <h3>{w.title}</h3>
                    <p>{w.body}</p>
                    <span className="world-link-label">{w.linkLabel}</span>
                  </a>
                ))}
              </div>
            </section>

            {/* projects */}
            <section className="section" id="projects" aria-label="Projects">
              <p className="section-label">Build — projects</p>
              <h2 className="section-title">Eight products, shipped.</h2>
              <div className="projects-grid">
                {PROJECTS.map((p) => (
                  <article key={p.name} className="project-card">
                    <img src={p.image} alt={`${p.name} — ${p.tagline}`} loading="lazy" decoding="async" />
                    <div className="body">
                      <h3>{p.name}</h3>
                      <p className="tagline">{p.tagline}</p>
                      <p>{p.description}</p>
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer">
                          Live ↗
                        </a>
                      )}
                      <a href={p.repo} target="_blank" rel="noreferrer">
                        GitHub ↗
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* learn posts */}
            <section className="section" id="learn" aria-label="Learn">
              <p className="section-label">Learn — write-ups</p>
              <h2 className="section-title">What I learned, written down.</h2>
              <div className="projects-grid">
                {LEARN_POSTS.slice(0, 6).map((post) => (
                  <article key={post.url} className="project-card">
                    <div className="body">
                      <p className="tagline">{post.type}</p>
                      <h3>{post.title}</h3>
                      <a href={post.url}>Read the write-up ↗</a>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* work with Rishabh */}
            <section className="section work-with" id="contact" aria-label="Work with Rishabh">
              <p className="section-label">Work with Rishabh</p>
              <h2 className="section-title">Have something to build? Let&apos;s talk.</h2>
              <p className="section-body">
                Internships, freelance, open-source collaboration, or just a question about one of the
                products above — the fastest way to reach him is email.
              </p>
              <div className="contact-ctas">
                <a className="big-cta" href={`mailto:${PROFILE.email}`}>
                  {PROFILE.email} <span className="arrow">↗</span>
                </a>
                <a className="resume-cta" href="/rishabh-sharma-resume.pdf" download="Rishabh-Sharma-Resume.pdf">
                  Download resume <span className="arrow">↓</span>
                </a>
              </div>
            </section>

            <DevPortal />
          </>
        ) : (
          <AgentView />
        )}
      </main>

      {view === "human" && (
        <footer className="site-footer">
          <span>© 2026 Rishabh Sharma</span>
          <nav aria-label="Footer">
            <a href="https://github.com/r1shabhsharma05">GitHub</a>
            <a href="https://www.linkedin.com/in/rishabh-sharma-342575438/">LinkedIn</a>
            <a href="https://www.instagram.com/editsbyhx">Instagram</a>
            <a href="https://www.youtube.com/@UntoldHx">YouTube</a>
            <a href="/rishabh-sharma-resume.pdf" download="Rishabh-Sharma-Resume.pdf">Resume</a>
            <a href="/privacy">Privacy</a>
          </nav>
        </footer>
      )}
    </>
  );
}
