import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  History,
  LayoutDashboard,
  LogOut,
  Plus,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { BrowserRouter, NavLink, Outlet, Route, Routes, useLocation } from 'react-router'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Button } from '@/components/ui/button'
import AuthScreen from '@/features/auth/AuthScreen'
import { getCurrentUser } from '@/features/auth/authApi'
import { clearAuth, removeSavedToken, setUser } from '@/features/auth/authSlice'
import InterviewScheduler from '@/features/interviews/InterviewScheduler'
import InterviewHistory from '@/features/interviews/InterviewHistory'
import PreparationPage from '@/features/preparation/PreparationPage'
import ProfilePage from '@/features/auth/ProfilePage'
import { getInterviews } from '@/features/interviews/interviewsApi'
import { clearInterviews, setInterviews, setInterviewsError } from '@/features/interviews/interviewsSlice'

const navigation = [
  { label: 'Overview', to: '/', icon: LayoutDashboard, end: true },
  { label: 'My interviews', to: '/interviews', icon: CalendarDays },
  { label: 'Preparation', to: '/preparation', icon: BookOpen },
  { label: 'History & feedback', to: '/history', icon: History },
  { label: 'Profile', to: '/profile', icon: UserRound },
]

const pageTitles = {
  '/': 'Overview',
  '/interviews': 'My interviews',
  '/preparation': 'Preparation',
  '/history': 'History & feedback',
  '/profile': 'Profile',
}

