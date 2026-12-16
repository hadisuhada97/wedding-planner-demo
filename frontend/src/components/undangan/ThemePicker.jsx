import { Check, Eye } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { THEMES } from "@/data/invitation";
import { previewUrl } from "@/components/undangan/undanganUtils";
import { cn } from "@/lib/utils";

export const ThemePicker = () => {
  const { state, actions } = useStore();
  const inv = state.invitation;
  const { nameA, nameB } = state.profile;
  return (
    <div className="space-y-3" data-testid="theme-picker">
      <p className="px-1 text-xs text-berdua-sub">Tema bisa ditukar kapan saja tanpa kehilangan isi undangan.</p>
      <div className="grid grid-cols-2 gap-3">
        {Object.entries(THEMES).map(([k, t]) => {
          const on = inv.theme === k;
          return (
            <div key={k} className={cn("overflow-hidden rounded-[22px] border-2 bg-white transition-shadow", on ? "border-berdua-rose shadow-lg" : "border-transparent shadow-[0_2px_14px_rgba(43,33,30,0.06)]")} data-testid={`theme-card-${k}`}>
              <button onClick={() => { actions.setInvitation({ theme: k }); toast.success(`Tema ${t.label} dipakai`); }} data-testid={`theme-select-${k}`}
                className="relative block aspect-[3/4] w-full bg-cover bg-center" style={{ backgroundImage: `url(${t.cover})` }} aria-label={`Pakai tema ${t.label}`}>
                <span className="absolute inset-0 grid place-items-center px-3 text-center">
                  <span className={cn("block", t.panel && "rounded-2xl bg-[#2B1B12]/75 px-3 py-2")}>
                    <span className="block text-[8px] font-semibold uppercase tracking-[0.25em]" style={{ color: t.accent }}>The Wedding of</span>
                    <span className={cn("mt-1 block text-[22px] leading-tight", t.names)} style={{ color: t.ink }}>{nameA} &amp; {nameB}</span>
                  </span>
                </span>
                {on && <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-berdua-rose text-white shadow"><Check className="h-4 w-4" strokeWidth={3} /></span>}
              </button>
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-sm font-bold text-berdua-ink">{t.label}</span>
                <a href={previewUrl(inv, k)} target="_blank" rel="noreferrer" data-testid={`theme-preview-${k}`} className="grid h-8 w-8 place-items-center rounded-full border border-berdua-line text-berdua-sub hover:bg-berdua-soft" aria-label={`Pratinjau ${t.label}`}><Eye className="h-4 w-4" /></a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
