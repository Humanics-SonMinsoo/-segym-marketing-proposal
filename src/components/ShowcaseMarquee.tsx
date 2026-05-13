import { useEffect, useState } from 'react'
import { INSTAGRAM_PROFILE, SHOWCASE_CASES, type ShowcaseCase } from '../data'

function youtubeShortEmbedSrc(videoId: string) {
  const q = new URLSearchParams({
    autoplay: '1',
    /** 대부분 브라우저는 음소거일 때만 자동재생 허용 */
    mute: '1',
    loop: '1',
    playlist: videoId,
    playsinline: '1',
    modestbranding: '1',
    rel: '0',
    /** 재생바, 설정, 큰 재생 UI 최소화 (플랫폼 한계로 일부 요소는 남을 수 있음) */
    controls: '0',
    fs: '0',
    disablekb: '1',
    iv_load_policy: '3',
  })
  return `https://www.youtube.com/embed/${videoId}?${q.toString()}`
}

function ArrowOutIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
    </svg>
  )
}

function ShowcaseCard({
  item,
  videoTitle,
  videoTitleReady,
}: {
  item: ShowcaseCase
  videoTitle: string
  videoTitleReady: boolean
}) {
  const ig = item.instagramHref ?? INSTAGRAM_PROFILE
  const iframeTitle =
    videoTitleReady && videoTitle
      ? videoTitle
      : item.viewsLabel
        ? `${item.viewsLabel} 조회 쇼츠`
        : `세짐 쇼츠 (${item.youtubeId})`

  return (
    <article
      className={`w-[min(100vw-2rem,280px)] shrink-0 rounded-2xl border bg-white p-4 shadow-sheet sm:w-[300px] ${
        item.accent === 'friend' ? 'border-segym/25 ring-1 ring-segym/10' : 'border-slate-200/90'
      }`}
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-slate-900">
        <iframe
          title={iframeTitle}
          src={youtubeShortEmbedSrc(item.youtubeId)}
          className="pointer-events-auto absolute left-1/2 top-1/2 h-[112%] w-[112%] max-w-none -translate-x-1/2 -translate-y-1/2 border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <div className="mt-3 flex min-w-0 flex-col gap-3">
        <span
          className={`self-start rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-tight ${
            item.contentKind === 'collab'
              ? 'bg-segym/12 text-segym-dark ring-1 ring-segym/25'
              : 'bg-slate-100 text-slate-600 ring-1 ring-slate-200/90'
          }`}
        >
          {item.contentKind === 'collab' ? '협업 콘텐츠' : '단독 콘텐츠'}
        </span>
        {!videoTitleReady ? (
          <div
            className="h-[1.125rem] w-4/5 max-w-[220px] animate-pulse rounded bg-slate-200"
            aria-hidden
          />
        ) : videoTitle ? (
          <p className="truncate text-sm font-medium leading-snug text-slate-900" title={videoTitle}>
            {videoTitle}
          </p>
        ) : null}
        {item.viewsLabel ? (
          <p className="font-display text-lg font-bold tabular-nums text-segym-dark">{item.viewsLabel}</p>
        ) : null}
        <a
          href={ig}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-1 rounded-full border border-segym/25 bg-segym-surface px-3 py-2 text-xs font-semibold text-segym-dark transition hover:border-segym/50"
        >
          인스타그램에서 보기
          <ArrowOutIcon className="h-3.5 w-3.5 opacity-70" />
        </a>
      </div>
    </article>
  )
}

export function ShowcaseMarquee() {
  const [reduceMotion, setReduceMotion] = useState(false)
  const [videoTitles, setVideoTitles] = useState<Record<string, string>>({})
  const [videoTitlesReady, setVideoTitlesReady] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    const onChange = () => setReduceMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const ids = Array.from(new Set(SHOWCASE_CASES.map((c) => c.youtubeId)))
    let cancelled = false

    void (async () => {
      const entries = await Promise.all(
        ids.map(async (youtubeId) => {
          try {
            const oembed = new URL('https://www.youtube.com/oembed')
            oembed.searchParams.set('url', `https://www.youtube.com/shorts/${youtubeId}`)
            oembed.searchParams.set('format', 'json')
            const res = await fetch(oembed.href)
            if (!res.ok) return [youtubeId, ''] as const
            const data = (await res.json()) as { title?: string }
            return [youtubeId, (data.title ?? '').trim()] as const
          } catch {
            return [youtubeId, ''] as const
          }
        })
      )
      if (cancelled) return
      setVideoTitles(Object.fromEntries(entries))
      setVideoTitlesReady(true)
    })()

    return () => {
      cancelled = true
    }
  }, [])

  const doubled = [...SHOWCASE_CASES, ...SHOWCASE_CASES]
  const trackItems = reduceMotion ? SHOWCASE_CASES : doubled

  return (
    <div
      className={`relative mt-10 -mx-4 w-[calc(100%+2rem)] sm:-mx-6 sm:w-[calc(100%+3rem)] ${
        reduceMotion ? 'overflow-x-auto' : 'overflow-hidden'
      }`}
    >
      <div
        className={`flex gap-5 py-1 pl-4 sm:gap-6 sm:pl-6 ${
          reduceMotion
            ? 'mx-auto w-full max-w-6xl flex-wrap justify-center'
            : 'showcase-marquee-track--animated w-max'
        }`}
      >
        {trackItems.map((item, i) => (
          <ShowcaseCard
            key={`${item.id}-${i}`}
            item={item}
            videoTitle={videoTitles[item.youtubeId] ?? ''}
            videoTitleReady={videoTitlesReady}
          />
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f6f2ff] to-transparent sm:w-14"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-14"
        aria-hidden
      />
    </div>
  )
}
