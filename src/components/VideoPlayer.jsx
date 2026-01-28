export default function VideoPlayer({ title, url }) {
  if (!url) {
    return (
      <div className="card flex h-64 items-center justify-center">
        <p className="text-sm text-slate-600">Select a lesson to start watching.</p>
      </div>
    )
  }

  const isYouTube = url.includes('youtube.com/embed/')

  return (
    <div className="card overflow-hidden">
      <div className="relative aspect-video w-full bg-black">
        {isYouTube ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={url}
            title={title || 'Video'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video className="absolute inset-0 h-full w-full" controls src={url} />
        )}
      </div>
      {title ? (
        <div className="border-t border-slate-200 p-4">
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        </div>
      ) : null}
    </div>
  )
}