function AppShell() {
  const { pathname } = useLocation()
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const initials = user?.name?.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase() || '2T'

  function handleLogout() {
    removeSavedToken()
    dispatch(clearAuth())
    dispatch(clearInterviews())
  }

  return (
    <div className="min-h-screen bg-muted/40 md:flex">
      <aside className="hidden w-64 shrink-0 flex-col border-r bg-background px-4 py-6 md:flex">
        <NavLink to="/" className="flex items-center gap-3 px-3" aria-label="2TOR home">
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-base font-bold text-primary-foreground">2T</span>
          <span>
            <span className="block text-lg font-bold tracking-tight">2TOR</span>
            <span className="block text-xs text-muted-foreground">Practice with purpose</span>
          </span>
        </NavLink>

        <p className="mb-2 mt-10 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Workspace</p>
        <nav className="grid gap-1" aria-label="Main navigation">
          {navigation.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl bg-muted p-4">
          <div className="mb-3 grid size-9 place-items-center rounded-lg bg-background text-primary"><Sparkles className="size-4" /></div>
          <p className="text-sm font-semibold">Small steps add up</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">A little practice today can make your next interview feel easier.</p>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between border-b bg-background px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground md:hidden">2T</span>
            <span className="text-sm font-semibold">{pageTitles[pathname] ?? '2TOR'}</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden text-sm text-muted-foreground sm:inline">{user?.name}</span>
            <span className="grid size-9 place-items-center rounded-full bg-muted text-xs font-semibold" aria-label={`Signed in as ${user?.name}`}>{initials}</span>
            <Button type="button" variant="ghost" size="sm" className="gap-2" onClick={handleLogout}>
              <LogOut className="size-4" aria-hidden="true" /><span className="hidden sm:inline">Sign out</span>
            </Button>
          </div>
        </header>

        <nav className="grid grid-cols-5 border-b bg-background px-2 py-2 md:hidden" aria-label="Mobile navigation">
          {navigation.map(({ label, to, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} aria-label={label} className={({ isActive }) => `flex min-w-0 flex-col items-center gap-1 rounded-md px-1 py-2 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
              <Icon className="size-4" aria-hidden="true" />
              <span className="w-full truncate text-center text-[10px] leading-tight">{label === 'Overview' ? 'Home' : label === 'My interviews' ? 'Sessions' : label === 'Preparation' ? 'Prep' : label === 'History & feedback' ? 'History' : label}</span>
            </NavLink>
          ))}
        </nav>

        <main className="mx-auto w-full max-w-6xl p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function Dashboard() {
  const { items: interviews, loading, error } = useSelector((state) => state.interviews)
  const now = new Date()
  const upcoming = interviews
    .filter((item) => item.status === 'Scheduled' && new Date(item.scheduledAt) >= now)
    .sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))
  const nextInterview = upcoming[0]
  const completedInterviews = interviews.filter((item) => item.status === 'Completed')
  const recentCompletions = [...completedInterviews]
    .sort((a, b) => new Date(b.updatedAt || b.scheduledAt) - new Date(a.updatedAt || a.scheduledAt))
    .slice(0, 3)
  const practiceMinutes = completedInterviews.reduce((total, item) => total + item.duration, 0)
  const practiceTime = practiceMinutes === 0 ? '0 min' : practiceMinutes < 60 ? `${practiceMinutes} min` : `${(practiceMinutes / 60).toFixed(1)} hrs`

  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Your career practice space</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Ready for your next interview?</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">Plan a mock interview, build confidence, and turn feedback into progress.</p>
        </div>
        <Button asChild size="lg" className="gap-2">
          <NavLink to="/interviews"><Plus className="size-4" /> Schedule practice <ArrowRight className="size-4" /></NavLink>
        </Button>
      </section>

      <section className="grid gap-4 sm:grid-cols-3" aria-label="Your practice summary">
        <SummaryCard icon={CalendarDays} label="Upcoming sessions" value={loading ? '…' : upcoming.length} detail="Your next practice starts here" />
        <SummaryCard icon={CheckCircle2} label="Sessions completed" value={loading ? '…' : completedInterviews.length} detail="Every session builds experience" />
        <SummaryCard icon={Clock3} label="Practice time" value={loading ? '…' : practiceTime} detail="Your effort adds up" />
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border bg-background p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">Your next session</h2>
              <p className="mt-1 text-sm text-muted-foreground">A quick overview of what’s coming up.</p>
            </div>
            <CalendarDays className="size-5 text-muted-foreground" aria-hidden="true" />
          </div>
          {nextInterview ? (
            <div className="mt-6 rounded-xl border bg-muted/30 p-5">
              <p className="text-sm font-medium text-primary">{nextInterview.type} interview</p>
              <h3 className="mt-2 text-xl font-semibold">{nextInterview.role}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {new Date(nextInterview.scheduledAt).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                {' · '}
                {new Date(nextInterview.scheduledAt).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}
                {' · '}{nextInterview.duration} min
              </p>
              <Button asChild variant="ghost" className="mt-3 gap-2 px-0 text-primary hover:bg-transparent"><NavLink to="/interviews">View all sessions <ArrowRight className="size-4" /></NavLink></Button>
            </div>
          ) : error ? (
            <p className="mt-6 text-sm text-destructive" role="alert">{error}</p>
          ) : loading ? (
            <p className="mt-6 text-sm text-muted-foreground">Loading your sessions…</p>
          ) : (
            <div className="mt-6 rounded-xl border border-dashed p-6 text-center sm:p-8">
              <div className="mx-auto grid size-11 place-items-center rounded-full bg-muted text-muted-foreground"><CalendarDays className="size-5" /></div>
              <h3 className="mt-4 font-semibold">No sessions scheduled yet</h3>
              <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-muted-foreground">Choose an interview type and find a time that works for your first practice session.</p>
              <Button asChild variant="outline" className="mt-4"><NavLink to="/interviews">Explore interviews</NavLink></Button>
            </div>
          )}
        </div>

        <div className="rounded-2xl border bg-background p-6 sm:p-7">
          {recentCompletions.length > 0 ? (
            <>
              <div className="flex items-center justify-between gap-3">
                <div><h2 className="font-semibold">Recent practice</h2><p className="text-sm text-muted-foreground">Your latest completed sessions</p></div>
                <History className="size-5 text-muted-foreground" aria-hidden="true" />
              </div>
              <ul className="mt-4 space-y-3">
                {recentCompletions.map((interview) => (
                  <li key={interview._id} className="flex items-center justify-between gap-3 rounded-xl bg-muted/50 p-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{interview.role}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{interview.type} · {new Date(interview.scheduledAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-background px-2.5 py-1 text-xs font-medium">{interview.score}/5</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant="ghost" className="mt-3 gap-2 px-0 text-primary hover:bg-transparent"><NavLink to="/history">View history <ArrowRight className="size-4" /></NavLink></Button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><Sparkles className="size-5" /></div>
                <div><h2 className="font-semibold">A good place to start</h2><p className="text-sm text-muted-foreground">Your first small step</p></div>
              </div>
              <p className="mt-5 text-sm leading-6 text-muted-foreground">Pick a role you’re interested in and practice explaining one project you’re proud of. You can build from there.</p>
              <Button asChild variant="ghost" className="mt-3 gap-2 px-0 text-primary hover:bg-transparent"><NavLink to="/preparation">Browse preparation <ArrowRight className="size-4" /></NavLink></Button>
            </>
          )}
        </div>
      </section>
    </div>
  )
}

function SummaryCard({ icon: Icon, label, value, detail }) {
  return (
    <article className="rounded-2xl border bg-background p-5">
      <div className="flex items-center justify-between"><p className="text-sm text-muted-foreground">{label}</p><Icon className="size-4 text-muted-foreground" aria-hidden="true" /></div>
      <p className="mt-4 text-3xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
    </article>
  )
}

function App() {
  const dispatch = useDispatch()
  const { token, user, checking } = useSelector((state) => state.auth)

  useEffect(() => {
    if (!token || user) return

    getCurrentUser(token)
      .then((savedUser) => dispatch(setUser(savedUser)))
      .catch(() => {
        removeSavedToken()
        dispatch(clearAuth())
      })
  }, [dispatch, token, user])

  useEffect(() => {
    if (!token || !user) return

    getInterviews(token)
      .then((interviews) => dispatch(setInterviews(interviews)))
      .catch((error) => dispatch(setInterviewsError(error.message)))
  }, [dispatch, token, user])

  if (checking) {
    return <main className="grid min-h-screen place-items-center text-sm text-muted-foreground">Checking your sign-in…</main>
  }

  if (!user) return <AuthScreen />

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Dashboard />} />
          <Route path="interviews" element={<InterviewScheduler />} />
          <Route path="preparation" element={<PreparationPage />} />
          <Route path="history" element={<InterviewHistory />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App


