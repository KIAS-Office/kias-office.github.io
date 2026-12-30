/**
 * 업무분야 / OUR SERVICES — nine areas, in the order of the site plan.
 *
 * Each service:
 *   id       used in the address (services.html#immigration) — letters and dashes only
 *   title    the name shown in menus and headings
 *   summary  one or two sentences
 *   items    typical matters handled (short lines)
 *   codes    related status-of-stay codes, shown as small tags (optional)
 *
 * PLACEHOLDER — the summaries and item lists are draft wording for the firm to review.
 * To add, remove or reorder a service, edit the list. Menus and pages follow automatically.
 */
module.exports = {
  meta: {
    title: { ko: '업무분야', en: 'Our services' },
    description: {
      ko: '출입국 업무, 행정심판, 회사 설립(D-8·D-9), 초청, 임금체불, 산업재해, 일자리 소개, 유학생, 기타 행정 업무.',
      en: 'Visa and immigration, administrative appeals, incorporation (D-8, D-9), invitations, unpaid wages, industrial accidents, job placement, student visas and other administrative services.',
    },
  },

  head: {
    title: { ko: '업무분야', en: 'Our services' },
    lead: {
      ko: '아홉 개 분야의 업무를 분야별 담당 행정사가 진행합니다.',
      en: 'Nine areas of work, each led by the administrative attorney responsible for it.',
    },
  },

  labels: {
    items: { ko: '주요 업무', en: 'What we handle' },
    codes: { ko: '관련 체류자격', en: 'Related status of stay' },
    ask: { ko: '이 분야 상담 신청', en: 'Ask about this service' },
    index: { ko: '분야 목록', en: 'Service list' },
  },

  items: [
    {
      id: 'immigration',
      title: { ko: '출입국 업무', en: 'Visa and immigration services' },
      summary: {
        ko: '체류자격 변경·연장부터 영주, 국적까지 출입국 관련 신청 서류를 준비하고 접수를 대행합니다.',
        en: 'From changing or extending your status of stay to permanent residence and nationality, we prepare your application and file it on your behalf.',
      },
      items: [
        { ko: '체류기간 연장 허가', en: 'Extension of stay' },
        { ko: '체류자격 변경 허가', en: 'Change of status of stay' },
        { ko: '외국인등록 및 각종 신고', en: 'Residence registration and notifications' },
        { ko: '거주(F-2)·영주(F-5) 자격', en: 'Residence (F-2) and permanent residence (F-5)' },
        { ko: '국적 취득(귀화)', en: 'Naturalization' },
      ],
      codes: ['F-2', 'F-5'],
    },
    {
      id: 'appeals',
      title: { ko: '행정심판', en: 'Administrative appeals' },
      summary: {
        ko: '사증 발급 거부, 체류 불허, 출국명령 등 행정처분에 대한 행정심판 청구서를 작성하고 절차를 안내합니다.',
        en: 'When a visa is refused, a stay is denied or a departure order is issued, we prepare the administrative appeal and guide you through the procedure.',
      },
      items: [
        { ko: '사증 발급 거부 처분', en: 'Refusal to issue a visa' },
        { ko: '체류 허가 불허 처분', en: 'Denial of permission to stay' },
        { ko: '출국명령·강제퇴거 처분', en: 'Departure and deportation orders' },
        { ko: '영업정지 등 각종 행정처분', en: 'Business suspensions and other dispositions' },
        { ko: '이의신청 및 청원', en: 'Objections and petitions' },
      ],
      codes: [],
    },
    {
      id: 'incorporation',
      // The codes are part of the name here, as in the site plan: 회사 설립 (D-8/D-9 등)
      title: { ko: '회사 설립 (D-8·D-9 등)', en: 'Incorporation services (D-8, D-9, etc.)' },
      summary: {
        ko: '외국인투자기업 설립과 기업투자(D-8), 무역경영(D-9) 등 투자·경영 관련 체류자격을 함께 준비합니다.',
        en: 'We support the formation of foreign-invested companies together with the related status of stay, including Corporate Investment (D-8) and Trade Management (D-9).',
      },
      items: [
        { ko: '외국인투자 신고', en: 'Foreign investment notification' },
        { ko: '법인 설립 및 사업자등록 지원', en: 'Support for company formation and business registration' },
        { ko: '기업투자(D-8) 사증·체류', en: 'Corporate Investment (D-8) visa and stay' },
        { ko: '무역경영(D-9) 사증·체류', en: 'Trade Management (D-9) visa and stay' },
        { ko: '사업 관련 인허가', en: 'Business licenses and permits' },
      ],
      codes: [],
    },
    {
      id: 'invitation',
      title: { ko: '초청 업무', en: 'Visa invitation documents' },
      summary: {
        ko: '가족·지인 초청, 기업의 해외 인력·바이어 초청에 필요한 초청 서류와 사증발급인정서 신청을 준비합니다.',
        en: 'We prepare invitation documents and applications for a Confirmation of Visa Issuance when you invite family, friends, employees or business partners to Korea.',
      },
      items: [
        { ko: '사증발급인정서 신청', en: 'Confirmation of Visa Issuance' },
        { ko: '가족·친지 초청', en: 'Invitations for family and relatives' },
        { ko: '기업 초청 (직원·바이어)', en: 'Corporate invitations (staff, buyers)' },
        { ko: '초청장·신원보증서 작성', en: 'Invitation and guarantee letters' },
        { ko: '단기방문(C-3) 사증', en: 'Short-term visit (C-3) visas' },
      ],
      codes: ['C-3'],
    },
    {
      id: 'labor',
      title: { ko: '임금체불 등', en: 'Unpaid wages and labor complaints' },
      summary: {
        ko: '임금·퇴직금 체불, 부당한 처우 등 노동 관련 민원의 진정서 작성과 제출을 돕습니다.',
        en: 'We help you prepare and file complaints about unpaid wages, severance pay and unfair treatment at work.',
      },
      items: [
        { ko: '임금·퇴직금 체불 진정', en: 'Complaints for unpaid wages and severance pay' },
        { ko: '체불 사실 입증 서류 준비', en: 'Documents proving what is owed' },
        { ko: '사업장 변경 관련 서류', en: 'Documents for changing workplace' },
        { ko: '기타 노동 관련 민원', en: 'Other labor complaints' },
      ],
      codes: [],
    },
    {
      id: 'industrial-accident',
      title: { ko: '산업재해', en: 'Industrial accidents' },
      summary: {
        ko: '업무 중 사고나 질병에 대한 산재보험 요양·휴업·장해급여 신청 서류를 준비합니다.',
        en: 'After a work-related injury or illness, we prepare applications for industrial accident insurance benefits: medical care, wage replacement and disability.',
      },
      items: [
        { ko: '요양급여 신청', en: 'Medical care benefit' },
        { ko: '휴업급여 신청', en: 'Wage replacement benefit' },
        { ko: '장해급여 신청', en: 'Disability benefit' },
        { ko: '치료 기간의 체류자격(G-1)', en: 'Status of stay during treatment (G-1)' },
      ],
      codes: ['G-1'],
    },
    {
      id: 'job-placement',
      title: { ko: '일자리 소개', en: 'Job placement' },
      summary: {
        ko: '취업이 가능한 체류자격을 가진 외국인과 인력이 필요한 기업을 연결합니다.',
        en: 'We connect foreign nationals who are permitted to work with employers who need them.',
      },
      items: [
        { ko: '구직 상담', en: 'Consultations for job seekers' },
        { ko: '구인 기업 상담', en: 'Consultations for employers' },
        { ko: '체류자격별 취업 가능 여부 확인', en: 'Checking work eligibility by status of stay' },
        { ko: '고용 관련 신고·허가 서류', en: 'Employment notifications and permits' },
      ],
      codes: [],
    },
    {
      id: 'students',
      title: { ko: '유학생', en: 'Student visas and immigration services' },
      summary: {
        ko: '유학(D-2), 어학연수(D-4) 사증부터 시간제 취업 허가, 졸업 후 구직·취업 자격 변경까지 유학생의 체류 전 과정을 돕습니다.',
        en: 'From Study (D-2) and Language Training (D-4) visas to part-time work permission and the change to job-seeking or work status after graduation, we support students throughout their stay.',
      },
      items: [
        { ko: '유학(D-2)·어학연수(D-4) 사증', en: 'Study (D-2) and Language Training (D-4) visas' },
        { ko: '체류기간 연장', en: 'Extension of stay' },
        { ko: '시간제 취업 허가', en: 'Part-time work permission' },
        { ko: '졸업 후 구직(D-10)·취업 자격 변경', en: 'Change to job-seeking (D-10) or work status after graduation' },
      ],
      codes: ['D-2', 'D-4', 'D-10'],
    },
    {
      id: 'other',
      title: { ko: '기타 행정 업무', en: 'Other administrative services' },
      summary: {
        ko: '각종 인허가, 사실증명, 번역 확인 등 행정기관에 제출하는 서류 전반을 처리합니다.',
        en: 'Licenses and permits, certificates of fact, certified translations and other documents submitted to government offices.',
      },
      items: [
        { ko: '각종 인허가 신청', en: 'License and permit applications' },
        { ko: '번역 및 번역 확인', en: 'Translation and translation certificates' },
        { ko: '아포스티유·영사 확인', en: 'Apostille and consular legalization' },
        { ko: '사실 조사 및 확인', en: 'Fact-finding and certificates of fact' },
      ],
      codes: [],
    },
  ],
};
