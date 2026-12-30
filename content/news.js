/**
 * 소식 / NEWS
 * Four boards: 법령 & 규정, 언론보도, 사무소 소식과 자료, 공익 활동
 *
 * PLACEHOLDER — the posts below are empty samples that only show the layout.
 * To publish a post, add an entry at the TOP of `posts`:
 *   category  one of the ids in `categories`
 *   date      'YYYY-MM-DD'
 *   title     the headline
 *   excerpt   one or two sentences
 *   source    (media coverage) the name of the publication
 *   url       link to the full text: an article, a PDF in src/static/, a blog post…
 */
module.exports = {
  meta: {
    title: { ko: '소식', en: 'News' },
    description: {
      ko: '법령과 규정, 언론보도, 사무소 소식과 자료, 공익 활동.',
      en: 'Laws and regulations, media coverage, office news and resources, and public interest activities.',
    },
  },

  head: {
    title: { ko: '소식', en: 'News' },
    lead: {
      ko: '바뀌는 법령과 규정, 언론에 소개된 KIAS, 사무소 소식과 공익 활동을 전합니다.',
      en: 'Changes in laws and regulations, KIAS in the media, news from the office and our public interest work.',
    },
  },

  labels: {
    all: { ko: '전체', en: 'All' },
    filter: { ko: '분류 선택', en: 'Choose a category' },
    empty: { ko: '이 분류에 등록된 글이 아직 없습니다.', en: 'There are no posts in this category yet.' },
    read: { ko: '전문 보기', en: 'Read the full text' },
  },

  categories: [
    { id: 'laws', label: { ko: '법령 & 규정', en: 'Laws & regulations' } },
    { id: 'media', label: { ko: '언론보도', en: 'Media coverage' } },
    { id: 'office', label: { ko: '사무소 소식과 자료', en: 'Office news & resources' } },
    { id: 'public', label: { ko: '공익 활동', en: 'Public interest activities' } },
  ],

  posts: [
    {
      category: 'laws',
      date: '',
      title: { ko: '법령·규정 안내 제목이 들어갑니다', en: 'Title of a law or regulation update' },
      excerpt: {
        ko: '바뀐 내용과 시행일, 영향을 받는 체류자격을 한두 문장으로 요약합니다.',
        en: 'One or two sentences on what changed, from when, and who it affects.',
      },
      url: '',
    },
    {
      category: 'media',
      date: '',
      title: { ko: '언론보도 제목이 들어갑니다', en: 'Title of the media coverage' },
      excerpt: { ko: '보도 내용을 한두 문장으로 요약합니다.', en: 'One or two sentences on what was reported.' },
      source: { ko: '매체명', en: 'Publication' },
      url: '',
    },
    {
      category: 'office',
      date: '',
      title: { ko: '사무소 소식 제목이 들어갑니다', en: 'Title of an office news item' },
      excerpt: { ko: '소식이나 자료의 내용을 한두 문장으로 요약합니다.', en: 'One or two sentences on the news or the resource.' },
      url: '',
    },
    {
      category: 'public',
      date: '',
      title: { ko: '공익 활동 소식 제목이 들어갑니다', en: 'Title of a public interest activity' },
      excerpt: { ko: '활동 내용과 일시, 장소를 한두 문장으로 요약합니다.', en: 'One or two sentences on the activity, when and where.' },
      url: '',
    },
    {
      category: 'laws',
      date: '',
      title: { ko: '법령·규정 안내 제목이 들어갑니다', en: 'Title of a law or regulation update' },
      excerpt: {
        ko: '바뀐 내용과 시행일, 영향을 받는 체류자격을 한두 문장으로 요약합니다.',
        en: 'One or two sentences on what changed, from when, and who it affects.',
      },
      url: '',
    },
    {
      category: 'media',
      date: '',
      title: { ko: '언론보도 제목이 들어갑니다', en: 'Title of the media coverage' },
      excerpt: { ko: '보도 내용을 한두 문장으로 요약합니다.', en: 'One or two sentences on what was reported.' },
      source: { ko: '매체명', en: 'Publication' },
      url: '',
    },
    {
      category: 'office',
      date: '',
      title: { ko: '사무소 자료 제목이 들어갑니다', en: 'Title of an office resource' },
      excerpt: { ko: '소식이나 자료의 내용을 한두 문장으로 요약합니다.', en: 'One or two sentences on the news or the resource.' },
      url: '',
    },
    {
      category: 'public',
      date: '',
      title: { ko: '공익 활동 소식 제목이 들어갑니다', en: 'Title of a public interest activity' },
      excerpt: { ko: '활동 내용과 일시, 장소를 한두 문장으로 요약합니다.', en: 'One or two sentences on the activity, when and where.' },
      url: '',
    },
  ],
};
