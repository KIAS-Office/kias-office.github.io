/**
 * 구성원 소개 / OUR PEOPLE
 * Sections: 임원 (leadership, 8 people), 직원 (staff), 협력단 (partners)
 *
 * PHOTOS
 *   Save each portrait in src/assets/img/people/ under the name written in `photo`
 *   (for example leader-01.jpg). .jpg, .png and .webp all work, and no other change is needed:
 *   as soon as the file exists it replaces the empty photo frame, here and on the home page.
 *   Portraits are shown at the ID-photo ratio 35 × 45 (width × height); 700 × 900 px is plenty.
 *
 * PLACEHOLDER — every name, title and text below is a sample.
 */

const sampleIntro = {
  ko: '임원 소개글이 들어갑니다. 주요 경력과 담당 분야, 의뢰인에게 전하고 싶은 말을 두세 문장으로 적어 주세요.',
  en: 'The introduction goes here: two or three sentences on experience, areas of work and a message to clients.',
};
const sampleCareer = [
  { ko: '주요 경력 1', en: 'Career highlight 1' },
  { ko: '주요 경력 2', en: 'Career highlight 2' },
  { ko: '주요 경력 3', en: 'Career highlight 3' },
];
const sampleEducation = [
  { ko: '학력 또는 자격 1', en: 'Education or qualification 1' },
  { ko: '학력 또는 자격 2', en: 'Education or qualification 2' },
];

