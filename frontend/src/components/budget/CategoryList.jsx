import { useState } from "react";
import { Plus, Pencil } from "lucide-react";
import { useStore } from "@/store/AppStore";
import { COLORS } from "@/data/constants";
import { Card, ProgressBar, btnGhost } from "@/components/shared/ui-bits";
import { IconTile } from "@/components/shared/icons";
import { CategoryDialog } from "@/components/budget/CategoryDialog";
import { jt } from "@/lib/format";

export const CategoryList = () => {
  const { d } = useStore();
  const [edit, setEdit] = useState(undefined);
  return (
    <div className="space-y-3" data-testid="category-list">
      <button data-testid="category-add-btn" onClick={() => setEdit(null)} className={`${btnGhost} w-full border-dashed`}>
        <Plus className="h-4 w-4" /> Tambah pos budget
      </button>
      <Card className="divide-y divide-berdua-line/70 p-0">
        {d.cats.map((c) => {
          const pct = c.budget ? Math.round((c.filled / c.budget) * 100) : 0;
          return (
            <button key={c.id} data-testid={`category-row-${c.id}`} onClick={() => setEdit(c)} className="flex w-full items-center gap-3 p-3.5 text-left transition-colors hover:bg-berdua-cream">
              <IconTile icon={c.icon} color={c.color} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-berdua-ink">{c.name}</p>
                  <span className="text-xs font-semibold text-berdua-sub">{pct}%</span>
                </div>
                <p className="text-xs text-berdua-sub">{jt(c.filled)} / {jt(c.budget)}{c.paid > 0 && ` · terbayar ${jt(c.paid)}`}</p>
                <ProgressBar className="mt-1.5" value={pct} color={COLORS[c.color]?.fg} />
              </div>
              <Pencil className="h-3.5 w-3.5 shrink-0 text-berdua-sub" />
            </button>
          );
        })}
      </Card>
      <CategoryDialog open={edit !== undefined} onOpenChange={(o) => !o && setEdit(undefined)} category={edit} />
    </div>
  );
};
