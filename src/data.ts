/** 메인 사이트와 동일 출처: segymkorea.com 푸터 */
export const COMPANY = {
  name: '주식회사 휴머닉스',
  ceo: '최정수',
  bizNo: '839-87-02862',
  addressMain: '경상북도 경산시 대학로 280, 영남대학교 창업보육센터 205호',
  addressOffice: '경기도 광명시 일직로 99번길 15 (일직동 505-5) 1층 101호',
  phone: '02-897-5250',
  email: 'humanics@humanics.kr',
} as const

export const MAIN_SITE = 'https://segymkorea.com'
export const CONTACT_HASH = `${MAIN_SITE}/#contact`
/** 공식 홈페이지 도입·문의 팝업(또는 폼)으로 연결. 앵커가 다르면 이 값만 수정 */
export const OFFICIAL_IMPORT_INQUIRY_HREF = CONTACT_HASH
export const INSTAGRAM_PROFILE = 'https://www.instagram.com/segymkorea/'

export type ShowcaseContentKind = 'collab' | 'solo'

export type ShowcaseCase = {
  id: string
  youtubeId: string
  viewsLabel: string | null
  /** 협업(센터, 선수 등) vs 세짐 단독 계정 콘텐츠 */
  contentKind: ShowcaseContentKind
  instagramHref?: string
  accent?: 'friend'
}

/** SNS 성과 구간, 유튜브 쇼츠 (원본 URL 사용자 제공) */
export const SHOWCASE_CASES: ShowcaseCase[] = [
  {
    id: 'friend-siheung-84',
    youtubeId: '1W__z42F7Ig',
    viewsLabel: '약 84만 회',
    contentKind: 'collab',
    instagramHref:
      'https://www.instagram.com/reel/DXOZ6peD8Jo/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    accent: 'friend',
  },
  {
    id: 'level-horizontal',
    youtubeId: 'VOCrSWMtli0',
    viewsLabel: '약 155만 회',
    contentKind: 'collab',
    instagramHref:
      'https://www.instagram.com/reel/DVQKbg0jxGh/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 'park-jaehoon',
    youtubeId: 'j2UQDjllGZk',
    viewsLabel: '약 245만 회',
    contentKind: 'collab',
    instagramHref:
      'https://www.instagram.com/reel/DWyInHLj42H/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
  },
  {
    id: 'friend-guess-63',
    youtubeId: 'n3o_vZ5gJro',
    viewsLabel: '약 63만 회',
    contentKind: 'collab',
    accent: 'friend',
  },
  {
    id: 'segym-solo-9',
    youtubeId: 'bp2MToJg610',
    viewsLabel: '약 9만 회',
    contentKind: 'solo',
  },
  {
    id: 'short-fcd0w2',
    youtubeId: 'Fcd0w2-fZJM',
    viewsLabel: '약 1만 회',
    contentKind: 'collab',
  },
]

export const PARTNER_LEAD = {
  name: '홍창용 팀장',
  role: '세짐 영업팀',
  phoneDisplay: '010-9425-6745',
} as const
