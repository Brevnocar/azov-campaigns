import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react'
import { QUIZ } from '../data/content'
import { PageHero } from '../components/ui/PageHero'
import { PageNav } from '../components/ui/PageNav'
import { Ornament } from '../components/ui/Ornament'
import { cn } from '../lib/cn'

const LETTERS = ['А', 'Б', 'В', 'Г']

function gradeFor(score: number) {
  if (score >= 9) return { title: 'Отличный результат', note: 'Вы уверенно ориентируетесь в событиях 1695–1696 годов.' }
  if (score >= 7) return { title: 'Хороший результат', note: 'Главное вы усвоили. Осталось уточнить несколько деталей.' }
  if (score >= 5) return { title: 'Неплохое начало', note: 'Основные события понятны, но стоит вернуться к разделам о флоте и командующих.' }
  return { title: 'Стоит повторить', note: 'Пройдите разделы о предпосылках и двух походах — и попробуйте снова.' }
}

export default function Quiz() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<Array<number | null>>(() => Array<number | null>(QUIZ.length).fill(null))
  const [finished, setFinished] = useState(false)

  const question = QUIZ[step]
  const answered = selected !== null
  const answeredCount = answers.filter((value) => value !== null).length
  const score = answers.reduce<number>(
    (total, value, index) => total + (value === QUIZ[index].correct ? 1 : 0),
    0,
  )
  const percent = Math.round((score / QUIZ.length) * 100)
  const grade = gradeFor(score)
  const isCorrect = answered && selected === question.correct

  function choose(option: number) {
    if (answered) return
    setSelected(option)
    setAnswers((previous) => {
      const next = [...previous]
      next[step] = option
      return next
    })
  }

  function next() {
    if (!answered) return
    if (step < QUIZ.length - 1) {
      setStep((value) => value + 1)
      setSelected(null)
      return
    }
    setFinished(true)
  }

  function restart() {
    setStep(0)
    setSelected(null)
    setAnswers(Array<number | null>(QUIZ.length).fill(null))
    setFinished(false)
  }

  return (
    <>
      <PageHero
        index="09"
        eyebrow="Проверка знаний"
        title={
          <>
            Десять вопросов
            <br />
            <span className="italic text-gold-soft">об Азовских походах</span>
          </>
        }
        lead={
          <>
            Короткая проверка по всему проекту: причины войны, командующие, осада 1695 года, строительство флота
            и итоги кампаний. После каждого ответа вы увидите объяснение.
          </>
        }
        watermark="1696"
        compact
        meta={[
          { label: 'Вопросов', value: '10' },
          { label: 'Время', value: '5–7 минут' },
          { label: 'Формат', value: 'с объяснениями' },
        ]}
      />

      <section className="section-pad">
        <div className="container-luxe">
          <AnimatePresence mode="wait" initial={false}>
            {finished ? (
              <motion.div
                key="result"
                initial={reduce ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-4xl"
              >
                {/* -------------------------------------------------- RESULT */}
                <div className="relative overflow-hidden border border-gold/30 bg-panel">
                  <div className="absolute inset-0 bg-[radial-gradient(90%_120%_at_50%_0%,rgba(198,166,108,0.13),transparent_60%)]" />
                  <div className="relative px-6 py-12 text-center sm:px-10 sm:py-14">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center border border-gold/40 text-gold">
                      <Trophy size={23} />
                    </span>
                    <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold/85">Результат</p>
                    <p className="mt-3 font-display text-[clamp(4.5rem,12vw,7rem)] leading-none text-[#f2f4f7]">
                      {score}
                      <span className="text-[0.38em] text-dim"> / {QUIZ.length}</span>
                    </p>
                    <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,2.8rem)] leading-tight text-gold-soft">
                      {grade.title}
                    </h2>
                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-mist/85">{grade.note}</p>

                    <div className="mx-auto mt-8 max-w-md">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-dim">
                        <span>Правильных ответов</span>
                        <span className="text-silver/80">{percent}%</span>
                      </div>
                      <div className="mt-2.5 h-1.5 overflow-hidden bg-line/70">
                        <motion.div
                          className="h-full bg-gradient-to-r from-gold-dark via-gold to-gold-soft"
                          initial={reduce ? false : { width: 0 }}
                          animate={{ width: `${percent}%` }}
                          transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </div>

                    <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={restart}
                        className="group inline-flex w-full items-center justify-center gap-3 bg-gold px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#14110a] transition hover:bg-gold-soft sm:w-auto"
                      >
                        <RotateCcw size={14} className="transition-transform duration-500 group-hover:-rotate-45" />
                        Пройти ещё раз
                      </button>
                      <Link
                        to="/sources"
                        className="inline-flex w-full items-center justify-center gap-3 border border-white/20 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-silver/90 transition hover:border-gold/60 hover:text-gold-soft sm:w-auto"
                      >
                        <BookOpen size={14} />
                        Источники
                      </Link>
                    </div>
                  </div>
                </div>

                {/* -------------------------------------------------- REVIEW */}
                <div className="mt-8 border border-line/80 bg-panel/50">
                  <div className="flex items-center justify-between gap-4 border-b border-line/70 px-5 py-4 sm:px-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold/80">Разбор ответов</p>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-dim">
                      {QUIZ.length - score} ошибок
                    </p>
                  </div>
                  <ol className="divide-y divide-line/60">
                    {QUIZ.map((item, index) => {
                      const userAnswer = answers[index]
                      const correct = userAnswer === item.correct
                      return (
                        <li key={item.question} className="flex gap-4 px-5 py-4 sm:px-6">
                          <span
                            className={cn(
                              'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border',
                              correct ? 'border-emerald-300/40 text-emerald-200/90' : 'border-rose-300/40 text-rose-200/90',
                            )}
                          >
                            {correct ? <Check size={12} /> : <X size={12} />}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm leading-snug text-silver/90">{item.question}</p>
                            {!correct && (
                              <p className="mt-1.5 text-xs leading-relaxed text-mist/75">
                                Правильный ответ: <span className="text-gold-soft/90">{item.options[item.correct]}</span>
                              </p>
                            )}
                          </div>
                        </li>
                      )
                    })}
                  </ol>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`question-${step}`}
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* ------------------------------------------------ PROGRESS */}
                <aside className="lg:col-span-4">
                  <div className="lg:sticky lg:top-28">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold/80">Прогресс</p>
                        <p className="mt-2 font-display text-3xl text-silver/95">
                          {String(answeredCount).padStart(2, '0')}
                          <span className="ml-1 text-base text-dim">/ {QUIZ.length}</span>
                        </p>
                      </div>
                      <Sparkles size={18} className="mb-1 text-gold/50" />
                    </div>

                    <div className="mt-4 h-1 overflow-hidden bg-line/70">
                      <motion.div
                        className="h-full bg-gradient-to-r from-gold-dark to-gold"
                        animate={{ width: `${(answeredCount / QUIZ.length) * 100}%` }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>

                    <ol className="mt-6 hidden gap-1.5 sm:grid sm:grid-cols-5 lg:grid-cols-5">
                      {QUIZ.map((item, index) => {
                        const value = answers[index]
                        const done = value !== null
                        const correct = done && value === item.correct
                        return (
                          <li
                            key={item.question}
                            aria-current={index === step ? 'step' : undefined}
                            className={cn(
                              'flex h-9 items-center justify-center border text-[11px] font-semibold tabular-nums transition-colors',
                              index === step && !done && 'border-gold/60 bg-gold/10 text-gold-soft',
                              done && correct && 'border-emerald-300/30 text-emerald-200/80',
                              done && !correct && 'border-rose-300/30 text-rose-200/80',
                              !done && index !== step && 'border-line/80 text-dim',
                            )}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </li>
                        )
                      })}
                    </ol>

                    <div className="mt-7 hidden border-t border-line/70 pt-5 lg:block">
                      <p className="text-xs leading-relaxed text-mist/70">
                        Вопросы охватывают все разделы проекта. Если ответ вызвал сомнение, вернитесь к
                        соответствующей главе — ссылки есть в конце викторины.
                      </p>
                    </div>
                  </div>
                </aside>

                {/* ------------------------------------------------ QUESTION */}
                <div className="lg:col-span-8">
                  <div className="border border-line/80 bg-panel/60">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 px-5 py-4 sm:px-7">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold/85">
                        Вопрос {String(step + 1).padStart(2, '0')} / {QUIZ.length}
                      </span>
                      <span className="text-[9px] uppercase tracking-[0.18em] text-dim">Выберите один вариант</span>
                    </div>

                    <div className="px-5 py-7 sm:px-7 sm:py-8">
                      <h2 className="font-display text-[clamp(1.55rem,3vw,2.15rem)] leading-[1.2] text-[#eef0f3]">
                        {question.question}
                      </h2>

                      <div className="mt-7 space-y-2.5" role="group" aria-label="Варианты ответа">
                        {question.options.map((option, index) => {
                          const chosen = selected === index
                          const correctOption = question.correct === index
                          const showCorrect = answered && correctOption
                          const showWrong = answered && chosen && !correctOption

                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => choose(index)}
                              disabled={answered}
                              aria-pressed={chosen}
                              className={cn(
                                'group flex w-full items-start gap-4 border px-4 py-3.5 text-left transition-all duration-300 sm:px-5',
                                !answered && 'border-line/80 bg-ink/30 hover:border-gold/50 hover:bg-gold/[0.04]',
                                showCorrect && 'border-emerald-300/45 bg-emerald-300/[0.055]',
                                showWrong && 'border-rose-300/45 bg-rose-300/[0.055]',
                                answered && !showCorrect && !showWrong && 'border-line/50 bg-transparent opacity-55',
                              )}
                            >
                              <span
                                className={cn(
                                  'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border text-[10px] font-semibold transition-colors',
                                  !answered && 'border-line text-mist/70 group-hover:border-gold/50 group-hover:text-gold-soft',
                                  showCorrect && 'border-emerald-300/50 text-emerald-200',
                                  showWrong && 'border-rose-300/50 text-rose-200',
                                  answered && !showCorrect && !showWrong && 'border-line/60 text-dim',
                                )}
                              >
                                {showCorrect ? <Check size={13} /> : showWrong ? <X size={13} /> : LETTERS[index]}
                              </span>
                              <span
                                className={cn(
                                  'pt-0.5 text-sm leading-relaxed sm:text-[0.95rem]',
                                  showCorrect ? 'text-emerald-50/95' : showWrong ? 'text-rose-50/95' : 'text-silver/90',
                                )}
                              >
                                {option}
                              </span>
                            </button>
                          )
                        })}
                      </div>

                      <AnimatePresence initial={false}>
                        {answered && (
                          <motion.div
                            initial={reduce ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div
                              className={cn(
                                'mt-5 border-l-2 pl-4',
                                isCorrect ? 'border-emerald-300/60' : 'border-rose-300/60',
                              )}
                            >
                              <p
                                className={cn(
                                  'text-[10px] font-semibold uppercase tracking-[0.2em]',
                                  isCorrect ? 'text-emerald-200/90' : 'text-rose-200/90',
                                )}
                              >
                                {isCorrect ? 'Верно' : 'Неверно'}
                              </p>
                              <p className="mt-2 text-sm leading-relaxed text-mist/85">{question.explanation}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="mt-7 flex flex-col-reverse items-stretch gap-3 border-t border-line/60 pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-dim">
                          {answered ? 'Ответ сохранён' : 'Можно выбрать только один вариант'}
                        </p>
                        <button
                          type="button"
                          onClick={next}
                          disabled={!answered}
                          className={cn(
                            'group inline-flex items-center justify-center gap-3 px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300',
                            answered
                              ? 'bg-gold text-[#14110a] hover:bg-gold-soft'
                              : 'cursor-not-allowed border border-line/80 text-dim',
                          )}
                        >
                          {step === QUIZ.length - 1 ? 'Показать результат' : 'Следующий вопрос'}
                          {step === QUIZ.length - 1 ? (
                            <Trophy size={14} />
                          ) : (
                            <ChevronRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-[10px] uppercase tracking-[0.16em] text-dim">
                    Вопрос {step + 1} из {QUIZ.length} · без ограничения времени
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Ornament className="mt-16" wide />
          <div className="mx-auto mt-6 flex max-w-xl flex-col items-center gap-3 text-center">
            <p className="text-xs leading-relaxed text-mist/60">
              Викторина составлена по материалам проекта. Она не заменяет учебник, но помогает проверить,
              насколько уверенно вы помните ключевые события.
            </p>
            <Link to="/timeline" className="link-arrow">
              Повторить хронологию
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      <PageNav current="/quiz" />
    </>
  )
}
