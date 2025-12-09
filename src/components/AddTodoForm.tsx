// src/components/AddTodoForm.tsx
import type { TodoStatus } from '../types/todo'

type AddTodoFormProps = {
    title: string
    detail: string
    status: TodoStatus
    dueDate: string
    onTitleChange: (value: string) => void
    onDetailChange: (value: string) => void
    onStatusChange: (value: TodoStatus) => void
    onDueDateChange: (value: string) => void
    onSubmit: () => void
}

const AddTodoForm = ({
    title,
    detail,
    status,
    dueDate,
    onTitleChange,
    onDetailChange,
    onStatusChange,
    onDueDateChange,
    onSubmit,
}: AddTodoFormProps) => {
    return (
        <div className="space-y-4">
            {/* タスク */}
            <div className="flex items-center gap-3">
                <label className="w-20 text-sm font-medium text-slate-200">
                    タスク
                </label>
                <input
                    className="flex-1 rounded-lg border border-slate-600 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 shadow-sm outline-none ring-0 transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/60"
                    value={title}
                    onChange={(e) => onTitleChange(e.target.value)}
                    placeholder="例）資料作成、打ち合わせ準備"
                />
            </div>

            {/* 詳細 */}
            <div className="flex items-start gap-3">
                <label className="w-20 pt-1 text-sm font-medium text-slate-200">
                    詳細
                </label>
                <textarea
                    className="flex-1 rounded-lg border border-slate-600 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 shadow-sm outline-none ring-0 transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/60"
                    rows={3}
                    value={detail}
                    onChange={(e) => onDetailChange(e.target.value)}
                    placeholder="補足メモやチェックポイントなど"
                />
            </div>

            {/* ステータス */}
            <div className="flex items-center gap-3">
                <label className="w-20 text-sm font-medium text-slate-200">
                    ステータス
                </label>
                <select
                    className="w-40 rounded-lg border border-slate-600 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 shadow-sm outline-none ring-0 transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/60"
                    value={status}
                    onChange={(e) => onStatusChange(e.target.value as TodoStatus)}
                >
                    <option value="not_started">未着手</option>
                    <option value="in_progress">進行中</option>
                    <option value="done">完了</option>
                </select>
            </div>

            {/* 期限 */}
            <div className="flex items-center gap-3">
                <label className="w-20 text-sm font-medium text-slate-200">
                    期限
                </label>
                <div className="relative flex-1 max-w-xs">
                    <input
                        type="date"
                        className="w-full rounded-lg border border-slate-600 bg-slate-900/60 px-3 py-2 pr-9 text-sm text-slate-100 shadow-sm outline-none ring-0 transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/60
                       [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:invert"
                        value={dueDate}
                        onChange={(e) => onDueDateChange(e.target.value)}
                    />
                </div>
            </div>

            {/* 追加ボタン */}
            <div className="flex justify-end pt-2">
                <button
                    type="button"
                    onClick={onSubmit}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/30 transition
                     hover:shadow-lg hover:shadow-blue-500/50 hover:brightness-110 active:translate-y-[1px] active:shadow-sm"
                >
                    <span className="text-base">＋</span>
                    <span>タスクを追加</span>
                </button>
            </div>
        </div>
    )
}

export default AddTodoForm