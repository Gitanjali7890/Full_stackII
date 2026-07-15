import { useRef, useState } from 'react'

export default function MediaDropzone({ media, onAdd, onRemove }) {
  const inputRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)

  const handleFiles = (fileList) => {
    const files = Array.from(fileList).map((file) => ({
      id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 8)}`,
      file,
      url: URL.createObjectURL(file),
      isImage: file.type.startsWith('image/'),
    }))
    onAdd(files)
  }

  return (
    <div className="field-block">
      <label className="field-label">Media</label>
      <div
        className={`dropzone ${dragOver ? 'dropzone-active' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files)
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          hidden
          onChange={(e) => {
            if (e.target.files.length) handleFiles(e.target.files)
            e.target.value = ''
          }}
        />
        <span className="dropzone-icon">＋</span>
        <span>Drop images, or click to browse</span>
      </div>

      {media.length > 0 && (
        <div className="thumb-grid">
          {media.map((m) => (
            <div className="thumb" key={m.id}>
              {m.isImage ? (
                <img src={m.url} alt={m.file.name} />
              ) : (
                <div className="thumb-file">{m.file.name}</div>
              )}
              <button
                type="button"
                className="thumb-remove"
                onClick={(e) => {
                  e.stopPropagation()
                  onRemove(m.id)
                }}
                aria-label={`Remove ${m.file.name}`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}