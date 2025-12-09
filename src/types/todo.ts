export type TodoStatus = 'not_started' | 'in_progress' | 'done'
export type FilterStatus = TodoStatus | 'all'

export type Todo = {
    id: string
    title: string
    status: TodoStatus
    detail: string
    dueDate: string
}