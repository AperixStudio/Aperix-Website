"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import TrackedContactLink from "@/components/analytics/TrackedContactLink";
import HashLink from "@/components/agency/HashLink";
import ReceptionistMascot from "@/components/agency/ReceptionistMascot";
import { LIVE_SITES, caseStudyId } from "@/lib/liveSites";
import { STUDIO_SERVICES } from "@/lib/services-content";
import "./ServicesIndex.css";

function exampleImage(name: string) {
  const site = LIVE_SITES.find((item) => item.name === name);
  if (!site) return undefined;
  if ("frames" in site) return site.frames.job;
  if ("preview" in site) return site.preview;
  return undefined;
}

type Funnel = {
  x: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
};

function rule(x: number, y: number, width: number, height: number): CSSProperties {
  return {
    left: `${x}px`,
    top: `${y}px`,
    width: `${Math.max(width, 0)}px`,
    height: `${Math.max(height, 0)}px`,
  };
}

/** Right-angle arms: out from the row, up or down, then across. */
function funnelRules(funnel: Funnel): CSSProperties[] {
  const elbow = 36;
  const knee = Math.min(funnel.width, funnel.x + elbow);
  const far = Math.max(knee, funnel.width - 1);
  const { x, top, bottom, height } = funnel;

  return [
    rule(x, top, knee - x, 1),
    rule(knee, Math.min(top, 0), 1, Math.abs(top)),
    rule(knee, 0, far - knee, 1),
    rule(x, bottom, knee - x, 1),
    rule(knee, bottom, 1, Math.max(0, height - bottom)),
    rule(knee, Math.max(0, height - 1), far - knee, 1),
  ];
}

