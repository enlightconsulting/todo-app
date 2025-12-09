import { useEffect, useState } from 'react'

// Firebase Auth
import {
  onAuthStateChanged,
  signOut,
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

// firebase.ts
import { auth, db } from './firebase'

// Login.tsx
import Login from './components/Login'

// Header.tsx
import { Header } from './components/Header'

// AddTodoForm.tsx
import AddTodoForm from './components/AddTodoForm'

// TodoList.tsx
import TodoList from './components/TodoList'

// FilterPanel.tsx
import FilterPanel from './components/FilterPanel'

// EditTodoModal.tsx
import EditTodoModal from './components/EditTodoModal'

// types.ts
import type { Todo, TodoStatus, FilterStatus } from './types/todo'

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
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all')
  const [filterDueDate, setFilterDueDate] = useState('')

  // 認証状態の監視
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
    })
    return () => unsub()
  }, [])

  // ログイン後の処理（Firestore購読もここに来る）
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

  //ログアウト関数
  const handleLogout = async () => {
    await signOut(auth)
  }

  // 未ログイン時は Login に差し戻し
  if (!user) {
    return <Login />
  }

  const handleAdd = async () => {
    if (!user) return
    if (!title.trim()) return

    const todosRef = collection(db, 'users', user.uid, 'todos')

    await addDoc(todosRef, {
      title,
      detail,
      status,
      dueDate,
      createdAt: serverTimestamp(),
    })

    // フォームをリセット
    setTitle('')
    setDetail('')
    setStatus('not_started')
    setDueDate('')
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

    const todoRef = doc(db, 'users', user.uid, 'todos', editingId)

    await updateDoc(todoRef, {
      title: editTitle,
      detail: editDetail,
      status: editStatus,
      dueDate: editDueDate,
      updatedAt: serverTimestamp(),
    })

    setEditingId(null)
  }

  const cancelEdit = () => {
    setEditingId(null)
  }

  //絞り込み関数
  const filteredTodos = todos.filter((todo) => {
    const matchId = filterId === '' || todo.id.includes(filterId)
    const matchStatus = filterStatus === 'all' || todo.status === filterStatus
    const matchDue = filterDueDate === '' || todo.dueDate === filterDueDate
    return matchId && matchStatus && matchDue
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-6 flex justify-center">
      {/* ぼんやり光る背景 */}
      <div className="absolute inset-x-0 top-[-80px] flex justify-center pointer-events-none">
        <div className="h-40 w-[520px] bg-blue-500/25 blur-3xl" />
      </div>

      <div className="relative w-full max-w-4xl">
        {/* メインカード */}
        <div className="rounded-3xl bg-slate-900/80 border border-slate-700/70 backdrop-blur-xl shadow-[0_18px_45px_rgba(0,0,0,0.7)] px-6 py-6 md:px-8 md:py-8 text-slate-50">
          {/* ヘッダー */}
          <Header user={user} onLogout={handleLogout} />
          <div className="grid gap-6 lg:grid-cols-[1.4fr,1fr]">
            {/* 左：入力フォーム＋TODO一覧 */}
            <div className="space-y-6">
              {/* 入力フォーム */}
              <section className="rounded-2xl border border-slate-700/70 bg-slate-900/60 px-4 py-4 md:px-5 md:py-5">
                <h2 className="text-sm font-semibold text-slate-100 mb-4">
                  新しいタスクを追加
                </h2>

                {/* フォームUI */}
                <AddTodoForm
                  title={title}
                  detail={detail}
                  status={status}
                  dueDate={dueDate}
                  onTitleChange={setTitle}
                  onDetailChange={setDetail}
                  onStatusChange={setStatus}
                  onDueDateChange={setDueDate}
                  onSubmit={handleAdd}
                />
              </section>
              {/* TODOリスト */}
              <TodoList
                todos={filteredTodos}
                onEdit={startEdit}
                onDelete={handleDelete}
              />
            </div>

            {/* 右：絞り込みパネル */}
            <FilterPanel
              filterId={filterId}
              filterStatus={filterStatus}
              filterDueDate={filterDueDate}
              onChangeId={setFilterId}
              onChangeStatus={setFilterStatus}
              onChangeDueDate={setFilterDueDate}
            />
          </div>
        </div>

        {/* 編集モーダル */}
        {editingId && (
          <EditTodoModal
            open={editingId !== null}
            title={editTitle}
            detail={editDetail}
            status={editStatus}
            dueDate={editDueDate}
            onChangeTitle={setEditTitle}
            onChangeDetail={setEditDetail}
            onChangeStatus={(v) => setEditStatus(v)}
            onChangeDueDate={setEditDueDate}
            onCancel={cancelEdit}
            onSave={handleUpdate}
          />
        )}
      </div>
    </div>
  )
}

export default App