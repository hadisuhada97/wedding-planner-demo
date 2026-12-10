import { Check } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { IconTile } from "@/components/shared/icons";
import { fmtShort, relLabel } from "@/lib/format";
import { cn } from "@/lib/utils";

export const TaskRow = ({ task, onEdit }) => {
  const { actions } = useStore();
  const overdue = !task.done && task.days < 0;
  const toggle = (e) => {
    e.stopPropagation();
    actions.toggleTask(task.id);
    if (!task.done) toast.success("Tugas selesai! Satu langkah lebih dekat.");
  };
  return (
    <div role="button" tabIndex={0} onClick={() => onEdit(task)} data-testid={`task-row-${task.id}`}
      className="flex cursor-pointer items-center gap-3 p-3.5 transition-colors hover:bg-berdua-cream">
      <IconTile icon={task.icon || "list"} color={task.done ? "sage" : "rose"} size="sm" />
      <div className="min-w-0 flex-1">
        <p className={cn("text-sm font-semibold leading-snug text-berdua-ink", task.done && "text-berdua-sub line-through decoration-berdua-line")}>{task.title}</p>
        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
          {task.done ? (
            <span className="rounded-md bg-[#EBF4EC] px-1.5 py-0.5 font-semibold text-[#2A5B32]">Selesai ✓</span>
          ) : (
            <span data-testid={`task-due-${task.id}`} className={cn("rounded-md px-1.5 py-0.5 font-semibold", overdue ? "bg-[#FDF0EE] text-[#B93838]" : "bg-berdua-soft text-berdua-sub")}>{relLabel(task.days)}</span>
          )}
          <span className="text-berdua-sub">{task.m != null ? `${task.m} bulan sebelum hari-H` : fmtShort(task.due)}</span>
        </div>
      </div>
      <button data-testid={`task-toggle-${task.id}`} onClick={toggle} aria-label="Tandai selesai"
        className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 transition-[background-color,border-color,transform] active:scale-90", task.done ? "border-[#6E8B6B] bg-[#6E8B6B] text-white" : "border-berdua-line hover:border-berdua-rose")}>
        {task.done && <Check className="h-4 w-4" strokeWidth={3} />}
      </button>
    </div>
  );
};
