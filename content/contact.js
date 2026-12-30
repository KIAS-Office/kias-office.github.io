/**
 * 상담 신청 / CONTACT US
 * Sections: 온라인 상담 신청 (online), 오프라인 상담 신청 (in person)
 *
 * PLACEHOLDER — team names, emails and numbers are samples.
 *
 * QR CODES
 *   Save the images as src/assets/img/qr/online.png and src/assets/img/qr/offline.png.
 *   They replace the empty QR frames automatically.
 */
module.exports = {
  meta: {
    title: { ko: '상담 신청', en: 'Contact us' },
    description: {
      ko: 'KIAS 행정사합동사무소 온라인·오프라인 상담 신청. 팀별 이메일과 전화번호 안내.',
      en: 'Request an online or in-person consultation with KIAS. Team emails and phone numbers.',
    },
  },

  head: {
    title: { ko: '상담 신청', en: 'Contact us' },
    lead: {
      ko: '온라인으로 신청하시거나 사무소를 방문해 주세요. 담당 팀이 직접 답변드립니다.',
      en: 'Apply online or visit the office. The team responsible for your matter answers you directly.',
    },
  },

  /* Teams — shown in both sections. `handles` lists service ids from content/services.js. */
  teams: [
    {
      name: { ko: '출입국팀', en: 'Visa and immigration team' },
      handles: ['immigration', 'invitation', 'students'],
      email: 'visa@adminoffice.kr',
      mobile: '010-0000-0000',
      phone: '000-000-0000',
    },
    {
      name: { ko: '기업팀', en: 'Corporate team' },
      handles: ['incorporation', 'job-placement'],
      email: 'corporate@adminoffice.kr',
      mobile: '010-0000-0000',
      phone: '000-000-0000',
    },
    {
      name: { ko: '노동·산재팀', en: 'Labor and industrial accident team' },
      handles: ['labor', 'industrial-accident'],
      email: 'labor@adminoffice.kr',
      mobile: '010-0000-0000',
      phone: '000-000-0000',
    },
    {
      name: { ko: '행정심판·일반행정팀', en: 'Appeals and general administration team' },
      handles: ['appeals', 'other'],
      email: 'admin@adminoffice.kr',
      mobile: '010-0000-0000',
      phone: '000-000-0000',
    },
  ],

  teamTable: {
    team: { ko: '팀', en: 'Team' },
    handles: { ko: '담당 분야', en: 'Handles' },
    email: { ko: '이메일', en: 'Email' },
    mobile: { ko: '휴대전화', en: 'Mobile' },
    phone: { ko: '업무 전화', en: 'Office phone' },
  },

  /* ----------------------------------------------------------- 온라인 상담 */
  online: {
    title: { ko: '온라인 상담 신청', en: 'Online consultation' },
    lead: {
      ko: '상담 신청서를 작성하시거나, 담당 팀의 이메일·휴대전화로 바로 연락해 주세요.',
      en: 'Fill in the consultation request form, or contact the team directly by email or mobile.',
    },
    teamsTitle: { ko: '팀별 이메일·휴대전화', en: 'Team email and mobile' },
    qr: 'img/qr/online',
    qrCaption: {
      ko: 'QR 코드를 스캔하면 휴대전화에서 온라인 상담으로 연결됩니다.',
      en: 'Scan the QR code to continue to an online consultation on your phone.',
    },
  },

  /* --------------------------------------------------------- 오프라인 상담 */
  offline: {
    title: { ko: '오프라인 상담 신청', en: 'In-person consultation' },
    lead: {
      ko: '방문 상담은 예약 후 진행합니다. 담당 팀의 이메일이나 업무 전화로 방문 일정을 잡아 주세요.',
      en: 'Visits are by appointment. Arrange a time with the team by email or through the office phone.',
    },
    teamsTitle: { ko: '팀별 이메일·업무 전화', en: 'Team email and office phone' },
    visitTitle: { ko: '방문 안내', en: 'Visiting the office' },
    directions: { ko: '오시는 길 보기', en: 'See location and directions' },
    qr: 'img/qr/offline',
    qrCaption: {
      ko: 'QR 코드를 스캔하면 방문 예약으로 연결됩니다.',
      en: 'Scan the QR code to book a visit.',
    },
  },

  /* --------------------------------------------------------------- 신청서 */
  form: {
    title: { ko: '상담 신청서', en: 'Consultation request form' },
    required: { ko: '필수', en: 'required' },
    fields: {
      name: { label: { ko: '성명', en: 'Full name' } },
      nationality: { label: { ko: '국적', en: 'Nationality' } },
      phone: { label: { ko: '연락처', en: 'Phone' } },
      email: { label: { ko: '이메일', en: 'Email' } },
      status: {
        label: { ko: '현재 체류자격', en: 'Current status of stay' },
        hint: { ko: '예: D-2, E-7, 없음', en: 'e.g. D-2, E-7, none' },
      },
      service: {
        label: { ko: '상담 분야', en: 'Service' },
        choose: { ko: '분야를 선택하세요', en: 'Choose a service' },
      },
      language: {
        label: { ko: '희망 상담 언어', en: 'Preferred language' },
        options: [
          { ko: '한국어', en: 'Korean' },
          { ko: '영어', en: 'English' },
          { ko: '기타 (상담 내용에 적어 주세요)', en: 'Other (tell us in your message)' },
        ],
      },
      method: {
        label: { ko: '상담 방법', en: 'How to meet' },
        options: [
          { ko: '온라인 (전화·이메일)', en: 'Online (phone or email)' },
          { ko: '사무소 방문', en: 'Visit the office' },
        ],
      },
      message: {
        label: { ko: '상담 내용', en: 'Your message' },
        hint: {
          ko: '현재 상황과 궁금한 점을 적어 주세요.',
          en: 'Describe your situation and what you would like to know.',
        },
      },
    },

    /* PLACEHOLDER — confirm the retention period and wording with the firm. */
    consent: {
      title: { ko: '개인정보 수집·이용 안내', en: 'How we use your personal information' },
      rows: [
        {
          label: { ko: '수집 항목', en: 'What we collect' },
          text: {
            ko: '성명, 국적, 연락처, 이메일, 체류자격, 상담 내용',
            en: 'Name, nationality, phone, email, status of stay and your message',
          },
        },
        {
          label: { ko: '이용 목적', en: 'Why we collect it' },
          text: { ko: '상담 접수 및 회신', en: 'To receive and answer your consultation request' },
        },
        {
          label: { ko: '보유 기간', en: 'How long we keep it' },
          text: { ko: '상담 종료 후 0년', en: '0 years after the consultation ends' },
        },
      ],
      refusal: {
        ko: '동의를 거부하실 수 있으며, 이 경우 온라인 상담 신청서를 보낼 수 없습니다.',
        en: 'You may decline, in which case the online request cannot be sent.',
      },
      label: {
        ko: '개인정보 수집·이용에 동의합니다.',
        en: 'I agree to the collection and use of my personal information.',
      },
      link: { ko: '개인정보처리방침 보기', en: 'Read the privacy policy' },
    },

    submit: { ko: '상담 신청서 보내기', en: 'Send consultation request' },

    messages: {
      required: { ko: '이 항목을 입력해 주세요.', en: 'Fill in this field.' },
      select: { ko: '항목을 선택해 주세요.', en: 'Choose an option.' },
      email: {
        ko: '이메일 주소를 확인해 주세요. 예: name@example.com',
        en: 'Check the email address. Example: name@example.com',
      },
      consent: {
        ko: '개인정보 수집·이용에 동의해야 신청서를 보낼 수 있습니다.',
        en: 'Agree to the use of your personal information to send the request.',
      },
      summary: {
        ko: '표시된 항목을 확인해 주세요.',
        en: 'Check the fields marked below.',
      },
      sending: { ko: '상담 신청서를 보내는 중입니다.', en: 'Sending your consultation request.' },
      sent: {
        ko: '상담 신청서를 보냈습니다. 담당 팀이 확인한 뒤 연락드리겠습니다.',
        en: 'Consultation request sent. The team responsible will contact you after reviewing it.',
      },
      mail: {
        ko: '메일 앱에 신청 내용을 옮겼습니다. 메일 앱에서 보내기를 누르면 신청이 완료됩니다.',
        en: 'Your answers have been copied into your mail app. Press send there to complete the request.',
      },
      error: {
        ko: '신청서를 보내지 못했습니다. 잠시 후 다시 시도하시거나 전화·이메일로 연락해 주세요.',
        en: 'The request could not be sent. Try again in a moment, or contact us by phone or email.',
      },
      mailSubject: { ko: '[상담 신청]', en: '[Consultation request]' },
    },
  },
};
