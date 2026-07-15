function Avatar({ platform }) {
  const style = platform.gradient
    ? { background: platform.gradient }
    : { background: platform.color }
  return (
    <div className="avatar" style={style}>
      {platform.initials}
    </div>
  )
}

function MediaStrip({ media }) {
  if (media.length === 0) return null
  return (
    <div className={`preview-media count-${Math.min(media.length, 4)}`}>
      {media.slice(0, 4).map((m) =>
        m.isImage ? (
          <img key={m.id} src={m.url} alt="" />
        ) : (
          <div key={m.id} className="preview-media-file">{m.file.name}</div>
        )
      )}
    </div>
  )
}

export default function PlatformCard({ platform, text, media }) {
  const displayText = text || 'Your post will appear here…'
  const isEmpty = !text

  // X splits into a two-tweet thread preview once over the limit.
  if (platform.id === 'x') {
    const over = text.length > platform.limit
    const first = over ? text.slice(0, platform.limit) : text
    const rest = over ? text.slice(platform.limit) : ''
    return (
      <article className="preview-card preview-x">
        <div className="preview-head">
          <Avatar platform={platform} />
          <div className="preview-id">
            <span className="preview-name">You</span>
            <span className="preview-handle mono">{platform.handle}{over && ' · 🧵'}</span>
          </div>
        </div>
        <p className={`preview-text ${isEmpty ? 'is-placeholder' : ''}`}>{first || displayText}</p>
        <MediaStrip media={media} />
        {over && (
          <div className="preview-thread-next">
            <div className="preview-head compact">
              <Avatar platform={platform} />
              <span className="preview-handle mono">{platform.handle} · 2/2</span>
            </div>
            <p className="preview-text">{rest}</p>
          </div>
        )}
        <div className="preview-icons mono">↩ reply · ⟲ repost · ♡ like · ⇪ share</div>
      </article>
    )
  }

  if (platform.id === 'instagram') {
    return (
      <article className="preview-card preview-instagram">
        <div className="preview-head">
          <Avatar platform={platform} />
          <span className="preview-name">{platform.handle}</span>
        </div>
        {media.length > 0 ? (
          <MediaStrip media={media} />
        ) : (
          <div className="preview-media-empty">Add a photo or video — Instagram needs one</div>
        )}
        <div className="preview-icons mono">♡ ⤳ 🔖</div>
        <p className={`preview-text ${isEmpty ? 'is-placeholder' : ''}`}>
          <strong>{platform.handle}</strong> {text ? text.slice(0, 220) + (text.length > 220 ? '…' : '') : displayText}
        </p>
      </article>
    )
  }

  if (platform.id === 'linkedin') {
    return (
      <article className="preview-card preview-linkedin">
        <div className="preview-topline" />
        <div className="preview-head">
          <div className="avatar avatar-square" style={{ background: platform.color }}>{platform.initials}</div>
          <div className="preview-id">
            <span className="preview-name">You</span>
            <span className="preview-handle">{platform.handle}</span>
          </div>
        </div>
        <p className={`preview-text ${isEmpty ? 'is-placeholder' : ''}`}>{text.slice(0, 400) || displayText}{text.length > 400 && '…'}</p>
        <MediaStrip media={media} />
        <div className="preview-icons mono">👍 like · 💬 comment · ⇪ repost · ✎ send</div>
      </article>
    )
  }

  // facebook
  return (
    <article className="preview-card preview-facebook">
      <div className="preview-head">
        <Avatar platform={platform} />
        <div className="preview-id">
          <span className="preview-name">You</span>
          <span className="preview-handle mono">just now · 🌐</span>
        </div>
      </div>
      <p className={`preview-text ${isEmpty ? 'is-placeholder' : ''}`}>{displayText}</p>
      <MediaStrip media={media} />
      <div className="preview-bar mono">👍 Like　💬 Comment　⇪ Share</div>
    </article>
  )
}