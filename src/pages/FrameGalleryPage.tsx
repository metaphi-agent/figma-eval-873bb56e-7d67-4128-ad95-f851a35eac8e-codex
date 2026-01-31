import { Link } from 'react-router-dom'
import { DESIGN_FRAMES } from '../data/frames'

export default function FrameGalleryPage() {
  return (
    <div className="min-h-screen bg-black text-gp-store-lightest">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 py-4">
          <div className="flex items-baseline gap-3">
            <h1 className="text-base font-semibold tracking-wide">
              Steam Redesign
            </h1>
            <span className="text-xs text-gp-store-light/80">
              Frames ({DESIGN_FRAMES.length})
            </span>
          </div>
          <div className="text-xs text-gp-store-light/70">
            Open a route like <code className="text-gp-blue">#/store-page</code>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1200px] px-5 py-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DESIGN_FRAMES.map((frame) => (
            <Link
              key={frame.slug}
              to={`/${frame.slug}`}
              className="group overflow-hidden rounded-lg border border-white/10 bg-white/5 transition-colors hover:border-white/20 hover:bg-white/10"
            >
              <div className="aspect-[16/9] bg-gradient-to-b from-gp-store-darker to-gp-store-darkest">
                <img
                  src={frame.imageSrc}
                  alt={`${frame.title} thumbnail`}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <div className="text-sm font-medium">{frame.title}</div>
                <div className="text-xs text-gp-store-light/70">
                  #{frame.slug}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
