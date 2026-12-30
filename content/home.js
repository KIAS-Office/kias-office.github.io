/**
 * HOME PAGE
 * The photo sheet in the hero shows the leaders from content/people.js.
 * The vision statement is in content/about.js, the service list in content/services.js.
 */
module.exports = {
  meta: {
    title: { ko: 'KIAS 행정사합동사무소 | Korea Immigration & Administrative Services', en: 'KIAS | Korea Immigration & Administrative Services' },
    description: {
      ko: 'KIAS는 외국인의 비자·체류, 회사 설립, 행정심판, 노동·산재 민원을 돕는 행정사합동사무소입니다.',
      en: 'KIAS is an administrative attorney’s office in Korea for visas and residence, company incorporation, administrative appeals, and labor and industrial accident claims.',
    },
  },

  /* PLACEHOLDER copy — draft wording, replace freely. */
  hero: {
    // The headline is written as lines. On tablets and desktops each line stays on one row and the
    // type size adjusts to fit; on phones the lines flow together. Two lines work best.
    title: {
      ko: ['한국에서의 출입국·행정 업무,', '모든 서류에 이름을 걸고 책임집니다.'],
      en: ['Immigration and administrative matters in Korea,', 'with our names on every file.'],
    },
    lead: {
      ko: 'KIAS는 비자·체류, 회사 설립, 행정심판, 노동·산재 민원까지 분야별 담당 행정사가 한 사무소에서 함께 일하는 행정사합동사무소입니다.',
      en: 'KIAS is a joint office of administrative attorneys. Each of us takes responsibility for a field: visas and residence, company incorporation, administrative appeals, and labor and industrial accident claims.',
    },
    primary: { label: { ko: '상담 신청하기', en: 'Request a consultation' }, href: 'contact.html' },
    secondary: { label: { ko: '업무분야 보기', en: 'See our services' }, href: 'services.html' },
    rosterTitle: { ko: 'KIAS 임원', en: 'KIAS leadership' },
    rosterLink: { ko: '임원 소개 보기', en: 'Meet the leadership' },
  },

  vision: {
    link: { ko: '인사말 읽기', en: 'Read the welcome message' },
  },

  services: {
    title: { ko: '업무분야', en: 'Our services' },
    lead: { ko: '아홉 개 분야의 업무를 한 사무소에서 진행합니다.', en: 'Nine areas of work, handled in one office.' },
    link: { ko: '업무분야 자세히 보기', en: 'All services in detail' },
  },

  cases: {
    title: { ko: '사례', en: 'Cases' },
    lead: {
      ko: '의뢰인의 동의를 받아 공개하는 진행 사례입니다.',
      en: 'Matters we have handled, published with our clients’ consent.',
    },
    link: { ko: '성공 사례 전체 보기', en: 'All success cases' },
    videoLink: { ko: '영상으로 보는 성공사례', en: 'Success stories on video' },
    count: 3, // how many cases to show on the home page
  },

  news: {
    title: { ko: '소식', en: 'News' },
    lead: {
      ko: '법령 개정, 언론보도, 사무소 소식을 전합니다.',
      en: 'Changes in the law, media coverage and news from the office.',
    },
    link: { ko: '소식 전체 보기', en: 'All news' },
    count: 5, // how many posts to show on the home page
  },
};
