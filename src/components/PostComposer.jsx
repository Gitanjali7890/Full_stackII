import { useMemo, useState } from 'react'
import { PLATFORMS, countHashtags, validateForPlatform } from '../data/platforms.js'
import GaugeRing from './GaugeRing.jsx'
import MediaDropzone from './MediaDropzone.jsx'
import PlatformCard from './PlatformCard.jsx'
 
export default function PostComposer() {
  const [selected, setSelected] = useState(['x', 'linkedin'])
  const [text, setText] = useState('')
  const [media, setMedia] = useState([])
  const [published, setPublished] = useState(false)
 
  const activePlatforms = PLATFORMS.filter((p) => selected.includes(p.id))
  const hashtagCount = countHashtags(text)
 
  const results = useMemo(
    () =>
      activePlatforms.map((platform) => ({
        platform,
        ...validateForPlatform(platform, { text, mediaCount: media.length }),
      })),
    [activePlatforms, text, media.length]
  )
 
  const hasBlockingErrors = results.some((r) => r.errors.length > 0)
  const canPublish = selected.length > 0 && !hasBlockingErrors
 
  const togglePlatform = (id) => {
    setPublished(false)
    setSelected((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))
  }
 
  const handlePublish = () => {
    if (!canPublish) return
    setPublished(true)
  }
 
  return (
    <div className="composer-grid">
      <section className="pane pane-compose">
        <div className="field-block">
          <label className="field-label">Publish to</label>
          <div className="chip-row">
            {PLATFORMS.map((p) => {
              const active = selected.includes(p.id)
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`chip ${active ? 'chip-active' : ''}`}
                  style={active ? { '--chip-color': p.color, background: p.gradient || p.color } : { '--chip-color': p.color }}
                  onClick={() => togglePlatform(p.id)}
                  aria-pressed={active}
                >
                  <span className="chip-dot" style={{ background: p.gradient || p.color }} />
                  {p.name}
                </button>
              )
            })}
          </div>
        </div>
 
        <div className="field-block">
          <label className="field-label" htmlFor="post-text">Post content</label>
          <textarea
            id="post-text"
            className="composer-textarea"
            placeholder="What do you want to say? Write once — we'll check it against every platform you picked."
            value={text}
            onChange={(e) => {
              setPublished(false)
              setText(e.target.value)
            }}
            rows={7}
          />
          <div className="textarea-meta mono">
            {text.length.toLocaleString()} characters · {hashtagCount} hashtags
          </div>
        </div>
 
        {activePlatforms.length > 0 && (
          <div className="field-block">
            <label className="field-label">Constraint dashboard</label>
            <div className="gauge-row">
              {activePlatforms.map((p) => (
                <GaugeRing key={p.id} platform={p} length={text.length} />
              ))}
            </div>
          </div>
        )}
 
        <MediaDropzone
          media={media}
          onAdd={(files) => {
            setPublished(false)
            setMedia((prev) => [...prev, ...files])
          }}
          onRemove={(id) => setMedia((prev) => prev.filter((m) => m.id !== id))}
        />
 
        {results.some((r) => r.errors.length || r.warnings.length) && (
          <div className="field-block">
            <label className="field-label">Feedback</label>
            <ul className="feedback-list">
              {results.map(({ platform, errors, warnings }) =>
                [...errors, ...warnings].map((msg, i) => (
                  <li key={`${platform.id}-${i}`} className={errors.includes(msg) ? 'is-error' : 'is-warning'}>
                    <span className="feedback-tag" style={{ color: platform.color }}>{platform.name}</span>
                    {msg}
                  </li>
                ))
              )}
            </ul>
          </div>
        )}
 
        <button type="button" className="publish-btn" disabled={!canPublish} onClick={handlePublish}>
          {published ? 'Published ✓' : `Publish to ${selected.length || 0} platform${selected.length === 1 ? '' : 's'}`}
        </button>
        {published && (
          <p className="publish-confirmation mono">
            Sent to {activePlatforms.map((p) => p.name).join(', ')}.
          </p>
        )}
      </section>
 
      <section className="pane pane-preview">
        <label className="field-label">Live preview</label>
        {activePlatforms.length === 0 ? (
          <div className="preview-empty">Pick a platform to see how your post will look.</div>
        ) : (
          <div className="preview-stack">
            {activePlatforms.map((p) => (
              <PlatformCard key={p.id} platform={p} text={text} media={media} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
 