const content = {
  brand: 'Premium IB',
  navigation: [
    { label: '서비스 소개', href: '#about' },
    { label: '튜터 혜택', href: '#benefits' },
    { label: '지원 자격', href: '#qualifications' },
    { label: '자주 묻는 질문', href: '#faq' },
  ],
  accessibility: {
    navigationLabel: '주요 메뉴',
  },
  hero: {
    eyebrow: 'PREMIUM IB TUTOR · 1기 튜터 모집',
    titleLines: ['43점 이상,', '당신의 가치를 인정받으세요.'],
    description: '국제학교 IB 학생 전문 매칭 · 12월 정식 오픈',
    cta: '1기 튜터 지원하기',
    scrollLabel: '서비스 소개 보기',
  },
  about: {
    eyebrow: 'ABOUT THE SERVICE',
    title: '수업에 집중할 수 있는 환경을 만듭니다.',
    paragraphs: [
      'Premium IB는 국제학교 IB 학생과 검증된 튜터를 연결하는 전문 매칭 서비스입니다. 12월 정식 오픈을 앞두고 첫 번째 튜터 그룹을 모집합니다.',
      'IB DP 최종 43점 이상을 받은 튜터의 전문성을 바탕으로, 학생에게는 믿을 수 있는 학습 파트너를 연결합니다. 수업은 온라인 화상으로 진행되어 시간과 장소의 제약을 덜 수 있습니다.',
      '학부모 응대와 일정 조율, 행정 업무는 운영자가 맡습니다. 튜터는 수업 외 업무 부담 없이 학생을 가르치는 일에만 집중할 수 있습니다.',
      '수업을 진행하고도 수업료를 받지 못하는 일이 없도록, 운영자가 정산을 책임집니다.',
    ],
  },
  demand: {
    eyebrow: 'EARLY INTEREST',
    title: '첫 매칭을 준비하고 있습니다.',
    description:
      '현재 IB 수업을 희망하는 가정과 사전 상담을 진행하고 있습니다. 정식 오픈 시 1기 튜터를 우선적으로 매칭해 드립니다.',
    note: '상담 가정 수는 변동될 수 있어 별도 수치로 안내하지 않습니다.',
    marker: '1기 튜터 우선 매칭',
  },
  benefits: {
    eyebrow: 'FIRST COHORT',
    title: '1기 튜터에게 드리는 약속',
    description: '전문성을 존중하고, 수업에 집중할 수 있도록 지원합니다.',
    items: [
      {
        number: '01',
        title: '시작 시급 70,000원',
        description:
          '처음 시급은 시간당 70,000원으로 고정됩니다. 같은 학생과 수업을 오래 이어갈수록 시급이 인상되어 최대 30%까지 오릅니다.',
      },
      {
        number: '02',
        title: '가르치는 일에만 집중',
        description:
          '학부모 응대와 일정 조율 등 수업 외 업무는 운영자가 담당합니다. 튜터는 학생을 가르치는 일에만 집중할 수 있습니다.',
      },
      {
        number: '03',
        title: '정식 오픈 우선 매칭',
        description:
          '12월 정식 오픈 시 1기 튜터에게 우선적으로 학생 매칭 기회를 제공합니다.',
      },
    ],
  },
  qualifications: {
    eyebrow: 'WHO WE ARE LOOKING FOR',
    title: '지원 자격',
    description: '아래 기준에 해당하는 IB 튜터를 찾고 있습니다.',
    items: [
      'IB DP 최종 점수 43점 이상',
      '국제학교 출신으로 IB DP 과정을 이수한 분',
      '지도 가능 과목 제한 없음',
      'IA 또는 EE 지도 가능 여부도 함께 알려주세요',
    ],
    note: '점수 인증 서류는 지원 단계에서 제출하지 않아도 됩니다.',
  },
  howItWorks: {
    eyebrow: 'HOW IT WORKS',
    title: '이용 방법',
    steps: [
      {
        number: '01',
        title: '이메일 주소 입력',
        description: '대기자 등록 폼에 사용할 이메일 주소를 입력합니다.',
      },
      {
        number: '02',
        title: '이 브라우저에 등록',
        description:
          '등록하기를 누르면 이메일이 현재 브라우저의 저장 공간에 보관됩니다.',
      },
      {
        number: '03',
        title: '등록 인원 확인',
        description:
          '이 브라우저에서 등록된 대기자 수를 폼 아래에서 확인할 수 있습니다.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: '자주 묻는 질문',
    items: [
      {
        question: '어떤 튜터가 대기자 등록을 할 수 있나요?',
        answer:
          'IB DP를 이수하고 최종 점수 43점 이상을 받은 국제학교 출신 튜터를 대상으로 합니다.',
      },
      {
        question: '등록한 이메일은 어디에 저장되나요?',
        answer:
          '이메일은 현재 브라우저의 localStorage에만 저장되며 서버로 전송되지 않습니다.',
      },
      {
        question: '같은 이메일로 여러 번 등록할 수 있나요?',
        answer:
          '이미 등록된 이메일은 중복으로 저장하지 않습니다.',
      },
    ],
  },
  waitlist: {
    eyebrow: 'EARLY ACCESS',
    title: '대기자 등록',
    description:
      '이메일을 등록하고 Premium IB의 정식 오픈과 튜터 지원 안내를 받아보세요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: 'name@example.com',
    submit: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '대기자 등록이 완료되었습니다.',
    storageError:
      '브라우저에서 이메일을 읽거나 저장하지 못했습니다. 브라우저 저장 설정을 확인한 뒤 다시 시도해 주세요.',
    countLabel: '이 브라우저에서 등록된 대기자: {count}명',
    privacyNotice:
      '등록한 이메일은 이 브라우저의 저장 공간에만 보관되며 서버로 전송되지 않습니다.',
  },
  footer: {
    copyright: '© 2026 Premium IB. All rights reserved.',
  },
}

export default content
