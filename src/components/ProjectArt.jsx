import { ArrowUpRight, AudioLines, Play, Plus, Sparkles } from "lucide-react";
import { StarMark } from "./ui.jsx";

/**
 * Hand-built visual covers — no stock imagery, everything is CSS + inline SVG.
 */
export default function ProjectArt({ type = "vaani", className = "", title = "" }) {
  const shared = `project-art relative h-full w-full overflow-hidden ${className}`;

  if (type === "vaani") {
    return (
      <div className={`${shared} art-vaani`} role="img" aria-label={`${title} product artwork`}>
        <div className="absolute inset-0 dot-grid opacity-30" />
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-[50px] border border-[#C9A0FF]/20" />
        <div className="absolute -right-2 top-2 h-28 w-28 rounded-[50px] border border-[#C9A0FF]/20" />
        <div className="absolute left-5 top-5 z-10 flex items-center gap-1.5 rounded-[50px] border border-white/15 bg-white/10 px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[0.14em] text-white/80 backdrop-blur">
          <AudioLines size={10} className="text-[#FFD36A]" /> AI voice journal
        </div>

        <div className="absolute bottom-[-42px] left-1/2 w-[150px] -translate-x-1/2 rounded-[5px] border border-white/25 bg-[#F7EEFF] p-2.5 shadow-[0_24px_44px_-18px_rgba(0,0,0,.6)] sm:w-[172px]">
          <div className="mx-auto mb-2.5 h-[3px] w-8 rounded-[50px] bg-[#24002F]/20" />
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-[#6A0DAD]">Today</p>
            <span className="grid h-4 w-4 place-items-center rounded-[50px] bg-[#24002F] text-white">
              <Plus size={9} />
            </span>
          </div>
          <p className="font-display text-[17px] leading-tight text-[#24002F]">Your morning echo</p>
          <div className="my-2.5 flex h-7 items-end gap-[3px]">
            {[30, 62, 45, 86, 58, 94, 40, 70, 32, 78, 52, 66, 38, 80, 48, 62].map((height, index) => (
              <span
                key={index}
                className="flex-1 rounded-[50px]"
                style={{
                  height: `${height}%`,
                  background: index % 4 === 0 ? "#FFD36A" : index % 2 === 0 ? "#6A0DAD" : "#C9A0FF",
                }}
              />
            ))}
          </div>
          <div className="rounded-[5px] bg-[#EBD9FF] p-2">
            <p className="text-[7.5px] font-bold leading-snug text-[#6B5678]">
              “You sounded lighter after the walk. Keep the Tuesday evening slot.”
            </p>
            <div className="mt-1.5 flex items-center gap-1">
              <span className="h-1 w-1 rounded-[50px] bg-[#6A0DAD]" />
              <span className="text-[6.5px] font-extrabold uppercase tracking-[0.14em] text-[#6A0DAD]">
                Pattern noticed
              </span>
            </div>
          </div>
        </div>

        <div className="absolute right-4 top-[42%] z-10 rounded-[5px] border border-[#FFD36A]/30 bg-[#24002F]/80 px-2 py-1.5 backdrop-blur">
          <p className="text-[7px] font-bold uppercase tracking-[0.12em] text-white/50">Mood lifted</p>
          <p className="font-display text-[16px] leading-none text-[#FFD36A]">+24%</p>
        </div>
        <StarMark size={16} className="absolute left-5 top-[52%] z-10 text-[#FFD36A]/80 float-slow" />
      </div>
    );
  }

  if (type === "bloom") {
    return (
      <div className={`${shared} art-bloom`} role="img" aria-label={`${title} brand artwork`}>
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-[50px] bg-[#FFD36A]" />
        <div className="absolute right-[22%] top-[8%] h-16 w-16 rounded-[50px] border border-[#6A0DAD]/20" />
        <svg viewBox="0 0 200 120" className="absolute bottom-0 left-0 w-full opacity-40" aria-hidden="true">
          <path d="M0 100 C 40 80, 60 20, 100 40 S 160 110, 200 65" fill="none" stroke="#6A0DAD" strokeWidth="1.4" />
          <path d="M0 110 C 45 95, 65 45, 105 60 S 165 120, 200 85" fill="none" stroke="#6A0DAD" strokeWidth="0.8" strokeDasharray="3 4" />
        </svg>
        <div className="absolute left-5 top-5 z-10 flex items-center gap-1.5 rounded-[50px] border border-[#6A0DAD]/20 bg-white/50 px-2.5 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#24002F] backdrop-blur">
          <Sparkles size={10} /> Bloom Studio
        </div>
        <div className="absolute inset-x-5 bottom-5 z-10">
          <p className="font-display text-[clamp(2.7rem,5vw,4.4rem)] leading-[0.8] text-[#24002F]">
            bloom<span className="serif-accent text-[#6A0DAD]">.</span>
          </p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <p className="max-w-[140px] text-[9px] font-semibold leading-snug text-[#24002F]/70">
              Small rituals.
              <br />
              Real change.
            </p>
            <span className="grid h-8 w-8 place-items-center rounded-[50px] bg-[#24002F] text-[#FFD36A]">
              <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
        <div className="absolute right-4 top-[38%] z-10 h-14 w-14 rounded-[50px] border border-[#24002F]/20 bg-white/30 p-1 backdrop-blur">
          <div className="grid h-full w-full place-items-center rounded-[50px] border border-dashed border-[#24002F]/25 text-[7px] font-extrabold uppercase leading-tight tracking-wide text-[#24002F]">
            EST.
            <br />
            2019
          </div>
        </div>
      </div>
    );
  }

  if (type === "kite") {
    return (
      <div className={`${shared} art-kite`} role="img" aria-label={`${title} dashboard artwork`}>
        <div className="absolute inset-0 line-grid opacity-50" />
        <div className="absolute left-[7%] top-[12%] w-[74%] rounded-[5px] border border-[#24002F]/10 bg-white p-3 shadow-[0_20px_40px_-26px_rgba(36,0,47,.5)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-[5px] bg-[#24002F] text-[8px] font-extrabold text-[#FFD36A]">
                K
              </span>
              <span className="text-[8.5px] font-extrabold text-[#24002F]">Portfolio</span>
            </div>
            <span className="rounded-[50px] bg-[#F2EBD8] px-1.5 py-0.5 text-[6.5px] font-extrabold uppercase tracking-wide text-[#24002F]/60">
              This month
            </span>
          </div>
          <p className="mt-2 font-display text-[24px] leading-none text-[#24002F]">₹4,82,100</p>
          <p className="mt-0.5 text-[7px] font-bold text-[#3D8A63]">↗ 12.4% vs last month</p>
          <div className="mt-2.5 flex h-11 items-end gap-1">
            {[38, 55, 42, 72, 60, 88, 76, 100, 64, 85, 52, 92].map((height, index) => (
              <span
                key={index}
                className="flex-1 rounded-t-[2px]"
                style={{
                  height: `${height}%`,
                  background: index === 7 ? "#6A0DAD" : index === 11 ? "#FFD36A" : "#EBD9FF",
                }}
              />
            ))}
          </div>
        </div>
        <div className="absolute bottom-[9%] right-[6%] z-10 w-[40%] rounded-[5px] border border-[#24002F]/10 bg-[#24002F] p-2.5 text-white shadow-lg">
          <p className="text-[6.5px] font-bold uppercase tracking-[0.12em] text-white/50">Next best step</p>
          <p className="mt-1 text-[8.5px] font-bold leading-snug">Top up your index fund by ₹2,000</p>
          <span className="mt-1.5 inline-flex items-center gap-1 rounded-[50px] bg-[#FFD36A] px-1.5 py-0.5 text-[6.5px] font-extrabold text-[#24002F]">
            See why <ArrowUpRight size={7} />
          </span>
        </div>
        <span className="absolute bottom-3 left-5 rounded-[50px] border border-[#24002F]/15 bg-white/80 px-2 py-1 text-[7px] font-extrabold uppercase tracking-[0.1em] text-[#24002F]/70 backdrop-blur">
          Calm money
        </span>
      </div>
    );
  }

  if (type === "masala") {
    return (
      <div className={`${shared} art-masala`} role="img" aria-label={`${title} packaging artwork`}>
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-[50px] bg-[#FFD36A]" />
        <div className="absolute right-4 top-4 h-20 w-20 rounded-[50px] border border-[#24002F]/30" />
        <div className="absolute left-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-[50px] border border-[#FFD36A]/40 bg-[#24002F]/40 px-2.5 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[#FFE6A3] backdrop-blur">
          Since 1934 · Bombay
        </div>
        <div className="absolute inset-x-5 bottom-5 z-10 flex items-end justify-between gap-3">
          <div>
            <p className="font-display text-[clamp(1.8rem,3.3vw,2.8rem)] leading-[0.85] text-[#FFE6A3]">
              Masala
              <br />
              House<span className="text-[#FFD36A]">.</span>
            </p>
            <p className="mt-2 text-[8px] font-bold uppercase tracking-[0.18em] text-white/55">
              Spices with a memory
            </p>
          </div>
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[50px] border border-[#FFD36A]/60 text-center font-display text-[12px] leading-none text-[#FFD36A]">
            MH
            <br />
            <span className="text-[5px] tracking-widest">1934</span>
          </div>
        </div>
        <div className="absolute right-[30%] top-[27%] h-2 w-2 rounded-[50px] bg-[#FFD36A]" />
        <div className="absolute right-[24%] top-[38%] h-1.5 w-1.5 rounded-[50px] bg-[#FFE6A3]/80" />
        <div className="absolute right-[35%] top-[45%] h-1 w-1 rounded-[50px] bg-[#FFD36A]/80" />
      </div>
    );
  }

  if (type === "orbit") {
    return (
      <div className={`${shared} art-orbit`} role="img" aria-label={`${title} analytics artwork`}>
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-[50px] border border-[#C9A0FF]/20" />
        <div className="absolute left-1/2 top-1/2 h-[160px] w-[160px] -translate-x-1/2 -translate-y-1/2 rounded-[50px] border border-[#C9A0FF]/25" />
        <div className="absolute left-1/2 top-1/2 h-[92px] w-[92px] -translate-x-1/2 -translate-y-1/2 rounded-[50px] border border-[#FFD36A]/30 bg-[#310844]" />
        <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="font-display text-[30px] leading-none text-white">84</p>
          <p className="text-[6px] font-extrabold uppercase tracking-[0.18em] text-[#FFD36A]">signal</p>
        </div>
        <div className="absolute right-[12%] top-[20%] h-3 w-3 rounded-[50px] bg-[#FFD36A] shadow-[0_0_16px_rgba(255,211,106,.8)]" />
        <div className="absolute bottom-[26%] left-[14%] h-2 w-2 rounded-[50px] bg-[#C9A0FF]" />
        <div className="absolute left-4 top-4 rounded-[50px] border border-white/15 bg-white/8 px-2.5 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-white/75">
          Creator workspace
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
          {["Reach", "Saves", "Ideas"].map((label, index) => (
            <div key={label} className="flex-1 rounded-[5px] border border-white/12 bg-white/[.06] p-1.5 backdrop-blur">
              <p className="text-[6px] font-bold uppercase tracking-wide text-white/45">{label}</p>
              <p className="text-[10px] font-extrabold text-white">{[92, 68, 76][index]}<span className="text-[6px] text-[#C9A0FF]">%</span></p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`${shared} art-edit`} role="img" aria-label={`${title} editorial artwork`}>
      <div className="absolute left-5 right-5 top-5 border-b border-[#24002F]/20 pb-2">
        <div className="flex items-center justify-between">
          <p className="font-display text-[15px] leading-none text-[#24002F]">
            The Daily <span className="serif-accent">Edit</span>
          </p>
          <span className="rounded-[50px] bg-[#24002F] px-2 py-0.5 text-[6.5px] font-extrabold uppercase tracking-[0.12em] text-[#FFD36A]">
            Sunday read
          </span>
        </div>
      </div>
      <div className="absolute left-5 right-5 top-[27%]">
        <p className="eyebrow text-[7px] text-[#6A0DAD]">Culture · Design · Slowness</p>
        <p className="mt-1 font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[0.9] text-[#24002F]">
          In praise of
          <br />
          doing one thing<span className="text-[#6A0DAD]">.</span>
        </p>
      </div>
      <div className="absolute inset-x-5 bottom-4 flex gap-3">
        <div className="flex-1 space-y-1">
          {[100, 92, 96, 78].map((width, index) => (
            <span key={index} className="block h-[3px] rounded-[50px] bg-[#24002F]/15" style={{ width: `${width}%` }} />
          ))}
          <p className="pt-1 text-[6.5px] font-bold uppercase tracking-[0.12em] text-[#6A0DAD]">6 min read</p>
        </div>
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-[50px] border border-[#6A0DAD]/25 text-[#6A0DAD]">
          <Play size={11} className="ml-0.5" />
        </div>
      </div>
      <StarMark size={20} className="absolute right-5 top-[24%] text-[#6A0DAD]/40" />
    </div>
  );
}