/** One service at a time. Hover opens the rules into a funnel on the right. */
export default function ServicesIndex() {
  const [activeId, setActiveId] = useState(STUDIO_SERVICES[0].id);
  const [funnel, setFunnel] = useState<Funnel | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const fromDeck = useRef(false);
  const lockingDeck = useRef(false);
  const touchStart = useRef({ x: 0, y: 0 });
  const active = STUDIO_SERVICES.find((service) => service.id === activeId) ?? STUDIO_SERVICES[0];
  const activeIndex = STUDIO_SERVICES.findIndex((service) => service.id === active.id);

  const mobileDeck = () => window.matchMedia("(max-width: 799px)").matches;

  const centerDeck = (index: number, behavior: ScrollBehavior) => {
    const nav = navRef.current;
    const row = rowRefs.current[index];
    if (!nav || !row || !mobileDeck()) return;
    const left = row.offsetLeft - (nav.clientWidth - row.offsetWidth) / 2;
    lockingDeck.current = true;
    nav.scrollTo({ left, behavior });
    window.setTimeout(() => {
      lockingDeck.current = false;
    }, behavior === "smooth" ? 480 : 40);
  };

  useLayoutEffect(() => {
    const board = boardRef.current;
    const row = rowRefs.current[activeIndex];
    if (!board || !row) return;

    const measure = () => {
      const boardBox = board.getBoundingClientRect();
      const rowBox = row.getBoundingClientRect();
      setFunnel({
        x: rowBox.right - boardBox.left,
        top: rowBox.top - boardBox.top,
        bottom: rowBox.bottom - boardBox.top,
        width: boardBox.width,
        height: boardBox.height,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(board);
    return () => observer.disconnect();
  }, [activeIndex]);

  useEffect(() => {
    if (fromDeck.current) {
      fromDeck.current = false;
      return;
    }
    centerDeck(activeIndex, "smooth");
  }, [activeIndex]);

  const onDeckScroll = () => {
    const nav = navRef.current;
    if (!nav || !mobileDeck() || lockingDeck.current) return;
    const center = nav.scrollLeft + nav.clientWidth / 2;
    let best = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    rowRefs.current.forEach((row, index) => {
      if (!row) return;
      const mid = row.offsetLeft + row.offsetWidth / 2;
      const dist = Math.abs(mid - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });
    const next = STUDIO_SERVICES[best];
    if (!next || next.id === activeId) return;
    fromDeck.current = true;
    setActiveId(next.id);
  };

  const swipeTo = (direction: number) => {
    const next = activeIndex + direction;
    if (next < 0 || next >= STUDIO_SERVICES.length) return;
    setActiveId(STUDIO_SERVICES[next].id);
  };

  const onPanelTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onPanelTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!mobileDeck()) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    swipeTo(dx < 0 ? 1 : -1);
  };

  return (
    <div className="services-index services-stage">
      <header className="services-index__intro">
        <div>
          <p className="services-index__eyebrow">Services</p>
          <h1 className="services-index__heading services-stage__heading">
            What we build
          </h1>
        </div>
        <p className="services-index__lede">
          Five offers. Pick one. The work behind it stays small, and the full story lives on Our Work.
        </p>
      </header>

      <div className="services-stage__board" ref={boardRef}>
        <div
          className="services-stage__nav"
          role="tablist"
          aria-label="Services"
          ref={navRef}
          onScroll={onDeckScroll}
        >
          {STUDIO_SERVICES.map((service, index) => {
            const selected = service.id === active.id;
            return (
              <button
                key={service.id}
                ref={(node) => {
                  rowRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`service-tab-${service.id}`}
                className={selected ? "services-stage__pick is-active" : "services-stage__pick"}
                aria-selected={selected}
                aria-controls="service-panel"
                onMouseEnter={() => setActiveId(service.id)}
                onFocus={() => setActiveId(service.id)}
                onClick={() => setActiveId(service.id)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {service.name}
              </button>
            );
          })}
        </div>

        {funnel ? (
          <div className="services-stage__funnel" aria-hidden="true">
            {funnelRules(funnel).map((style, index) => (
              <span className="services-stage__arm" style={style} key={index} />
            ))}
          </div>
        ) : null}

        <div
          className="services-stage__panel"
          role="tabpanel"
          id="service-panel"
          aria-labelledby={`service-tab-${active.id}`}
          key={active.id}
          onTouchStart={onPanelTouchStart}
          onTouchEnd={onPanelTouchEnd}
        >
          <p className="services-stage__summary">{active.summary}</p>
          {active.covers.length > 0 ? (
            <ul className="services-index__covers">
              {active.covers.map((cover) => (
                <li key={cover}>{cover}</li>
              ))}
            </ul>
          ) : null}

          {active.id === "ai-receptionist" ? (
            <div className="services-stage__receptionist">
              <ReceptionistMascot />
              {active.call ? (
                <p className="services-index__proof">
                  Call the bot on{" "}
                  <TrackedContactLink href={active.call.href} event="contact_phone" line="receptionist">
                    {active.call.number}
                  </TrackedContactLink>
                  .
                </p>
              ) : null}
            </div>
          ) : null}

          {active.caseStudies && active.caseStudies.length > 0 ? (
            <ul className="services-stage__chips">
              {active.caseStudies.map((study) => {
                const image = exampleImage(study.name);
                return (
                  <li key={study.name}>
                    <Link className="services-stage__chip" href={`/our-work/${caseStudyId(study.name)}`}>
                      {image ? <img src={image} alt="" /> : null}
                      <span>{study.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : null}

          {active.pages && active.pages.length > 0 ? (
            <p className="services-index__proof">
              {active.pages.map((page) => (
                <span key={page.href}>
                  {page.before}
                  <Link href={page.href}>{page.label}</Link>
                  {page.after}
                </span>
              ))}
            </p>
          ) : null}
        </div>
        <div className="services-stage__dots" aria-hidden="true">
          {STUDIO_SERVICES.map((service, index) => (
            <span key={service.id} className={index === activeIndex ? "is-active" : undefined} />
          ))}
        </div>
      </div>

      <div className="services-index__close">
        <p className="services-index__close-copy">
          Don&apos;t see the exact thing? Describe what you want to ship. We&apos;ll
          get in touch to talk through how we&apos;d do it.
        </p>
        <HashLink href="#contact" className="services-index__cta">
          Contact us
        </HashLink>
      </div>
    </div>
  );
}