module.exports = {
  meta: {
    title: { ko: '구성원 소개', en: 'Our people' },
    description: {
      ko: 'KIAS 행정사합동사무소의 임원, 직원, 협력단을 소개합니다.',
      en: 'The leadership, staff and partner network of the KIAS administrative attorney’s office.',
    },
  },

  head: {
    title: { ko: '구성원 소개', en: 'Our people' },
    lead: {
      ko: '의뢰인의 서류를 직접 맡는 사람들입니다.',
      en: 'The people who handle your file themselves.',
    },
  },

  labels: {
    areas: { ko: '담당 분야', en: 'Areas of work' },
    languages: { ko: '상담 언어', en: 'Languages' },
    email: { ko: '이메일', en: 'Email' },
    career: { ko: '주요 경력', en: 'Career' },
    education: { ko: '학력·자격', en: 'Education and qualifications' },
    viewProfile: { ko: '소개 전체 보기', en: 'View full profile' },
  },

  /* ------------------------------------------------------------------ 임원 */
  leadership: {
    title: { ko: '임원', en: 'Leadership' },
    lead: {
      ko: '분야별 업무를 책임지는 여덟 명의 임원입니다.',
      en: 'The eight leaders responsible for each area of work.',
    },
    members: [
      {
        id: 'leader-01',
        photo: 'img/people/leader-01',
        name: { ko: '아만울라', en: 'Aman, Ullah (Dr.)' },
        role: { ko: '대표행정사', en: 'Chief Admin. Attorney' },
        areas: { ko: '담당 분야가 들어갑니다', en: 'Areas of work go here' },
        languages: { ko: '한국어, 영어', en: 'Korean, English' },
        email: 'name@adminoffice.kr',
        intro: sampleIntro,
        career: sampleCareer,
        education: sampleEducation,
      },
      {
        id: 'leader-02',
        photo: 'img/people/leader-02',
        name: { ko: '최유주', en: 'Choi, Yuju' },
        role: { ko: '전무이사', en: 'Executive Director' },
        areas: { ko: '담당 분야가 들어갑니다', en: 'Areas of work go here' },
        languages: { ko: '한국어, 영어', en: 'Korean, English' },
        email: 'name@adminoffice.kr',
        intro: sampleIntro,
        career: sampleCareer,
        education: sampleEducation,
      },
      {
        id: 'leader-03',
        photo: 'img/people/leader-03',
        name: { ko: '이성민', en: 'Yi, Seongmin' },
        role: { ko: '행정사', en: 'Admin. Attorney' },
        areas: { ko: '담당 분야가 들어갑니다', en: 'Areas of work go here' },
        languages: { ko: '한국어, 영어', en: 'Korean, English' },
        email: 'name@adminoffice.kr',
        intro: sampleIntro,
        career: sampleCareer,
        education: sampleEducation,
      },
      {
        id: 'leader-04',
        photo: 'img/people/leader-04',
        name: { ko: '김랑서', en: 'Kim, Langseo' },
        role: { ko: '상임이사', en: 'Senior Director' },
        areas: { ko: '담당 분야가 들어갑니다', en: 'Areas of work go here' },
        languages: { ko: '한국어, 영어', en: 'Korean, English' },
        email: 'name@adminoffice.kr',
        intro: sampleIntro,
        career: sampleCareer,
        education: sampleEducation,
      },
      {
        id: 'leader-05',
        photo: 'img/people/leader-05',
        name: { ko: '신언정', en: 'Shin, Eonjeong' },
        role: { ko: '상임이사', en: 'Senior Director' },
        areas: { ko: '담당 분야가 들어갑니다', en: 'Areas of work go here' },
        languages: { ko: '한국어, 영어', en: 'Korean, English' },
        email: 'name@adminoffice.kr',
        intro: sampleIntro,
        career: sampleCareer,
        education: sampleEducation,
      },
      {
        id: 'leader-06',
        photo: 'img/people/leader-06',
        name: { ko: '성명', en: 'Full Name' },
        role: { ko: '직책', en: 'Title' },
        areas: { ko: '담당 분야가 들어갑니다', en: 'Areas of work go here' },
        languages: { ko: '한국어, 영어', en: 'Korean, English' },
        email: 'name@adminoffice.kr',
        intro: sampleIntro,
        career: sampleCareer,
        education: sampleEducation,
      },
      {
        id: 'leader-07',
        photo: 'img/people/leader-07',
        name: { ko: '성명', en: 'Full Name' },
        role: { ko: '직책', en: 'Title' },
        areas: { ko: '담당 분야가 들어갑니다', en: 'Areas of work go here' },
        languages: { ko: '한국어, 영어', en: 'Korean, English' },
        email: 'name@adminoffice.kr',
        intro: sampleIntro,
        career: sampleCareer,
        education: sampleEducation,
      },
      {
        id: 'leader-08',
        photo: 'img/people/leader-08',
        name: { ko: '성명', en: 'Full Name' },
        role: { ko: '직책', en: 'Title' },
        areas: { ko: '담당 분야가 들어갑니다', en: 'Areas of work go here' },
        languages: { ko: '한국어, 영어', en: 'Korean, English' },
        email: 'name@adminoffice.kr',
        intro: sampleIntro,
        career: sampleCareer,
        education: sampleEducation,
      },
    ],
  },

  /* ------------------------------------------------------------------ 직원 */
  staff: {
    title: { ko: '직원', en: 'Staff' },
    lead: {
      ko: '접수부터 결과 안내까지 실무를 함께하는 직원들입니다.',
      en: 'The staff who work on your matter from intake to the final result.',
    },
    // Add or remove lines freely. `photo` is optional.
    members: [
      { photo: 'img/people/staff-01', name: { ko: '성명', en: 'Full Name' }, role: { ko: '직책', en: 'Title' } },
      { photo: 'img/people/staff-02', name: { ko: '성명', en: 'Full Name' }, role: { ko: '직책', en: 'Title' } },
      { photo: 'img/people/staff-03', name: { ko: '성명', en: 'Full Name' }, role: { ko: '직책', en: 'Title' } },
      { photo: 'img/people/staff-04', name: { ko: '성명', en: 'Full Name' }, role: { ko: '직책', en: 'Title' } },
      { photo: 'img/people/staff-05', name: { ko: '성명', en: 'Full Name' }, role: { ko: '직책', en: 'Title' } },
      { photo: 'img/people/staff-06', name: { ko: '성명', en: 'Full Name' }, role: { ko: '직책', en: 'Title' } },
    ],
  },

  /* ---------------------------------------------------------------- 협력단 */
  partners: {
    title: { ko: '협력단', en: 'Partners' },
    lead: {
      ko: 'KIAS는 분야별 전문 기관과 협력해 행정 절차 밖의 문제까지 함께 해결합니다.',
      en: 'KIAS works with specialist organizations in each field, so that matters beyond administrative procedure can be resolved together.',
    },
    diagramLabel: {
      ko: 'KIAS를 중심으로 연결된 협력 기관',
      en: 'Partner organizations connected to KIAS at the center',
    },
    // The diagram arranges itself for any number of partners (best with 4 to 12).
    // LOGOS: save each logo in src/assets/img/partners/ under the name written in `logo`
    // (.svg or .png with a transparent background works best). `url` is optional.
    members: [
      { logo: 'img/partners/partner-01', name: { ko: '협력기관 1', en: 'Partner 1' }, field: { ko: '분야', en: 'Field' }, url: '' },
      { logo: 'img/partners/partner-02', name: { ko: '협력기관 2', en: 'Partner 2' }, field: { ko: '분야', en: 'Field' }, url: '' },
      { logo: 'img/partners/partner-03', name: { ko: '협력기관 3', en: 'Partner 3' }, field: { ko: '분야', en: 'Field' }, url: '' },
      { logo: 'img/partners/partner-04', name: { ko: '협력기관 4', en: 'Partner 4' }, field: { ko: '분야', en: 'Field' }, url: '' },
      { logo: 'img/partners/partner-05', name: { ko: '협력기관 5', en: 'Partner 5' }, field: { ko: '분야', en: 'Field' }, url: '' },
      { logo: 'img/partners/partner-06', name: { ko: '협력기관 6', en: 'Partner 6' }, field: { ko: '분야', en: 'Field' }, url: '' },
      { logo: 'img/partners/partner-07', name: { ko: '협력기관 7', en: 'Partner 7' }, field: { ko: '분야', en: 'Field' }, url: '' },
      { logo: 'img/partners/partner-08', name: { ko: '협력기관 8', en: 'Partner 8' }, field: { ko: '분야', en: 'Field' }, url: '' },
    ],
  },
};
