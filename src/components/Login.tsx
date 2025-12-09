// src/components/Login.tsx
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { auth } from '../firebase'

const provider = new GoogleAuthProvider()

const Login = () => {
    const handleGoogleLogin = async () => {
        try {
            await signInWithPopup(auth, provider)
        } catch (err) {
            console.error('Google login error:', err)
            alert('Google ログインに失敗しました。時間をおいて再度お試しください。')
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4">
            {/* 光るラインっぽい背景アクセント */}
            <div className="absolute inset-x-0 top-[-80px] flex justify-center pointer-events-none">
                <div className="h-40 w-[480px] bg-blue-500/20 blur-3xl" />
            </div>

            <div className="relative w-full max-w-md">
                {/* カード本体 */}
                <div className="rounded-3xl bg-slate-900/75 border border-slate-700/70 backdrop-blur-xl shadow-[0_18px_45px_rgba(0,0,0,0.6)] px-8 py-9">
                    {/* ヘッダー */}
                    <div className="mb-6">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-blue-400/80">
                            personal dashboard
                        </p>
                        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-50">
                            TODO Studio
                        </h1>
                        <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                            Google アカウントでログインして、
                            <br />
                            どのデバイスからでも同じ TODO を管理できます。
                        </p>
                    </div>

                    {/* 仕切りライン */}
                    <div className="my-4 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />

                    {/* Google ログインボタン */}
                    <button
                        onClick={handleGoogleLogin}
                        className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-lg shadow-blue-500/10 hover:-translate-y-[1px] hover:shadow-blue-500/30 hover:shadow-xl active:translate-y-[1px] transition-all duration-150"
                    >
                        {/* Google アイコン（SVG） */}
                        <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-white">
                            <img src="/google.svg" alt="Google ロゴ" className="h-4 w-4" />
                        </span>
                        <span>Google でログイン</span>
                        {/* 右側にうっすら矢印 */}
                        <span className="ml-auto text-xs text-slate-400 group-hover:text-slate-600 transition">
                            ↗
                        </span>
                    </button>

                    {/* 補足テキスト */}
                    <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
                        ログインは
                        <span className="font-medium text-slate-300"> Google 認証 </span>
                        経由で行われます。
                        <br />
                        パスワードはこのアプリ側では一切保存しません。
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login