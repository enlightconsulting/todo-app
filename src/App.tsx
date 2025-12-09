import { useEffect, useState } from 'react'

// Firebase Auth
import {
  onAuthStateChanged,
  signInAnonymously,
  type User,
} from 'firebase/auth'

// Firestore
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'

// firebase.ts（あなたが作った設定ファイル）
import { auth, db } from './firebase'

//型定義
export type TodoStatus = 'not_started' | 'in_progress' | 'done'

type FilterStatus = TodoStatus | 'all'

export type Todo = {
  id: string
  title: string
  status: TodoStatus
  detail: string
  dueDate: string
}

function App() {

  //状態管理
  const [user, setUser] = useState<User | null>(null)
  const [todos, setTodos] = useState<Todo[]>([])

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [status, setStatus] = useState<TodoStatus>('not_started')

  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDetail, setEditDetail] = useState('')
  const [editStatus, setEditStatus] = useState<TodoStatus>('not_started')

  const [dueDate, setDueDate] = useState('')

  const [editDueDate, setEditDueDate] = useState('')

  const [filterId, setFilterId] = useState('')
  const [filterStatus, setFilterStatus] = useState<TodoStatus | 'all'>('all')
  const [filterDueDate, setFilterDueDate] = useState('')


  // Auth 監視
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) setUser(firebaseUser)
      else signInAnonymously(auth)
    })
    return () => unsub()
  }, [])

  // Firestore リスナー
  useEffect(() => {
    if (!user) return

    const todosRef = collection(db, 'users', user.uid, 'todos')

    const unsubscribe = onSnapshot(todosRef, (snapshot) => {
      const next: Todo[] = snapshot.docs.map((d) => {
        const data = d.data()
        return {
          id: d.id,
          title: data.title ?? '',
          detail: data.detail ?? '',
          status: (data.status ?? 'not_started') as TodoStatus,
          dueDate: data.dueDate ?? '',
        }
      })
      setTodos(next)
    })

    return () => unsubscribe()
  }, [user])

  // ローディング表示は return の中でやる！
  if (!user) {
    return <div>Loading...</div>
  }


  const handleAdd = async () => {
    if (!user) return
    if (!title.trim()) return

    const todosRef = collection(db, "users", user.uid, "todos")

    await addDoc(todosRef, {
      title: title,
      detail: detail,
      status: status,
      dueDate: dueDate,
      createdAt: serverTimestamp(),
    })

    // フォームをリセット
    setTitle("")
    setDetail("")
    setStatus("not_started")
    setDueDate("")
  }

  //削除関数
  const handleDelete = async (id: string) => {
    if (!user) return

    const todoRef = doc(db, 'users', user.uid, 'todos', id)
    await deleteDoc(todoRef)
  }

  //編集開始ボタンを押されたときフォームに初期値セット
  const startEdit = (todo: Todo) => {
    setEditingId(todo.id)
    setEditTitle(todo.title)
    setEditDetail(todo.detail)
    setEditStatus(todo.status)
    setEditDueDate(todo.dueDate)
  }

  //編集済みデータを todos に上書き
  const handleUpdate = async () => {
    if (!user || !editingId) return

    // 1. 更新対象ドキュメントの参照を作る
    const todoRef = doc(db, 'users', user.uid, 'todos', editingId)

    // 2. Firestore 上のフィールドを更新
    await updateDoc(todoRef, {
      title: editTitle,
      detail: editDetail,
      status: editStatus,
      dueDate: editDueDate,
      // 更新時刻を持たせたいなら↓もアリ
      updatedAt: serverTimestamp(),
    })

    // 3. モーダルを閉じる
    setEditingId(null)
  }

  const cancelEdit = () => {
    setEditingId(null)
  }

  //絞り込み関数
  const filteredTodos = todos.filter(todo => {
    const matchId = filterId === '' || todo.id.includes(filterId)
    const matchStatus = filterStatus === 'all' || todo.status === filterStatus
    const matchDue = filterDueDate === '' || todo.dueDate === filterDueDate

    // 「全部の条件を満たしたものだけ残す」
    return matchId && matchStatus && matchDue
  })

  return (
    <div className="min-h-screen bg-slate-100 p-6 flex justify-center">
      <div className="w-full max-w-3xl bg-white shadow rounded p-6 font-sans">
        {/* ヘッダー */}
        <header className="mb-10 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              personal dashboard
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-blue-400 drop-shadow-md">
              TODO Studio
            </h1>
            <p className="mt-2 text-xs text-slate-400">
              タスクをカード感覚でサクサク整理！！
            </p>
          </div>
        </header>
        {/*フォームUI*/}
        <div className="space-y-4">
          {/* タスク */}
          <div className="flex items-center gap-3">
            <label className="w-20 text-sm font-medium text-slate-700">
              タスク
            </label>
            <input
              className="flex-1 rounded border border-slate-300 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* 詳細 */}
          <div className="flex items-start gap-3">
            <label className="w-20 pt-1 text-sm font-medium text-slate-700">
              詳細
            </label>
            <textarea
              className="flex-1 rounded border border-slate-300 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
            />
          </div>

          {/* ステータス */}
          <div className="flex items-center gap-3">
            <label className="w-20 text-sm font-medium text-slate-700">
              ステータス
            </label>
            <select
              className="rounded border border-slate-300 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={status}
              onChange={(e) => setStatus(e.target.value as TodoStatus)}
            >
              <option value="not_started">未着手</option>
              <option value="in_progress">進行中</option>
              <option value="done">完了</option>
            </select>
          </div>

          {/* 期限 */}
          <div className="flex items-center gap-3">
            <label className="w-20 text-sm font-medium text-slate-700">
              期限
            </label>
            <input
              type="date"
              className="rounded border border-slate-300 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          {/* 追加ボタン */}
          <div className="flex justify-end pt-2">
            <button
              className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 active:scale-[0.98] transition"
              onClick={handleAdd}
            >
              追加
            </button>

            {/* …フォームと一覧の下に追加 */}

            {editingId && (
              <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
                <div className="bg-white rounded shadow p-4 w-full max-w-md">
                  <h2 className="text-lg font-semibold mb-3 text-center">TODOを編集</h2>

                  <div className="space-y-2">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        タイトル
                      </label>
                      <input
                        className="w-full border rounded px-2 py-1"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        詳細
                      </label>
                      <textarea
                        className="w-full border rounded px-2 py-1"
                        value={editDetail}
                        onChange={(e) => setEditDetail(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        ステータス
                      </label>
                      <select
                        className="border rounded px-2 py-1"
                        value={editStatus}
                        onChange={(e) =>
                          setEditStatus(e.target.value as TodoStatus)
                        }
                      >
                        <option value="not_started">未着手</option>
                        <option value="in_progress">進行中</option>
                        <option value="done">完了</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      期限
                    </label>
                    <input
                      type="date"
                      className="rounded border border-slate-300 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={editDueDate}
                      onChange={(e) => setEditDueDate(e.target.value)}
                    />
                  </div>

                  <div className="mt-4 flex justify-end gap-2">
                    <button
                      className="px-3 py-1 rounded border"
                      onClick={cancelEdit}
                    >
                      キャンセル
                    </button>
                    <button
                      className="px-3 py-1 rounded bg-blue-600 text-white"
                      onClick={handleUpdate}
                    >
                      保存
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="bg-white p-4 rounded shadow mt-8">
            <h2 className="font-semibold text-lg mb-3">絞り込み</h2>

            {/* IDで絞り込み */}
            <input
              className="border rounded px-2 py-1 text-sm w-full mb-2"
              placeholder="IDを含む文字で検索"
              value={filterId}
              onChange={(e) => setFilterId(e.target.value)}
            />

            {/* ステータスで絞り込み */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-sm text-slate-700">ステータス</label>
                <select
                  className="border rounded px-2 py-1 text-sm"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as FilterStatus)}
                >
                  <option value="all">すべて</option>
                  <option value="not_started">未着手</option>
                  <option value="in_progress">進行中</option>
                  <option value="done">完了</option>
                </select>
              </div>
              {/* 期限で絞り込み */}
              <div className="flex items-center gap-2">
                <label className="text-sm text-slate-700">期限</label>
                <input
                  type="date"
                  className="border rounded px-2 py-1 text-sm"
                  value={filterDueDate}
                  onChange={(e) => setFilterDueDate(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {filteredTodos.map((todo) => (
              <div key={todo.id} className="rounded bg-white p-4 shadow">
                <p className="font-semibold text-lg">{todo.title}</p>
                <p className="text-sm text-slate-600 mt-1">{todo.detail}</p>
                <div className="flex items-center gap-6 mt-2 text-xs text-slate-500">
                  <span>status: {todo.status}</span>
                  <span>期限: {todo.dueDate || '未設定'}</span>
                </div>

                <div className="mt-3 flex gap-3 text-sm">
                  <button
                    className="text-sm text-blue-600 underline"
                    onClick={() => startEdit(todo)}
                  >
                    編集
                  </button>
                  <button
                    className="text-sm text-red-600 underline"
                    onClick={() => handleDelete(todo.id)}
                  >
                    削除
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div >
      </div>
    </div>
  )
}
export default App