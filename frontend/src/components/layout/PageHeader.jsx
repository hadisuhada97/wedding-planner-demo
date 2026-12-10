import { Bell, RotateCw, AlertTriangle, PiggyBank, Store, Users, CalendarClock } from "lucide-react";
import { toast } from "sonner";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useStore } from "@/store/AppStore";
import { jt } from "@/lib/format";

export const LogoMark = () => (
  <span className="grid h-9 w-9 place-items-center rounded-xl bg-berdua-rose font-display text-lg italic text-white shadow-sm ring-1 ring-white/30">
    B
  </span>
);

const iconBtn = "grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-[background-color,transform] hover:bg-white/25 active:scale-95";

const ResetButton = () => {
  const { actions } = useStore();
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button data-testid="header-reset-btn" className={iconBtn} aria-label="Muat ulang data contoh">
          <RotateCw className="h-4 w-4" />
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent className="w-[calc(100%-2rem)] max-w-[380px] rounded-[24px]">
        <AlertDialogHeader className="text-left">
          <AlertDialogTitle className="font-display text-xl">Muat ulang data contoh?</AlertDialogTitle>
          <AlertDialogDescription>Semua perubahan kalian di demo ini akan diganti dengan data contoh Andra & Rina.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-row justify-end gap-2">
          <AlertDialogCancel data-testid="reset-cancel-btn" className="mt-0 rounded-full">Batal</AlertDialogCancel>
          <AlertDialogAction
            data-testid="reset-confirm-btn"
            className="rounded-full bg-berdua-rose hover:bg-[#7a3e42]"
            onClick={() => {
              actions.start({ mode: "sample" });
              toast.success("Data contoh dimuat ulang");
            }}
          >
            Muat ulang
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

const useAlerts = () => {
  const { d } = useStore();
  const list = [];
  if (d.overdue.length) list.push({ icon: AlertTriangle, text: `${d.overdue.length} tugas terlewat tenggat`, tone: "#B93838" });
  if (d.monthShort > 0) list.push({ icon: PiggyBank, text: `Kurang ${jt(d.monthShort)} dari target tabungan bulan ini`, tone: "#8B7A2E" });
  if (d.unpaidInstallments.length) list.push({ icon: CalendarClock, text: `${d.unpaidInstallments.length} cicilan belum dibayar bulan ini`, tone: "#8C4A4D" });
  if (d.vendorsUnpaid) list.push({ icon: Store, text: `${d.vendorsUnpaid} vendor belum lunas`, tone: "#3F5F7F" });
  if (d.guestsPending) list.push({ icon: Users, text: `${d.guestsPending} tamu belum RSVP`, tone: "#4F6B52" });
  return list;
};

const NotificationBell = () => {
  const alerts = useAlerts();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button data-testid="header-bell-btn" className={`${iconBtn} relative`} aria-label="Pengingat">
          <Bell className="h-4 w-4" />
          {alerts.length > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#E9B949]" />}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72 rounded-2xl p-3" data-testid="notification-popover">
        <p className="mb-2 font-display text-base font-semibold text-berdua-ink">Pengingat dari Berdua</p>
        {alerts.length === 0 && <p className="text-sm text-berdua-sub">Semua aman. Kalian on track!</p>}
        <div className="space-y-2">
          {alerts.map((a) => (
            <div key={a.text} className="flex items-center gap-2.5 rounded-xl bg-berdua-cream p-2.5 text-[13px] text-berdua-ink">
              <a.icon className="h-4 w-4 shrink-0" style={{ color: a.tone }} />
              {a.text}
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export const PageHeader = ({ title }) => (
  <div className="relative z-20 flex items-center justify-between px-4 pb-2 pt-3">
    <div className="flex min-w-0 items-center gap-3">
      <LogoMark />
      <h1 data-testid="page-title" className="truncate font-display text-[22px] font-semibold text-white">{title}</h1>
    </div>
    <div className="flex gap-2">
      <ResetButton />
      <NotificationBell />
    </div>
  </div>
);

export const Hero = ({ bg, children, className = "", testid }) => (
  <section data-testid={testid} className={`relative overflow-hidden pb-12 text-white ${className}`} style={{ background: bg }}>
    {children}
  </section>
);

export const Sheet = ({ children }) => (
  <div className="relative z-10 -mt-7 space-y-5 rounded-t-[28px] bg-berdua-cream px-4 pb-36 pt-6">{children}</div>
);
