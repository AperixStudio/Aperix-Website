"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FocusEvent, type MouseEvent } from "react";
import HashLink from "@/components/agency/HashLink";
import { CAROUSEL_SITES, caseStudyId, type LiveSite } from "@/lib/liveSites";
import "./WorkIndex.css";

const SERVICE_LINKS: Record<string, { href: string; label: string }> = {
  "Nails by Avy": { href: "/services#web-design", label: "web design" },
  "The Hidden Chapter": { href: "/ecommerce-websites", label: "ecommerce websites" },
  "POV Sync": { href: "/custom-software-development", label: "custom software development" },
  "Complete Trade Solutions": { href: "/web-design-for-tradies", label: "websites for tradies" },
  "National Roofing Solutions": { href: "/web-design-for-tradies", label: "websites for tradies" },
  Mully: { href: "/app-development", label: "app development" },
};

const FRAMES = [
  { key: "job", label: "The job", field: "problem" },
  { key: "built", label: "What we built", field: "solution" },
  { key: "result", label: "The result", field: "result" },
] as const;

const SCROLL_SETTLE_MS = 180;

function projectNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

function wheelDelta(event: WheelEvent) {
  const raw = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return raw * 16;
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) return raw * window.innerWidth;
  return raw;
}

function LiveLink({ href }: { href: string }) {
  if (href.startsWith("http")) {
    return (
      <a className="work-index__live" href={href} target="_blank" rel="noreferrer">
        View live
      </a>
    );
  }

  return (
    <Link className="work-index__live" href={href}>
      View live
    </Link>
  );
}

function FrameMedia({
  site,
  shot,
  active,
}: {
  site: LiveSite;
  shot?: string;
  active: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const image = shot ?? ("preview" in site ? site.preview : undefined);
  const video = "previewVideo" in site ? site.previewVideo : undefined;
  const videoMp4 = "previewVideoMp4" in site ? site.previewVideoMp4 : undefined;

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (active) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [active]);

  if (image) {
    return <img src={image} alt="" />;
  }

  if (!video && !videoMp4) return null;

  return (
    <video ref={videoRef} muted playsInline loop preload={active ? "metadata" : "none"}>
      {video ? <source src={video} type="video/webm" /> : null}
      {videoMp4 ? <source src={videoMp4} type="video/mp4" /> : null}
    </video>
  );
}

