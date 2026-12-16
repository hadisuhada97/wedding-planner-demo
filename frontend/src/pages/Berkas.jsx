import { useState } from "react";
import { ChevronDown, Info, Plus, Share2 } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { BERKAS_FLAGS, BERKAS_GROUPS, RELIGIONS } from "@/data/berkas";
import { BerkasHero } from "@/components/berkas/BerkasHero";
import { DocRow } from "@/components/berkas/DocRow";
import { DocDialog } from "@/components/berkas/DocDialog";
import { BerkasShareDialog } from "@/components/berkas/BerkasShareDialog";
import { activeDocs, docProgress } from "@/components/berkas/berkasUtils";
import { Switch } from "@/components/ui/switch";
import { Card, btnGhost } from "@/components/shared/ui-bits";
import { Sheet } from "@/components/layout/PageHeader";
import { cn } from "@/lib/utils";

const chip = (on) => cn("shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors", on ? "border-berdua-ink bg-berdua-ink text-white" : "border-berdua-line bg-white text-berdua-sub");

const FILTERS = [
  { key: "all", label: "Semua", test: () => true },
  { key: "belum", label: "Belum lengkap", test: (p) => p.done < p.total },
  { key: "lengkap", label: "Lengkap", test: (p) => p.done === p.total },
];

export default function Berkas() {
  const { state, actions } = useStore();
  const b = state.berkas;
  const rel = RELIGIONS[b.religion] || RELIGIONS.islam;
  const [filter, setFilter] = useState("all");
  const [doc, setDoc] = useState(undefined);
  const [share, setShare] = useState(false);
  const [showFlags, setShowFlags] = useState(false);
  const docs = activeDocs(b).map((d) => ({ d, p: docProgress(b, d) }));
  const f = FILTERS.find((x) => x.key === filter);
  const groups = BERKAS_GROUPS.map((g) => ({ g, rows: docs.filter((x) => x.d.group === g.key) })).filter((x) => x.rows.length);
  const activeFlags = BERKAS_FLAGS.filter((x) => b.flags?.[x.key]).length;

  const setReligion = (r) => {
    if (r === b.religion) return;
    actions.setBerkas({ religion: r });
    toast.success(`Daftar berkas untuk ${RELIGIONS[r].label}`, { description: "Centang agama sebelumnya tetap tersimpan." });
  };

  return (
    <div data-testid="berkas-page">
      <BerkasHero />
      <Sheet>
        <div className="space-y-2">
          <p className="px-1 text-xs font-semibold text-berdua-sub">Agama & tempat pencatatan</p>
          <div className="flex flex-wrap gap-2" data-testid="berkas-religions">
            {Object.entries(RELIGIONS).map(([k, r]) => (
              <button key={k} data-testid={`berkas-religion-${k}`} onClick={() => setReligion(k)} className={chip(b.religion === k)}>{r.label}</button>
            ))}
          </div>
        </div>
        <Card className="flex gap-2.5 bg-[#EAF2EF] p-3.5" data-testid="berkas-info">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2F5D5A]" />
          <div className="text-xs leading-relaxed text-[#2F4A47]">
            <p className="font-bold">{rel.office}</p>
            <p>{rel.note}</p>
            <p className="mt-1 text-[11px] text-[#2F4A47]/75">Syarat bisa sedikit berbeda per daerah. Konfirmasi ke kantor setempat sebelum mengurus.</p>
          </div>
        </Card>
        <Card className="p-0" data-testid="berkas-flags">
          <button onClick={() => setShowFlags((v) => !v)} data-testid="berkas-flags-toggle" className="flex w-full items-center justify-between p-3.5 text-left">
            <span>
              <span className="block text-sm font-bold text-berdua-ink">Situasi kalian</span>
              <span className="block text-xs text-berdua-sub">{activeFlags ? `${activeFlags} aktif · dokumen kondisional ditambahkan` : "Aktifkan jika ada yang berlaku"}</span>
            </span>
            <ChevronDown className={cn("h-4 w-4 text-berdua-sub transition-transform", showFlags && "rotate-180")} />
          </button>
          {showFlags && (
            <div className="divide-y divide-berdua-line/70 border-t border-berdua-line/70">
              {BERKAS_FLAGS.map((x) => (
                <label key={x.key} className="flex cursor-pointer items-center justify-between gap-3 px-3.5 py-3 text-sm text-berdua-ink">
                  {x.label}
                  <Switch data-testid={`berkas-flag-${x.key}`} checked={!!b.flags?.[x.key]} onCheckedChange={(v) => actions.setBerkasFlag(x.key, v)} />
                </label>
              ))}
            </div>
          )}
        </Card>
        <div className="flex items-center gap-2">
          <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto">
            {FILTERS.map((x) => (
              <button key={x.key} data-testid={`berkas-filter-${x.key}`} onClick={() => setFilter(x.key)} className={chip(filter === x.key)}>
                {x.label} {docs.filter((r) => x.test(r.p)).length}
              </button>
            ))}
          </div>
          <button data-testid="berkas-share-btn" onClick={() => setShare(true)} className={`${btnGhost} h-9 w-9 shrink-0 px-0`} aria-label="Bagikan"><Share2 className="h-4 w-4" /></button>
        </div>
        <div key={`${filter}-${b.religion}`} className="fade-up space-y-3" data-testid="berkas-groups">
          {groups.every((x) => !x.rows.some((r) => f.test(r.p))) && (
            <Card className="py-8 text-center text-sm text-berdua-sub" data-testid="berkas-empty">{filter === "lengkap" ? "Belum ada dokumen yang lengkap." : "Semua dokumen sudah lengkap. Mantap!"}</Card>
          )}
          {groups.map(({ g, rows }) => {
            const shown = rows.filter((r) => f.test(r.p));
            if (!shown.length) return null;
            const complete = rows.filter((r) => r.p.done === r.p.total).length;
            return (
              <Card key={g.key} className="overflow-hidden p-0" data-testid={`berkas-group-${g.key}`}>
                <div className="flex items-center justify-between border-b border-berdua-line/70 bg-[#FBF7F4] px-3.5 py-2.5">
                  <p className="text-sm font-bold text-berdua-ink">{g.label}</p>
                  <p className="text-[11px] font-semibold text-berdua-sub" data-testid={`berkas-group-count-${g.key}`}>{complete}/{rows.length} lengkap</p>
                </div>
                <div className="divide-y divide-berdua-line/70">
                  {shown.map(({ d }) => <DocRow key={`${d.custom ? "c" : "d"}-${d.id}`} d={d} onNote={setDoc} />)}
                </div>
              </Card>
            );
          })}
        </div>
        <button data-testid="berkas-add-btn" onClick={() => setDoc(null)} className={`${btnGhost} w-full border-dashed`}><Plus className="h-4 w-4" /> Tambah dokumen lain</button>
      </Sheet>
      <DocDialog doc={doc} onClose={() => setDoc(undefined)} />
      <BerkasShareDialog open={share} onOpenChange={setShare} />
    </div>
  );
}
