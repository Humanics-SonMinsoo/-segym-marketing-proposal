import { useCallback, useState } from 'react'

const MO1_CANDIDATES = ['/images/hero/mo1.png', '/images/hero/mo1.jpg', '/images/hero/mo1.webp'] as const

/** 히어로 우측, 유튜브 쇼츠 https://youtube.com/shorts/v6ZYJpNhIhI */
const HERO_YOUTUBE_SHORT_ID = 'v6ZYJpNhIhI'

function youtubeShortEmbedSrc(videoId: string) {
  const q = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    loop: '1',
    playlist: videoId,
    playsinline: '1',
    modestbranding: '1',
    rel: '0',
    /** 재생바, 설정 등 기본 컨트롤 숨김 (완전 비표시는 플랫폼 한계 있음) */
    controls: '0',
    fs: '0',
    disablekb: '1',
    iv_load_policy: '3',
  })
  return `https://www.youtube.com/embed/${videoId}?${q.toString()}`
}

/** 상단 시간 줄 등 클립 — 균등 scale 만 사용해 종횡비 왜곡 없음 */
const TOP_BAR_CROP_PERCENT = 7
/** 균등 확대(비율 유지). 좌우가 많이 잘리면 1.02~1.03으로 내리고 TOP_BAR_CROP_PERCENT만 살짝 올리기 */
const UNIFORM_SCALE = 1.04

function GlowBackdrop() {
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2 h-[min(460px,60vw)] w-[min(520px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-segym opacity-[0.18] blur-[88px]"
      aria-hidden
    />
  )
}

/** 스크린샷 mo1 — 둥근 클립 + 상단 일부만 translate 로 제거 */
function Mo1Screen() {
  const [attempt, setAttempt] = useState(0)
  const uri = attempt < MO1_CANDIDATES.length ? MO1_CANDIDATES[attempt] : null

  const onImgError = useCallback(() => {
    setAttempt((a) => a + 1)
  }, [])

  return (
    <div className="relative w-full max-w-[272px] sm:max-w-[292px]">
      {uri ? (
        <div className="translate-y-1 rotate-[-2.5deg] transition-transform duration-500 ease-out hover:rotate-0 lg:translate-y-2">
          <div className="relative z-[1] w-full max-h-[min(70vh,640px)] overflow-hidden rounded-[1.75rem] shadow-[0_28px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/15 sm:rounded-[2rem]">
            <img
              src={uri}
              alt="세짐 공식 인스타그램 @segymkorea 화면"
              className="relative block h-auto w-full max-h-[min(74vh,700px)] origin-top select-none"
              style={{
                transform: `translateY(-${TOP_BAR_CROP_PERCENT}%) scale(${UNIFORM_SCALE})`,
              }}
              draggable={false}
              loading="eager"
              decoding="async"
              onError={onImgError}
            />
          </div>
        </div>
      ) : (
        <Mo1Fallback className="rotate-[-2.5deg]" />
      )}
    </div>
  )
}

/** 유튜브 쇼츠 임베드 — 로컬 MOV 대신 재생 호환성 우선 */
function Mo2Screen() {
  return (
    <div className="relative w-full max-w-[272px] sm:max-w-[292px]">
      <div className="relative z-[1] w-full overflow-hidden rounded-[1.75rem] bg-black shadow-[0_28px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/15 sm:rounded-[2rem]">
        <div className="relative mx-auto aspect-[9/16] w-full overflow-hidden">
          <iframe
            src={youtubeShortEmbedSrc(HERO_YOUTUBE_SHORT_ID)}
            title="세짐 YouTube Shorts 미리보기"
            className="pointer-events-none absolute inset-0 h-full w-full scale-[1.2] border-0"
            style={{ transformOrigin: 'center center' }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          {/* 호버가 iframe에 닿지 않게 해 유튜브 일시정지, 설정 오버레이가 뜨지 않도록 함 */}
          <div
            className="absolute inset-0 z-[2] cursor-default bg-transparent"
            aria-hidden
          />
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-slate-400/90">
        *세짐 도입센터 '시흥 프렌드짐' 협업 콘텐츠
      </p>
    </div>
  )
}

function Mo1Fallback({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative mx-auto aspect-[9/19] w-[85%] rounded-[2.35rem] border-[10px] border-slate-900 bg-slate-950 shadow-[0_28px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/10 ${className}`}
    >
      <div className="absolute left-1/2 top-3 h-5 w-24 -translate-x-1/2 rounded-full bg-black/90" aria-hidden />
      <div className="flex h-full flex-col items-center justify-center gap-3 px-6 pb-12 pt-10 text-center">
        <div className="rounded-2xl bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] p-[2px] shadow-lg">
          <div className="rounded-[14px] bg-slate-950 px-5 py-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">Instagram</p>
            <p className="mt-1 font-display text-lg font-bold italic text-white">@segymkorea</p>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-slate-500">mo1 이미지를 불러올 수 없습니다.</p>
      </div>
      <div className="absolute bottom-3 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-white/15" aria-hidden />
    </div>
  )
}

/** 히어로용 이중 목업: mo1(인스타 캡처) + 유튜브 쇼츠 */
export function HeroPhoneScreens() {
  return (
    <div className="relative w-full">
      <GlowBackdrop />
      <div className="relative z-[1] flex flex-col items-center justify-center gap-10 sm:flex-row sm:items-start sm:justify-center lg:justify-end lg:gap-7 xl:gap-9">
        <Mo1Screen />
        <Mo2Screen />
      </div>
    </div>
  )
}
