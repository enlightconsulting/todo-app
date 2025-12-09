// src/components/Header.tsx
import type { User } from 'firebase/auth'

type HeaderProps = {
    user: User
    onLogout: () => Promise<void> | void
}

export const Header = ({ user, onLogout }: HeaderProps) => {
    return (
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

            <div className="flex items-center gap-3">
                <span className="text-sm text-slate-500">
                    {user.displayName ?? 'ログイン中…'}
                </span>
                <button
                    onClick={onLogout}
                    className="relative px-4 py-2 rounded-lg text-sm font-medium text-orange-300 border border-orange-400/40
                                bg-transparent shadow-[0_0_8px_rgba(255,140,60,0.25)] hover:shadow-[0_0_12px_rgba(255,140,60,0.55)]
                                hover:border-orange-400 transition duration-200"
                >
                    ログアウト
                </button>
            </div>
        </header>
    )
}