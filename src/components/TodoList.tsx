// src/components/TodoList.tsx
import type { Todo } from '../types/todo'

type TodoListProps = {
    todos: Todo[]
    onEdit: (todo: Todo) => void
    onDelete: (id: string) => void
}

const TodoList = ({ todos, onEdit, onDelete }: TodoListProps) => {
    if (todos.length === 0) {
        return (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-700/70 bg-slate-900/40 px-4 py-8 text-center text-sm text-slate-400">
                まだタスクがありません。上のフォームから追加してみてください。
            </div>
        )
    }

    return (
        <div className="mt-4 space-y-3">
            {todos.map((todo) => (
                <div
                    key={todo.id}
                    className="group rounded-2xl border border-slate-700/70 bg-slate-900/70 px-4 py-3 shadow-sm transition hover:border-blue-500/70 hover:shadow-blue-500/30"
                >
                    {/* タイトル行 */}
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-slate-50">
                            {todo.title || '(無題のタスク)'}
                        </p>

                        {/* ステータスバッジ */}
                        <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${todo.status === 'done'
                                        ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/40'
                                        : todo.status === 'in_progress'
                                        ? 'bg-amber-500/10 text-amber-300 border border-amber-500/40'
                                        : 'bg-slate-700/60 text-slate-200 border border-slate-500/60'
                            }
                        `}
                        >
                        {todo.status === 'done' ? '完了' : todo.status === 'in_progress' ? '進行中' : '未着手'}
                        </span>
                    </div>

                    {/* 詳細 */}
                    {todo.detail && (
                        <p className="mt-2 text-xs leading-relaxed text-slate-300">
                            {todo.detail}
                        </p>
                    )}

                    {/* フッター行（期限 + ボタン） */}
                    <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-slate-400">
                        <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                                <span className="text-slate-500">期限</span>
                                <span className="font-medium text-slate-200">
                                    {todo.dueDate || '未設定'}
                                </span>
                            </span>
                            <span className="hidden text-slate-600 group-hover:inline">
                                ID: {todo.id.slice(0, 6)}…
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => onEdit(todo)}
                                className="rounded-lg border border-slate-600/70 bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-slate-100 shadow-sm transition hover:border-blue-400 hover:text-blue-200 hover:shadow-blue-500/30"
                            >
                                編集
                            </button>
                            <button
                                type="button"
                                onClick={() => onDelete(todo.id)}
                                className="rounded-lg border border-rose-500/70 bg-rose-900/20 px-2.5 py-1 text-[11px] font-medium text-rose-200 shadow-sm transition hover:bg-rose-500/20 hover:border-rose-400"
                            >
                                削除
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default TodoList