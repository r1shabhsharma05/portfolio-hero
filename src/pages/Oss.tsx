import { useEffect, useMemo, useState } from "react";
import CursorLabel from "../components/CursorLabel";
import AgentView from "../components/AgentView";
import {
  openAgentTransition,
  openWorldTransition,
  preloadWorldScene,
  revealWorldTransition,
  shouldShowWorldTransition,
  WORLD_SCENES,
} from "../components/WorldTransition";
import { NAV_WORLDS, OSS_OPEN_PRS, OSS_REPOS, PROFILE } from "../data/site";
import { useLiveStats } from "../hooks/useLiveStats";

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        left: (i * 13 + 4) % 100,
        top: ((i * 29 + 12) % 70) + 8,
        size: 8 + (i % 3) * 4,
      })),
    []
  );
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size * 0.7,
          }}
        />
      ))}
    </div>
  );
}

function useOssStats() {
  const live = useLiveStats();
  return [
    { value: String(live.prsMerged), label: "Pull requests merged" },
    { value: String(live.prsOpen), label: "Pull requests open" },
    { value: String(OSS_REPOS.length), label: "Repositories contributed to" },
    { value: live.contributions.toLocaleString("en-US"), label: `GitHub contributions in ${live.year}` },
  ];
}

export default function Oss() {
  const [view, setView] = useState<"human" | "agent">("human");
  const ossStats = useOssStats();
  const live = useLiveStats();
  const [headerHidden, setHeaderHidden] = useState(false);
  // World transition (the reference's mechanism): arriving from another page, the
  // full-screen sky scene is already covering; it morphs into the hero.
  const [showTransition] = useState(() => shouldShowWorldTransition());
  useEffect(() => {
    if (!showTransition) return;
    const cleanup = revealWorldTransition();
    return cleanup;
    // Mount-only: the reveal runs once, on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHeaderHidden(y > 140 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll zoom (the reference's --hero-p): the sky inside the hero grows to 1.3x and
  // sinks 22% as the hero scrolls out; a paper veil fades in over it.
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-world-hero]");
    if (!hero || reducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = hero.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
      hero.style.setProperty("--hero-p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const mergedTotal = OSS_REPOS.reduce((n, r) => n + r.prs.length, 0);

  return (
    <div className="oss-page">
      <CursorLabel />
      {showTransition && (
        <div
          className="world-transition is-covered"
          aria-hidden="true"
          style={{ "--scene": `url("${WORLD_SCENES.oss.scene}")` } as React.CSSProperties}
        >
          <div className="world-transition-scene">
            <span className="world-transition-name">
              <span>{WORLD_SCENES.oss.name}.</span>
            </span>
          </div>
          <i className="world-transition-light" />
        </div>
      )}
      <header className={`site-header${headerHidden ? " is-hidden" : ""}`}>
        <div className="site-left">
          <a className="site-mark" href="/" aria-label="Rishabh Sharma, home">
            <span className="site-wordmark" aria-hidden="true">
              <span className="wordmark-name">
                <span className="wordmark-first">Rishabh</span>
                <span className="wordmark-last"> Sharma</span>.
              </span>
              <span className="wordmark-name wordmark-line">
                I build cool things with AI.
              </span>
            </span>
          </a>
          <nav className="world-nav" aria-label="Worlds">
            {NAV_WORLDS.map((w) => (
              <span className="world-option" key={w.id}>
                <span className="mode-slash" aria-hidden="true">
                  /
                </span>
                <a
                  className="world-link"
                  style={
                    {
                      "--world": w.color,
                      "--world-on": w.text,
                    } as React.CSSProperties
                  }
                  href={w.href}
                  {...(w.id === "oss" ? { "aria-current": "page" } : {})}
                  onMouseEnter={() => preloadWorldScene(WORLD_SCENES[w.id].scene)}
                  onClick={(e) => {
                    if (w.id === "oss") return;
                    e.preventDefault();
                    openWorldTransition(w.href, w.id);
                  }}
                >
                  {w.label}
                </a>
              </span>
            ))}
            <span className="world-option">
              <span className="mode-slash" aria-hidden="true">
                /
              </span>
              <a
                className="world-link"
                style={{ "--world": "#111111", "--world-on": "#F3F3F1" } as React.CSSProperties}
                href="/rishabh-sharma-resume.pdf"
                download="Rishabh-Sharma-Resume.pdf"
              >
                Resume
              </a>
            </span>
          </nav>
        </div>
        <div
          className="mode-switch"
          data-mode={view}
          role="group"
          aria-label="View this page as"
          style={{ "--world": "#16A34A" } as React.CSSProperties}
        >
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
            <span className="mode-slash" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              aria-pressed={view === "agent"}
              onClick={() => {
                if (view !== "agent") openAgentTransition(() => setView("agent"));
              }}
              onMouseEnter={() => preloadWorldScene("/sky-agent.webp")}
            >
              Agent
            </button>
          </span>
        </div>
      </header>

      <main>
        {view === "human" ? (
          <>
            <section
              className="oss-hero"
              aria-label="Open source"
              data-world-hero
            >
              <Petals />
              <div className="oss-hero-copy">
                <p className="oss-eyebrow">Open Source — Contributions</p>
                <h1>
                  I contribute to the{" "}
                  <span className="oss-underline">software I use.</span>
                </h1>
                <p>
                  Open source is where I learn fastest. {live.prsMerged} pull
                  requests merged into other people&apos;s projects — Jenkins,
                  WordPress/Gutenberg, LocalKart, Farmer Marketplace and more.
                  Every PR below is a real one, linked to GitHub. The list is
                  a snapshot from 5 December 2026; the counts above are live.
                </p>
              </div>
            </section>

            <section className="oss-stats" aria-label="Numbers">
              {ossStats.map((s) => (
                <div className="oss-stat" key={s.label}>
                  <span className="oss-stat-value">{s.value}</span>
                  <span className="oss-stat-label">{s.label}</span>
                </div>
              ))}
            </section>

            <section className="section oss-merged" aria-label="Merged pull requests">
              <p className="section-label">Merged — by repository</p>
              <h2 className="section-title">Merged, upstream.</h2>
              <p className="section-body">
                {mergedTotal} pull requests merged into {OSS_REPOS.length}{" "}
                repositories. Each one reviewed and merged by the
                project&apos;s maintainers — not my own forks.
              </p>
              {OSS_REPOS.map((r) => (
                <article className="oss-repo" key={r.repo}>
                  <div className="oss-repo-head">
                    <a
                      className="oss-repo-name"
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {r.repo} ↗
                    </a>
                    <span className="oss-repo-count">
                      {r.prs.length} merged
                    </span>
                  </div>
                  <p className="oss-repo-blurb">{r.blurb}</p>
                  <ul className="oss-prs">
                    {r.prs.map((p) => (
                      <li key={p.number}>
                        <a href={p.url} target="_blank" rel="noreferrer">
                          <span className="oss-pr-num">#{p.number}</span>{" "}
                          {p.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </section>

            <section className="section oss-open" aria-label="Open pull requests">
              <p className="section-label">Open now</p>
              <h2 className="section-title">Awaiting review.</h2>
              <p className="section-body">
                Open pull requests to other people&apos;s projects, waiting on
                maintainer review. Dify, Gutenberg, RailSync and more.
              </p>
              <ul className="oss-prs">
                {OSS_OPEN_PRS.map((p) => (
                  <li key={`${p.repo}#${p.number}`}>
                    <a href={p.url} target="_blank" rel="noreferrer">
                      <span className="oss-pr-repo">{p.repo}</span>{" "}
                      <span className="oss-pr-num">#{p.number}</span>{" "}
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section className="section oss-cta" aria-label="Work with Rishabh">
              <h2 className="section-title">Have a repo that needs a hand?</h2>
              <a
                className="oss-cta-link"
                href="https://github.com/r1shabhsharma05"
                target="_blank"
                rel="noreferrer"
              >
                See it on GitHub <span aria-hidden="true">↗</span>
              </a>
            </section>
          </>
        ) : (
          <AgentView />
        )}
      </main>

      {view === "human" && (
        <footer className="site-footer oss-footer">
          <span>© 2026 Rishabh Sharma</span>
          <nav aria-label="Footer">
            <a href="https://github.com/r1shabhsharma05">GitHub</a>
            <a href="https://www.linkedin.com/in/rishabh-sharma-342575438/">
              LinkedIn
            </a>
            <a href="https://www.instagram.com/editsbyhx">Instagram</a>
            <a href="https://www.youtube.com/@UntoldHx">YouTube</a>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/developers">Developers</a>
            <a href="/privacy">Privacy</a>
          </nav>
        </footer>
      )}
    </div>
  );
}
