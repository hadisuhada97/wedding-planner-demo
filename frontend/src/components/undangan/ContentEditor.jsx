import { useEffect, useState } from "react";
import { ChevronDown, Pencil, Plus } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { FormDialog, Field, inputCls } from "@/components/shared/FormDialog";
import { Card, btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { Switch } from "@/components/ui/switch";
import { cleanSlug, slugify } from "@/data/invitation";
import { fmtShort } from "@/lib/format";
import { cn } from "@/lib/utils";

const LISTS = {
  events: {
    title: "Acara", empty: { name: "", date: "", start: "08:00", end: "", venue: "", address: "" }, required: ["name", "date"],
    fields: [["name", "Nama acara", "text", "mis. Akad Nikah"], ["date", "Tanggal", "date"], ["start", "Mulai", "time"], ["end", "Selesai", "time"], ["venue", "Tempat", "text", "mis. Graha Sakinah"], ["address", "Alamat (untuk peta)", "text", "Jl. ..."]],
    line: (x) => [x.name, `${x.date ? fmtShort(x.date) : ""} · ${x.start}${x.end ? `–${x.end}` : ""} · ${x.venue || "tempat belum diisi"}`],
  },
  story: {
    title: "Cerita", empty: { label: "", title: "", text: "" }, required: ["title"],
    fields: [["label", "Waktu", "text", "mis. 2019"], ["title", "Judul", "text", "mis. Pertama bertemu"], ["text", "Cerita singkat", "textarea"]],
    line: (x) => [`${x.label ? `${x.label} · ` : ""}${x.title}`, x.text],
  },
  gifts: {
    title: "Rekening / e-wallet", empty: { provider: "", number: "", holder: "" }, required: ["provider", "number", "holder"],
    fields: [["provider", "Bank / e-wallet", "text", "mis. BCA, Mandiri, GoPay"], ["number", "Nomor rekening / HP", "text"], ["holder", "Atas nama", "text"]],
    line: (x) => [`${x.provider} · ${x.number}`, `a.n. ${x.holder}`],
  },
};

const ItemDialog = ({ listKey, item, onClose }) => {
  const { state, actions } = useStore();
  const cfg = LISTS[listKey];
  const [f, setF] = useState({});
  useEffect(() => {
    if (item !== undefined) setF(item ? { ...item } : { ...cfg.empty, ...(listKey === "events" ? { date: state.profile.weddingDate } : {}) });
  }, [item]); // eslint-disable-line react-hooks/exhaustive-deps
  const list = actions.invList(listKey);
  const save = () => {
    if (cfg.required.some((k) => !String(f[k] || "").trim())) return toast.error("Lengkapi isian yang wajib");
    const { id, ...data } = f;
    if (item) list.update(item.id, data);
    else list.add(data);
    toast.success(item ? `${cfg.title} diperbarui` : `${cfg.title} ditambahkan`);
    onClose();
  };
  const remove = () => {
    if (listKey === "events" && state.invitation.events.length <= 1) return toast.error("Undangan butuh minimal satu acara");
    list.remove(item.id);
    toast.success(`${cfg.title} dihapus`);
    onClose();
  };
  return (
    <FormDialog open={item !== undefined} onOpenChange={(o) => !o && onClose()} testid={`inv-${listKey}-dialog`} title={`${item ? "Ubah" : "Tambah"} ${cfg.title.toLowerCase()}`}
      footer={
        <div className="flex gap-2">
          {item && <button data-testid={`inv-${listKey}-delete`} onClick={remove} className={`${btnGhost} text-[#B93838]`}>Hapus</button>}
          <button data-testid={`inv-${listKey}-save`} onClick={save} className={`${btnPrimary} flex-1`}>Simpan</button>
        </div>
      }>
      <div className="grid grid-cols-2 gap-2">
        {cfg.fields.map(([k, label, type, ph]) => (
          <Field key={k} label={label} className={type === "time" ? "" : "col-span-2"}>
            {type === "textarea" ? (
              <textarea data-testid={`inv-${listKey}-${k}`} rows={3} className={`${inputCls} h-auto py-2.5`} value={f[k] || ""} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
            ) : (
              <input data-testid={`inv-${listKey}-${k}`} type={type} className={inputCls} value={f[k] || ""} placeholder={ph} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
            )}
          </Field>
        ))}
      </div>
    </FormDialog>
  );
};

const Panel = ({ title, sub, children, testid, defaultOpen }) => {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <Card className="p-0" data-testid={testid}>
      <button onClick={() => setOpen((v) => !v)} data-testid={`${testid}-toggle`} className="flex w-full items-center justify-between p-3.5 text-left">
        <span className="min-w-0"><span className="block text-sm font-bold text-berdua-ink">{title}</span>{sub && <span className="block truncate text-xs text-berdua-sub">{sub}</span>}</span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 text-berdua-sub transition-transform", open && "rotate-180")} />
      </button>
      {open && <div className="space-y-3 border-t border-berdua-line/70 p-3.5">{children}</div>}
    </Card>
  );
};

