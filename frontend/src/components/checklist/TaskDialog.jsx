import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/store/AppStore";
import { STAGES } from "@/data/constants";
import { FormDialog, Field, inputCls } from "@/components/shared/FormDialog";
import { btnGhost, btnPrimary } from "@/components/shared/ui-bits";
import { addDays, toISO } from "@/lib/format";

export const TaskDialog = ({ open, onOpenChange, task }) => {
  const { actions, d } = useStore();
  const [f, setF] = useState({});
  useEffect(() => {
    if (open) setF(task ? { title: task.title, due: task.due, stage: task.stage } : { title: "", due: toISO(addDays(new Date(), 30)), stage: d.stageIdx });
  }, [open, task, d.stageIdx]);

  const save = () => {
    if (!f.title?.trim()) return toast.error("Nama tugas wajib diisi");
    if (!f.due) return toast.error("Atur deadline dulu");
    const data = { title: f.title.trim(), due: f.due, stage: Number(f.stage) };
    if (task) actions.tasks.update(task.id, { ...data, m: task.due === f.due ? task.m : null });
    else actions.tasks.add({ ...data, icon: "list", m: null, done: false });
    toast.success(task ? "Tugas diperbarui" : "Tugas ditambahkan");
    onOpenChange(false);
  };
  const remove = () => {
    actions.tasks.remove(task.id);
    toast.success("Tugas dihapus");
    onOpenChange(false);
  };

  return (
    <FormDialog open={open} onOpenChange={onOpenChange} testid="task-dialog" title={task ? "Ubah tugas" : "Tambah tugas sendiri"}
      footer={
        <div className="flex gap-2">
          {task && <button data-testid="task-delete-btn" onClick={remove} className={`${btnGhost} text-[#B93838]`}>Hapus</button>}
          <button data-testid="task-save-btn" onClick={save} className={`${btnPrimary} flex-1`}>Simpan</button>
        </div>
      }>
      <Field label="Nama tugas"><input data-testid="task-title-input" className={inputCls} value={f.title || ""} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Misal: Fitting baju akad" /></Field>
      <Field label="Deadline"><input data-testid="task-due-input" type="date" className={inputCls} value={f.due || ""} onChange={(e) => setF({ ...f, due: e.target.value })} /></Field>
      <Field label="Tahap">
        <select data-testid="task-stage-select" className={inputCls} value={f.stage ?? 0} onChange={(e) => setF({ ...f, stage: e.target.value })}>
          {STAGES.map((s, i) => <option key={s.key} value={i}>{i + 1}. {s.label}</option>)}
        </select>
      </Field>
    </FormDialog>
  );
};
