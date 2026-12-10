import { useState } from "react";
import { Plus, ChevronDown } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { ChecklistHero } from "@/components/checklist/ChecklistHero";
import { TaskRow } from "@/components/checklist/TaskRow";
import { TaskDialog } from "@/components/checklist/TaskDialog";
import { Card, SectionTitle, Segmented } from "@/components/shared/ui-bits";
import { Sheet } from "@/components/layout/PageHeader";

const GROUPS = [
  { key: "g1", title: "Sebulan ke depan", test: (t) => t.days <= 31 },
  { key: "g2", title: "1–3 bulan lagi", test: (t) => t.days > 31 && t.days <= 92 },
  { key: "g3", title: "3–6 bulan lagi", test: (t) => t.days > 92 && t.days <= 183 },
  { key: "g4", title: "Lebih dari 6 bulan", test: (t) => t.days > 183, collapse: true },
];

const Group = ({ title, tasks, onEdit, collapse, testid }) => {
  const [more, setMore] = useState(false);
  if (!tasks.length) return null;
  const shown = collapse && !more ? tasks.slice(0, 2) : tasks;
  return (
    <div className="space-y-2.5" data-testid={testid}>
      <SectionTitle title={title} right={`${tasks.length} tugas`} />
      <Card className="divide-y divide-berdua-line/70 overflow-hidden p-0">
        {shown.map((t) => <TaskRow key={t.id} task={t} onEdit={onEdit} />)}
        {collapse && tasks.length > 2 && (
          <button data-testid={`${testid}-more`} onClick={() => setMore(!more)} className="flex w-full items-center justify-center gap-1 p-3 text-sm font-semibold text-berdua-rose">
            {more ? "Sembunyikan" : `${tasks.length - 2} tugas lagi`} <ChevronDown className={`h-4 w-4 transition-transform ${more ? "rotate-180" : ""}`} />
          </button>
        )}
      </Card>
    </div>
  );
};

export default function Checklist() {
  const { d } = useStore();
  const [stage, setStage] = useState(null);
  const [filter, setFilter] = useState("all");
  const [edit, setEdit] = useState(undefined);
  const scoped = d.taskList.filter((t) => stage === null || t.stage === stage);
  const pending = scoped.filter((t) => !t.done);
  const done = scoped.filter((t) => t.done);
  const opts = [
    { value: "all", label: `Semua ${scoped.length}` },
    { value: "todo", label: `Belum ${pending.length}` },
    { value: "done", label: `Selesai ${done.length}` },
  ];
  return (
    <div data-testid="checklist-page">
      <ChecklistHero stage={stage} onStage={setStage} />
      <Sheet>
        <Segmented testid="checklist-filter" options={opts} value={filter} onChange={setFilter} />
        <button data-testid="task-add-btn" onClick={() => setEdit(null)} className="flex w-full items-center justify-between rounded-[20px] border-2 border-dashed border-berdua-line bg-white/50 p-3.5 text-sm transition-colors hover:border-berdua-rose/40">
          <span className="flex items-center gap-2.5 font-semibold text-berdua-rose"><span className="grid h-7 w-7 place-items-center rounded-full bg-[#F3E3E1]"><Plus className="h-4 w-4" /></span>Tambah tugas sendiri</span>
          <span className="text-xs text-berdua-sub">atur deadline</span>
        </button>
        <div key={`${filter}-${stage}`} className="stagger space-y-5">
          {filter !== "done" && GROUPS.map((g) => <Group key={g.key} testid={`task-group-${g.key}`} title={g.title} collapse={g.collapse} tasks={pending.filter(g.test)} onEdit={setEdit} />)}
          {filter !== "todo" && <Group testid="task-group-done" title="Selesai" tasks={done} onEdit={setEdit} />}
          {scoped.length === 0 && <p className="py-8 text-center text-sm text-berdua-sub" data-testid="checklist-empty">Belum ada tugas di tahap ini.</p>}
        </div>
      </Sheet>
      <TaskDialog open={edit !== undefined} onOpenChange={(o) => !o && setEdit(undefined)} task={edit} />
    </div>
  );
}