const ListPanel = ({ listKey, testid, sectionKey }) => {
  const { state, actions } = useStore();
  const [item, setItem] = useState(undefined);
  const cfg = LISTS[listKey];
  const rows = state.invitation[listKey];
  const on = sectionKey ? state.invitation.sections?.[sectionKey] : true;
  return (
    <Panel title={cfg.title === "Rekening / e-wallet" ? "Amplop digital" : cfg.title === "Cerita" ? "Cerita kalian" : "Detail acara"} sub={`${rows.length} item${sectionKey && !on ? " · disembunyikan" : ""}`} testid={testid}>
      {sectionKey && (
        <label className="flex items-center justify-between text-sm font-semibold text-berdua-ink">
          Tampilkan di undangan
          <Switch data-testid={`${testid}-switch`} checked={!!on} onCheckedChange={(v) => actions.setInvitationSection(sectionKey, v)} />
        </label>
      )}
      <div className="divide-y divide-berdua-line/70 rounded-2xl border border-berdua-line/70">
        {rows.length === 0 && <p className="p-4 text-center text-xs text-berdua-sub">Belum ada.</p>}
        {rows.map((x) => {
          const [a, b] = cfg.line(x);
          return (
            <button key={x.id} onClick={() => setItem(x)} data-testid={`${testid}-item-${x.id}`} className="flex w-full items-center gap-3 p-3 text-left hover:bg-berdua-soft/50">
              <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-berdua-ink">{a}</span><span className="block truncate text-xs text-berdua-sub">{b}</span></span>
              <Pencil className="h-3.5 w-3.5 shrink-0 text-berdua-sub" />
            </button>
          );
        })}
      </div>
      <button data-testid={`${testid}-add`} onClick={() => setItem(null)} className={`${btnGhost} h-10 w-full border-dashed`}><Plus className="h-4 w-4" /> Tambah</button>
      <ItemDialog listKey={listKey} item={item} onClose={() => setItem(undefined)} />
    </Panel>
  );
};

const TextField = ({ label, k, testid, textarea, onBlurFix }) => {
  const { state, actions } = useStore();
  const v = state.invitation[k] || "";
  const props = { "data-testid": testid, value: v, onChange: (e) => actions.setInvitation({ [k]: e.target.value }), onBlur: onBlurFix };
  return (
    <Field label={label}>
      {textarea ? <textarea rows={3} className={`${inputCls} h-auto py-2.5`} {...props} /> : <input className={inputCls} {...props} />}
    </Field>
  );
};

export const ContentEditor = () => {
  const { state, actions } = useStore();
  const inv = state.invitation;
  return (
    <div className="space-y-3" data-testid="content-editor">
      <Panel title="Mempelai" sub={`${inv.fullA} & ${inv.fullB}`} testid="inv-panel-couple" defaultOpen>
        <TextField label={`Nama lengkap ${state.profile.nameA}`} k="fullA" testid="inv-fullA" />
        <TextField label="Keterangan orang tua" k="parentsA" testid="inv-parentsA" />
        <TextField label={`Nama lengkap ${state.profile.nameB}`} k="fullB" testid="inv-fullB" />
        <TextField label="Keterangan orang tua" k="parentsB" testid="inv-parentsB" />
      </Panel>
      <Panel title="Pembuka & kutipan" sub={inv.quoteSource || "Kalimat pembuka undangan"} testid="inv-panel-opening">
        <TextField label="Kutipan" k="quote" testid="inv-quote" textarea />
        <TextField label="Sumber kutipan" k="quoteSource" testid="inv-quoteSource" />
        <TextField label="Kalimat pembuka" k="opening" testid="inv-opening" textarea />
        <label className="flex items-center justify-between text-sm font-semibold text-berdua-ink">
          Tampilkan hitung mundur
          <Switch data-testid="inv-countdown-switch" checked={!!inv.sections?.countdown} onCheckedChange={(v) => actions.setInvitationSection("countdown", v)} />
        </label>
        <label className="flex items-center justify-between text-sm font-semibold text-berdua-ink">
          Tampilkan ucapan & doa
          <Switch data-testid="inv-wishes-switch" checked={!!inv.sections?.wishes} onCheckedChange={(v) => actions.setInvitationSection("wishes", v)} />
        </label>
      </Panel>
      <ListPanel listKey="events" testid="inv-panel-events" />
      <ListPanel listKey="story" testid="inv-panel-story" sectionKey="story" />
      <ListPanel listKey="gifts" testid="inv-panel-gifts" sectionKey="gifts" />
      <Panel title="Alamat link" sub={`berdua.app/u/${inv.slug}`} testid="inv-panel-slug">
        <TextField label="Nama link (huruf kecil, tanda -)" k="slug" testid="inv-slug"
          onBlurFix={() => actions.setInvitation({ slug: cleanSlug(inv.slug) || slugify(state.profile.nameA, state.profile.nameB) })} />
        <p className="text-[11px] text-berdua-sub">Mengubah link membuat link lama yang sudah dikirim tidak berlaku.</p>
      </Panel>
    </div>
  );
};
