'use client'

import { useState } from 'react'
import Image from 'next/image'

type Props = {
  embedUrl: string
  thumbnail: string
  title: string
  aspectRatio?: '16 / 9' | '9 / 16'
}

// Facade player: shows a thumbnail with play button until clicked.
// On click, renders a native HTML5 <video> for self-hosted .mp4 files
// or a privacy-enhanced iframe for YouTube embeds.
// Aspect ratio defaults to 16:9 (or 9:16 for vertical Shorts) — no layout shift.
export default function VideoPlayer({
  embedUrl,
  thumbnail,
  title,
  aspectRatio = '16 / 9',
}: Props) {
  const [playing, setPlaying] = useState(false)
  const isNativeVideo = /\.mp4(?:$|\?)/i.test(embedUrl)
  const isVertical = aspectRatio === '9 / 16'

  return (
    <div
      className={`relative w-full overflow-hidden rounded-sm bg-[#1C1A17] ${
        isVertical ? 'max-w-[360px] mx-auto' : ''
      }`}
      style={{ aspectRatio }}
    >
      {playing ? (
        isNativeVideo ? (
          <video
            src={embedUrl}
            title={title}
            controls
            autoPlay
            playsInline
            preload="metadata"
            poster={thumbnail}
            className="absolute inset-0 w-full h-full object-cover bg-[#1C1A17]"
          />
        ) : (
          <iframe
            src={`${embedUrl}${embedUrl.includes('?') ? '&' : '?'}autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        )
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play: ${title}`}
          className="absolute inset-0 w-full h-full group cursor-pointer"
        >
          <Image
            src={thumbnail}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 800px"
            priority={false}
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="flex items-center justify-center rounded-full transition-transform group-hover:scale-110"
              style={{
                width: '78px',
                height: '78px',
                backgroundColor: '#C4842A',
                boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </button>
      )}
    </div>
  )
}
