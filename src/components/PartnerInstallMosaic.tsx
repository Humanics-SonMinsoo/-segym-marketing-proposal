/**
 * 데스크톱 noname1~20 기준, public/partner-installs 복사본 사용.
 * noname18은 HEIC라 웹 호환용으로 기존 설치 사진으로 대체.
 */
const INSTALL_SRC: readonly string[] = [
  '/partner-installs/noname1.jpg',
  '/partner-installs/noname2.jpg',
  '/partner-installs/noname3.jpg',
  '/partner-installs/noname4.jpg',
  '/partner-installs/noname5.jpg',
  '/partner-installs/noname6.jpg',
  '/partner-installs/noname7.jpg',
  '/partner-installs/noname8.jpg',
  '/partner-installs/noname9.jpg',
  '/partner-installs/noname10.jpg',
  '/partner-installs/noname11.jpg',
  '/partner-installs/noname12.jpg',
  '/partner-installs/noname13.jpg',
  '/partner-installs/noname14.jpg',
  '/partner-installs/noname15.jpg',
  '/partner-installs/noname16.jpg',
  '/partner-installs/noname17.jpg',
  '/images/installations/install-21.jpg',
  '/partner-installs/noname19.png',
  '/partner-installs/noname20.png',
]

export function PartnerInstallMosaic() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-100 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.22)]">
      <div
        className="absolute inset-0 z-0 bg-gradient-to-br from-[#f4f0ff] via-white/92 to-[#eef7ff]"
        aria-hidden
      />
      <div className="relative z-0 px-2 py-5 sm:px-4 sm:py-7">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-5 gap-1.5 opacity-90 sm:gap-2">
          {INSTALL_SRC.map((src, i) => {
            const row = Math.floor(i / 5)
            const col = i % 5
            const chequer = (row + col) % 2 === 1
            return (
              <div
                key={`${src}-${i}`}
                className={`relative aspect-square overflow-hidden rounded-md shadow-[0_8px_20px_-6px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/10 sm:rounded-lg ${
                  chequer ? 'translate-y-1.5 sm:translate-y-3' : ''
                }`}
              >
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-cover opacity-[0.42] saturate-[0.92] sm:opacity-[0.38]"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </div>
            )
          })}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/55 via-white/25 to-white/70" aria-hidden />

      <div className="relative z-10 flex min-h-[160px] flex-col items-center justify-center px-6 py-12 text-center sm:min-h-[200px] sm:py-14">
        <h3 className="max-w-lg font-display text-xl font-bold leading-snug tracking-tight text-slate-900 sm:text-2xl lg:text-[1.65rem] lg:leading-snug">
          <span className="block">세짐 도입은 물론</span>
          <span className="mt-1 block sm:mt-1.5">마케팅 전문 지원까지 함께 누려보세요</span>
        </h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
          대표님의 든든한 파트너가 되겠습니다.
        </p>
      </div>
    </div>
  )
}
