/**
 * 사무소 소개 / ABOUT US
 * Sections: 인사말 (welcome message), 비전 (vision), 오시는 길 (location & directions)
 */
module.exports = {
  meta: {
    title: { ko: '사무소 소개', en: 'About us' },
    description: {
      ko: 'KIAS 행정사합동사무소의 인사말과 비전, 오시는 길을 안내합니다.',
      en: 'The welcome message, vision and location of the KIAS administrative attorney’s office.',
    },
  },

  head: {
    title: { ko: '사무소 소개', en: 'About us' },
    lead: {
      ko: '출입국과 행정 절차를 맡는 행정사들이 함께 일하는 사무소입니다.',
      en: 'An office where administrative attorneys for immigration and administrative procedures work together.',
    },
  },

  /* PLACEHOLDER — sample welcome message. Replace with the representative's own words. */
  greeting: {
    title: { ko: '인사말', en: 'Welcome message' },
    opening: {
      ko: 'KIAS 행정사합동사무소를 찾아 주셔서 감사합니다.',
      en: 'Thank you for visiting KIAS.',
    },
    paragraphs: [
      {
        ko: '낯선 나라의 행정 절차는 누구에게나 어렵습니다. 서류 한 장, 기한 하루가 한국에서의 생활을 좌우하기도 합니다. 저희는 그 무게를 잘 알고 있습니다.',
        en: 'Administrative procedures in an unfamiliar country are hard for anyone. A single document or a single day’s deadline can decide how your life in Korea goes. We know that weight.',
      },
      {
        ko: 'KIAS에서는 출입국, 회사 설립, 행정심판, 노동·산재 민원 등 분야별 담당 행정사가 한 사무소에서 함께 일합니다. 의뢰인의 사정을 끝까지 듣고, 가능한 방법과 어려운 점을 있는 그대로 말씀드리겠습니다.',
        en: 'At KIAS, administrative attorneys who each take charge of a field, from immigration and company incorporation to administrative appeals and labor and industrial accident claims, work together in one office. We will listen to your situation in full and tell you plainly what is possible and what is difficult.',
      },
      {
        ko: '한국에서의 다음 걸음을 준비하실 수 있도록, 서류는 저희가 책임지겠습니다.',
        en: 'We will take responsibility for the paperwork, so that you can prepare for your next step in Korea.',
      },
    ],
    signature: {
      role: { ko: 'KIAS 행정사합동사무소 대표행정사', en: 'Chief Admin. Attorney, KIAS' },
      name: { ko: '아만울라', en: 'Aman, Ullah (Dr.)' },
    },
    photo: 'img/people/leader-01', // the representative's portrait (same file as the first leader)
  },

  /* PLACEHOLDER — the vision line was left open in the site plan. Draft wording below. */
  vision: {
    title: { ko: '비전', en: 'Our vision' },
    statement: {
      ko: '외국인과 대한민국 행정 사이, 가장 믿을 수 있는 다리가 되겠습니다.',
      en: 'To be the most trusted bridge between foreign nationals and Korean administration.',
    },
  },

  /* Directions. The address, phone and hours come from content/site.js. */
  location: {
    title: { ko: '오시는 길', en: 'Location & directions' },
    mapPlaceholder: { ko: '지도가 들어갈 자리입니다', en: 'The map goes here' },
    transit: [
      {
        label: { ko: '지하철', en: 'Subway' },
        // One line per station.
        text: [
          { ko: '2호선 낙성대역 4번 출구에서 걸어서 약 4분', en: 'Line 2, Nakseongdae Station (낙성대역), Exit\u00a04, then about 4 minutes on foot' },
          { ko: '2호선 서울대입구역 1번 출구에서 걸어서 약 6분', en: 'Line 2, Seoul National University Station (서울대입구역), Exit\u00a01, then about 6 minutes on foot' },
        ],
      },
      {
        label: { ko: '버스', en: 'Bus' },
        text: { ko: '낙성대동 정류장 하차', en: 'Get off at the Nakseongdae-dong (낙성대동) stop' },
      },
      {
        label: { ko: '주차', en: 'Parking' },
        text: [
          { ko: '건물 외부 주차장 이용 가능', en: 'Outdoor parking at the building' },
          { ko: '근처 공영주차장도 있음', en: 'Public parking is also available nearby' },
        ],
      },
    ],
    mapLinks: {
      naver: { ko: '네이버 지도에서 보기', en: 'Open in Naver Map' },
      kakao: { ko: '카카오맵에서 보기', en: 'Open in KakaoMap' },
      google: { ko: '구글 지도에서 보기', en: 'Open in Google Maps' },
    },
  },
};
