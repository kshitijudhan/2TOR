import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Mail, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { setUser } from './authSlice'
import { updateCurrentUser } from './authApi'

function ProfilePage() {
  const dispatch = useDispatch()
  const { user, token } = useSelector((state) => state.auth)
  const [name, setName] = useState(user?.name || '')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setError('')
    setSaving(true)

    try {
      const updatedUser = await updateCurrentUser(name.trim(), token)
      dispatch(setUser(updatedUser))
      setName(updatedUser.name)
      setMessage('Your name has been updated.')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-7">
      <section>
        <p className="text-sm font-medium text-primary">Your account</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Profile</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Update the name shown in your 2TOR workspace.</p>
      </section>

      <section className="max-w-2xl rounded-2xl border bg-background p-5 sm:p-7">
        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block space-y-1.5 text-sm font-medium" htmlFor="profile-name">
            Name
            <span className="relative block">
              <UserRound className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden="true" />
              <input id="profile-name" type="text" value={name} onChange={(event) => setName(event.target.value)} minLength={2} maxLength={60} required className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            </span>
          </label>

          <div className="space-y-1.5 text-sm font-medium">
            <span>Email</span>
            <div className="flex h-10 min-w-0 items-center gap-2 rounded-lg border bg-muted/40 px-3 font-normal text-muted-foreground">
              <Mail className="size-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate" title={user?.email}>{user?.email}</span>
            </div>
            <p className="text-xs font-normal text-muted-foreground">Email address is read-only for now.</p>
          </div>

          {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
          {message && <p className="text-sm text-emerald-700" role="status">{message}</p>}
          <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</Button>
        </form>
      </section>
    </div>
  )
}

export default ProfilePage
