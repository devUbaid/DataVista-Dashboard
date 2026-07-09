import { useEffect, useRef, useState } from "react";

/**
 * Format numbers.
 */
const fmt = (v) => (v == null ? "—" : Number(v).toLocaleString());
const dec = (v) => (v == null ? "—" : v);

const SLIDES = [
  {
    key: "overview",
    img: "/hero-1.png",
    title: "Global Insights Overview",
    sub: "Explore intensity, likelihood and relevance signals across sectors, regions, topics and countries — filter on the left to drill in.",
    stats: (k) => [
      { num: fmt(k?.totalRecords), cap: "Insights" },
      { num: fmt(k?.countryCount), cap: "Countries" },
      { num: fmt(k?.topicCount), cap: "Topics" },
      { num: dec(k?.avgIntensity), cap: "Avg Intensity" },
    ],
  },
  {
    key: "signals",
    img: "/hero-2.png",
    title: "Signal Strength",
    sub: "How intense, likely and relevant are these trends? Track the three core signals across your current selection.",
    stats: (k) => [
      { num: dec(k?.avgIntensity), cap: "Avg Intensity" },
      { num: dec(k?.avgLikelihood), cap: "Avg Likelihood" },
      { num: dec(k?.avgRelevance), cap: "Avg Relevance" },
      { num: fmt(k?.totalRecords), cap: "Insights" },
    ],
  },
  {
    key: "coverage",
    img: "/hero-3.png",
    title: "Coverage & Reach",
    sub: "The breadth of the dataset — the sectors, regions and sources feeding these insights from around the world.",
    stats: (k) => [
      { num: fmt(k?.sectorCount), cap: "Sectors" },
      { num: fmt(k?.regionCount), cap: "Regions" },
      { num: fmt(k?.sourceCount), cap: "Sources" },
      { num: fmt(k?.countryCount), cap: "Countries" },
    ],
  },
];
const ROTATE_MS = 5000;

export default function Hero({ kpis }) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(SLIDES.map(() => false));
  const paused = useRef(false);

  // Auto-advance (paused on hover).
  useEffect(() => {
    const t = setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % SLIDES.length);
    }, ROTATE_MS);
    return () => clearInterval(t);
  }, []);

  const markLoaded = (i) =>
    setLoaded((prev) => {
      if (prev[i]) return prev;
      const next = [...prev];
      next[i] = true;
      return next;
    });

  const slide = SLIDES[active];

  return (
    <div
      className="hero"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      {/* keyed so the content re-animates (fades in) on each slide change */}
      <div className="hero-content" key={slide.key}>
        <h2>{slide.title}</h2>
        <div className="hero-sub">{slide.sub}</div>
        <div className="hero-stats">
          {slide.stats(kpis).map((h) => (
            <div className="hero-stat" key={h.cap}>
              <div className="num">{h.num}</div>
              <div className="cap">{h.cap}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        {SLIDES.map((s, i) => (
          <img
            key={s.img}
            src={s.img}
            alt=""
            className="hero-img"
            style={{ opacity: loaded[i] && i === active ? 1 : 0 }}
            onLoad={() => markLoaded(i)}
            onError={() => {}}
          />
        ))}

        {!loaded[active] && (
          <div className="hero-orb">
            <span />
            <span />
            <span />
          </div>
        )}

        <div className="hero-dots">
          {SLIDES.map((s, i) => (
            <button
              key={s.key}
              className={`hero-dot ${i === active ? "on" : ""}`}
              onClick={() => setActive(i)}
              aria-label={`Show slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
