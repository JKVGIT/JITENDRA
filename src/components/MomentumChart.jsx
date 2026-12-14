import { useMemo, useState } from "react";
import { Star, TrendingUp } from "lucide-react";
import { chartData } from "../data/portfolio.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const VIEW_W = 720;
const VIEW_H = 224;
const PAD = { top: 18, right: 14, bottom: 16, left: 30 };

function buildCurve(points) {
  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    const previous = points[index - 1];
    const midX = (previous.x + point.x) / 2;
    return `${path} C ${midX} ${previous.y}, ${midX} ${point.y}, ${point.x} ${point.y}`;
  }, "");
}

export default function MomentumChart({ dark = false }) {
  const { t } = useLanguage();
  const [year, setYear] = useState(2026);
  const [mode, setMode] = useState("projects");
  const [hover, setHover] = useState(null);

  const data = chartData[year];
  const mainColor = dark ? "#C9A0FF" : "#6A0DAD";
  const secondColor = dark ? "#FFD36A" : "#C9A0FF";
  const axisColor = dark ? "rgba(235,217,255,.45)" : "rgba(36,0,47,.45)";
  const gridColor = dark ? "rgba(235,217,255,.11)" : "rgba(36,0,47,.1)";

  const { mainPoints, secondPoints, max, total, peak } = useMemo(() => {
    const values = data.points.map((point) => point[mode]);
    const secondaryValues = data.points.map((point) => (mode === "projects" ? point.hours : point.projects));
    const maxValue = Math.max(...values, ...secondaryValues, 4) * 1.16;
    const innerWidth = VIEW_W - PAD.left - PAD.right;
    const innerHeight = VIEW_H - PAD.top - PAD.bottom;

    const toPoints = (series) =>
      series.map((point, index) => ({
        x: PAD.left + (innerWidth / Math.max(series.length - 1, 1)) * index,
        y: PAD.top + innerHeight - (point / maxValue) * innerHeight,
        value: point,
      }));

    return {
      mainPoints: toPoints(values),
      secondPoints: toPoints(secondaryValues),
      max: maxValue,
      total: values.reduce((sum, value) => sum + value, 0),
      peak: data.points.reduce((best, point) => (point[mode] > best[mode] ? point : best), data.points[0]),
    };
  }, [data, mode]);

  const mainCurve = buildCurve(mainPoints);
  const secondCurve = buildCurve(secondPoints);
  const baseline = VIEW_H - PAD.bottom;
  const areaPath = `${mainCurve} L ${mainPoints[mainPoints.length - 1].x} ${baseline} L ${mainPoints[0].x} ${baseline} Z`;
  const activeIndex = hover ?? data.points.length - 1;
  const activePoint = mainPoints[activeIndex];
  const activeData = data.points[activeIndex];
  const activePercent = ((activePoint.x - PAD.left) / (VIEW_W - PAD.left - PAD.right)) * 100;

  const handlePointer = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const clientX = event.touches ? event.touches[0].clientX : event.clientX;
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 0.999);
    const index = Math.round(ratio * (data.points.length - 1));
    setHover(index);
  };

  return (
    <div className="card flex h-full flex-col overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-4 p-4 pb-3 sm:p-5 sm:pb-3">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <TrendingUp size={13} className="text-[var(--primary)]" />
            <span className="eyebrow text-[var(--text-secondary)]">{t("chart.eyebrow")}</span>
          </div>
          <h3 className="font-display text-[clamp(1.35rem,2vw,1.7rem)] leading-tight">{t("chart.title")}</h3>
          <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">{t("chart.comparison")}</p>
        </div>
        <div className="flex rounded-[50px] border border-[var(--border)] bg-[var(--card-soft)] p-0.5">
          {[2024, 2025, 2026].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setYear(item);
                setHover(null);
              }}
              className={`rounded-[50px] px-2.5 py-1 text-[10px] font-extrabold transition-colors ${
                year === item
                  ? "bg-[var(--deep-purple)] text-white shadow-sm"
                  : "text-[var(--text-secondary)] hover:text-[var(--text)]"
              }`}
              aria-pressed={year === item}
            >
              ’{String(item).slice(2)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3 px-4 sm:px-5">
        <div className="flex items-end gap-2">
          <p className="font-display text-[40px] leading-none tracking-tight">
            {mode === "projects" ? total : `${total}`}
            <span className="text-[20px] text-[var(--secondary)]">{mode === "projects" ? "" : "h"}</span>
          </p>
          <div className="mb-1">
            <p className="text-[10px] font-bold leading-tight text-[var(--text-secondary)]">
              {mode === "projects" ? t("chart.projectsYear") : t("chart.hoursYear")}
            </p>
            <p className="text-[10px] font-extrabold text-[#1c8550]">↑ {t("chart.steady")}</p>
          </div>
        </div>
        <div className="flex rounded-[5px] border border-[var(--border)] bg-[var(--input)] p-0.5">
          {[
            { id: "projects", label: t("chart.projects") },
            { id: "hours", label: t("chart.focus") },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setMode(item.id);
                setHover(null);
              }}
              className={`rounded-[5px] px-2.5 py-1.5 text-[10px] font-extrabold transition-colors ${
                mode === item.id
                  ? "bg-[var(--card)] text-[var(--primary)] shadow-[0_2px_6px_rgba(36,0,47,.08)]"
                  : "text-[var(--muted)] hover:text-[var(--text)]"
              }`}
              aria-pressed={mode === item.id}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="relative mt-3 flex-1 select-none"
        onMouseMove={handlePointer}
        onMouseLeave={() => setHover(null)}
        onTouchStart={handlePointer}
        onTouchMove={handlePointer}
        onTouchEnd={() => setHover(null)}
      >
        <div className="px-2 sm:px-3">
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="h-[190px] w-full sm:h-[210px]"
            role="img"
            aria-label={`Creative momentum chart for ${year}. ${total} ${mode === "projects" ? "projects delivered" : "hours focused"}.`}
          >
            <defs>
              <linearGradient id="momentumArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={mainColor} stopOpacity="0.3" />
                <stop offset="100%" stopColor={mainColor} stopOpacity="0" />
              </linearGradient>
            </defs>

            {[0, 0.33, 0.66, 1].map((ratio) => {
              const y = PAD.top + (VIEW_H - PAD.top - PAD.bottom) * ratio;
              const value = Math.round(max - max * ratio);
              return (
                <g key={ratio}>
                  <line x1={PAD.left} x2={VIEW_W - PAD.right} y1={y} y2={y} stroke={gridColor} strokeWidth="1" strokeDasharray="2 5" />
                  <text x={0} y={y + 3} fontSize="8" fill={axisColor} fontWeight="700">
                    {value}
                  </text>
                </g>
              );
            })}

            <path d={areaPath} fill="url(#momentumArea)" />
            <path d={secondCurve} fill="none" stroke={secondColor} strokeWidth="1.6" strokeDasharray="4 4" opacity="0.8" />
            <path d={mainCurve} fill="none" stroke={mainColor} strokeWidth="2.6" strokeLinecap="round" />

            {mainPoints.map((point, index) => (
              <g key={index}>
                {index === activeIndex && (
                  <>
                    <line
                      x1={point.x}
                      x2={point.x}
                      y1={PAD.top}
                      y2={baseline}
                      stroke={mainColor}
                      strokeWidth="1"
                      strokeDasharray="3 4"
                      opacity="0.4"
                    />
                    <circle cx={point.x} cy={point.y} r="8" fill={mainColor} opacity="0.15" />
                  </>
                )}
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={index === activeIndex ? 4.2 : 2.5}
                  fill={index === activeIndex ? mainColor : "var(--card)"}
                  stroke={mainColor}
                  strokeWidth={index === activeIndex ? 2 : 1.6}
                />
              </g>
            ))}

            <circle
              cx={secondPoints[activeIndex].x}
              cy={secondPoints[activeIndex].y}
              r="3"
              fill={secondColor}
              opacity="0.9"
            />

            {data.points.map((point, index) => (
              <text
                key={point.month}
                x={mainPoints[index].x}
                y={VIEW_H - 1}
                fontSize="8.5"
                textAnchor="middle"
                fontWeight={index === activeIndex ? "800" : "600"}
                fill={index === activeIndex ? axisColor : dark ? "rgba(235,217,255,.42)" : "rgba(36,0,47,.42)"}
              >
                {point.month}
              </text>
            ))}
          </svg>
        </div>

        {activeData && (
          <div
            className="chart-tooltip pointer-events-none absolute top-1 z-10 min-w-[124px] px-2.5 py-2"
            style={{
              left: `${Math.min(Math.max(activePercent, 8), 88)}%`,
              transform: "translateX(-50%)",
            }}
            role="status"
          >
            <p className="text-[8px] font-extrabold uppercase tracking-[0.14em] text-white/50">
              {activeData.month} {year}
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-[50px]" style={{ background: mainColor }} />
              <span className="text-[10px] font-bold text-white">
                {activeData.projects} project{activeData.projects > 1 ? "s" : ""}
              </span>
            </div>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-[50px]" style={{ background: secondColor }} />
              <span className="text-[10px] font-bold text-white/75">{activeData.hours} focus hours</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[9.5px] font-bold text-[var(--text-secondary)]">
            <span className="h-[2px] w-4 rounded-[50px]" style={{ background: mainColor }} />
            {mode === "projects" ? t("chart.legendProjects") : t("chart.legendHours")}
          </span>
          <span className="flex items-center gap-1.5 text-[9.5px] font-bold text-[var(--text-secondary)]">
            <span className="h-[2px] w-4 rounded-[50px] border-t border-dashed" style={{ borderColor: secondColor }} />
            {mode === "projects" ? t("chart.legendHours") : t("chart.legendProjects")}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-[var(--text-secondary)]">
          <Star size={10} className="fill-[var(--gold-accent)] text-[var(--gold-accent)]" />
          {t("chart.peak")}: {peak.month} · {peak[mode]} {mode === "projects" ? t("chart.shipped") : t("chart.hours")}
        </span>
      </div>
    </div>
  );
}
