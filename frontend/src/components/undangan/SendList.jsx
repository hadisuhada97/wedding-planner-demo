import { useState } from "react";
import { ChevronDown, Copy, ExternalLink, MessageCircle, MoreVertical, Search } from "lucide-react";
import { toast } from "sonner";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useStore } from "@/store/AppStore";
import { DEFAULT_WA } from "@/data/invitation";
import { Card } from "@/components/shared/ui-bits";
import { inputCls } from "@/components/shared/FormDialog";
import { INVITE_STATUS, copyText, inviteStatus, inviteUrl, waHref, waMessage } from "@/components/undangan/undanganUtils";
import { cn } from "@/lib/utils";

const chip = (on) => cn("shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors", on ? "border-berdua-ink bg-berdua-ink text-white" : "border-berdua-line bg-white text-berdua-sub");
const iconBtn = "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-berdua-line bg-white text-berdua-ink hover:bg-berdua-soft";
const RSVP_TXT = { hadir: "Hadir", tidak: "Tidak hadir", pending: "Belum RSVP" };

const Template = () => {
  const { state, actions } = useStore();
  const [open, setOpen] = useState(false);
  return (
    <Card className="p-0" data-testid="wa-template">
      <button onClick={() => setOpen((v) => !v)} data-testid="wa-template-toggle" className="flex w-full items-center justify-between p-3.5 text-left">
        <span><span className="block text-sm font-bold text-berdua-ink">Pesan WhatsApp</span><span className="block text-xs text-berdua-sub">Template untuk semua tamu</span></span>
        <ChevronDown className={cn("h-4 w-4 text-berdua-sub transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="space-y-2 border-t border-berdua-line/70 p-3.5">
          <textarea data-testid="wa-template-input" rows={7} className={`${inputCls} h-auto py-2.5 text-[13px]`} value={state.invitation.waTemplate} onChange={(e) => actions.setInvitation({ waTemplate: e.target.value })} />
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] text-berdua-sub">Kode otomatis: {"{nama}"} {"{link}"} {"{pasangan}"}</p>
            <button data-testid="wa-template-reset" onClick={() => { actions.setInvitation({ waTemplate: DEFAULT_WA }); toast.success("Template dikembalikan"); }} className="text-xs font-semibold text-berdua-rose">Pakai bawaan</button>
          </div>
        </div>
      )}
    </Card>
  );
};

const Row = ({ g }) => {
  const { state, actions } = useStore();
  const inv = state.invitation;
  const st = INVITE_STATUS[inviteStatus(g)];
  const side = g.side === "A" ? state.profile.nameA : state.profile.nameB;
  const markSent = () => actions.markInvite(g.id, "sentAt");
  return (
    <div className="flex items-center gap-2.5 p-3.5" data-testid={`send-row-${g.id}`}>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-berdua-ink">{g.name}</p>
        <p className="truncate text-[11px] text-berdua-sub">Pihak {side} · {RSVP_TXT[g.rsvp] || "Belum RSVP"}{g.rsvp === "hadir" && g.attendCount ? ` ${g.attendCount} org` : ""}</p>
        <span className={cn("mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold", st.cls)} data-testid={`send-status-${g.id}`}>{st.label}</span>
      </div>
      <a href={waHref(g.phone, waMessage(state, g))} target="_blank" rel="noreferrer" onClick={() => { markSent(); toast.success(`Undangan untuk ${g.name} ditandai terkirim`); }}
        data-testid={`send-wa-${g.id}`} className={cn(iconBtn, "border-[#25A35A] bg-[#25A35A] text-white hover:bg-[#1e8a4c]")} aria-label="Kirim lewat WhatsApp"><MessageCircle className="h-4 w-4" /></a>
      <button data-testid={`send-copy-${g.id}`} onClick={async () => { await copyText(inviteUrl(inv, g)); markSent(); toast.success("Link pribadi disalin", { description: "Ditandai terkirim." }); }} className={iconBtn} aria-label="Salin link pribadi"><Copy className="h-4 w-4" /></button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button data-testid={`send-more-${g.id}`} className={iconBtn} aria-label="Lainnya"><MoreVertical className="h-4 w-4" /></button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="rounded-xl">
          <DropdownMenuItem asChild className="text-sm">
            <a data-testid={`send-open-${g.id}`} href={inviteUrl(inv, g).replace(window.location.origin, "")} target="_blank" rel="noreferrer"><ExternalLink className="mr-2 h-4 w-4" /> Buka sebagai tamu (simulasi)</a>
          </DropdownMenuItem>
          <DropdownMenuItem data-testid={`send-reset-${g.id}`} className="text-sm" onClick={() => { actions.resetInvite(g.id); toast("Status kiriman direset"); }}>Reset status kiriman</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export const SendList = () => {
  const { state } = useStore();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const live = state.invitation.status === "terbit";
  const rows = state.guests
    .filter((g) => filter === "all" || inviteStatus(g) === filter)
    .filter((g) => g.name.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name, "id"));
  return (
    <div className="space-y-3" data-testid="send-list">
      {!live && <Card className="bg-[#FBF3DC] p-3.5 text-xs font-semibold text-[#705315]" data-testid="send-draft-warning">Undangan masih draf. Terbitkan dulu supaya link pribadi bisa dibuka tamu.</Card>}
      <Template />
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-berdua-sub" />
        <input data-testid="send-search" className={`${inputCls} bg-white pl-9`} placeholder="Cari tamu…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {[["all", "Semua"], ...Object.entries(INVITE_STATUS).map(([k, v]) => [k, v.label])].map(([k, l]) => (
          <button key={k} data-testid={`send-filter-${k}`} onClick={() => setFilter(k)} className={chip(filter === k)}>
            {l} {state.guests.filter((g) => k === "all" || inviteStatus(g) === k).length}
          </button>
        ))}
      </div>
      <Card className="divide-y divide-berdua-line/70 overflow-hidden p-0">
        {rows.length === 0 && <p className="p-6 text-center text-sm text-berdua-sub" data-testid="send-empty">{state.guests.length ? "Tidak ada tamu yang cocok." : "Belum ada tamu. Tambahkan di halaman Tamu."}</p>}
        {rows.map((g) => <Row key={g.id} g={g} />)}
      </Card>
      <p className="px-2 text-center text-[11px] text-berdua-sub">Simulasi demo: link pribadi dan RSVP tersimpan di browser ini saja.</p>
    </div>
  );
};
