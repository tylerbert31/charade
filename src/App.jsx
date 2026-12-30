import { useEffect, useRef, useState } from 'react'
import { situations } from './situations.js'
import { spicy } from './spicy.js'
import HowToPlay from './HowToPlay.jsx'
import { unlockSound, tick, buzzer } from './sound.js'

const PRESETS = [30, 60, 120, 180]
const STEP = 15
const MIN = 15
const MAX = 600
const FLAGS = 12

const format = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
const presetLabel = (s) => (s < 60 ? `${s} sec` : `${s / 60} min`)

function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be blocked; the game still works without it.
    }
  }, [key, value])
  return [value, setValue]
}

// Each flag is a slice of the time. It drops when its slice is used up.
function Bunting({ fraction }) {
  return (
    <div className="bunting" aria-hidden="true">
      <svg viewBox="0 0 100 20" preserveAspectRatio="none">
        <path d="M0 1 Q50 31 100 1" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: FLAGS }, (_, i) => {
        const x = (i + 0.5) / FLAGS
        const y = 0.05 + 3 * x * (1 - x)
        const up = fraction * FLAGS > FLAGS - 1 - i
        return (
          <i
            key={i}
            className={up ? 'flag' : 'flag down'}
            style={{ left: `${x * 100}%`, top: `calc(var(--sag) * ${y})` }}
          />
        )
      })}
    </div>
  )
}

function Score({ name, value, onChange }) {
  return (
    <section className="score" aria-label={name}>
      <h2>{name}</h2>
      <output aria-live="polite">{value}</output>
      <div className="score-buttons">
        <button aria-label={`${name}: minus 1`} disabled={value === 0} onClick={() => onChange(-1)}>−</button>
        <button aria-label={`${name}: plus 1`} onClick={() => onChange(1)}>+</button>
      </div>
    </section>
  )
}

