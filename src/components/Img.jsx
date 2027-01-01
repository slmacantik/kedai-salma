
import { useState } from 'react'
import { asset } from '../utils.js'

export default function Img({ file, alt, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`fallback ${className}`}
        role="img"
        aria-label={alt}
      >
        {alt}
      </div>
    )
  }

  return (
    <img
      className={className}
      src={asset(file)}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
