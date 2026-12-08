import { useState } from 'react'
import { BookOpen, CheckCircle2, ChevronDown, Lightbulb } from 'lucide-react'

const topics = ['All', 'Behavioral', 'Technical', 'Projects']

const questions = [
  {
    topic: 'Behavioral',
    question: 'Tell me about yourself.',
    tip: 'Give a short summary of your background, the work you enjoy, and what you want to do next.',
  },
  {
    topic: 'Behavioral',
    question: 'Tell me about a challenge you faced.',
    tip: 'Explain the situation, what you did, and what you learned from the result.',
  },
  {
    topic: 'Technical',
    question: 'How would you find and fix a slow page?',
    tip: 'Describe how you would reproduce the issue, inspect the page, and make one improvement at a time.',
  },
  {
    topic: 'Technical',
    question: 'What is the difference between state and props in React?',
    tip: 'Explain who owns each value and how a child component receives data from its parent.',
  },
  {
    topic: 'Projects',
    question: 'Tell me about a project you built.',
    tip: 'Cover the problem, your contribution, the tools you chose, and one thing you would improve.',
  },
  {
    topic: 'Projects',
    question: 'What was a bug you solved in your project?',
    tip: 'Walk through how you noticed it, investigated the cause, and checked your fix.',
  },
]

function PreparationPage() {
  const [selectedTopic, setSelectedTopic] = useState('All')
  const visibleQuestions = selectedTopic === 'All'
    ? questions
    : questions.filter((item) => item.topic === selectedTopic)

  return (
    <div className="space-y-7">
      <section>
        <p className="text-sm font-medium text-primary">A little practice goes a long way</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Interview preparation</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">Use these common questions to plan what you want to say. Open a tip when you need help getting started.</p>
      </section>

      <section className="rounded-2xl border bg-background p-5 sm:p-7" aria-labelledby="prep-steps-title">
        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><Lightbulb className="size-5" /></div>
          <div>
            <h2 id="prep-steps-title" className="font-semibold">A simple way to prepare</h2>
            <p className="text-sm text-muted-foreground">You don’t need to memorize a perfect answer.</p>
          </div>
        </div>
        <ol className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            'Choose a question that matches your next interview.',
            'Write down a few points from your own experience.',
            'Practice saying your answer out loud in your own words.',
          ].map((step, index) => (
            <li key={step} className="flex gap-3 rounded-xl bg-muted/50 p-4 text-sm leading-6">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-background text-xs font-semibold text-primary">{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border bg-background p-5 sm:p-7" aria-labelledby="question-list-title">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 id="question-list-title" className="font-semibold">Practice questions</h2>
            <p className="text-sm text-muted-foreground">{visibleQuestions.length} questions to help you get started</p>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filter questions by topic">
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                aria-pressed={selectedTopic === topic}
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${selectedTopic === topic ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'}`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-5 grid gap-3 lg:grid-cols-2">
          {visibleQuestions.map((item) => (
            <li key={item.question} className="rounded-xl border p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-primary"><BookOpen className="size-3.5" />{item.topic}</div>
              <h3 className="mt-2 font-medium">{item.question}</h3>
              <details className="group mt-3 border-t pt-3">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-2"><CheckCircle2 className="size-4" /> View a tip</span>
                  <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.tip}</p>
              </details>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default PreparationPage
