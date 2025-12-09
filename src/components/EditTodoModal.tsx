// src/components/EditTodoModal.tsx
import type { TodoStatus } from '../types/todo'

type EditTodoModalProps = {
    open: boolean
    title: string
    detail: string
    status: TodoStatus
    dueDate: string
    onChangeTitle: (value: string) => void
    onChangeDetail: (value: string) => void
    onChangeStatus: (value: TodoStatus) => void
    onChangeDueDate: (value: string) => void
    onCancel: () => void
    onSave: () => void
}

const EditTodoModal = ({
    open,
    title,
    detail,
    status,
    dueDate,
    onChangeTitle,
    onChangeDetail,
    onChangeStatus,
    onChangeDueDate,
    onCancel,
    onSave,
}: EditTodoModalProps) => {
    // 開いていないときは何も描画しない
    if (!open) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="w-full max-w-md rounded-2xl bg-slate-900 text-slate-50 shadow-2xl border border-slate-700 px-6 py-5">
                <h2 className="mb-4 text-lg font-semibold tracking-tight text-slate-50">
                    TODO を編集
                </h2>

                <div className="space-y-3">
                    {/* タイトル */}
                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-300">
                            タイトル
                        </label>
                        <input
                            className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-sm text-slate-50 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/70"
                            value={title}
                            onChange={(e) => onChangeTitle(e.target.value)}
                        />
                    </div>

                    {/* 詳細 */}
                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-300">
                            詳細
                        </label>
                        <textarea
                            className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-sm text-slate-50 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/70"
                            rows={3}
                            value={detail}
                            onChange={(e) => onChangeDetail(e.target.value)}
                        />
                    </div>

                    {/* ステータス */}
                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-300">
                            ステータス
                        </label>
                        <select
                            className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-sm text-slate-50 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/70"
                            value={status}
                            onChange={(e) => onChangeStatus(e.target.value as TodoStatus)}
                        >
                            <option value="not_started">未着手</option>
                            <option value="in_progress">進行中</option>
                            <option value="done">完了</option>
                        </select>
                    </div>

                    {/* 期限 */}
                    <div>
                        <label className="mb-1 block text-xs font-medium text-slate-300">
                            期限
                        </label>
                        <input
                            type="date"
                            className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-sm text-slate-50 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/70 [color-scheme:dark]"
                            value={dueDate}
                            onChange={(e) => onChangeDueDate(e.target.value)}
                        />
                    </div>
                </div>

                <div className="mt-5 flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-lg border border-slate-600 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800/80 transition"
                    >
                        キャンセル
                    </button>
                    <button
                        type="button"
                        onClick={onSave}
                        className="rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-blue-500 active:scale-[0.98] transition"
                    >
                        保存
                    </button>
                </div>
            </div>
        </div>
    )
}

export default EditTodoModal