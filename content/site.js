/**
 * SITE-WIDE SETTINGS AND SHARED TEXT
 * ---------------------------------------------------------------------------
 * Every piece of text is written once per language:  { ko: '…', en: '…' }
 * Lines marked PLACEHOLDER hold sample values. Replace them before launch.
 * After editing run:  npm run build   (or keep  npm run dev  open)
 */
module.exports = {
  // Public address of the live site, without a trailing slash.
  url: 'https://www.adminoffice.kr',

  // While this is false, every page asks search engines not to index it.
  // Change to true on launch day, once the placeholders are gone.
  indexable: false,

  defaultLang: 'ko',
  languages: [
    { code: 'ko', dir: '', label: '한국어', short: 'KO' },
    { code: 'en', dir: 'en', label: 'English', short: 'EN' },
  ],

  brand: {
    short: 'KIAS',
    full: 'Korea Immigration & Administrative Services',
    descriptor: { ko: '행정사합동사무소', en: 'Administrative Attorney’s Office' },
    legalName: { ko: 'KIAS 행정사합동사무소', en: 'KIAS Administrative Attorney’s Office' },

    // LOGO. Leave empty to show the placeholder seal.
    // When the real logo is ready: save it as src/assets/img/logo.svg (or .png)
    // and write 'img/logo.svg' here. It replaces the seal + "KIAS" in the header and footer.
    logo: '',
  },

  seo: {
    titleSuffix: { ko: 'KIAS 행정사합동사무소', en: 'KIAS Korea Immigration & Administrative Services' },
    description: {
      ko: 'KIAS는 외국인의 비자·체류, 회사 설립, 행정심판, 노동·산재 민원을 돕는 행정사합동사무소입니다.',
      en: 'KIAS is an administrative attorney’s office in Korea for visas and residence, company incorporation, administrative appeals, and labor and industrial accident claims.',
    },
    // Image shown when a page is shared on KakaoTalk, LINE, Facebook, etc. (1200 × 630 px)
    shareImage: 'img/share.png',
  },

  /* PLACEHOLDER — office details. Used in the footer, the contact page and "Location". */
  contact: {
    address: {
      ko: '○○시 ○○구 ○○로 00, 0층 (우편번호 00000)',
      en: '0F, 00 ○○-ro, ○○-gu, ○○ 00000, Republic of Korea',
    },
    phone: '000-000-0000', // 상담 접수 대표번호
    mobile: '010-0000-0000',
    email: 'info@adminoffice.kr',
    hours: {
      ko: '평일 09:00–18:00 (주말·공휴일 휴무)',
      en: 'Monday to Friday, 09:00–18:00 (closed on weekends and public holidays)',
    },
    businessNumber: '000-00-00000', // 사업자등록번호
    representative: { ko: '○○○', en: 'Full Name' },

    // Map links. Paste the share links from each map service.
    maps: { naver: '', kakao: '', google: '' },
    // Optional: an embeddable map URL (Google Maps "Embed a map" src, or a Kakao/Naver map page).
    // When filled in, it replaces the map placeholder on the About page.
    mapEmbed: '',
  },

  // CONSULTATION FORM
  // endpoint: where the form is posted, e.g. a Formspree address 'https://formspree.io/f/xxxxxxx'.
  // Leave empty and the form opens the visitor's mail app with the answers filled in.
  form: { endpoint: '' },

  // WEB FONTS (loaded from the jsDelivr CDN). Korean pages and English pages load only what they use.
  fonts: {
    ko: [
      'https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css',
      'https://cdn.jsdelivr.net/npm/@fontsource/noto-serif-kr@6.0.1/600.css',
    ],
    en: [
      'https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css',
      'https://cdn.jsdelivr.net/npm/@fontsource-variable/source-serif-4@6.0.2/opsz.css',
    ],
  },

  /* MAIN MENU — the six tabs from the site plan. `children` are the sub-menu entries. */
  nav: [
    {
      id: 'about',
      href: 'about.html',
      label: { ko: '사무소 소개', en: 'About us' },
      children: [
        { href: 'about.html#greeting', label: { ko: '인사말', en: 'Welcome message' } },
        { href: 'about.html#location', label: { ko: '오시는 길', en: 'Location & directions' } },
      ],
    },
    {
      id: 'people',
      href: 'people.html',
      label: { ko: '구성원 소개', en: 'Our people' },
      children: [
        { href: 'people.html#leadership', label: { ko: '임원', en: 'Leadership' } },
        { href: 'people.html#staff', label: { ko: '직원', en: 'Staff' } },
        { href: 'people.html#partners', label: { ko: '협력단', en: 'Partners' } },
      ],
    },
    {
      id: 'services',
      href: 'services.html',
      label: { ko: '업무분야', en: 'Our services' },
      childrenFrom: 'services', // the nine services in content/services.js
    },
    {
      id: 'cases',
      href: 'cases.html',
      label: { ko: '사례', en: 'Cases' },
      children: [
        { href: 'cases.html#success', label: { ko: '성공 사례', en: 'Success cases' } },
        { href: 'cases.html#videos', label: { ko: '영상으로 보는 성공사례', en: 'Success stories on video' } },
      ],
    },
    {
      id: 'news',
      href: 'news.html',
      label: { ko: '소식', en: 'News' },
      children: [
        { href: 'news.html#laws', label: { ko: '법령 & 규정', en: 'Laws & regulations' } },
        { href: 'news.html#media', label: { ko: '언론보도', en: 'Media coverage' } },
        { href: 'news.html#office', label: { ko: '사무소 소식과 자료', en: 'Office news & resources' } },
        { href: 'news.html#public', label: { ko: '공익 활동', en: 'Public interest activities' } },
      ],
    },
    {
      id: 'contact',
      href: 'contact.html',
      label: { ko: '상담 신청', en: 'Contact us' },
      button: true, // shown as the button in the header
      children: [
        { href: 'contact.html#online', label: { ko: '온라인 상담 신청', en: 'Online consultation' } },
        { href: 'contact.html#offline', label: { ko: '오프라인 상담 신청', en: 'In-person consultation' } },
      ],
    },
  ],

  footer: {
    labels: {
      address: { ko: '주소', en: 'Address' },
      reception: { ko: '상담 접수', en: 'Consultations' },
      businessNumber: { ko: '사업자등록번호', en: 'Business registration no.' },
      representative: { ko: '대표', en: 'Representative' },
    },
    // Short notice printed at the bottom of every page. The full text lives in content/legal.js.
    notice: {
      ko: '본 웹사이트의 내용은 일반적인 정보 제공을 위한 것이며 개별 사안에 대한 법률 자문이 아닙니다. KIAS는 민간 행정사합동사무소이며 정부기관이 아닙니다.',
      en: 'This website provides general information and is not legal advice on any particular matter. KIAS is a private administrative attorney’s office, not a government agency.',
    },
    disclaimer: { ko: '면책공고', en: 'Disclaimer' },
    privacy: { ko: '개인정보처리방침', en: 'Privacy policy' },
    copyright: { ko: 'KIAS 행정사합동사무소', en: 'KIAS Korea Immigration & Administrative Services' },
  },

  /* Small interface texts used across pages. */
  ui: {
    skip: { ko: '본문으로 건너뛰기', en: 'Skip to content' },
    home: { ko: '홈', en: 'Home' },
    mainMenu: { ko: '주 메뉴', en: 'Main menu' },
    fullMenu: { ko: '전체 메뉴', en: 'Full menu' },
    openMenu: { ko: '전체 메뉴 열기', en: 'Open the full menu' },
    closeMenu: { ko: '전체 메뉴 닫기', en: 'Close the full menu' },
    language: { ko: '언어', en: 'Language' },
    breadcrumb: { ko: '현재 위치', en: 'You are here' },
    onThisPage: { ko: '이 페이지의 내용', en: 'On this page' },
    footerMenu: { ko: '사이트 메뉴', en: 'Site menu' },
    close: { ko: '닫기', en: 'Close' },
    photo: { ko: '사진', en: 'Photo' },
    photoSpec: { ko: '사진 35×45mm', en: 'Photo 35×45 mm' },
    logo: { ko: '로고', en: 'Logo' },
    email: { ko: '이메일', en: 'Email' },
    phone: { ko: '전화', en: 'Phone' },
    mobile: { ko: '휴대전화', en: 'Mobile' },
    officePhone: { ko: '업무 전화', en: 'Office phone' },
    address: { ko: '주소', en: 'Address' },
    hours: { ko: '운영 시간', en: 'Opening hours' },
    call: { ko: '전화 상담', en: 'Call the office' },
    consult: { ko: '상담 신청', en: 'Request a consultation' },
    consultLong: { ko: '상담 신청하기', en: 'Request a consultation' },
    quickActions: { ko: '빠른 상담', en: 'Quick contact' },
    newWindow: { ko: '새 창에서 열림', en: 'opens in a new window' },
  },

  /* Closing "request a consultation" block shown above the footer on most pages. */
  consult: {
    title: { ko: '상담 신청', en: 'Request a consultation' },
    lead: {
      ko: '온라인으로 신청하시거나 사무소를 방문해 주세요. 담당 팀이 직접 연락드립니다.',
      en: 'Apply online or visit the office. The team responsible for your matter will contact you directly.',
    },
    online: {
      title: { ko: '온라인 상담', en: 'Online' },
      text: {
        ko: '상담 신청서를 작성하시거나 담당 팀의 이메일·휴대전화로 연락하실 수 있습니다.',
        en: 'Fill in the consultation request form, or reach the team by email or mobile.',
      },
      link: { ko: '온라인 상담 신청', en: 'Apply online' },
    },
    offline: {
      title: { ko: '오프라인 상담', en: 'In person' },
      text: {
        ko: '방문 상담은 예약 후 진행합니다. 이메일이나 업무 전화로 일정을 잡아 주세요.',
        en: 'Visits are by appointment. Arrange a time by email or through the office phone.',
      },
      link: { ko: '방문 상담 예약', en: 'Book a visit' },
    },
  },

  /* 404 page */
  notFound: {
    meta: { title: { ko: '페이지를 찾을 수 없습니다', en: 'Page not found' } },
    title: { ko: '페이지를 찾을 수 없습니다', en: 'Page not found' },
    text: {
      ko: '주소가 바뀌었거나 삭제된 페이지입니다. 아래 메뉴에서 원하시는 내용을 찾아보세요.',
      en: 'The page has moved or no longer exists. Use the menu below to find what you need.',
    },
    home: { ko: '홈으로 이동', en: 'Go to the home page' },
  },
};
