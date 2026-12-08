import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CalendarDays, CalendarPlus2, CheckCircle2, Clock3, MapPin, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { addInterview, updateInterview } from './interviewsSlice'
import { cancelInterviewRequest, completeInterviewRequest, createInterview } from './interviewsApi'

const interviewTypes = ['Technical', 'Behavioral', 'System design', 'Resume review']

function todayInputValue() {
  const today = new Date()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${today.getFullYear()}-${month}-${day}`
}

function formatSessionDate(scheduledAt) {
  return new Date(scheduledAt).toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  })
}

function formatSessionTime(scheduledAt) {
  return new Date(scheduledAt).toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })
}

function InterviewScheduler() {
  const dispatch = useDispatch()
  const token = useSelector((state) => state.auth.token)
  const { items: interviews, loading, error: loadError } = useSelector((state) => state.interviews)
  const [actionError, setActionError] = useState('')
  const [completionId, setCompletionId] = useState(null)
  const sortedInterviews = [...interviews].sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))

  async function handleSubmit(event) {
    event.preventDefault()
    setActionError('')
    const form = event.currentTarget
    const formData = new FormData(form)
    const role = String(formData.get('role') || '').trim()
    const date = String(formData.get('date') || '')
    const time = String(formData.get('time') || '')
    const duration = Number(formData.get('duration'))

    if (!role) {
      setActionError('Add a role or focus area for this practice session.')
      return
    }

    const scheduledAt = new Date(`${date}T${time}`)
    if (scheduledAt <= new Date()) {
      setActionError('Choose a start time in the future.')
      return
    }

    try {
      const savedInterview = await createInterview({
        type: formData.get('type'),
        role,
        scheduledAt: scheduledAt.toISOString(),
        duration,
      }, token)
      dispatch(addInterview(savedInterview))
      form.reset()
    } catch (error) {
      setActionError(error.message)
    }
  }

  async function handleCancel(id) {
    setActionError('')
    setCompletionId(null)
    try {
      const savedInterview = await cancelInterviewRequest(id, token)
      dispatch(updateInterview(savedInterview))
    } catch (error) {
      setActionError(error.message)
    }
  }

  async function handleComplete(event, id) {
    event.preventDefault()
    setActionError('')
    const formData = new FormData(event.currentTarget)
    const score = Number(formData.get('score'))
    const feedback = String(formData.get('feedback') || '').trim()

    try {
      const savedInterview = await completeInterviewRequest(id, { score, feedback }, token)
      dispatch(updateInterview(savedInterview))
      setCompletionId(null)
    } catch (error) {
      setActionError(error.message)
    }
  }

  return (
    <div className="space-y-7">
      <section>
        <p className="text-sm font-medium text-primary">Your practice calendar</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">My interviews</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Set up a focused mock interview and make time to practice.</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border bg-background p-5 sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><CalendarPlus2 className="size-5" /></div>
            <div><h2 className="font-semibold">Schedule practice</h2><p className="text-sm text-muted-foreground">Choose a type, date, and time.</p></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block space-y-1.5 text-sm font-medium" htmlFor="interview-type">
              Interview type
              <select id="interview-type" name="type" defaultValue="Technical" className="h-10 w-full rounded-lg border bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" required>
                {interviewTypes.map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>

            <label className="block space-y-1.5 text-sm font-medium" htmlFor="interview-role">
              Role or focus area
              <input id="interview-role" name="role" type="text" placeholder="e.g. Frontend Developer" className="h-10 w-full rounded-lg border bg-background px-3 font-normal outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring" required maxLength={80} />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5 text-sm font-medium" htmlFor="interview-date">
                Date
                <input id="interview-date" name="date" type="date" min={todayInputValue()} className="h-10 w-full rounded-lg border bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" required />
              </label>
              <label className="block space-y-1.5 text-sm font-medium" htmlFor="interview-time">
                Start time
                <input id="interview-time" name="time" type="time" className="h-10 w-full rounded-lg border bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" required />
              </label>
            </div>

            <label className="block space-y-1.5 text-sm font-medium" htmlFor="interview-duration">
              Session length
              <select id="interview-duration" name="duration" defaultValue="45" className="h-10 w-full rounded-lg border bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring" required>
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">60 minutes</option>
              </select>
            </label>

            <div className="flex items-start gap-2 rounded-lg bg-muted/60 px-3 py-2.5 text-xs leading-5 text-muted-foreground">
              <Clock3 className="mt-0.5 size-4 shrink-0" /> Times use your device’s local time.
            </div>
            {actionError && <p className="text-sm text-destructive" role="alert">{actionError}</p>}
            <Button type="submit" className="w-full gap-2"><CalendarPlus2 className="size-4" /> Schedule interview</Button>
          </form>
        </div>

        <div className="rounded-2xl border bg-background p-5 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <div><h2 className="font-semibold">Your sessions</h2><p className="text-sm text-muted-foreground">{interviews.filter((item) => item.status === 'Scheduled').length} scheduled</p></div>
            <CalendarDays className="size-5 text-muted-foreground" aria-hidden="true" />
          </div>

          {loading ? (
            <p className="mt-6 text-sm text-muted-foreground">Loading your sessions…</p>
          ) : loadError ? (
            <p className="mt-6 text-sm text-destructive" role="alert">{loadError}</p>
          ) : sortedInterviews.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed p-8 text-center">
              <div className="mx-auto grid size-11 place-items-center rounded-full bg-muted text-muted-foreground"><CalendarDays className="size-5" /></div>
              <h3 className="mt-4 font-semibold">Nothing on your calendar yet</h3>
              <p className="mx-auto mt-1 max-w-xs text-sm leading-6 text-muted-foreground">Your scheduled practice sessions will show up here.</p>
            </div>
          ) : (
            <ul className="mt-5 space-y-3">
              {sortedInterviews.map((interview) => (
                <li key={interview._id} className="rounded-xl border p-4">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">{interview.role}</h3>
                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${interview.status === 'Scheduled' ? 'bg-primary/10 text-primary' : interview.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-muted text-muted-foreground'}`}>{interview.status}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{interview.type} interview</p>
                      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" />{formatSessionDate(interview.scheduledAt)}</span>
                        <span className="inline-flex items-center gap-1.5"><Clock3 className="size-4" />{formatSessionTime(interview.scheduledAt)} · {interview.duration} min</span>
                      </p>
                    </div>
                    {interview.status === 'Scheduled' && (
                      <div className="flex shrink-0 items-center gap-2">
                        <Button type="button" size="sm" variant="outline" className="gap-1.5" onClick={() => { setActionError(''); setCompletionId(completionId === interview._id ? null : interview._id) }}>
                          <CheckCircle2 className="size-4" /> Complete
                        </Button>
                        <Button type="button" variant="ghost" size="icon" aria-label={`Cancel ${interview.role} interview`} onClick={() => handleCancel(interview._id)}><X className="size-4" /></Button>
                      </div>
                    )}
                  </div>

                  {interview.status === 'Completed' && (
                    <div className="mt-4 rounded-lg bg-muted/50 p-3 text-sm">
                      <p className="font-medium">Score: {interview.score}/5</p>
                      {interview.feedback && <p className="mt-1 leading-6 text-muted-foreground">{interview.feedback}</p>}
                    </div>
                  )}

                  {completionId === interview._id && interview.status === 'Scheduled' && (
                    <form onSubmit={(event) => handleComplete(event, interview._id)} className="mt-4 space-y-3 rounded-lg border bg-muted/20 p-4">
                      <p className="text-sm font-medium">How did it go?</p>
                      <div className="grid gap-3 sm:grid-cols-[140px_1fr]">
                        <label className="block space-y-1.5 text-sm font-medium" htmlFor={`score-${interview._id}`}>
                          Score
                          <select id={`score-${interview._id}`} name="score" defaultValue="" required className="h-10 w-full rounded-lg border bg-background px-3 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring">
                            <option value="" disabled>Choose</option>
                            {[5, 4, 3, 2, 1].map((score) => <option key={score} value={score}>{score} / 5</option>)}
                          </select>
                        </label>
                        <label className="block space-y-1.5 text-sm font-medium" htmlFor={`feedback-${interview._id}`}>
                          Feedback note
                          <textarea id={`feedback-${interview._id}`} name="feedback" required minLength={3} maxLength={500} rows={3} placeholder="What went well? What would you practice next?" className="w-full resize-y rounded-lg border bg-background px-3 py-2 font-normal outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring" />
                        </label>
                      </div>
                      {actionError && <p className="text-sm text-destructive" role="alert">{actionError}</p>}
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="ghost" size="sm" onClick={() => setCompletionId(null)}>Keep scheduled</Button>
                        <Button type="submit" size="sm">Save feedback</Button>
                      </div>
                    </form>
                  )}
                </li>
              ))}
            </ul>
          )}
          {actionError && !completionId && <p className="mt-4 text-sm text-destructive" role="alert">{actionError}</p>}
          <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground"><MapPin className="size-3.5" /> Online mock interview</p>
        </div>
      </section>
    </div>
  )
}

export default InterviewScheduler

