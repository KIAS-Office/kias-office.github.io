/**
 * 면책공고 / DISCLAIMER   and   개인정보처리방침 / PRIVACY POLICY
 *
 * PLACEHOLDER — DRAFT TEXT. Both documents must be reviewed and finalized by the firm
 * before launch. The privacy policy below is an outline of the items a Korean privacy
 * policy normally covers; replace each line of guidance with the firm's actual practice.
 *
 * Each section: { heading, body: [paragraph, paragraph, …] }
 * updated: 'YYYY-MM-DD' — the date the text was last revised (shown at the top).
 */
module.exports = {
  labels: {
    updated: { ko: '최종 개정일', en: 'Last updated' },
    contents: { ko: '목차', en: 'Contents' },
  },

  disclaimer: {
    meta: {
      title: { ko: '면책공고', en: 'Disclaimer' },
      description: { ko: 'KIAS 행정사합동사무소 웹사이트 면책공고.', en: 'Disclaimer for the KIAS website.' },
    },
    title: { ko: '면책공고', en: 'Disclaimer' },
    lead: {
      ko: '본 웹사이트를 이용하시기 전에 아래 내용을 확인해 주세요.',
      en: 'Please read the following before using this website.',
    },
    updated: '',
    sections: [
      {
        heading: { ko: '정보 제공 목적', en: 'General information only' },
        body: [
          {
            ko: '본 웹사이트의 모든 내용은 KIAS 행정사합동사무소를 소개하고 일반적인 정보를 제공하기 위한 것입니다. 개별 사안에 대한 법률 자문이나 유권해석이 아니며, 구체적인 사안은 반드시 상담을 통해 확인하시기 바랍니다.',
            en: 'Everything on this website is provided to introduce KIAS and to give general information. It is not legal advice or an official interpretation for any particular matter. Please confirm the details of your own matter through a consultation.',
          },
        ],
      },
      {
        heading: { ko: '결과에 대한 보장 없음', en: 'No guarantee of results' },
        body: [
          {
            ko: '본 웹사이트에 소개된 사례와 결과는 해당 사안의 사실관계에 따른 것이며, 유사한 사안에서 같은 결과를 보장하지 않습니다.',
            en: 'The cases and results described on this website depend on the facts of each matter and do not guarantee the same result in a similar matter.',
          },
        ],
      },
      {
        heading: { ko: '정부기관과의 관계', en: 'Not a government agency' },
        body: [
          {
            ko: 'KIAS는 민간 행정사합동사무소이며 법무부, 출입국·외국인청 등 정부기관과 관계가 없습니다. 허가 여부는 관할 행정기관이 결정합니다.',
            en: 'KIAS is a private administrative attorney’s office and is not affiliated with the Ministry of Justice, the immigration offices or any other government agency. Whether an application is approved is decided by the competent authority.',
          },
        ],
      },
      {
        heading: { ko: '법령의 변경', en: 'Changes in the law' },
        body: [
          {
            ko: '출입국 및 행정 관련 법령과 지침은 수시로 바뀝니다. 본 웹사이트의 정보가 최신 내용과 다를 수 있습니다.',
            en: 'Immigration and administrative laws and guidelines change frequently. The information on this website may differ from the rules currently in force.',
          },
        ],
      },
      {
        heading: { ko: '외부 링크', en: 'External links' },
        body: [
          {
            ko: '본 웹사이트에 연결된 외부 사이트의 내용에 대해서는 책임지지 않습니다.',
            en: 'KIAS is not responsible for the content of external websites linked from this website.',
          },
        ],
      },
      {
        heading: { ko: '저작권', en: 'Copyright' },
        body: [
          {
            ko: '본 웹사이트의 글, 이미지, 영상의 저작권은 KIAS 행정사합동사무소에 있으며, 사전 동의 없이 복제하거나 배포할 수 없습니다.',
            en: 'The text, images and videos on this website belong to KIAS and may not be copied or distributed without prior consent.',
          },
        ],
      },
    ],
  },

  privacy: {
    meta: {
      title: { ko: '개인정보처리방침', en: 'Privacy policy' },
      description: { ko: 'KIAS 행정사합동사무소 개인정보처리방침.', en: 'Privacy policy of the KIAS website.' },
    },
    title: { ko: '개인정보처리방침', en: 'Privacy policy' },
    lead: {
      ko: 'KIAS 행정사합동사무소는 개인정보 보호법에 따라 이용자의 개인정보를 보호합니다.',
      en: 'KIAS protects the personal information of its users in accordance with the Personal Information Protection Act of Korea.',
    },
    updated: '',
    sections: [
      {
        heading: { ko: '개인정보의 처리 목적', en: 'Purposes of processing' },
        body: [
          {
            ko: '상담 신청 접수와 회신, 의뢰받은 업무의 수행 등 개인정보를 처리하는 목적을 적습니다.',
            en: 'State why personal information is processed, such as receiving and answering consultation requests and carrying out engaged work.',
          },
        ],
      },
      {
        heading: { ko: '처리하는 개인정보의 항목', en: 'Items of personal information processed' },
        body: [
          {
            ko: '수집하는 항목을 필수 항목과 선택 항목으로 나누어 적습니다. 예: 성명, 국적, 연락처, 이메일, 체류자격, 상담 내용.',
            en: 'List what is collected, separated into required and optional items. For example: name, nationality, phone, email, status of stay and the content of the consultation.',
          },
        ],
      },
      {
        heading: { ko: '개인정보의 처리 및 보유 기간', en: 'Processing and retention period' },
        body: [
          {
            ko: '항목별 보유 기간과 그 근거를 적습니다.',
            en: 'State how long each item is kept and on what basis.',
          },
        ],
      },
      {
        heading: { ko: '개인정보의 제3자 제공', en: 'Provision to third parties' },
        body: [
          {
            ko: '제3자에게 제공하는 경우 제공받는 자, 목적, 항목, 보유 기간을 적습니다. 제공하지 않는 경우 그 사실을 적습니다.',
            en: 'If information is provided to third parties, state the recipient, purpose, items and retention period. If it is not, say so.',
          },
        ],
      },
      {
        heading: { ko: '개인정보 처리의 위탁', en: 'Outsourcing of processing' },
        body: [
          {
            ko: '웹사이트 호스팅, 상담 신청서 수신 서비스 등 처리를 위탁하는 업체와 위탁 업무를 적습니다.',
            en: 'List any processors, such as the website host or the form service, and what they do.',
          },
        ],
      },
      {
        heading: { ko: '개인정보의 파기 절차 및 방법', en: 'Destruction of personal information' },
        body: [
          {
            ko: '보유 기간이 지난 개인정보를 파기하는 절차와 방법을 적습니다.',
            en: 'Describe how and when personal information is destroyed after the retention period.',
          },
        ],
      },
      {
        heading: { ko: '정보주체의 권리·의무 및 행사 방법', en: 'Your rights and how to exercise them' },
        body: [
          {
            ko: '열람, 정정, 삭제, 처리정지를 요구하는 방법과 연락처를 적습니다.',
            en: 'Explain how to request access, correction, deletion or suspension of processing, and whom to contact.',
          },
        ],
      },
      {
        heading: { ko: '개인정보의 안전성 확보 조치', en: 'Security measures' },
        body: [
          {
            ko: '개인정보를 안전하게 관리하기 위한 관리적·기술적·물리적 조치를 적습니다.',
            en: 'Describe the administrative, technical and physical measures taken to keep personal information safe.',
          },
        ],
      },
      {
        heading: { ko: '개인정보 보호책임자', en: 'Privacy officer' },
        body: [
          {
            ko: '개인정보 보호책임자의 성명, 직책, 연락처를 적습니다.',
            en: 'Give the name, title and contact details of the person responsible for privacy.',
          },
        ],
      },
      {
        heading: { ko: '처리방침의 변경', en: 'Changes to this policy' },
        body: [
          {
            ko: '방침을 변경할 때의 공지 방법과 시행일을 적습니다.',
            en: 'State how changes are announced and when they take effect.',
          },
        ],
      },
    ],
  },
};
