import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { KeyRound, Mail, Sparkles, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { loginAccount, registerAccount } from './authApi'
import { saveToken, setCredentials } from './authSlice'

function AuthScreen() {
  const dispatch = useDispatch()
  const [mode, setMode] = useState('login')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isRegistering = mode === 'register'

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)
    const formData = new FormData(event.currentTarget)
    const details = {
      email: String(formData.get('email') || '').trim(),
      password: String(formData.get('password') || ''),
    }

    try {
      const result = isRegistering
        ? await registerAccount({
            ...details,
            name: String(formData.get('name') || '').trim(),
          })
        : await loginAccount(details)

      saveToken(result.token)
      dispatch(setCredentials(result))
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  function changeMode(nextMode) {
    setMode(nextMode)
    setError('')
  }

  return (
    <main className="grid min-h-screen place-items-center bg-muted/40 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border bg-background p-6 shadow-sm sm:p-8">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-primary text-lg font-bold text-primary-foreground">2T</div>
          <p className="text-sm font-semibold tracking-[0.18em] text-primary">2TOR</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">{isRegistering ? 'Create your account' : 'Welcome back'}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{isRegistering ? 'Start making space for practice.' : 'Sign in to continue your interview practice.'}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegistering && (
            <label className="block space-y-1.5 text-sm font-medium" htmlFor="auth-name">
              Name
              <span className="relative block">
                <UserRound className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden="true" />
                <input id="auth-name" name="name" type="text" autoComplete="name" minLength={2} maxLength={60} required className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </span>
            </label>
          )}

          <label className="block space-y-1.5 text-sm font-medium" htmlFor="auth-email">
            Email
            <span className="relative block">
              <Mail className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden="true" />
              <input id="auth-email" name="email" type="email" autoComplete="email" required className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            </span>
          </label>

          <label className="block space-y-1.5 text-sm font-medium" htmlFor="auth-password">
            Password
            <span className="relative block">
              <KeyRound className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden="true" />
              <input id="auth-password" name="password" type="password" autoComplete={isRegistering ? 'new-password' : 'current-password'} minLength={8} maxLength={72} required className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            </span>
          </label>

          {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
          <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
            {isSubmitting ? 'Please wait…' : isRegistering ? 'Create account' : 'Sign in'}
            {!isSubmitting && <Sparkles className="size-4" />}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {isRegistering ? 'Already have an account?' : 'New to 2TOR?'}{' '}
          <button type="button" className="font-medium text-primary hover:underline" onClick={() => changeMode(isRegistering ? 'login' : 'register')}>
            {isRegistering ? 'Sign in' : 'Create an account'}
          </button>
        </p>
      </section>
    </main>
  )
}

export default AuthScreen
