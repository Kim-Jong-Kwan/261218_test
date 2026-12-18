(() => {
  'use strict';

  // 질문 10개 및 4지선다 가중치 데이터
  const QUESTIONS = [
    {
      id: 1,
      question: '모처럼 아무 일정 없는 주말 아침, 눈을 뜨자마자 드는 생각은?',
      options: [
        { key: 'A', text: '오늘 만날 친구가 있나? 카톡방부터 확인한다.', weights: { E: 2 } },
        { key: 'B', text: '침대에서 뒹굴거리며 밀린 유튜브나 웹툰을 본다.', weights: { I: 2 } },
        { key: 'C', text: '오늘 할 일 리스트(빨래, 장보기 등)를 머릿속으로 정리한다.', weights: { J: 2 } },
        { key: 'D', text: '일단 배고프니까 뭐 먹을지부터 즉흥적으로 고민한다.', weights: { P: 2 } }
      ]
    },
    {
      id: 2,
      question: '처음 가보는 동네의 예쁜 카페에 들어갔다. 나의 행동은?',
      options: [
        { key: 'A', text: '사장님이나 직원에게 시그니처 메뉴를 적극적으로 물어본다.', weights: { E: 2 } },
        { key: 'B', text: '조용한 구석 자리를 찾아 눈치껏 자리를 잡는다.', weights: { I: 2 } },
        { key: 'C', text: '인테리어 소품, 조명, 흘러나오는 음악의 분위기를 먼저 감상한다.', weights: { N: 2 } },
        { key: 'D', text: '메뉴판의 가격, 원두 종류, 디저트 비주얼을 꼼꼼히 스캔한다.', weights: { S: 2 } }
      ]
    },
    {
      id: 3,
      question: '친구가 "나 오늘 길 가다가 5만 원짜리 지갑을 잃어버렸어..."라고 한다. 나의 첫마디는?',
      options: [
        { key: 'A', text: '"헐 어떡해! 속상해서 어쩌냐.. 밥은 먹었어?"', weights: { F: 2 } },
        { key: 'B', text: '"어디서 잃어버렸는데? 카드 정지부터 시켰어?"', weights: { T: 2 } },
        { key: 'C', text: '"경찰서 분실물 센터에 신고하면 찾을 수 있을지도 몰라!"', weights: { S: 1, T: 1 } },
        { key: 'D', text: '"액땜했다 치자, 조만간 더 좋은 일이 생기려나 봐!"', weights: { N: 1, F: 1 } }
      ]
    },
    {
      id: 4,
      question: '친한 친구와 1박 2일 국내 여행을 떠나기로 했다. 나의 준비 스타일은?',
      options: [
        { key: 'A', text: '분 단위는 아니어도 시간대별 동선과 맛집을 엑셀이나 노션에 정리한다.', weights: { J: 2 } },
        { key: 'B', text: '숙소랑 기차표만 끊어두고 나머지는 가서 끌리는 대로 움직인다.', weights: { P: 2 } },
        { key: 'C', text: '여행 가서 입을 코디와 혹시 모를 비상약까지 꼼꼼히 챙긴다.', weights: { S: 2 } },
        { key: 'D', text: '"가서 비 오면 어떡하지? 아님 갑자기 온천 가고 싶어지면?" 상상을 펼친다.', weights: { N: 2 } }
      ]
    },
    {
      id: 5,
      question: '점심시간, 회사/학교 동기들과 메뉴를 고르는 상황이다.',
      options: [
        { key: 'A', text: '"다들 뭐 먹고 싶어? 난 다 좋아~" 분위기를 맞춘다.', weights: { F: 2 } },
        { key: 'B', text: '"어제 면 먹었으니까 오늘은 찌개나 덮밥이 효율적일 듯."', weights: { T: 2 } },
        { key: 'C', text: '내가 알고 있는 찐맛집 리스트를 읊으며 사람들을 이끈다.', weights: { E: 1, J: 1 } },
        { key: 'D', text: '조용히 다수결에 따르거나 혼밥할 기회를 살짝 엿본다.', weights: { I: 1, P: 1 } }
      ]
    },
    {
      id: 6,
      question: '멍 때리며 샤워할 때 주로 하는 생각은?',
      options: [
        { key: 'A', text: '오늘 낮에 있었던 일이나 내일 할 일을 현실적으로 복기한다.', weights: { S: 2 } },
        { key: 'B', text: "'만약 내가 갑자기 복권 1등에 당첨되면...' 같은 끝없는 상상을 한다.", weights: { N: 2 } },
        { key: 'C', text: '아까 친구한테 했던 말이 조금 서운하진 않았을까 신경 쓰인다.', weights: { F: 2 } },
        { key: 'D', text: '논리적으로 해결 안 됐던 문제나 일의 개선 방향을 찾는다.', weights: { T: 2 } }
      ]
    },
    {
      id: 7,
      question: '갑자기 약속이 취소되어 3시간의 자유 시간이 생겼다. 나의 반응은?',
      options: [
        { key: 'A', text: '은근히 기쁘다. 집으로 직행해 나만의 시간을 만끽한다.', weights: { I: 2 } },
        { key: 'B', text: '아쉽다. 다른 친구에게 연락해 번개 약속을 잡아본다.', weights: { E: 2 } },
        { key: 'C', text: '틀어진 일정을 재조정하고 그동안 미뤄둔 할 일을 해치운다.', weights: { J: 2 } },
        { key: 'D', text: '발길 닿는 대로 서점이나 소품샵을 구경하며 시간을 보낸다.', weights: { P: 2 } }
      ]
    },
    {
      id: 8,
      question: '새로운 취미(예: 베이킹, 코딩, 운동)를 시작할 때 나의 모습은?',
      options: [
        { key: 'A', text: '정석대로 된 기초 강의나 레시피를 찾아 순서대로 따라 한다.', weights: { S: 2 } },
        { key: 'B', text: '대충 원리만 파악한 뒤 내 스타일대로 응용하고 변형해 본다.', weights: { N: 2 } },
        { key: 'C', text: '주 3회, 저녁 8시처럼 구체적인 루틴과 목표를 세운다.', weights: { J: 2 } },
        { key: 'D', text: '하고 싶을 때 몰입해서 하고, 흥미가 떨어지면 잠시 쉬어간다.', weights: { P: 2 } }
      ]
    },
    {
      id: 9,
      question: '단체 모임에서 어색한 침묵이 흐를 때 나는?',
      options: [
        { key: 'A', text: '침묵을 못 견디고 아무 말이나 던지며 분위기를 띄운다.', weights: { E: 2 } },
        { key: 'B', text: '조용히 물만 마시며 누군가 먼저 말 꺼내기를 기다린다.', weights: { I: 2 } },
        { key: 'C', text: "'혹시 지금 분위기 나 때문에 어색한가?' 속으로 걱정한다.", weights: { F: 2 } },
        { key: 'D', text: '침묵 그 자체를 별생각 없이 받아들이며 할 일을 생각한다.', weights: { T: 2 } }
      ]
    },
    {
      id: 10,
      question: '밤 11시, 내일 중요한 일정이 있는데 잠이 안 온다. 나의 선택은?',
      options: [
        { key: 'A', text: '알람을 5개 맞춰두고 일단 억지로라도 눈을 감는다.', weights: { J: 2 } },
        { key: 'B', text: '에라 모르겠다, 잠 올 때까지 스마트폰을 보거나 책을 읽는다.', weights: { P: 2 } },
        { key: 'C', text: '내일 실수하면 어쩌지, 발표 망치면 어쩌지 시뮬레이션을 돌린다.', weights: { N: 1, T: 1 } },
        { key: 'D', text: '따뜻한 우유를 마시거나 스트레칭을 하며 몸을 이완시킨다.', weights: { S: 1, F: 1 } }
      ]
    }
  ];

  // 유니코드 전용 이모지가 없는 과일(무화과, 자몽, 석류)을 위한 감성 벡터 아이콘
  const CUSTOM_FRUIT_SVG = {
    INFJ: `<svg viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">
      <path d="M32 10c-2 4-2 8 0 11 2-3 2-7 0-11z" fill="#5e9c5a"/>
      <path d="M32 14c-8 7-17 15-17 27 0 10.5 7.6 17 17 17s17-6.5 17-17c0-12-9-20-17-27z" fill="#6f4678"/>
      <path d="M32 18c-5 5-12 12-12 22 0 7.5 5.4 13 12 13s12-5.5 12-13c0-10-7-17-12-22z" fill="#8b5594"/>
      <circle cx="29" cy="40" r="8" fill="#e46e83" opacity="0.85"/>
      <circle cx="27" cy="39" r="1.2" fill="#fff0c9"/>
      <circle cx="31" cy="38" r="1.2" fill="#fff0c9"/>
      <circle cx="29" cy="43" r="1.2" fill="#fff0c9"/>
    </svg>`,
    ENFP: `<svg viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">
      <circle cx="32" cy="34" r="22" fill="#ff785a"/>
      <circle cx="32" cy="34" r="18.5" fill="#fff3e2"/>
      <circle cx="32" cy="34" r="15.5" fill="#ff5d6c"/>
      <path d="M32 18.5v31M16.5 34h31M21 23l22 22M43 23L21 45" stroke="#fff3e2" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="32" cy="34" r="2.8" fill="#fff3e2"/>
      <path d="M36 10c4-3 9-1 10 3-4 2-8 1-10-3z" fill="#62b368"/>
    </svg>`,
    ENFJ: `<svg viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">
      <path d="M25 14l4-5 3 4 3-4 4 5-2 4H27l-2-4z" fill="#c93b4b"/>
      <circle cx="32" cy="36" r="20" fill="#d9384a"/>
      <ellipse cx="25" cy="29" rx="5" ry="7" transform="rotate(-22 25 29)" fill="#f26b7a" opacity="0.55"/>
      <circle cx="36" cy="40" r="2.3" fill="#ff8f9c"/>
      <circle cx="40" cy="36" r="2.1" fill="#ff8f9c"/>
      <circle cx="35" cy="34" r="2" fill="#ff8f9c"/>
    </svg>`
  };

  // 16가지 과일 유형 전체 데이터
  const FRUIT_RESULTS = {
    ISTJ: {
      mbti: 'ISTJ',
      name: '밤 (Chestnut)',
      title: "단단하고 신뢰감 있는 '밤'",
      emoji: '🌰',
      accent: '#8c5a3c',
      soft: 'rgba(140, 90, 60, 0.16)',
      summary: '겉은 단단하고 속은 알찬, 한 번 맺은 약속은 끝까지 지키는 든든한 존재',
      description:
        '단단한 껍질 속에 포슬포슬하고 알찬 영양을 품고 있는 밤처럼, 묵묵히 자신의 자리에서 책임을 다하는 신뢰의 아이콘입니다. 계획 없이 즉흥적으로 움직이기보다 미리 정리된 일정과 검증된 방식을 따를 때 가장 큰 안정감을 느낍니다. 겉으로 감정을 크게 드러내지는 않지만, 한 번 마음을 연 사람에게는 누구보다 성실하고 꾸준한 태도로 든든한 버팀목이 되어줍니다.',
      goodMatch: 'ESFP',
      goodReason: '유쾌한 에너지로 단단한 일상에 산뜻한 활력을 불어넣어 줘요.',
      badMatch: 'ENFP',
      badReason: '예측 불가능한 즉흥 행보에 가끔 머리가 지끈거릴 수 있어요.'
    },
    ISFJ: {
      mbti: 'ISFJ',
      name: '복숭아 (Peach)',
      title: "다정하고 속이 꽉 찬 '복숭아'",
      emoji: '🍑',
      accent: '#e06c75',
      soft: 'rgba(255, 148, 161, 0.22)',
      summary: '부드러운 솜털처럼 섬세하게 주변을 살피는 따뜻한 마음씨의 소유자',
      description:
        '보기만 해도 기분이 좋아지는 부드러운 색감과 달콤한 향기를 지닌 복숭아처럼, 주변 사람들의 기분과 필요를 세심하게 챙기는 다정한 사람입니다. 갈등을 만들기보다는 조화로운 분위기를 선호하며, 맡은 일은 조용하지만 끝까지 빈틈없이 마무리합니다. 평소에는 온화하고 배려심이 깊지만, 소중한 사람이나 지켜야 할 기준이 흔들릴 때는 단단한 심지를 보여줍니다.',
      goodMatch: 'ESTP',
      goodReason: '망설일 때 시원하게 이끌어주며 새로운 세상을 경험하게 해줘요.',
      badMatch: 'ENTP',
      badReason: '쉴 새 없이 이어지는 논쟁과 파격적인 제안이 부담스러울 수 있어요.'
    },
    INFJ: {
      mbti: 'INFJ',
      name: '무화과 (Fig)',
      title: "신비롭고 깊이 있는 '무화과'",
      emoji: '🟣',
      accent: '#7c4d8a',
      soft: 'rgba(147, 102, 166, 0.2)',
      summary: '겉보기엔 차분하지만 속에는 다채로운 생각과 깊은 애정을 품은 영혼',
      description:
        '꽃을 안으로 피워 열매를 맺는 무화과처럼, 겉으로 모든 것을 드러내기보다 내면의 세계가 깊고 풍부한 사람입니다. 사람과 상황의 이면을 꿰뚫어 보는 통찰력이 뛰어나며, 사소한 대화 속에서도 상대의 진심을 금세 읽어냅니다. 혼자만의 고요한 사색 시간을 통해 에너지를 채우고, 자신이 옳다고 믿는 가치와 소중한 사람들을 위해 조용히 큰 힘을 발휘합니다.',
      goodMatch: 'ENFP',
      goodReason: '깊은 내면의 이야기를 편견 없이 반짝이는 눈으로 들어줘요.',
      badMatch: 'ESTP',
      badReason: '현실적이고 직설적인 속도감에 금세 지칠 수 있어요.'
    },
    INTJ: {
      mbti: 'INTJ',
      name: '블루베리 (Blueberry)',
      title: "냉철하고 지적 매력이 넘치는 '블루베리'",
      emoji: '🫐',
      accent: '#4a5596',
      soft: 'rgba(92, 107, 192, 0.18)',
      summary: '작지만 응축된 항산화 파워처럼, 치밀한 전략과 통찰을 지닌 지성인',
      description:
        '알알이 꽉 찬 영양소로 유명한 블루베리처럼, 불필요한 감정 소모는 줄이고 본질과 핵심에 집중하는 똑똑한 전략가입니다. 어떤 문제를 마주하든 전체 그림과 장기적인 흐름을 먼저 계산하며, 스스로 납득할 수 있는 논리적 근거를 중요하게 여깁니다. 겉으로는 차갑고 도도해 보일 수 있지만, 자신이 인정한 사람이나 목표 앞에서는 누구보다 진지하고 헌신적인 모습을 보여줍니다.',
      goodMatch: 'ENFP',
      goodReason: '굳어 있던 생각의 틀을 유쾌하게 깨뜨리고 신선한 영감을 줘요.',
      badMatch: 'ESFJ',
      badReason: '사소한 감정 교류와 세세한 주변 챙기기에 피로감을 느낄 수 있어요.'
    },
    ISTP: {
      mbti: 'ISTP',
      name: '키위 (Kiwi)',
      title: "쿨하고 효율적인 만능 재주꾼 '키위'",
      emoji: '🥝',
      accent: '#5d9132',
      soft: 'rgba(124, 179, 66, 0.2)',
      summary: '필요한 것만 딱 챙기는 미니멀리즘과 의외의 상큼함을 지닌 실용주의자',
      description:
        '투박해 보이는 겉면과 달리 한입 베어 물면 상큼하고 깔끔한 매력이 터져 나오는 키위처럼, 군더더기 없는 효율과 쿨한 태도를 지닌 사람입니다. 말보다는 행동과 결과로 보여주는 편이며, 갑작스러운 위기 상황에서도 당황하지 않고 가장 현실적인 해결책을 찾아냅니다. 혼자만의 자유로운 시간과 공간을 소중히 여기지만, 흥미로운 일이나 도구 앞에서는 놀라운 집중력을 발휘합니다.',
      goodMatch: 'ESFJ',
      goodReason: '무심해 보일 때도 따뜻한 관심으로 빈자리를 포근하게 채워줘요.',
      badMatch: 'ENFJ',
      badReason: '과도한 열정과 잦은 감정 공유 요청이 버겁게 느껴질 수 있어요.'
    },
    ISFP: {
      mbti: 'ISFP',
      name: '딸기 (Strawberry)',
      title: "감성적이고 자유로운 예술가 '딸기'",
      emoji: '🍓',
      accent: '#d9455f',
      soft: 'rgba(235, 87, 114, 0.18)',
      summary: '지금 이 순간의 감각과 아름다움을 온몸으로 느끼는 부드러운 감성파',
      description:
        '보기만 해도 미소가 지어지는 사랑스러운 비주얼과 달콤함을 지닌 딸기처럼, 자신만의 고유한 감성과 취향이 뚜렷한 사람입니다. 거창한 계획에 얽매이기보다 오늘의 날씨, 음악, 맛있는 음식처럼 지금 눈앞에 있는 소소한 행복을 만끽합니다. 타인에게 자기주장을 강하게 밀어붙이지 않는 온순한 성격이지만, 내면에는 꺾이지 않는 개성과 섬세한 예술가 기질이 살아 숨 쉬고 있습니다.',
      goodMatch: 'ENFJ',
      goodReason: '소극적으로 머뭇거릴 때 진심 어린 응원으로 빛나게 해줘요.',
      badMatch: 'ENTJ',
      badReason: '강한 추진력과 빈틈없는 통제 스타일에 숨이 막힐 수 있어요.'
    },
    INFP: {
      mbti: 'INFP',
      name: '체리 (Cherry)',
      title: "몽글몽글하고 순수한 낭만파 '체리'",
      emoji: '🍒',
      accent: '#c92a49',
      soft: 'rgba(219, 68, 99, 0.18)',
      summary: '작은 일에도 깊은 의미를 발견하고 진심을 담아내는 다정한 몽상가',
      description:
        '두 알이 나란히 달린 모습마저 사랑스러운 체리처럼, 순수한 진심과 풍부한 상상력을 간직한 낭만주의자입니다. 남들의 기준이나 세속적인 효율보다는 내 마음이 진짜로 움직이는 가치와 진정성을 최우선으로 생각합니다. 겉으로는 조용하고 수줍어 보일 때도 있지만, 머릿속에서는 다채로운 이야기와 따뜻한 이상이 끊임없이 피어오르는 매력적인 영혼입니다.',
      goodMatch: 'ENFJ',
      goodReason: '흔들리는 마음을 따뜻하게 감싸주고 이상을 현실로 이끌어줘요.',
      badMatch: 'ESTJ',
      badReason: '차갑고 단호한 현실 논리에 쉽게 상처받을 수 있어요.'
    },
    INTP: {
      mbti: 'INTP',
      name: '파인애플 (Pineapple)',
      title: "엉뚱하고 호기심 많은 천재 '파인애플'",
      emoji: '🍍',
      accent: '#c98a18',
      soft: 'rgba(242, 183, 5, 0.2)',
      summary: '독특한 겉모습만큼이나 남다른 시선으로 세상을 탐구하는 아이디어 뱅크',
      description:
        '왕관 같은 잎사귀와 독특한 패턴을 가진 파인애플처럼, 평범한 틀에 갇히기보다 자신만의 호기심을 따라 탐구하는 독창적인 사색가입니다. 남들이 당연하게 여기는 규칙에도 "왜?"라는 질문을 던지며, 흥미로운 주제를 발견하면 밤을 새워서라도 원리를 파고듭니다. 겉으로는 무심하고 엉뚱해 보여도 내면은 놀라울 만큼 논리적이며, 진솔한 지적 대화를 나눌 수 있는 상대를 만나면 눈이 반짝입니다.',
      goodMatch: 'ENTJ',
      goodReason: '머릿속에만 있던 기발한 아이디어를 실제 성과로 연결해 줘요.',
      badMatch: 'ESFJ',
      badReason: '관습적인 예의나 감정적인 공감 위주의 대화에 어색함을 느껴요.'
    },
    ESTP: {
      mbti: 'ESTP',
      name: '망고 (Mango)',
      title: "에너지가 넘치고 스릴을 즐기는 '망고'",
      emoji: '🥭',
      accent: '#e07b16',
      soft: 'rgba(255, 167, 38, 0.22)',
      summary: '어디서든 존재감이 확실한, 진하고 달콤한 에너지를 뿜어내는 행동파',
      description:
        '열대의 뜨거운 태양을 머금은 듯 진하고 강렬한 달콤함을 자랑하는 망고처럼, 생동감 넘치는 에너지로 주변을 사로잡는 매력의 소유자입니다. 책상 앞에 앉아 고민만 하기보다 일단 부딪히고 경험하면서 답을 찾는 스타일이며, 순발력과 임기응변이 뛰어납니다. 지루한 일상을 견디기 힘들어하지만, 특유의 유쾌함과 화끈한 추진력 덕분에 어디를 가나 활력을 불어넣는 핵심 인물이 됩니다.',
      goodMatch: 'ISFJ',
      goodReason: '거침없이 달리느라 놓친 세심한 부분들을 따뜻하게 챙겨줘요.',
      badMatch: 'INFJ',
      badReason: '너무 깊고 추상적인 고민이 길어지면 답답함을 느낄 수 있어요.'
    },
    ESFP: {
      mbti: 'ESFP',
      name: '오렌지 (Orange)',
      title: "어디서나 빛나는 인간 비타민 '오렌지'",
      emoji: '🍊',
      accent: '#e86a17',
      soft: 'rgba(255, 138, 51, 0.2)',
      summary: '상큼한 과즙처럼 주변 사람들의 기분까지 단숨에 업시키는 분위기 메이커',
      description:
        '껍질을 까는 순간 퍼지는 상쾌한 향기처럼, 있는 자리마다 웃음과 긍정 에너지를 채워주는 천상 매력쟁이입니다. 복잡한 계산보다는 지금 함께 있는 사람들과 즐거운 시간을 보내는 것이 가장 중요하며, 누구와도 금방 친해지는 뛰어난 친화력을 지녔습니다. 눈치가 빠르고 센스가 넘쳐 모임의 분위기를 자연스럽게 주도하며, 오늘을 가장 행복하게 살 줄 아는 멋진 사람입니다.',
      goodMatch: 'ISTJ',
      goodReason: '들뜨기 쉬운 순간에도 묵묵히 중심을 잡아주어 든든해요.',
      badMatch: 'INTJ',
      badReason: '신나게 웃고 떠드는 자리에서 너무 진지하고 차가우면 김이 빠져요.'
    },
    ENFP: {
      mbti: 'ENFP',
      name: '자몽 (Grapefruit)',
      title: "톡톡 튀고 사랑스러운 매력쟁이 '자몽'",
      emoji: '🍊',
      accent: '#e35664',
      soft: 'rgba(255, 107, 122, 0.2)',
      summary: '달콤함 속에 톡 쏘는 개성이 살아있는, 자유롭고 열정적인 영혼',
      description:
        '싱그러운 붉은빛과 달콤쌉싸름한 반전 매력을 지닌 자몽처럼, 호기심과 열정이 샘솟는 사랑스러운 모험가입니다. 사람과 세상에 대한 애정이 넘쳐 새로운 인연을 만들고 기발한 상상을 나누는 과정에서 큰 행복을 느낍니다. 가끔은 마음이 여러 갈래로 흩어져 집중이 어려울 때도 있지만, 진심으로 끌리는 일을 만나면 누구보다 눈부신 창의력과 따뜻한 영향력을 발휘합니다.',
      goodMatch: 'INTJ',
      goodReason: '넘치는 아이디어를 차분하게 정리하고 실현 가능성을 높여줘요.',
      badMatch: 'ISTJ',
      badReason: '정해진 규칙과 반복되는 루틴만 강조하면 자유로운 날개가 꺾여요.'
    },
    ENTP: {
      mbti: 'ENTP',
      name: '레몬 (Lemon)',
      title: "아이디어가 샘솟는 재치꾼 '레몬'",
      emoji: '🍋',
      accent: '#c49b08',
      soft: 'rgba(250, 214, 52, 0.24)',
      summary: '상큼하고 짜릿한 한 방으로 지루한 판을 단숨에 뒤집는 유쾌한 혁신가',
      description:
        '한 방울만 떨어뜨려도 음식의 풍미를 확 살려주는 레몬처럼, 톡 쏘는 재치와 끝없는 아이디어로 대화에 활기를 불어넣는 사람입니다. 기존의 방식에 의문을 품고 더 새롭고 재미있는 가능성을 탐구하는 것을 즐기며, 순발력 있는 말솜씨로 어떤 토론에서도 밀리지 않습니다. 틀에 박힌 규칙을 답답해하지만, 특유의 유연한 사고방식과 유머 감각으로 어디서든 독보적인 존재감을 드러냅니다.',
      goodMatch: 'INFJ',
      goodReason: '가벼워 보일 수 있는 아이디어 속에서도 진심과 깊이를 알아봐 줘요.',
      badMatch: 'ISFJ',
      badReason: '익숙한 안정과 조화를 깨는 실험적인 시도에 의견 충돌이 잦아요.'
    },
    ESTJ: {
      mbti: 'ESTJ',
      name: '사과 (Apple)',
      title: "똑 부러지고 리더십 있는 '사과'",
      emoji: '🍎',
      accent: '#cf3838',
      soft: 'rgba(229, 77, 77, 0.18)',
      summary: '아삭하고 명쾌한 한입처럼, 확실한 기준과 추진력으로 팀을 이끄는 리더',
      description:
        '매일 아침을 깨우는 신선한 사과처럼, 명확한 목표와 체계적인 실행력을 바탕으로 흔들림 없이 나아가는 타고난 관리자입니다. 해야 할 일과 지켜야 할 약속을 흐지부지 넘기는 법이 없으며, 현실적인 데이터를 근거로 가장 효율적인 결정을 내립니다. 겉으로는 엄격하고 단호해 보이지만, 자신이 책임진 사람들과 공동체를 지키기 위해 누구보다 앞장서서 헌신하는 믿음직한 리더입니다.',
      goodMatch: 'ISFP',
      goodReason: '치열하게 앞만 보고 달릴 때 부드러운 감성으로 쉼표를 선물해 줘요.',
      badMatch: 'INFP',
      badReason: '현실적인 계획보다 감정과 이상을 앞세우는 태도가 답답할 수 있어요.'
    },
    ESFJ: {
      mbti: 'ESFJ',
      name: '포도 (Grape)',
      title: "모두를 챙기는 따뜻한 분위기 메이커 '포도'",
      emoji: '🍇',
      accent: '#7a49a5',
      soft: 'rgba(147, 94, 194, 0.18)',
      summary: '송이송이 옹기종기 모인 포도알처럼, 사람들과 함께할 때 가장 빛나는 다정왕',
      description:
        '풍성한 한 송이처럼 여럿이 어우러질 때 더욱 달콤해지는 포도처럼, 주변 사람들과의 끈끈한 유대감을 가장 소중히 여기는 따뜻한 사람입니다. 모임에서 소외되는 사람이 없도록 세심하게 살피고, 기념일이나 작은 부탁도 잊지 않고 챙겨 주변에 늘 사람이 모입니다. 타인의 시선과 조화를 중요하게 생각해 가끔 혼자 속앓이를 하기도 하지만, 그만큼 진심이 담긴 온기로 세상을 밝히는 존재입니다.',
      goodMatch: 'ISTP',
      goodReason: '감정 기복이 적고 담백해서 함께 있으면 마음이 편안하게 진정돼요.',
      badMatch: 'INTP',
      badReason: '다정한 안부 인사에도 무덤덤하게 논리만 따지면 서운함을 느껴요.'
    },
    ENFJ: {
      mbti: 'ENFJ',
      name: '석류 (Pomegranate)',
      title: "열정적이고 선한 영향력의 '석류'",
      emoji: '🌺',
      accent: '#c93848',
      soft: 'rgba(222, 71, 88, 0.18)',
      summary: '보석 같은 알갱이를 가득 품고, 만나는 모든 이의 가능성을 꽃피우는 멘토',
      description:
        '단단한 껍질 안에 루비처럼 빛나는 알맹이를 가득 품은 석류처럼, 사람에 대한 깊은 애정과 세상을 더 좋게 만들고자 하는 뜨거운 열정을 지녔습니다. 상대방의 장점을 누구보다 빠르게 발견하고 진심 어린 응원을 건네며, 자연스럽게 사람들이 따르는 카리스마를 발휘합니다. 늘 주변을 먼저 생각하느라 정작 자신의 피로를 뒤로 미루곤 하지만, 함께 성장하는 기쁨에서 가장 큰 보람을 느끼는 따뜻한 리더입니다.',
      goodMatch: 'INFP',
      goodReason: '진심을 담은 따뜻한 말 한마디에 누구보다 깊이 공감하며 함께 빛나요.',
      badMatch: 'ISTP',
      badReason: '열정적인 소통을 시도해도 쿨하게 선을 그으면 벽을 마주한 기분이 들어요.'
    },
    ENTJ: {
      mbti: 'ENTJ',
      name: '멜론 (Melon)',
      title: "목표를 향해 거침없이 나아가는 '멜론'",
      emoji: '🍈',
      accent: '#429457',
      soft: 'rgba(82, 179, 107, 0.2)',
      summary: '정교한 그물 무늬처럼 치밀한 비전과 압도적인 실행력을 겸비한 개척자',
      description:
        '고급스러운 존재감과 빈틈없이 꽉 찬 과육을 자랑하는 멜론처럼, 원대한 비전을 세우고 이를 현실로 만들어내는 데 탁월한 능력을 지닌 지휘관입니다. 어려운 난관 앞에서도 주저하기보다 해결책을 설계하고 사람들을 적재적소에 이끌며 성과를 만들어냅니다. 스스로에게도 엄격할 만큼 성장 욕구가 강하지만, 그만큼 자신이 아끼는 사람들에게도 확실한 비전과 든든한 미래를 선물하는 멋진 개척자입니다.',
      goodMatch: 'INTP',
      goodReason: '날카로운 통찰과 참신한 아이디어로 전략의 완성도를 완벽하게 높여줘요.',
      badMatch: 'ISFP',
      badReason: '빠른 속도와 명확한 목표 없이 흐르는 대로 두는 여유가 아쉽게 느껴져요.'
    }
  };

  // 동점 시 기본 타이브레이크 설정
  const TIE_BREAKER = {
    EI: 'I',
    SN: 'N',
    TF: 'F',
    JP: 'P'
  };

  // DOM 요소 참조
  const startScreen = document.getElementById('start-screen');
  const quizScreen = document.getElementById('quiz-screen');
  const loadingScreen = document.getElementById('loading-screen');
  const resultScreen = document.getElementById('result-screen');

  const startBtn = document.getElementById('start-btn');
  const prevBtn = document.getElementById('prev-btn');
  const progressCounter = document.getElementById('progress-counter');
  const progressBar = document.getElementById('progress-bar');
  const progressFill = document.getElementById('progress-fill');
  const questionStage = document.getElementById('question-stage');
  const questionBadge = document.getElementById('question-badge');
  const questionText = document.getElementById('question-text');
  const optionsList = document.getElementById('options-list');

  const resultTypePill = document.getElementById('result-type-pill');
  const resultEmoji = document.getElementById('result-emoji');
  const resultTitle = document.getElementById('result-title');
  const resultSummary = document.getElementById('result-summary');
  const resultDescription = document.getElementById('result-description');
  const traitsBars = document.getElementById('traits-bars');

  const goodMatchEmoji = document.getElementById('good-match-emoji');
  const goodMatchName = document.getElementById('good-match-name');
  const goodMatchMbti = document.getElementById('good-match-mbti');
  const goodMatchReason = document.getElementById('good-match-reason');

  const badMatchEmoji = document.getElementById('bad-match-emoji');
  const badMatchName = document.getElementById('bad-match-name');
  const badMatchMbti = document.getElementById('bad-match-mbti');
  const badMatchReason = document.getElementById('bad-match-reason');

  const shareBtn = document.getElementById('share-btn');
  const restartBtn = document.getElementById('restart-btn');
  const toastEl = document.getElementById('toast');

  // 애플리케이션 상태
  let currentIndex = 0;
  let userAnswers = [];
  let isTransitioning = false;
  let currentResult = null;
  let toastTimer = null;

  function switchScreen(target) {
    [startScreen, quizScreen, loadingScreen, resultScreen].forEach((screen) => {
      screen.classList.remove('active');
    });
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  function getFruitVisualHtml(mbti, fallbackEmoji) {
    return CUSTOM_FRUIT_SVG[mbti] || fallbackEmoji;
  }

  function renderQuestion(index) {
    const q = QUESTIONS[index];
    const total = QUESTIONS.length;
    const currentNumber = index + 1;

    progressCounter.textContent = `${currentNumber} / ${total}`;
    progressBar.setAttribute('aria-valuenow', String(currentNumber));
    progressFill.style.width = `${(currentNumber / total) * 100}%`;
    prevBtn.disabled = index === 0;

    questionBadge.textContent = `Q${q.id}`;
    questionText.textContent = q.question;

    optionsList.innerHTML = '';
    const selectedOptionIndex = userAnswers[index];

    q.options.forEach((opt, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      if (selectedOptionIndex === optIdx) {
        btn.classList.add('selected');
      }

      const keySpan = document.createElement('span');
      keySpan.className = 'option-key';
      keySpan.textContent = opt.key;

      const textSpan = document.createElement('span');
      textSpan.textContent = opt.text;

      btn.appendChild(keySpan);
      btn.appendChild(textSpan);

      btn.addEventListener('click', () => handleOptionSelect(optIdx, btn));
      optionsList.appendChild(btn);
    });
  }

  function animateQuestionChange(nextIndex, direction) {
    isTransitioning = true;
    const outClass = direction === 'next' ? 'fade-out-left' : 'fade-out-right';
    const prepareClass = direction === 'next' ? 'prepare-right' : 'prepare-left';

    questionStage.classList.add(outClass);

    setTimeout(() => {
      renderQuestion(nextIndex);
      questionStage.classList.remove(outClass);
      questionStage.classList.add(prepareClass);

      // 리플로우 강제 후 부드럽게 진입
      void questionStage.offsetWidth;
      questionStage.classList.remove(prepareClass);

      setTimeout(() => {
        isTransitioning = false;
      }, 260);
    }, 210);
  }

  function handleOptionSelect(optIdx, clickedBtn) {
    if (isTransitioning) return;

    userAnswers[currentIndex] = optIdx;
    Array.from(optionsList.children).forEach((btn) => btn.classList.remove('selected'));
    clickedBtn.classList.add('selected');

    if (currentIndex < QUESTIONS.length - 1) {
      currentIndex += 1;
      animateQuestionChange(currentIndex, 'next');
    } else {
      showLoadingAndResult();
    }
  }

  function calculateResult() {
    const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

    userAnswers.forEach((optIdx, qIdx) => {
      const selected = QUESTIONS[qIdx]?.options[optIdx];
      if (!selected) return;
      Object.entries(selected.weights).forEach(([trait, points]) => {
        scores[trait] += points;
      });
    });

    const pickAxis = (first, second, axisKey) => {
      if (scores[first] > scores[second]) return first;
      if (scores[second] > scores[first]) return second;
      return TIE_BREAKER[axisKey];
    };

    const mbti =
      pickAxis('E', 'I', 'EI') +
      pickAxis('S', 'N', 'SN') +
      pickAxis('T', 'F', 'TF') +
      pickAxis('J', 'P', 'JP');

    return { mbti, scores };
  }

  function renderTraitBars(scores, mbti) {
    const axes = [
      { left: 'E', right: 'I', leftName: '외향 E', rightName: '내향 I' },
      { left: 'S', right: 'N', leftName: '현실 S', rightName: '직관 N' },
      { left: 'T', right: 'F', leftName: '사고 T', rightName: '감정 F' },
      { left: 'J', right: 'P', leftName: '계획 J', rightName: '즉흥 P' }
    ];

    traitsBars.innerHTML = '';

    axes.forEach((axis, idx) => {
      const leftScore = scores[axis.left];
      const rightScore = scores[axis.right];
      const total = leftScore + rightScore;
      const winner = mbti[idx];
      const leftPercent = total === 0 ? 50 : Math.round((leftScore / total) * 100);

      const row = document.createElement('div');
      row.className = 'trait-row';

      const leftEl = document.createElement('span');
      leftEl.className = `trait-label-left ${winner === axis.left ? 'trait-label-active' : ''}`;
      leftEl.textContent = axis.leftName;

      const meterEl = document.createElement('div');
      meterEl.className = 'trait-meter';

      const fillEl = document.createElement('div');
      fillEl.className = 'trait-meter-fill';
      fillEl.style.width = `${leftPercent}%`;
      if (winner === axis.right) {
        fillEl.style.marginLeft = 'auto';
        fillEl.style.width = `${100 - leftPercent}%`;
      }

      meterEl.appendChild(fillEl);

      const rightEl = document.createElement('span');
      rightEl.className = `trait-label-right ${winner === axis.right ? 'trait-label-active' : ''}`;
      rightEl.textContent = axis.rightName;

      row.appendChild(leftEl);
      row.appendChild(meterEl);
      row.appendChild(rightEl);
      traitsBars.appendChild(row);
    });
  }

  function renderResultScreen(mbti, scores) {
    const data = FRUIT_RESULTS[mbti];
    currentResult = data;

    resultScreen.style.setProperty('--result-accent', data.accent);
    resultScreen.style.setProperty('--result-soft', data.soft);

    resultTypePill.textContent = `${data.mbti} · ${data.name}`;
    resultEmoji.innerHTML = getFruitVisualHtml(data.mbti, data.emoji);
    resultTitle.textContent = data.title;
    resultSummary.textContent = `"${data.summary}"`;
    resultDescription.textContent = data.description;

    renderTraitBars(scores, mbti);

    const goodData = FRUIT_RESULTS[data.goodMatch];
    goodMatchEmoji.innerHTML = getFruitVisualHtml(goodData.mbti, goodData.emoji);
    goodMatchName.textContent = goodData.name;
    goodMatchMbti.textContent = goodData.mbti;
    goodMatchReason.textContent = data.goodReason;

    const badData = FRUIT_RESULTS[data.badMatch];
    badMatchEmoji.innerHTML = getFruitVisualHtml(badData.mbti, badData.emoji);
    badMatchName.textContent = badData.name;
    badMatchMbti.textContent = badData.mbti;
    badMatchReason.textContent = data.badReason;
  }

  function showLoadingAndResult() {
    switchScreen(loadingScreen);
    const { mbti, scores } = calculateResult();

    setTimeout(() => {
      renderResultScreen(mbti, scores);
      switchScreen(resultScreen);
    }, 900);
  }

  async function copyResultToClipboard() {
    if (!currentResult) return;

    const goodData = FRUIT_RESULTS[currentResult.goodMatch];
    const shareText = [
      `[나와 닮은 과일은? 테스트 결과]`,
      `${currentResult.emoji} 나의 유형: ${currentResult.title} (${currentResult.mbti})`,
      `💬 한 줄 요약: ${currentResult.summary}`,
      `💛 찰떡궁합 과일: ${goodData.emoji} ${goodData.name} (${goodData.mbti})`,
      `나와 닮은 과일도 지금 확인해 보세요!`
    ].join('\n');

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = shareText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      showToast('결과가 클립보드에 복사되었어요!');
    } catch {
      showToast('복사에 실패했어요. 다시 시도해 주세요.');
    }
  }

  function startQuiz() {
    currentIndex = 0;
    userAnswers = [];
    isTransitioning = false;
    renderQuestion(0);
    switchScreen(quizScreen);
  }

  // 이벤트 리스너 등록
  startBtn.addEventListener('click', startQuiz);

  prevBtn.addEventListener('click', () => {
    if (isTransitioning || currentIndex === 0) return;
    currentIndex -= 1;
    animateQuestionChange(currentIndex, 'prev');
  });

  shareBtn.addEventListener('click', copyResultToClipboard);
  restartBtn.addEventListener('click', () => {
    currentResult = null;
    switchScreen(startScreen);
  });
})();
