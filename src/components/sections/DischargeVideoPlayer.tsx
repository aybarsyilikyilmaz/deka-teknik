'use client'

import { useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

interface DischargeVideoPlayerProps {
  poster: string
  src: string
  pauseLabel: string
  playLabel: string
}

export default function DischargeVideoPlayer({
  poster,
  src,
  pauseLabel,
  playLabel,
}: DischargeVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)

  function toggle() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      void video.play()
    } else {
      video.pause()
    }
  }

  return (
    <div className="relative aspect-video rounded-2xl sm:rounded-3xl overflow-clip bg-industrial-950 shadow-2xl ring-1 ring-industrial-950/10">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onClick={toggle}
        className="block w-full h-full object-cover cursor-pointer"
      >
        <source src={src} type="video/mp4" />
      </video>

      <button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? pauseLabel : playLabel}
        aria-pressed={!isPlaying}
        className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md border border-white/20 hover:bg-brand-600 hover:border-brand-600 transition-colors duration-200"
      >
        {isPlaying ? (
          <Pause className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4 translate-x-px" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
