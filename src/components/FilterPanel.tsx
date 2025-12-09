// src/components/FilterPanel.tsx
import type { FilterStatus } from '../types/todo'

type FilterPanelProps = {
    filterId: string
    filterStatus: FilterStatus
    filterDueDate: string
    onChangeId: (value: string) => void
    onChangeStatus: (value: FilterStatus) => void
    onChangeDueDate: (value: string) => void
}

const FilterPanel = ({
    filterId,
    filterStatus,
    filterDueDate,
    onChangeId,
    onChangeStatus,
    onChangeDueDate,
}: FilterPanelProps) => {
    return (
        <section className="rounded-2xl border border-slate-700 bg-slate-900/50 backdrop-blur-xl px-4 py-4 shadow-lg shadow-black/20">
            <div className="flex items-center justify-between gap-2">
                <h2 className="mt-2 text-sm font-semibold text-slate-100 tracking-wide">
                    絞り込み
                </h2>
                <p className="mt-2 text-[10px] text-slate-500">
                    ID / ステータス / 期限 でフィルタリング
                </p>
            </div>

            {/* IDで絞り込み */}
            <div className="mt-3">
                <input
                    className="w-full rounded-lg border border-slate-700 bg-slate-950/40 px-3 py-1.5 text-slate-100 placeholder:text-slate-500
                               focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/70"
                    placeholder="ID の一部で検索"
                    value={filterId}
                    onChange={(e) => onChangeId(e.target.value)}
                />
            </div>

            {/* ステータス + 期限 */}
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {/* ステータス */}
                <div className="flex items-center gap-2">
                    <label className="text-[11px] text-slate-300">ステータス</label>
                    <select
                        className="rounded-lg border border-slate-700 bg-slate-950/40 px-2.5 py-1 text-[11px] text-slate-100
                                   focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/70"
                        value={filterStatus}
                        onChange={(e) => onChangeStatus(e.target.value as FilterStatus)}
                    >
                        <option value="all">すべて</option>
                        <option value="not_started">未着手</option>
                        <option value="in_progress">進行中</option>
                        <option value="done">完了</option>
                    </select>
                </div>

                {/* 期限 */}
                <div className="flex items-center gap-2">
                    <label className="text-[11px] text-slate-300">期限</label>
                    <input
                        type="date"
                        className="rounded-lg border border-slate-700 bg-slate-950/40 px-2.5 py-1 text-[11px] text-slate-100 
                                   focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/70
                                   [color-scheme:dark]"
                        value={filterDueDate}
                        onChange={(e) => onChangeDueDate(e.target.value)}
                    />
                </div>
            </div>
        </section>
    )
}

export default FilterPanel