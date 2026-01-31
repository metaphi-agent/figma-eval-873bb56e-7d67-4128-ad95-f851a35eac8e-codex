import { Navigate, useParams } from 'react-router-dom'
import { DESIGN_FRAMES } from '../data/frames'

export default function FrameViewPage() {
  const { slug } = useParams()
  const frame = DESIGN_FRAMES.find((f) => f.slug === slug)
  if (!frame) return <Navigate to="/" replace />

  return (
    <main className="min-h-screen bg-black">
      <h1 className="sr-only">{frame.title}</h1>
      <img
        src={frame.imageSrc}
        alt={frame.title}
        className="mx-auto block w-full max-w-[1920px]"
        decoding="async"
      />
    </main>
  )
}

