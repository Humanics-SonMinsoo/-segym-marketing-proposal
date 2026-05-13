import {
  COMPANY,
  INSTAGRAM_PROFILE,
  MAIN_SITE,
  OFFICIAL_IMPORT_INQUIRY_HREF,
  PARTNER_LEAD,
} from './data'
import { HeroPhoneScreens } from './components/HeroPhoneScreens'
import { PartnerInstallMosaic } from './components/PartnerInstallMosaic'
import { ShowcaseMarquee } from './components/ShowcaseMarquee'

function ArrowOutIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
    </svg>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f5ff] via-white to-[#f7fbff] text-slate-900 antialiased">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/88 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.45)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex flex-col">
            <span className="font-isamanru text-lg tracking-tight text-segym sm:text-xl" style={{ letterSpacing: '-0.02em' }}>
              SEGYM
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
              Partner Marketing
            </span>
          </div>
          <nav className="flex items-center gap-3 text-sm font-medium">
            <a href="#influence" className="hidden text-slate-600 transition hover:text-segym sm:inline">
              {'\uC131\uACFC'}
            </a>
            <a href="#benefits" className="hidden text-slate-600 transition hover:text-segym sm:inline">
              {'\uD61C\uD0DD'}
            </a>
            <a
              href={MAIN_SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-slate-700 transition hover:border-segym/40 hover:text-segym"
            >
              {'\uACF5\uC2DD \uC0AC\uC774\uD2B8'}
              <ArrowOutIcon className="h-3.5 w-3.5 opacity-70" />
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#120326] via-[#1e0a3f] to-[#081427] px-4 pb-16 pt-14 text-white sm:px-6 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 14% 24%, #7b2cbf 0%, transparent 43%), radial-gradient(circle at 82% 52%, #39A67C 0%, transparent 38%), radial-gradient(circle at 50% 100%, rgba(255,255,255,0.12) 0%, transparent 50%)',
          }}
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.06),transparent_30%,rgba(0,0,0,0.35))]" aria-hidden />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,1fr)] lg:gap-10 xl:gap-14">
          <div className="order-2 flex items-center justify-center lg:order-1 lg:items-end lg:justify-end">
            <HeroPhoneScreens />
          </div>

          <div className="order-1 space-y-8 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-200/90">
              {'AI \uC2A4\uB9C8\uD2B8 \uC6B4\uB3D9\uB85C\uBD07 \uC138\uC9D0'}
            </p>
            <h1 className="max-w-xl font-display text-[1.72rem] font-bold leading-[1.38] tracking-tight sm:max-w-2xl sm:text-[2.1rem] sm:leading-[1.34] lg:text-[2.45rem] lg:leading-[1.3] xl:text-[2.65rem]">
              {'\uC9E7\uC740 \uC2DC\uAC04 \uC548\uC5D0 \uC99D\uBA85\uB41C'}
              <br />
              <span className="text-segym">{'\uC138\uC9D0 \uCF58\uD150\uCE20 \uD30C\uC6CC,'}</span>
              <br />
              {'\uB3C4\uC785 \uC13C\uD130\uC640 \uD568\uAED8 \uD0A4\uC6C1\uB2C8\uB2E4.'}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              {'\uC138\uC9D0\uACFC \uD568\uAED8 \uC131\uC7A5\uD558\uB294 \uBE0C\uB79C\uB529,'}
              <br />
              {'\uD30C\uD2B8\uB108 \uC13C\uD130\uC758 \uAC00\uCE58\uB97C \uD568\uAED8 \uD0A4\uC6C1\uB2C8\uB2E4.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#benefits"
                className="rounded-full bg-segym px-6 py-3 text-sm font-semibold text-white shadow-lift transition hover:bg-segym-dark"
              >
                {'\uD30C\uD2B8\uB108 \uD61C\uD0DD \uBCF4\uAE30'}
              </a>
              <a
                href={INSTAGRAM_PROFILE}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
              >
                {'@segymkorea \uBCF4\uAE30'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SNS */} 
      <section
        id="influence"
        className="relative overflow-x-clip overflow-y-visible bg-gradient-to-b from-[#f6f2ff] via-[#fbf9ff] to-white px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="pointer-events-none absolute left-0 right-0 top-0 z-10 h-24 bg-gradient-to-b from-white via-white/80 to-transparent" />

        <div className="relative z-20 mx-auto mb-12 w-full max-w-7xl sm:mb-14">
          <div className="relative mb-2 -mt-8 sm:-mt-10">
            <div className="pointer-events-none absolute left-0 right-0 top-0 z-10 h-24 rounded-t-lg bg-gradient-to-b from-white via-white/50 to-transparent" />
            <img
              src="/images/profile/mo4.png"
              alt={'\uC138\uC9D0 \uC778\uC2A4\uD0C0\uADF8\uB7A8 \uD504\uB85C\uD544 \uD654\uBA74'}
              className="relative z-0 h-auto w-full rounded-lg shadow-lg"
              loading="lazy"
            />
            {/* 상단 상태줄 가림 */}
            <div
              className="pointer-events-none absolute left-[22%] top-[2.6%] z-[12] h-[5.8%] w-[44%] rounded-md bg-white/96"
              aria-hidden
            />
            <p className="mt-3 text-center text-sm text-slate-500">
              {'\uC138\uC9D0 \uC778\uC2A4\uD0C0\uADF8\uB7A8 \uD504\uB85C\uD544 (@segymkorea)'}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-5xl">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-segym">세짐의 성과</h2>
          <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-display text-3xl font-bold tracking-tight text-slate-900">
                {'\uAC1C\uC124 4\uAC1C\uC6D4 \uB9CC\uC5D0 \uB9CC\uB4E0 \uC22B\uC790'}
              </p>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                {'\uACF5\uC2DD \uC778\uC2A4\uD0C0\uADF8\uB7A8\uC740 2026\uB144 1\uC6D4\uBD80\uD130 \uBCF8\uACA9 \uC6B4\uC601 \uC911\uC785\uB2C8\uB2E4. \uD314\uB85C\uC6CC \uADDC\uBAA8\uBCF4\uB2E4 '}
                <strong className="font-semibold text-slate-800">{'\uCF58\uD150\uCE20 \uB3C4\uB2EC\uACFC \uBC18\uC751'}</strong>
                {'\uC5D0 \uC9D1\uC911\uD574 \uC654\uC73C\uBA70, \uB3C4\uC785 \uC13C\uD130\uC640\uC758 \uD611\uC5C5 \uC601\uC0C1\uB3C4 \uB192\uC740 \uC870\uD68C\uB97C \uAE30\uB85D\uD588\uC2B5\uB2C8\uB2E4.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {'\uB204\uC801 \uC870\uD68C\uC218 (\uC57D 4\uAC1C\uC6D4)'}
                </p>
                <p className="mt-1 font-display text-3xl font-bold tabular-nums text-segym-dark">
                  {'730\uB9CC+'}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {'\uACC4\uC815 \uC6B4\uC601 \uAE30\uAC04'}
                </p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900">{'4\uAC1C\uC6D4'}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {'\uB2E8\uC77C \uB9B4\uC2A4 \uCD5C\uACE0 \uC870\uD68C\uC218'}
                </p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums text-slate-900">
                  {'245\uB9CC'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 sm:mt-12">
            <ShowcaseMarquee />
          </div>

          <p className="mt-8 text-center text-xs text-slate-500">
            {'\uC870\uD68C\uC218\uB294 \uAC8C\uC2DC \uC2DC\uC810 \uC774\uD6C4 \uC2A4\uD06C\uB9B0\uC0F7 \uAE30\uC900\uC774\uBA70, \uC778\uC2A4\uD0C0\uADF8\uB7A8 \uC778\uC0AC\uC774\uD2B8\uC5D0 \uB530\uB77C \uBCC0\uB3D9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.'}
          </p>

          <div
            id="marketing-team"
            className="mt-16 border-t border-slate-200 pt-14 sm:mt-20 sm:pt-16 lg:mt-24 lg:pt-20"
          >
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-segym">세짐 마케팅팀 소개</h2>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.65rem] sm:leading-snug">
              세짐이 직접 콘텐츠를 제작합니다
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              공식 계정(@segymkorea)에 올라가는 영상, 릴스, 쇼츠는{' '}
              <strong className="font-semibold text-slate-800">기획부터 촬영과 편집까지</strong> 세짐 내부 마케팅과 콘텐츠 팀이 직접
              만듭니다.
              <span className="mt-3 block text-slate-600">
                <span className="block">
                  광고, 홍보, 콘텐츠 분야에서 5년 이상 쌓은 경험을 갖추고, 피트니스 업계 흐름을 아는 팀이
                </span>
                <span className="block">
                  세짐 브랜드 속도와 톤에 맞는 메시지, 카피, 구성을 설계합니다.
                </span>
              </span>
            </p>

            <div className="mt-8 grid gap-5 lg:grid-cols-2 sm:mt-10">
              <div className="rounded-2xl border border-segym/20 bg-gradient-to-br from-segym-surface to-white p-6 shadow-sheet sm:p-7">
                <p className="text-base font-bold leading-snug text-slate-900 sm:text-lg">📣 마케팅, 홍보, 콘텐츠 전문가</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  광고, 홍보, 콘텐츠 분야 <strong className="font-semibold text-slate-800">5년 이상</strong> 경력을 갖춘 멤버들이 함께합니다. 집행과 캠페인, 지표까지 실무로 다뤄 본 경험이 있어 세짐 브랜드 속도와 톤에서 벗어난 메시지를 바로잡고, 기획과 카피 초안도 빠르게 맞춥니다.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                <p className="text-base font-bold leading-snug text-slate-900 sm:text-lg">🏋️ 피트니스 업계를 아는 팀</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  피트니스 센터 운영과 회원 경험, 업계 흐름을 현장 맥락으로 이해하는 멤버들이 함께합니다. 로봇 도입 포인트와 센터만의 장점이 한 이야기로 묶이도록 제품과 현장을 같이 짚고, 실제 이용자에게 통하는 메시지와 카피와 구성으로 맞춥니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 파트너 혜택 */}
      <section id="benefits" className="border-t border-slate-100 bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-segym">{'\uD30C\uD2B8\uB108 \uD61C\uD0DD'}</h2>
          <p className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900">
            {'\uC138\uC9D0 \uB3C4\uC785 \uC2DC \uD65C\uC6A9\uD560 \uC218 \uC788\uB294 \uB9C8\uCF00\uD305 \uC9C0\uC6D0'}
          </p>
          <div className="mt-2 inline-block rounded-2xl border border-segym/25 bg-segym-surface px-4 py-2.5 text-segym-dark">
            <p className="text-sm font-bold">약 100만원 상당 혜택</p>
          </div>
          <div className="mt-4 max-w-2xl space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            <p>세짐을 도입하면 단순히 운동로봇을 도입하는 것뿐만 아니라, 마케팅 전문가까지 채용한 것이 됩니다.</p>
            <p>콘텐츠 직접 제작과 컨설팅 중 필요한 형태로, 협의 범위 안에서 최선의 도움을 드리겠습니다.</p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-segym/20 bg-gradient-to-br from-segym-surface to-white p-7 shadow-sheet sm:p-8">
              <p className="text-lg font-bold leading-snug text-slate-900">
                {'\uD83C\uDFAC \uCF58\uD150\uCE20 \uC9C1\uC811 \uC81C\uC791'}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                네이버, 인스타그램, 유튜브 등 플랫폼에 맞춰 센터 홍보에 효과적인 콘텐츠 제작을 도와드립니다. 기획부터 촬영, 편집까지 모두 함께하며, 대표님의 니즈에 맞춰 협의해 가며 만들어 갑니다.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
              <p className="text-lg font-bold leading-snug text-slate-900">💡 콘텐츠 마케팅 컨설팅</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                센터의 전반적인 마케팅과 광고 현황을 분석하고, 주어진 예산 안에서 최고의 홍보 효과를 보실 수 있도록 컨설팅을 도와드립니다. 다양한 광고 매체별 운영 방안과 실무 팁도 함께 나눕니다.
              </p>
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-slate-500">
            {
              '* \uBB34\uC0C1(\uBCC4\uB3C4 \uBE44\uC6A9) \uC9C0\uC6D0\uC740 \uB3C4\uC785 \uD611\uC758 \uBC94\uC704 \uB0B4\uC5D0\uC11C \uC81C\uACF5\uB429\uB2C8\uB2E4. \uAD6C\uCCB4 \uB0B4\uC6A9\uACFC \uD69F\uC218\uB294 \uC138\uC9D0 \uAD6C\uB9E4 \uD655\uC815 \uD6C4 \uD611\uC758\uB97C \uD1B5\uD574 \uC815\uD569\uB2C8\uB2E4.'
            }
          </p>
        </div>
      </section>

      {/* 도입 파트너 */}
      <section id="venues" className="border-t border-slate-100 bg-gradient-to-b from-white via-[#f9fbff] to-[#f3f8ff] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-segym">도입 파트너와 함께</h2>
          <div className="mt-8">
            <PartnerInstallMosaic />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="relative overflow-hidden bg-gradient-to-br from-segym-deeper via-segym-dark to-[#2e1065] px-4 py-16 text-white sm:px-6 sm:py-20">
        <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden>
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-segym blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-brand-teal blur-3xl opacity-40" />
        </div>
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">지금 세짐 도입을 상담해 보세요</h2>
          <div className="mt-10 flex justify-center">
            <a
              href={OFFICIAL_IMPORT_INQUIRY_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-w-[220px] max-w-sm rounded-xl bg-white px-8 py-4 text-center text-sm font-semibold text-segym shadow-lg transition hover:bg-segym-muted sm:w-auto"
            >
              도입 문의하기
            </a>
          </div>

          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-white/20 bg-black/20 px-5 py-5 backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/70">전화 문자상담</p>
            <p className="mt-3 font-display text-xl font-bold tabular-nums tracking-tight text-white sm:text-2xl">
              {PARTNER_LEAD.phoneDisplay}
            </p>
            <p className="mt-3 text-sm text-white/90">
              {PARTNER_LEAD.name} <span className="text-white/75">({PARTNER_LEAD.role})</span>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-950 px-4 py-12 text-sm text-slate-400 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <p className="text-lg font-bold italic tracking-tight text-white" style={{ letterSpacing: '-0.02em' }}>
            SEGYM
          </p>
          <p className="mt-2 max-w-xl leading-relaxed">
            {'AI \uC2A4\uB9C8\uD2B8 \uC6B4\uB3D9\uB85C\uBD07 \uC138\uC9D0(SEGYM)\uC740 '}
            {COMPANY.name}
            {'\uC758 \uC81C\uD488\uACFC \uC11C\uBE44\uC2A4\uC785\uB2C8\uB2E4.'}
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs">
            <li>
              <a href={`${MAIN_SITE}/privacy`} className="hover:text-white underline-offset-2 hover:underline">
                {'\uAC1C\uC778\uC815\uBCF4\uCC98\uB9AC\uBC29\uCE68'}
              </a>
            </li>
            <li>
              <a href={`${MAIN_SITE}/terms`} className="hover:text-white underline-offset-2 hover:underline">
                {'\uC774\uC6A9\uC57D\uAD00'}
              </a>
            </li>
            <li>
              <a href={MAIN_SITE} className="hover:text-white underline-offset-2 hover:underline">
                {'\uACF5\uC2DD \uC6F9\uC0AC\uC774\uD2B8'}
              </a>
            </li>
          </ul>
          <div className="mt-8 space-y-1 border-t border-slate-800 pt-8 text-xs leading-relaxed">
            <p>
              {COMPANY.name} {'| \uB300\uD45C\uC774\uC0AC '} {COMPANY.ceo} {'| \uC0AC\uC5C5\uC790\uB4F1\uB85D\uBC88\uD638 '} {COMPANY.bizNo}
            </p>
            <p>{'\uBCF8\uC0AC & \uC5F0\uAD6C\uC18C '} {COMPANY.addressMain}</p>
            <p>{'\uC601\uC5C5 \uC0AC\uBB34\uC18C '} {COMPANY.addressOffice}</p>
            <p>
              {'\uC804\uD654\uBC88\uD638 '}{' '}
              <a href={`tel:${COMPANY.phone.replace(/\D/g, '')}`} className="hover:text-white">
                {COMPANY.phone}
              </a>{' '}
              {'| \uC774\uBA54\uC77C '}{' '}
              <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
                {COMPANY.email}
              </a>
            </p>
          </div>
          <p className="mt-8 text-xs text-slate-600">
            © {new Date().getFullYear()} Humanics Co., Ltd. ({COMPANY.name}) All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

