import React, { useEffect, useMemo, useState } from 'react'
import './App.css'

const RULER_TICKS = 48

function Ruler() {
  const ticks = Array.from({ length: RULER_TICKS }, (_, i) => i)
  return (
    <div className="ruler" aria-hidden="true">
      {ticks.map((i) => (
        <span key={i} className={`tick ${i % 4 === 0 ? 'tick-major' : ''}`} />
      ))}
    </div>
  )
}

// Renders a number as individual digit spans. Each span is keyed by its
// place value + current digit, so React remounts only the digits that
// actually changed -- producing a mechanical "odometer roll" effect.
function Counter({ value }) {
  const str = String(value)
  const len = str.length
  return (
    <span className="counter">
      {str.split('').map((d, i) => {
        const place = len - 1 - i
        return (
          <span key={`d-${place}-${d}`} className="digit">
            {d}
          </span>
        )
      })}
    </span>
  )
}

export default function App() {
  const [text, setText] = useState('')
  const [theme, setTheme] = useState('dark')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const stats = useMemo(() => {
    const trimmed = text.trim()
    const words = trimmed.length ? trimmed.split(/\s+/) : []
    const wordCount = words.length
    const charCount = text.length
    const charNoSpace = text.replace(/\s/g, '').length
    const sentences = trimmed.length
      ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length)
      : []
    const paragraphs = text.split(/\n+/).filter((p) => p.trim().length)
    const readingTime = wordCount === 0 ? 0 : Math.max(1, Math.ceil(wordCount / 200))
    const longest = words.reduce((a, b) => (b.length > a.length ? b : a), '')
    const avgLen = wordCount
      ? words.reduce((sum, w) => sum + w.length, 0) / wordCount
      : 0

    return {
      wordCount,
      charCount,
      charNoSpace,
      sentenceCount: sentences.length,
      paragraphCount: paragraphs.length,
      readingTime,
      longest,
      avgLen: avgLen.toFixed(1),
    }
  }, [text])

  const handleClear = () => setText('')

  const handleCopy = async () => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch (err) {
      console.error('Copy failed', err)
    }
  }

  const handleDownload = () => {
    if (!text) return
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'typeset-text.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <div className="desk">
      <header className="header">
        <div className="brand">
          <span className="eyebrow">Text instrument no. 01</span>
          <h1>Typeset</h1>
        </div>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle light and dark theme"
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </header>

      <Ruler />

      <main className="paper">
        <textarea
          className="text-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Set your type here. Paste a paragraph, draft a caption, measure a manuscript..."
          aria-label="Text to analyze"
        />
      </main>

      <section className="console" aria-label="Text measurements">
        <div className="stat-grid">
          <div className="stat-box">
            <div className="stat-window">
              <Counter value={stats.wordCount} />
            </div>
            <div className="stat-label">Words</div>
          </div>
          <div className="stat-box">
            <div className="stat-window">
              <Counter value={stats.charCount} />
            </div>
            <div className="stat-label">Characters</div>
          </div>
          <div className="stat-box">
            <div className="stat-window">
              <Counter value={stats.sentenceCount} />
            </div>
            <div className="stat-label">Sentences</div>
          </div>
          <div className="stat-box">
            <div className="stat-window">
              <Counter value={stats.readingTime} />
              <span className="unit">min</span>
            </div>
            <div className="stat-label">Reading time</div>
          </div>
        </div>

        <p className="readout">
          Longest word <strong>{stats.longest || '—'}</strong> · Avg. length{' '}
          <strong>{stats.avgLen}</strong> chars · Paragraphs{' '}
          <strong>{stats.paragraphCount}</strong> · No-space{' '}
          <strong>{stats.charNoSpace}</strong>
        </p>

        <div className="actions">
          <button className="btn btn-rose" onClick={handleClear} disabled={!text}>
            Clear text
          </button>
          <button className="btn btn-teal" onClick={handleCopy} disabled={!text}>
            {copied ? 'Copied' : 'Copy text'}
          </button>
          <button className="btn btn-amber" onClick={handleDownload} disabled={!text}>
            Download .txt
          </button>
        </div>
      </section>

      <footer className="footer">Designed &amp; built by Ayush M Singh</footer>
    </div>
  )
}
