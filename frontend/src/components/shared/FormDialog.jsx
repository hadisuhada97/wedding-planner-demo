import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export const inputCls =
  "h-11 w-full rounded-xl border border-berdua-line bg-[#FBF7F4] px-3 text-sm text-berdua-ink outline-none transition-[border-color,box-shadow] focus:border-berdua-rose focus:ring-2 focus:ring-berdua-rose/15";

export const FormDialog = ({ open, onOpenChange, title, desc, children, footer, testid }) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent
      data-testid={testid}
      className="max-h-[90vh] w-[calc(100%-2rem)] max-w-[400px] overflow-y-auto rounded-[24px] border-berdua-line bg-white p-5"
    >
      <DialogHeader className="text-left">
        <DialogTitle className="font-display text-xl font-semibold text-berdua-ink">{title}</DialogTitle>
        {desc && <DialogDescription className="text-berdua-sub">{desc}</DialogDescription>}
      </DialogHeader>
      <div className="space-y-3">{children}</div>
      {footer}
    </DialogContent>
  </Dialog>
);

export const Field = ({ label, children, className }) => (
  <label className={cn("block space-y-1.5", className)}>
    <span className="text-xs font-semibold text-berdua-sub">{label}</span>
    {children}
  </label>
);

export const MoneyInput = ({ value, onChange, className, ...p }) => (
  <div className="relative">
    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-berdua-sub">Rp</span>
    <input
      inputMode="numeric"
      className={cn(inputCls, "pl-10 font-semibold", className)}
      value={value ? Number(value).toLocaleString("id-ID") : ""}
      onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, "")) || 0)}
      placeholder="0"
      {...p}
    />
  </div>
);