function WorkProject({
  site,
  index,
  open,
  coarse,
  onEnter,
  onLeave,
  onFocus,
  onBlur,
  onTap,
}: {
  site: LiveSite;
  index: number;
  open: boolean;
  coarse: boolean;
  onEnter: (id: string) => void;
  onLeave: (id: string) => void;
  onFocus: (id: string) => void;
  onBlur: (id: string) => void;
  onTap: (id: string) => void;
}) {
  const id = caseStudyId(site.name);
  const service = SERVICE_LINKS[site.name];
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || !open) return;

    let target = rail.scrollLeft;
    let frameId = 0;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return;

      const delta = wheelDelta(event);
      if (delta === 0) return;

      const max = rail.scrollWidth - rail.clientWidth;
      if (max <= 1) return;

      if (!frameId) target = rail.scrollLeft;
      const atStart = target <= 1;
      const atEnd = target >= max - 1;
      if ((delta > 0 && atEnd) || (delta < 0 && atStart)) return;

      event.preventDefault();
      event.stopPropagation();
      target = Math.min(max, Math.max(0, target + delta));
      if (frameId) return;
      frameId = requestAnimationFrame(() => {
        rail.scrollLeft = target;
        frameId = 0;
      });
    };

    rail.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      rail.removeEventListener("wheel", onWheel);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [open]);

  const tapRow = (event: MouseEvent<HTMLLIElement>) => {
    if (!coarse) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest("a, .work-index__rail")) return;
    onTap(id);
  };

  const blurRow = (event: FocusEvent<HTMLLIElement>) => {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    onBlur(id);
  };

  return (
    <li
      id={id}
      className={open ? "work-index__item is-open" : "work-index__item"}
      onMouseEnter={() => onEnter(id)}
      onMouseLeave={() => onLeave(id)}
      onFocus={() => onFocus(id)}
      onBlur={blurRow}
      onClick={tapRow}
    >
      <div className="work-index__wash" aria-hidden="true" />
      <div className="work-index__row">
        <span className="work-index__number" aria-hidden="true">
          {projectNumber(index)}
        </span>
        <h2 className="work-index__name">{site.name}</h2>
        <div className="work-index__body">
          <p className="work-index__summary">{site.summary}</p>
          {site.scope.length > 0 ? (
            <ul className="work-index__covers">
              {site.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {service ? (
            <p className="work-index__proof">
              See <Link href={service.href}>{service.label}</Link>.
            </p>
          ) : null}
        </div>
      </div>

      <div className="work-index__reveal">
        <div className="work-index__reveal-clip" inert={open ? undefined : true}>
          <div className="work-index__live-line">
            <div className="work-index__live-links">
              <LiveLink href={site.href} />
              <Link className="work-index__live" href={`/our-work/${id}`}>
                Read the case study
              </Link>
            </div>
          </div>
          <div
            className="work-index__rail"
            ref={railRef}
            role="region"
            aria-label={`${site.name} case study`}
          >
            {FRAMES.map((frame) => (
              <article className="work-index__frame" key={frame.key}>
                <div className="work-index__frame-media">
                  <FrameMedia
                    site={site}
                    shot={"frames" in site ? site.frames[frame.key] : undefined}
                    active={open}
                  />
                </div>
                <div className="work-index__frame-copy">
                  <p className="work-index__frame-label">{frame.label}</p>
                  <p className="work-index__frame-text">{site[frame.field]}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}

/** Case-study index. Rhino's Walk stays in the catalogue and off this list. */
export default function WorkIndex() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [coarse, setCoarse] = useState(false);
  const pointerRow = useRef<string | null>(null);
  const scrolling = useRef(false);
  const coarseRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: coarse)");
    const sync = () => {
      coarseRef.current = media.matches;
      setCoarse(media.matches);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      scrolling.current = true;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        scrolling.current = false;
        if (!coarseRef.current) setOpenId(pointerRow.current);
      }, SCROLL_SETTLE_MS);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  const enter = (id: string) => {
    pointerRow.current = id;
    if (coarseRef.current || scrolling.current) return;
    setOpenId(id);
  };

  const leave = (id: string) => {
    if (pointerRow.current === id) pointerRow.current = null;
    if (coarseRef.current || scrolling.current) return;
    setOpenId((current) => (current === id ? null : current));
  };

  const focus = (id: string) => {
    if (coarseRef.current) return;
    setOpenId(id);
  };

  const blur = (id: string) => {
    if (coarseRef.current) return;
    if (pointerRow.current === id) return;
    setOpenId((current) => (current === id ? null : current));
  };

  const tap = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="work-index">
      <header className="work-index__intro">
        <div>
          <p className="work-index__eyebrow">Our work</p>
          <h1 className="work-index__heading">
            Website case studies for businesses Aperix has created.
          </h1>
        </div>
        <p className="work-index__lede">
          Work we have shipped: a booking studio, a shop, a web app, a golf
          product for iOS and Android, and trade businesses in Melbourne and Victoria.
        </p>
      </header>

      <ol className="work-index__list">
        {CAROUSEL_SITES.map((site, index) => (
          <WorkProject
            key={site.name}
            site={site}
            index={index}
            open={openId === caseStudyId(site.name)}
            coarse={coarse}
            onEnter={enter}
            onLeave={leave}
            onFocus={focus}
            onBlur={blur}
            onTap={tap}
          />
        ))}
      </ol>

      <div className="work-index__close">
        <p className="work-index__close-copy">
          Want something in this line? Describe what you want to ship. We&apos;ll
          get in touch to talk through how we&apos;d do it.
        </p>
        <HashLink href="#contact" className="work-index__cta">
          Contact us
        </HashLink>
      </div>
    </div>
  );
}
