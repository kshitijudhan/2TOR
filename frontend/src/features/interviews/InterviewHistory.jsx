import { useState } from 'react'
import { useSelector } from 'react-redux'
import { CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, History, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

const pageSize = 5
const filters = ['All', 'Completed', 'Cancelled']

function formatDate(scheduledAt) {
  return new Date(scheduledAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatTime(scheduledAt) {
  return new Date(scheduledAt).toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })
}

function InterviewHistory() {
  const { items: interviews, loading, error } = useSelector((state) => state.interviews)
  const [filter, setFilter] = useState('All')
  const [page, setPage] = useState(1)
  const history = interviews
    .filter((interview) => interview.status !== 'Scheduled')
    .sort((a, b) => new Date(b.scheduledAt) - new Date(a.scheduledAt))
  const filteredHistory = filter === 'All'
    ? history
    : history.filter((interview) => interview.status === filter)
  const pageCount = Math.max(1, Math.ceil(filteredHistory.length / pageSize))
  const visibleInterviews = filteredHistory.slice((page - 1) * pageSize, page * pageSize)
  const completedCount = history.filter((interview) => interview.status === 'Completed').length
  const cancelledCount = history.filter((interview) => interview.status === 'Cancelled').length

  function chooseFilter(nextFilter) {
    setFilter(nextFilter)
    setPage(1)
  }

  return (
    <div className="space-y-7">
      <section>
        <p className="text-sm font-medium text-primary">Your progress over time</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">History & feedback</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Look back at completed and cancelled practice sessions.</p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2" aria-label="Interview history summary">
        <Summary icon={CheckCircle2} label="Completed sessions" value={completedCount} />
        <Summary icon={XCircle} label="Cancelled sessions" value={cancelledCount} />
      </section>

      <section className="rounded-2xl border bg-background p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold">Past sessions</h2>
            <p className="text-sm text-muted-foreground">{filteredHistory.length} {filteredHistory.length === 1 ? 'session' : 'sessions'}</p>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filter by status">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => chooseFilter(item)}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${filter === item ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="mt-6 text-sm text-muted-foreground">Loading your history…</p>
        ) : error ? (
          <p className="mt-6 text-sm text-destructive" role="alert">{error}</p>
        ) : filteredHistory.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed p-8 text-center">
            <div className="mx-auto grid size-11 place-items-center rounded-full bg-muted text-muted-foreground"><History className="size-5" /></div>
            <h3 className="mt-4 font-semibold">{filter === 'All' ? 'No interview history yet' : `No ${filter.toLowerCase()} sessions yet`}</h3>
            <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-muted-foreground">Cancelled and completed sessions will appear here.</p>
          </div>
        ) : (
          <>
            <ul className="mt-5 space-y-3">
              {visibleInterviews.map((interview) => (
                <li key={interview._id} className="flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">{interview.role}</h3>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${interview.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-muted text-muted-foreground'}`}>{interview.status}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{interview.type} interview · {interview.duration} minutes</p>
                    {interview.status === 'Completed' && (
                      <div className="mt-3 rounded-lg bg-muted/50 p-3 text-sm">
                        <p className="font-medium">Score: {interview.score}/5</p>
                        {interview.feedback && <p className="mt-1 leading-6 text-muted-foreground">{interview.feedback}</p>}
                      </div>
                    )}
                  </div>
                  <p className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays className="size-4" aria-hidden="true" />
                    {formatDate(interview.scheduledAt)} · {formatTime(interview.scheduledAt)}
                  </p>
                </li>
              ))}
            </ul>

            {pageCount > 1 && (
              <div className="mt-5 flex items-center justify-between border-t pt-4">
                <p className="text-sm text-muted-foreground">Page {page} of {pageCount}</p>
                <div className="flex gap-2">
                  <Button type="button" variant="outline" size="sm" className="gap-1" disabled={page === 1} onClick={() => setPage((currentPage) => currentPage - 1)}>
                    <ChevronLeft className="size-4" /> Previous
                  </Button>
                  <Button type="button" variant="outline" size="sm" className="gap-1" disabled={page === pageCount} onClick={() => setPage((currentPage) => currentPage + 1)}>
                    Next <ChevronRight className="size-4" />
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  )
}

function Summary({ icon: Icon, label, value }) {
  return (
    <article className="rounded-2xl border bg-background p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tight">{value}</p>
    </article>
  )
}

export default InterviewHistory