export default function App() {
  const [used, setUsed] = useSaved('charade.used', [])
  const [adult, setAdult] = useSaved('charade.adult', false)
  const [scores, setScores] = useSaved('charade.scores', [0, 0])
  const [duration, setDuration] = useSaved('charade.duration', 60)
  const [situation, setSituation] = useState(null)
  const [visible, setVisible] = useState(true)
  const [phase, setPhase] = useState('idle') // idle | running | paused | done
  const [msLeft, setMsLeft] = useState(duration * 1000)
  const [confirmReset, setConfirmReset] = useState(false)
  const lastSecond = useRef(null)

  const seconds = Math.ceil(msLeft / 1000)

  useEffect(() => {
    if (phase !== 'running') return
    const endsAt = Date.now() + msLeft
    const id = setInterval(() => {
      const left = Math.max(0, endsAt - Date.now())
      const s = Math.ceil(left / 1000)
      setMsLeft(left)
      if (left === 0) {
        setPhase('done')
        setVisible(true)
        buzzer()
      } else if (s <= 10 && s !== lastSecond.current) {
        tick()
      }
      lastSecond.current = s
    }, 100)

    // Keep the phone awake while the group is guessing.
    let lock
    let stopped = false
    navigator.wakeLock?.request('screen').then((l) => {
      if (stopped) l.release()
      else lock = l
    }).catch(() => {})
    return () => {
      stopped = true
      clearInterval(id)
      lock?.release().catch(() => {})
    }
  }, [phase])

  useEffect(() => {
    if (!confirmReset) return
    const id = setTimeout(() => setConfirmReset(false), 3000)
    return () => clearTimeout(id)
  }, [confirmReset])

  const resetTimer = (secs = duration) => {
    setPhase('idle')
    setMsLeft(secs * 1000)
    lastSecond.current = null
  }

  // Draw without repeats until every situation has been used.
  const generate = () => {
    const list = adult ? spicy : situations
    let seen = used
    let pool = list.filter((s) => !seen.includes(s))
    if (!pool.length) {
      seen = used.filter((s) => !list.includes(s))
      pool = list.filter((s) => s !== situation)
    }
    const pick = pool[Math.floor(Math.random() * pool.length)]
    setUsed([...seen, pick])
    setSituation(pick)
    setVisible(true)
    resetTimer()
  }

  const chooseSet = (next) => {
    if (next === adult) return
    setAdult(next)
    setSituation(null)
    resetTimer()
  }

  const start = () => {
    unlockSound()
    if (phase !== 'paused') setVisible(false)
    setPhase('running')
  }

  const chooseDuration = (secs) => {
    const next = Math.min(MAX, Math.max(MIN, secs))
    setDuration(next)
    resetTimer(next)
  }

  const changeScore = (group, by) =>
    setScores((s) => s.map((v, i) => (i === group ? Math.max(0, v + by) : v)))

  const resetScores = () => {
    if (confirmReset) setScores([0, 0])
    setConfirmReset(!confirmReset)
  }

  const active = phase === 'running' || phase === 'paused'
  const urgent = active && seconds <= 10

  return (
    <div className={`app ${phase}`}>
      <Bunting fraction={msLeft / (duration * 1000)} />

      <main>
        <header>
          <div>
            <h1>Charade</h1>
            <HowToPlay />
          </div>
          <div className="sets" role="group" aria-label="Situation set">
            <button aria-pressed={!adult} disabled={active} onClick={() => chooseSet(false)}>Regular</button>
            <button aria-pressed={adult} disabled={active} onClick={() => chooseSet(true)}>18+</button>
          </div>
        </header>

        <section className="card" aria-label="Situation">
          {!situation && <p className="hint">Generate a situation, then let only the actors read it.</p>}
          {situation && visible && <p className="situation" lang="ceb">{situation}</p>}
          {situation && !visible && <p className="hint">Situation hidden. Actors, tap Show if you forget it.</p>}
          {situation && (
            <button className="link" onClick={() => setVisible(!visible)}>
              {visible ? 'Hide' : 'Show'}
            </button>
          )}
        </section>

        <div className={urgent ? 'clock urgent' : 'clock'} role="timer">
          {phase === 'done' ? 'Time’s up!' : format(seconds)}
        </div>

        {phase === 'idle' && (
          <div className="durations" role="group" aria-label="Timer length">
            <button aria-label="15 seconds less" disabled={duration <= MIN} onClick={() => chooseDuration(duration - STEP)}>−15</button>
            {PRESETS.map((s) => (
              <button key={s} aria-pressed={duration === s} onClick={() => chooseDuration(s)}>{presetLabel(s)}</button>
            ))}
            <button aria-label="15 seconds more" disabled={duration >= MAX} onClick={() => chooseDuration(duration + STEP)}>+15</button>
          </div>
        )}

        <div className="actions">
          {active ? (
            <>
              <button className="big plain" onClick={() => { resetTimer(); setVisible(true) }}>Stop</button>
              {phase === 'running'
                ? <button className="big primary" onClick={() => setPhase('paused')}>Pause</button>
                : <button className="big primary" onClick={start}>Resume</button>}
            </>
          ) : (
            <>
              <button className={situation && phase === 'idle' ? 'big plain' : 'big primary'} onClick={generate}>Generate</button>
              {phase === 'done'
                ? <button className="big plain" onClick={() => resetTimer()}>Reset timer</button>
                : <button className={situation ? 'big primary' : 'big plain'} disabled={!situation} onClick={start}>Start timer</button>}
            </>
          )}
        </div>
      </main>

      <footer>
        <div className="scores">
          <Score name="Group 1" value={scores[0]} onChange={(by) => changeScore(0, by)} />
          <Score name="Group 2" value={scores[1]} onChange={(by) => changeScore(1, by)} />
        </div>
        <div className="foot">
          <p>Made by Tyler Bert with Claude</p>
          <button className="reset" onClick={resetScores}>
            {confirmReset ? 'Tap to confirm' : 'Reset scores'}
          </button>
        </div>
      </footer>
    </div>
  )
}
