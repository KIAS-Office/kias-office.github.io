/**
 * 사례 / CASES
 * Sections: 성공 사례 (success cases), 영상으로 보는 성공사례 (success stories on video)
 *
 * PLACEHOLDER — the cases and videos below are empty samples that only show the layout.
 * Publish real matters only, with the client's consent and with personal details removed.
 */
module.exports = {
  meta: {
    title: { ko: '사례', en: 'Cases' },
    description: {
      ko: 'KIAS 행정사합동사무소가 진행한 성공 사례와 영상으로 보는 성공사례.',
      en: 'Success cases handled by KIAS, in writing and on video.',
    },
  },

  head: {
    title: { ko: '사례', en: 'Cases' },
    lead: {
      ko: 'KIAS가 진행한 사례 가운데 의뢰인의 동의를 받은 건을, 개인정보를 가리고 소개합니다.',
      en: 'A selection of matters handled by KIAS, published with client consent and with personal details removed.',
    },
  },

  /* ---------------------------------------------------------------- 성공 사례 */
  success: {
    title: { ko: '성공 사례', en: 'Success cases' },
    lead: {
      ko: '분야별 진행 사례와 결과입니다.',
      en: 'Matters we have handled in each area, and how they ended.',
    },
    note: {
      ko: '과거의 결과가 유사한 사안에서 같은 결과를 보장하지는 않습니다.',
      en: 'Past results do not guarantee the same outcome in a similar matter.',
    },
    // service: an id from content/services.js (shown as the category)
    // outcome: the word on the red stamp, e.g. 허가 / Approved, 인용 / Upheld, 발급 / Issued
    // date:    'YYYY-MM' or 'YYYY' (leave empty until known)
    items: [
      {
        service: 'immigration',
        title: { ko: '출입국 업무 사례 제목이 들어갑니다', en: 'Title of a visa and immigration case' },
        summary: {
          ko: '사안의 배경, 진행 과정, 결과를 두세 문장으로 요약합니다.',
          en: 'Two or three sentences on the background, what was done and the result.',
        },
        outcome: { ko: '허가', en: 'Approved' },
        date: '',
      },
      {
        service: 'appeals',
        title: { ko: '행정심판 사례 제목이 들어갑니다', en: 'Title of an administrative appeal case' },
        summary: {
          ko: '사안의 배경, 진행 과정, 결과를 두세 문장으로 요약합니다.',
          en: 'Two or three sentences on the background, what was done and the result.',
        },
        outcome: { ko: '인용', en: 'Upheld' },
        date: '',
      },
      {
        service: 'incorporation',
        title: { ko: '회사 설립 사례 제목이 들어갑니다', en: 'Title of an incorporation case' },
        summary: {
          ko: '사안의 배경, 진행 과정, 결과를 두세 문장으로 요약합니다.',
          en: 'Two or three sentences on the background, what was done and the result.',
        },
        outcome: { ko: '허가', en: 'Approved' },
        date: '',
      },
      {
        service: 'invitation',
        title: { ko: '초청 업무 사례 제목이 들어갑니다', en: 'Title of a visa invitation case' },
        summary: {
          ko: '사안의 배경, 진행 과정, 결과를 두세 문장으로 요약합니다.',
          en: 'Two or three sentences on the background, what was done and the result.',
        },
        outcome: { ko: '발급', en: 'Issued' },
        date: '',
      },
      {
        service: 'industrial-accident',
        title: { ko: '산업재해 사례 제목이 들어갑니다', en: 'Title of an industrial accident case' },
        summary: {
          ko: '사안의 배경, 진행 과정, 결과를 두세 문장으로 요약합니다.',
          en: 'Two or three sentences on the background, what was done and the result.',
        },
        outcome: { ko: '승인', en: 'Granted' },
        date: '',
      },
      {
        service: 'students',
        title: { ko: '유학생 사례 제목이 들어갑니다', en: 'Title of a student visa case' },
        summary: {
          ko: '사안의 배경, 진행 과정, 결과를 두세 문장으로 요약합니다.',
          en: 'Two or three sentences on the background, what was done and the result.',
        },
        outcome: { ko: '허가', en: 'Approved' },
        date: '',
      },
    ],
  },

  /* ------------------------------------------------- 영상으로 보는 성공사례 */
  videos: {
    title: { ko: '영상으로 보는 성공사례', en: 'Success stories on video' },
    lead: {
      ko: '실제 사례의 진행 과정을 짧은 영상으로 정리했습니다.',
      en: 'Short videos that walk through how real matters were handled.',
    },
    aiBadge: { ko: 'AI 제작', en: 'Made with AI' },
    aiNotice: {
      ko: '영상은 실제 사례를 바탕으로 AI로 제작했으며, 의뢰인 보호를 위해 인물과 세부 내용을 바꾸었습니다.',
      en: 'These videos are produced with AI from real matters. People and details have been changed to protect our clients.',
    },
    play: { ko: '영상 재생', en: 'Play video' },
    comingSoon: { ko: '영상을 준비하고 있습니다.', en: 'This video is being prepared.' },
    // For each video fill in ONE of:
    //   youtube: the YouTube video id (the part after "v=")
    //   file:    a video file saved in src/assets/video/, e.g. 'video/case-01.mp4'
    // poster:    thumbnail image in src/assets/img/cases/ (16:9)
    // ai:        true shows the "Made with AI" label
    items: [
      {
        title: { ko: '영상 제목이 들어갑니다', en: 'Video title goes here' },
        service: 'immigration',
        duration: '0:00',
        youtube: '',
        file: '',
        poster: 'img/cases/video-01',
        ai: true,
      },
      {
        title: { ko: '영상 제목이 들어갑니다', en: 'Video title goes here' },
        service: 'incorporation',
        duration: '0:00',
        youtube: '',
        file: '',
        poster: 'img/cases/video-02',
        ai: true,
      },
      {
        title: { ko: '영상 제목이 들어갑니다', en: 'Video title goes here' },
        service: 'labor',
        duration: '0:00',
        youtube: '',
        file: '',
        poster: 'img/cases/video-03',
        ai: true,
      },
    ],
  },
};
