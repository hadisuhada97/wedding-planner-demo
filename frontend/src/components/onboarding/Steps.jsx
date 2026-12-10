import { Slider } from "@/components/ui/slider";
import { SCALES } from "@/data/constants";
import { addDays, jt, rp, toISO } from "@/lib/format";
import { cn } from "@/lib/utils";

const lightInput = "h-12 w-full rounded-2xl bg-white/95 px-4 text-[15px] text-berdua-ink outline-none placeholder:text-[#B5A9A3] focus:ring-2 focus:ring-white/60";
const Label = ({ children }) => <p className="mb-2 mt-5 text-[13px] font-semibold text-white/85">{children}</p>;
const Title = ({ eyebrow, children, sub }) => (
  <div>
    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">{eyebrow}</p>
    <h1 className="mt-2 font-display text-[30px] font-semibold leading-[1.15]">{children}</h1>
    {sub && <p className="mt-2 text-sm text-white/80">{sub}</p>}
  </div>
);
const Gold = ({ children }) => <em className="text-[#F2C98A]">{children}</em>;
const chip = (active) => cn("h-11 rounded-2xl text-sm font-semibold transition-[background-color,color] duration-200", active ? "bg-white text-berdua-rose" : "bg-white/15 text-white hover:bg-white/25");

export const StepNames = ({ f, set }) => (
  <div>
    <Title eyebrow="Selamat datang" sub="Dari situ Berdua menghitungkan sisanya.">
      Kita mulai dari dua hal: <Gold>siapa</Gold> dan <Gold>kapan.</Gold>
    </Title>
    <Label>Nama kamu</Label>
    <input data-testid="onboarding-name-a" className={lightInput} placeholder="Misal: Andra" value={f.nameA} onChange={(e) => set({ nameA: e.target.value })} />
    <Label>Nama pasangan</Label>
    <input data-testid="onboarding-name-b" className={lightInput} placeholder="Misal: Rina" value={f.nameB} onChange={(e) => set({ nameB: e.target.value })} />
    <Label>Targetnya kapan?</Label>
    <div className="grid grid-cols-4 gap-2">
      {[6, 12, 18, 24].map((m) => (
        <button key={m} data-testid={`onboarding-months-${m}`} className={chip(f.months === m)}
          onClick={() => set({ months: m, weddingDate: toISO(addDays(new Date(), Math.round(m * 30.44))) })}>
          {m} bln
        </button>
      ))}
    </div>
    <Label>atau pilih tanggal sendiri</Label>
    <input data-testid="onboarding-date" type="date" className={lightInput} value={f.weddingDate} min={toISO(addDays(new Date(), 1))}
      onChange={(e) => e.target.value && set({ weddingDate: e.target.value, months: null })} />
  </div>
);

export const StepScale = ({ f, set }) => (
  <div>
    <Title eyebrow="Skala acara" sub="Berdua pakai ini untuk mengusulkan budget awal.">
      Seberapa <Gold>besar</Gold> acaranya?
    </Title>
    <div className="mt-6 space-y-2.5">
      {SCALES.map((s) => (
        <button key={s.key} data-testid={`onboarding-scale-${s.key}`} onClick={() => set({ scale: s.key, guests: s.guests, budget: s.budget })}
          className={cn("flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left transition-colors", f.scale === s.key ? "bg-white text-berdua-ink" : "bg-white/15 hover:bg-white/25")}>
          <span>
            <span className="block text-[15px] font-semibold">{s.label}</span>
            <span className={cn("text-xs", f.scale === s.key ? "text-berdua-sub" : "text-white/75")}>{s.desc}</span>
          </span>
          <span className={cn("text-xs font-semibold", f.scale === s.key ? "text-berdua-rose" : "text-white/80")}>± {jt(s.budget)}</span>
        </button>
      ))}
    </div>
  </div>
);

export const StepBudget = ({ f, set }) => (
  <div>
    <Title eyebrow="Budget" sub="Nanti dibagi otomatis ke 15 pos, dan bisa diubah kapan saja.">
      Berapa <Gold>total budget</Gold> kalian?
    </Title>
    <Label>Total budget pernikahan</Label>
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-berdua-sub">Rp</span>
      <input data-testid="onboarding-budget" inputMode="numeric" className={`${lightInput} pl-11 font-semibold`}
        value={f.budget ? f.budget.toLocaleString("id-ID") : ""} onChange={(e) => set({ budget: Number(e.target.value.replace(/\D/g, "")) || 0 })} />
    </div>
    <div className="mt-3 grid grid-cols-4 gap-2">
      {[50e6, 100e6, 150e6, 250e6].map((b) => (
        <button key={b} data-testid={`onboarding-budget-${b / 1e6}`} className={chip(f.budget === b)} onClick={() => set({ budget: b })}>{b / 1e6} jt</button>
      ))}
    </div>
  </div>
);

export const StepSaving = ({ f, set }) => (
  <div>
    <Title eyebrow="Tabungan awal" sub="Boleh nol. Berdua akan menghitung sisanya per bulan.">
      Sudah ada <Gold>tabungan</Gold> untuk nikah?
    </Title>
    <Label>Dana yang sudah terkumpul</Label>
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-berdua-sub">Rp</span>
      <input data-testid="onboarding-saving" inputMode="numeric" className={`${lightInput} pl-11 font-semibold`} placeholder="0"
        value={f.initialSaving ? f.initialSaving.toLocaleString("id-ID") : ""} onChange={(e) => set({ initialSaving: Number(e.target.value.replace(/\D/g, "")) || 0 })} />
    </div>
  </div>
);

export const StepShare = ({ f, set }) => {
  const months = Math.max(1, Math.round((new Date(f.weddingDate) - new Date()) / (30.44 * 864e5)));
  const per = Math.ceil(Math.max(0, f.budget - f.initialSaving) / months / 1e5) * 1e5;
  return (
    <div>
      <Title eyebrow="Kontribusi" sub="Geser untuk menyesuaikan porsi masing-masing.">
        Dibagi <Gold>adil</Gold>, sesuai kemampuan.
      </Title>
      <div className="mt-8 rounded-3xl bg-white/15 p-5">
        <div className="flex justify-between text-sm font-semibold">
          <span>{f.nameA || "Kamu"} · {f.shareA}%</span>
          <span>{f.nameB || "Pasangan"} · {100 - f.shareA}%</span>
        </div>
        <Slider data-testid="onboarding-share" className="my-5" value={[f.shareA]} min={10} max={90} step={1} onValueChange={([v]) => set({ shareA: v })} />
        <p className="text-xs text-white/75">Perlu nabung tiap bulan</p>
        <p className="font-display text-3xl font-semibold" data-testid="onboarding-per-month">{rp(per)}</p>
        <p className="mt-1 text-xs text-white/75">selama {months} bulan menuju hari-H</p>
      </div>
    </div>
  );
};
