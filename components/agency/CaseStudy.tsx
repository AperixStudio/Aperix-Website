import Link from "next/link";
import BackPill from "@/components/agency/BackPill";
import { CAROUSEL_SITES, LIVE_SITES, caseStudyId, type LiveSite } from "@/lib/liveSites";
import "./CaseStudy.css";

const CHAPTERS = [
  { key: "job", title: "The job", field: "problem" },
  { key: "built", title: "What we built", field: "solution" },
  { key: "result", title: "The result", field: "result" },
] as const;

function chapterImage(site: LiveSite, key: (typeof CHAPTERS)[number]["key"]) {
  if ("frames" in site) return site.frames[key];
  return undefined;
}

function heroMedia(site: LiveSite) {
  if ("frames" in site) return { kind: "image" as const, src: site.frames.job };
  if ("preview" in site) return { kind: "image" as const, src: site.preview };
  const video = "previewVideo" in site ? site.previewVideo : undefined;
  const videoMp4 = "previewVideoMp4" in site ? site.previewVideoMp4 : undefined;
  if (video || videoMp4) return { kind: "video" as const, video, videoMp4 };
  return null;
}

function LiveLink({ href, children }: { href: string; children: string }) {
  if (href.startsWith("http")) {
    return (
      <a className="case-study__live" href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link className="case-study__live" href={href}>
      {children}
    </Link>
  );
}

export default function CaseStudy({ site }: { site: LiveSite }) {
  const sequence = CAROUSEL_SITES.some((item) => item.name === site.name) ? CAROUSEL_SITES : LIVE_SITES;
  const index = sequence.findIndex((item) => item.name === site.name);
  const next = sequence[(index + 1) % sequence.length];
  const hero = heroMedia(site);

  return (
    <article className="case-study">
      <BackPill href="/our-work" />

      <header className="case-study__intro">
        <div>
          <p className="case-study__eyebrow">{site.label}</p>
          <h1 className="case-study__title">{site.name}</h1>
        </div>
        <div className="case-study__intro-copy">
          <p>{site.summary}</p>
          <p className="case-study__meta">
            {site.client} · {site.location} · {site.status}
          </p>
        </div>
      </header>

      {hero?.kind === "image" ? (
        <img className="case-study__hero" src={hero.src} alt="" />
      ) : null}
      {hero?.kind === "video" ? (
        <video className="case-study__hero" autoPlay muted loop playsInline>
          {hero.video ? <source src={hero.video} type="video/webm" /> : null}
          {hero.videoMp4 ? <source src={hero.videoMp4} type="video/mp4" /> : null}
        </video>
      ) : null}

      <div className="case-study__actions">
        <LiveLink href={site.href}>View live</LiveLink>
      </div>

      <ol className="case-study__chapters">
        {CHAPTERS.map((chapter) => {
          const image = chapterImage(site, chapter.key);
          const shownInHero = hero?.kind === "image" && image === hero.src;
          return (
            <li key={chapter.key}>
              <h2>{chapter.title}</h2>
              <p>{site[chapter.field]}</p>
              {image && !shownInHero ? <img src={image} alt="" /> : null}
            </li>
          );
        })}
      </ol>

      <section className="case-study__notes">
        <p>{site.beforeAfter}</p>
        <p>{site.impact}</p>
      </section>

      {site.scope.length > 0 ? (
        <ul className="case-study__scope">
          {site.scope.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}

      <ul className="case-study__proof">
        {site.proofLibrary.map((note) => (
          <li key={note.label}>
            <p>{note.label}</p>
            <p>{note.text}</p>
          </li>
        ))}
      </ul>

      {next ? (
        <p className="case-study__next">
          Next <Link href={`/our-work/${caseStudyId(next.name)}`}>{next.name}</Link>
        </p>
      ) : null}
    </article>
  );
}
