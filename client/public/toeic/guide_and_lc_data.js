// TOEIC 620+ Part 1~7 Study Guide & Part 2/3/4 LC Practice Data
window.TOEIC_GUIDE_DATA = {
  strategy: {
    targetScore: "620+ (LC 350+ / RC 270+)",
    lcTip: "Part 1·2에서 기본 점수를 확실히 챙기고, Part 3·4는 음원 전 질문·보기 3초 선독이 핵심입니다.",
    rcTip: "Part 5(10~12분) + Part 6(8분)을 20분 내에 끝내고 Part 7에 최소 55분을 확보하세요."
  },
  parts: [
    {
      id: "part1",
      badge: "LC · 6문항",
      title: "Part 1: 사진 묘사",
      goal: "목표 정답: 5~6개",
      timeTip: "음원 집중 (예제 시간 동안 다음 사진 미리 보기)",
      rules: [
        "**진행 vs 완료 상태 구별**: `is being + p.p.`(지금 ~되는 중)은 사람이 동작 중일 때만 정답, `has been + p.p.`(~되어 있다)는 결과 상태일 때 정답입니다.",
        "**사물 사진 함정**: 사람이 없는 풍경/실내 사진에서 `people`, `someone`, `being`이 들리면 대부분 오답입니다.",
        "**빈출 동작 동사**: `inspect`(점검하다), `arrange`(정리하다), `stack`(쌓다), `reach for`(손을 뻗다), `lean against`(기대다)."
      ],
      phrases: [
        { en: "Some chairs are arranged around a table.", ko: "의자들이 테이블 주위에 배치되어 있다." },
        { en: "A man is reaching for a folder.", ko: "남자가 폴더를 향해 손을 뻗고 있다." },
        { en: "Merchandise is displayed on shelves.", ko: "상품들이 선반에 진열되어 있다." }
      ],
      miniCheck: {
        prompt: "사람이 전혀 없는 빈 회의실 사진에서 정답이 될 수 있는 문장은?",
        options: [
          "(A) Chairs are being moved into the room.",
          "(B) Documents have been placed on the desk.",
          "(C) A presenter is adjusting the microphone."
        ],
        answerIdx: 1,
        explanation: "사람이 없는 사진에서는 진행 수동(`being moved`)이나 사람 주어(`A presenter`)가 오답이며, 놓여 있는 상태를 나타내는 `(B) have been placed`가 정답입니다."
      }
    },
    {
      id: "part2",
      badge: "LC · 25문항",
      title: "Part 2: 질의응답",
      goal: "목표 정답: 18~21개",
      timeTip: "질문 첫 단어(의문사) 1초 집중 + 소거법",
      rules: [
        "**의문사 매칭**: `Who`(사람/직책/부서), `Where`(장소/위치), `When`(시간/시점), `Why`(이유/`Because`/`To V`), `How`(방법/수단/기간)에 맞는 답을 먼저 찾습니다.",
        "**우회 답변(620+ 필수)**: `I'm not sure.`, `Ask Mr. Kim.`, `It hasn't been decided yet.` 같은 회피성 답변은 정답률이 매우 높습니다.",
        "**유사 발음/동일 단어 함정**: 질문에 나온 단어와 발음이 비슷하거나 같은 단어가 보기에 그대로 반복되면 오답일 확률이 높습니다."
      ],
      phrases: [
        { en: "Who is in charge of the training session?", ko: "누가 교육 세션을 담당하나요?" },
        { en: "It hasn't been decided yet.", ko: "아직 결정되지 않았습니다." },
        { en: "Why don't we reschedule for Friday?", ko: "금요일로 일정을 다시 잡는 게 어때요?" }
      ],
      miniCheck: {
        prompt: "Q: When will the renovation be completed? 에 대한 가장 자연스러운 우회 답변은?",
        options: [
          "(A) On the second floor.",
          "(B) Ask the facility manager.",
          "(C) Yes, it was completely renovated."
        ],
        answerIdx: 1,
        explanation: "`When` 의문문에 Yes/No(`C`)나 장소(`A`)는 오답입니다. 담당자에게 물어보라는 `(B) Ask the facility manager.`가 정답입니다."
      }
    },
    {
      id: "part3",
      badge: "LC · 39문항 (13세트)",
      title: "Part 3: 짧은 대화",
      goal: "목표 정답: 25~29개",
      timeTip: "이전 세트 문제 읽기 시간에 다음 세트 3문항 질문 선독",
      rules: [
        "**질문·보기 선독**: 음원이 시작되기 전에 3문항의 질문(특히 의문사/주어)을 먼저 읽어 무엇을 들어야 할지 정합니다.",
        "**초반부 단서**: 대화의 첫 2~3문장에 장소, 화자의 직업, 대화의 목적이 거의 다 나옵니다.",
        "**패러프레이징**: 음원의 `fix the printer`가 보기에서는 `repair office equipment`로 바뀌어 출제됩니다."
      ],
      phrases: [
        { en: "I'm calling to confirm our appointment.", ko: "약속을 확인하려고 전화했습니다." },
        { en: "Could you send me the updated invoice?", ko: "수정된 청구서를 보내주실 수 있나요?" },
        { en: "Let me check the inventory right away.", ko: "재고를 바로 확인해 볼게요." }
      ],
      miniCheck: {
        prompt: "Part 3에서 'What does the woman offer to do?' 유형의 정답 단서가 주로 나오는 표현은?",
        options: [
          "(A) Why did you call ~?",
          "(B) I can send you ~ / Let me ~",
          "(C) It was scheduled yesterday."
        ],
        answerIdx: 1,
        explanation: "`offer to do`(하겠다고 제안하다)는 주로 `I can ~`, `Let me ~`, `Would you like me to ~` 뒤에 이어집니다."
      }
    },
    {
      id: "part4",
      badge: "LC · 30문항 (10세트)",
      title: "Part 4: 설명문 / 담화",
      goal: "목표 정답: 19~22개",
      timeTip: "화자의 정체/목적 → 세부사항 → 마지막 요청 순서로 청취",
      rules: [
        "**유형 파악**: 음성 메시지(`Hi, this is ~ calling about...`), 공지(`Attention, shoppers...`), 회의 안내(`Welcome to...`) 등 첫 문장으로 상황을 잡습니다.",
        "**마지막 문장 집중**: 3번 문제(`What are listeners asked to do?`)는 담화 끝부분의 `Please ~`나 `Be sure to ~`에 정답이 있습니다.",
        "**시각 자료 연계**: 표/지도 문제에서는 표에 **적혀 있지 않은 나머지 정보**를 귀로 들어 연결합니다."
      ],
      phrases: [
        { en: "Thank you for calling customer support.", ko: "고객 지원센터에 전화해 주셔서 감사합니다." },
        { en: "Please be sure to bring your ID badge.", ko: "신분증을 반드시 지참해 주세요." },
        { en: "The event has been moved to Room 302.", ko: "행사가 302호로 변경되었습니다." }
      ],
      miniCheck: {
        prompt: "Part 4 마지막 문제 'What does the speaker ask the listeners to do?'의 핵심 단서 표현은?",
        options: [
          "(A) Once again, thank you for ~",
          "(B) Please visit our website to register.",
          "(C) Last year, our sales grew."
        ],
        answerIdx: 1,
        explanation: "청자에게 요청/지시하는 내용은 `Please ~`, `Don't forget to ~`, `Make sure to ~` 같은 명령문 형태로 등장합니다."
      }
    },
    {
      id: "part5",
      badge: "RC · 30문항",
      title: "Part 5: 단문 빈칸 채우기",
      goal: "목표 정답: 22~25개 · 권장 10~12분",
      timeTip: "1문제당 20초 컷 (문법 15초, 어휘 25초)",
      rules: [
        "**보기 먼저 확인**: 보기가 같은 어근의 품사 변형(`approve / approval / approved`)이면 해석 없이 문장 구조(자리)로 5초 만에 풉니다.",
        "**동사 자리 3단계**: ① 수일치(단/복수) → ② 태(뒤에 목적어 유무) → ③ 시제(시간 부사구 단서).",
        "**전치사 vs 접속사**: 빈칸 뒤에 명사(구)만 있으면 전치사(`during`, `despite`, `because of`), 주어+동사 절이 있으면 접속사(`while`, `although`, `because`)."
      ],
      phrases: [
        { en: "in compliance with safety regulations", ko: "안전 규정을 준수하여" },
        { en: "is scheduled to begin next Monday", ko: "다음 주 월요일 시작 예정이다" },
        { en: "prior to submitting the report", ko: "보고서를 제출하기 전에" }
      ],
      miniCheck: {
        prompt: "`------- the heavy rain, the outdoor event proceeded as planned.` 빈칸에 알맞은 것은?",
        options: [
          "(A) Although",
          "(B) Despite",
          "(C) Because"
        ],
        answerIdx: 1,
        explanation: "빈칸 뒤가 `the heavy rain`(명사구)이므로 전치사인 `(B) Despite`가 정답입니다. `Although`와 `Because`는 접속사입니다."
      }
    },
    {
      id: "part6",
      badge: "RC · 16문항 (4지문)",
      title: "Part 6: 장문 빈칸 채우기",
      goal: "목표 정답: 11~13개 · 권장 8분",
      timeTip: "지문당 2분 컷 (문장 삽입은 앞뒤 문맥 100% 활용)",
      rules: [
        "**Part 5 + 문맥**: 어휘/시제 문제는 빈칸이 속한 문장뿐 아니라 **앞뒤 문장**의 시제와 접속부사(`However`, `Therefore`, `In addition`)를 함께 봅니다.",
        "**문장 삽입 공략**: 빈칸 앞 문장의 핵심 명사를 받는 대명사(`this`, `these`, `they`, `it`)나 시제 흐름이 자연스럽게 이어지는 보기를 고릅니다."
      ],
      phrases: [
        { en: "However, the deadline has been extended.", ko: "하지만 마감 기한이 연장되었습니다." },
        { en: "In addition, all staff will receive training.", ko: "게다가 모든 직원이 교육을 받을 것입니다." }
      ],
      miniCheck: {
        prompt: "Part 6 문장 삽입 문제에서 가장 먼저 확인해야 할 단서는?",
        options: [
          "(A) 지문의 전체 글자 수",
          "(B) 빈칸 앞뒤 문장의 지시어(this/they)와 연결어",
          "(C) 작성자의 이메일 도메인"
        ],
        answerIdx: 1,
        explanation: "문장 삽입은 앞 문장의 명사를 가리키는 지시어나 논리적 연결어(`However`, `As a result`)가 가장 강력한 정답 단서입니다."
      }
    },
    {
      id: "part7",
      badge: "RC · 54문항",
      title: "Part 7: 독해 (단일·이중·삼중)",
      goal: "목표 정답: 32~38개 · 권장 55분",
      timeTip: "단일 지문 먼저 빠르게 처리 후 이중/삼중 지문 공략",
      rules: [
        "**질문 먼저 읽기**: 지문을 처음부터 끝까지 번역하지 말고, 질문의 키워드(날짜, 이름, 목적, NOT)를 확인한 뒤 지문에서 스캐닝합니다.",
        "**이메일/공지 정답 위치**: '목적(Why)'은 첫 2문장, '요청사항/다음 할 일'은 마지막 문단이나 `P.S.`에 자주 나옵니다.",
        "**이중·삼중 연계 문제**: 첫 번째 지문의 조건(예: 주문 금액/날짜)을 두 번째 지문의 표/규정과 반드시 교차 확인합니다."
      ],
      phrases: [
        { en: "Please refer to the attached schedule.", ko: "첨부된 일정을 참고해 주세요." },
        { en: "For further inquiries, contact the office.", ko: "추가 문의는 사무실로 연락하세요." }
      ],
      miniCheck: {
        prompt: "Part 7 이메일 지문에서 'What is the purpose of the email?'의 정답이 가장 많이 위치하는 곳은?",
        options: [
          "(A) 이메일 첫 문단(도입부 1~2문장)",
          "(B) 발신자 서명란",
          "(C) 참조(Cc) 목록"
        ],
        answerIdx: 0,
        explanation: "비즈니스 이메일은 두괄식이므로 이메일을 쓴 목적은 거의 항상 첫 1~2문장(`I am writing to ~`)에 나옵니다."
      }
    }
  ]
};

window.TOEIC_LC_DATA = {
  part2: [
    {
      id: "p2_01",
      trapType: "Who 의문문 · 직책 답변",
      question: "Who is organizing the annual sales conference this year?",
      options: {
        A: "Ms. Rivera from the marketing department.",
        B: "Yes, it was held in October.",
        C: "In the main auditorium."
      },
      answer: "A",
      koreanQ: "올해 연례 영업 콘퍼런스를 누가 준비하고 있나요?",
      koreanOpts: {
        A: "마케팅 부서의 리베라 씨입니다.",
        B: "네, 10월에 열렸습니다.",
        C: "대강당에서요."
      },
      explanation: "`Who`로 시작하는 질문에는 사람 이름, 직책, 부서로 답해야 합니다. Yes/No(`B`)와 장소(`C`)는 오답입니다."
    },
    {
      id: "p2_02",
      trapType: "Where 의문문 · 우회/장소",
      question: "Where should I place the newly delivered printer paper?",
      options: {
        A: "About five hundred sheets.",
        B: "On the bottom shelf in the supply closet.",
        C: "It was delivered this morning."
      },
      answer: "B",
      koreanQ: "새로 배달된 프린터 용지를 어디에 두어야 하나요?",
      koreanOpts: {
        A: "약 500장 정도요.",
        B: "비품실 맨 아래 선반에 두세요.",
        C: "오늘 아침에 배달되었습니다."
      },
      explanation: "`Where` 질문에 정확한 위치(`On the bottom shelf in the supply closet`)로 답한 (B)가 정답입니다. (`delivered` 반복 함정인 C 주의)"
    },
    {
      id: "p2_03",
      trapType: "When 의문문 · 시점",
      question: "When will the revised employee handbook be distributed?",
      options: {
        A: "By the end of this week.",
        B: "To all full-time staff.",
        C: "I read it twice already."
      },
      answer: "A",
      koreanQ: "개정된 직원 안내서는 언제 배포되나요?",
      koreanOpts: {
        A: "이번 주 말까지요.",
        B: "모든 정규직 직원에게요.",
        C: "이미 두 번 읽었어요."
      },
      explanation: "`When` 질문에 미래 시점 기한인 `(A) By the end of this week.`가 정답입니다."
    },
    {
      id: "p2_04",
      trapType: "Why 의문문 · 목적(To V)",
      question: "Why did Mr. Kim leave the office early today?",
      options: {
        A: "At around three o'clock.",
        B: "To meet a client downtown.",
        C: "No, he is still at his desk."
      },
      answer: "B",
      koreanQ: "김 선생님이 오늘 왜 일찍 퇴근하셨나요?",
      koreanOpts: {
        A: "3시쯤에요.",
        B: "시내에서 고객을 만나기 위해서요.",
        C: "아니요, 아직 자리에 계세요."
      },
      explanation: "`Why` 질문에는 `Because ~`뿐만 아니라 목적을 나타내는 `To + 동사원형` 답변이 매우 자주 정답이 됩니다."
    },
    {
      id: "p2_05",
      trapType: "How 의문문 · 수단/방법",
      question: "How can I update my direct deposit banking information?",
      options: {
        A: "Through the online HR portal.",
        B: "Next to the accounting office.",
        C: "Yes, every two weeks."
      },
      answer: "A",
      koreanQ: "급여 계좌 정보를 어떻게 변경할 수 있나요?",
      koreanOpts: {
        A: "온라인 인사 포털을 통해서요.",
        B: "회계팀 사무실 옆에요.",
        C: "네, 2주마다요."
      },
      explanation: "`How`(어떻게) 질문에는 방법/수단(`Through ~`, `By ~`)을 나타내는 `(A)`가 정답입니다."
    },
    {
      id: "p2_06",
      trapType: "우회 답변 · 모름/확인 필요",
      question: "Has the budget proposal for next quarter been approved yet?",
      options: {
        A: "Let me check with the finance director.",
        B: "In the conference room.",
        C: "Yes, she proposed a new logo."
      },
      answer: "A",
      koreanQ: "다음 분기 예산안이 이미 승인되었나요?",
      koreanOpts: {
        A: "재무 이사님께 확인해 볼게요.",
        B: "회의실에서요.",
        C: "네, 그녀가 새 로고를 제안했어요."
      },
      explanation: "Yes/No 질문에서도 바로 Yes/No로 답하지 않고 확인해 보겠다는 우회 답변 `(A)`가 토익 Part 2의 대표 정답 패턴입니다."
    },
    {
      id: "p2_07",
      trapType: "선택 의문문 (A or B)",
      question: "Would you prefer to meet on Tuesday morning or Wednesday afternoon?",
      options: {
        A: "Either day works for me.",
        B: "Yes, in the morning.",
        C: "The meeting lasted an hour."
      },
      answer: "A",
      koreanQ: "화요일 오전과 수요일 오후 중 언제가 더 좋으신가요?",
      koreanOpts: {
        A: "어느 날이든 괜찮습니다.",
        B: "네, 오전에요.",
        C: "회의는 1시간 동안 진행됐어요."
      },
      explanation: "`A or B` 선택 의문문에는 Yes/No로 답할 수 없습니다. 둘 다 괜찮다는 `(A) Either day works for me.`가 정답입니다."
    },
    {
      id: "p2_08",
      trapType: "평서문 · 문제 제기",
      question: "The air conditioner in the lobby doesn't seem to be working properly.",
      options: {
        A: "I'll submit a maintenance request right away.",
        B: "Yes, I work in the lobby.",
        C: "It was a very warm welcome."
      },
      answer: "A",
      koreanQ: "로비 에어컨이 제대로 작동하지 않는 것 같아요.",
      koreanOpts: {
        A: "바로 시설 수리 요청을 넣을게요.",
        B: "네, 저는 로비에서 일해요.",
        C: "정말 따뜻한 환영이었어요."
      },
      explanation: "문제점을 언급하는 평서문에는 해결책이나 후속 조치를 제안하는 `(A)`가 자연스러운 정답입니다. (`work` 유사/동일 단어 함정 B 주의)"
    },
    {
      id: "p2_09",
      trapType: "제안 의문문 (Why don't we)",
      question: "Why don't we invite the graphic designer to tomorrow's briefing?",
      options: {
        A: "That's a great idea.",
        B: "Because the graphics are clear.",
        C: "Yesterday afternoon."
      },
      answer: "A",
      koreanQ: "내일 브리핑에 그래픽 디자이너도 초대하는 게 어때요?",
      koreanOpts: {
        A: "좋은 생각이에요.",
        B: "그래픽이 선명하기 때문이에요.",
        C: "어제 오후에요."
      },
      explanation: "`Why don't we ~?`는 이유가 아니라 **제안**이므로 `Because ~`(B)는 함정입니다. 수락/거절 표현인 `(A)`가 정답입니다."
    },
    {
      id: "p2_10",
      trapType: "간접 의문문",
      question: "Do you know if the shuttle bus to the airport runs on Sundays?",
      options: {
        A: "Every thirty minutes, even on weekends.",
        B: "No, I didn't take the train.",
        C: "At Gate 4."
      },
      answer: "A",
      koreanQ: "공항행 셔틀버스가 일요일에도 운행하는지 아시나요?",
      koreanOpts: {
        A: "주말에도 30분마다 운행합니다.",
        B: "아니요, 기차를 타지 않았어요.",
        C: "4번 게이트에서요."
      },
      explanation: "`Do you know if ~?` 질문에 운행 간격과 주말 운행 여부를 함께 알려주는 `(A)`가 가장 적절합니다."
    }
  ],
  part3: [
    {
      id: "p3_01",
      title: "Part 3 Set 1 · 사무실 이전 및 가구 배송",
      topic: "물류 · 오피스 운영",
      dialogue: [
        { speaker: "W", text: "Hi, Mark. Did the new desks for the third-floor expansion arrive this morning?", ko: "안녕하세요, 마크. 오늘 아침에 3층 확장 공간용 새 책상들이 도착했나요?" },
        { speaker: "M", text: "Actually, the delivery truck was delayed due to road construction. The supplier called and said they'll be here by two o'clock.", ko: "실은 도로 공사 때문에 배송 트럭이 지연됐어요. 업체에서 전화가 와서 2시까지는 도착할 거라고 하더군요." },
        { speaker: "W", text: "Oh, I see. Our IT team is scheduled to set up the computers at three, so that still gives us enough time.", ko: "아, 그렇군요. IT 팀이 3시에 컴퓨터를 설치하기로 되어 있어서 시간은 충분하겠네요." },
        { speaker: "M", text: "Right. I'll stay near the loading dock to sign for the shipment as soon as it arrives.", ko: "맞아요. 도착하자마자 물품 수령 서명을 하려고 하역장 근처에 대기하고 있을게요." }
      ],
      questions: [
        {
          num: 1,
          prompt: "Why was the delivery delayed?",
          options: {
            A: "An item was out of stock.",
            B: "There was road construction.",
            C: "The wrong address was listed.",
            D: "The supplier closed early."
          },
          answer: "B",
          explanation: "남자가 `delayed due to road construction`(도로 공사 때문에 지연됨)이라고 직접 언급했습니다."
        },
        {
          num: 2,
          prompt: "What is scheduled to happen at 3:00 P.M.?",
          options: {
            A: "A staff orientation",
            B: "Computer installation",
            C: "A building inspection",
            D: "A client meeting"
          },
          answer: "B",
          explanation: "여자가 `Our IT team is scheduled to set up the computers at three`라고 말했으며, `set up the computers`가 `(B) Computer installation`으로 패러프레이징되었습니다."
        },
        {
          num: 3,
          prompt: "What will the man do next?",
          options: {
            A: "Call the IT department",
            B: "Wait near the loading dock",
            C: "Reschedule the installation",
            D: "Order additional chairs"
          },
          answer: "B",
          explanation: "마지막 대사에서 남자가 `I'll stay near the loading dock to sign for the shipment`라고 말했습니다."
        }
      ]
    },
    {
      id: "p3_02",
      title: "Part 3 Set 2 · 고객 청구서 오류 문의",
      topic: "고객 응대 · 회계",
      dialogue: [
        { speaker: "M", text: "Good afternoon, Harbor Design Studio. How may I help you?", ko: "안녕하세요, 하버 디자인 스튜디오입니다. 무엇을 도와드릴까요?" },
        { speaker: "W", text: "Hello. I'm calling about invoice number 4082. We were charged twice for the brochure printing service.", ko: "안녕하세요. 청구서 번호 4082번 때문에 전화했어요. 브로셔 인쇄 서비스 요금이 두 번 청구되었더라고요." },
        { speaker: "M", text: "I'm very sorry about that. Let me pull up your account right now. Yes, I see the duplicate charge from Tuesday.", ko: "정말 죄송합니다. 지금 바로 계정을 조회해 볼게요. 네, 화요일 자 중복 청구가 확인되네요." },
        { speaker: "W", text: "Could you refund the extra amount to our corporate card?", ko: "초과 결제된 금액을 법인 카드로 환불해 주실 수 있나요?" },
        { speaker: "M", text: "Certainly. I'll process the refund today, and I'll also email you a corrected receipt for your records.", ko: "물론이죠. 오늘 환불 처리해 드리고, 보관용으로 수정된 영수증도 이메일로 보내드리겠습니다." }
      ],
      questions: [
        {
          num: 1,
          prompt: "Why is the woman calling?",
          options: {
            A: "To place a new printing order",
            B: "To report a billing error",
            C: "To update her mailing address",
            D: "To cancel a subscription"
          },
          answer: "B",
          explanation: "여자가 `We were charged twice`(두 번 청구되었다)라고 말했으므로 `(B) To report a billing error`(청구 오류 신고)가 정답입니다."
        },
        {
          num: 2,
          prompt: "What does the woman ask the man to do?",
          options: {
            A: "Issue a refund to a card",
            B: "Send a product sample",
            C: "Extend a payment deadline",
            D: "Discount a future order"
          },
          answer: "A",
          explanation: "여자가 `Could you refund the extra amount to our corporate card?`라고 요청했습니다."
        },
        {
          num: 3,
          prompt: "What does the man offer to send by email?",
          options: {
            A: "A catalog",
            B: "A revised receipt",
            C: "A contract",
            D: "A coupon"
          },
          answer: "B",
          explanation: "마지막 대사에서 남자가 `email you a corrected receipt`라고 말했으며 `corrected`가 `(B) revised`로 바뀌어 출제되었습니다."
        }
      ]
    }
  ],
  part4: [
    {
      id: "p4_01",
      title: "Part 4 Set 1 · 사내 보안 시스템 점검 공지",
      topic: "사내 공지 · 시설",
      speaker: "W",
      script: [
        { text: "Attention, all employees. This is an announcement from the building security office.", ko: "직원 여러분께 알려드립니다. 건물 보안실의 안내 말씀입니다." },
        { text: "This Saturday from 9:00 A.M. to noon, technicians will upgrade our electronic badge readers at all main entrances.", ko: "이번 토요일 오전 9시부터 정오까지 기술자들이 모든 주 출입구의 전자 출입증 리더기를 업그레이드할 예정입니다." },
        { text: "During this three-hour window, the main lobby doors will remain locked, so anyone working over the weekend must use the east parking entrance.", ko: "이 3시간 동안 중앙 로비 출입문은 잠겨 있으므로, 주말에 근무하시는 분은 동쪽 주차장 출입구를 이용해 주시기 바랍니다." },
        { text: "If you have not yet picked up your new photo ID badge, please visit Room 105 before Friday at five o'clock.", ko: "아직 새 사진 ID 출입증을 수령하지 않으신 분은 금요일 오후 5시 전까지 105호로 방문해 주세요." }
      ],
      questions: [
        {
          num: 1,
          prompt: "What is the purpose of the announcement?",
          options: {
            A: "To introduce new security staff",
            B: "To notify employees of a system upgrade",
            C: "To announce holiday office hours",
            D: "To promote a parking discount"
          },
          answer: "B",
          explanation: "토요일 오전에 전자 출입증 리더기를 업그레이드(`upgrade our electronic badge readers`)한다는 공지이므로 `(B)`가 정답입니다."
        },
        {
          num: 2,
          prompt: "How can weekend workers enter the building during the maintenance?",
          options: {
            A: "Through the main lobby doors",
            B: "By calling a security guard",
            C: "Through the east parking entrance",
            D: "Using a temporary paper pass"
          },
          answer: "C",
          explanation: "`anyone working over the weekend must use the east parking entrance`라고 안내했습니다."
        },
        {
          num: 3,
          prompt: "What are listeners asked to do before Friday at 5:00 P.M.?",
          options: {
            A: "Move their vehicles",
            B: "Collect their new ID badges",
            C: "Submit a weekend work form",
            D: "Lock their office cabinets"
          },
          answer: "B",
          explanation: "마지막 문장에서 `If you have not yet picked up your new photo ID badge, please visit Room 105 before Friday at five o'clock.`라고 요청했습니다."
        }
      ]
    },
    {
      id: "p4_02",
      title: "Part 4 Set 2 · 세미나 참가 확인 음성 메시지",
      topic: "음성 메시지 · 이벤트",
      speaker: "M",
      script: [
        { text: "Hello, Ms. Sato. This is David from the Metro Business Association calling about the digital marketing workshop next Thursday.", ko: "안녕하세요, 사토 씨. 메트로 비즈니스 협회의 데이비드입니다. 다음 주 목요일 디지털 마케팅 워크숍 관련으로 연락드렸습니다." },
        { text: "Because we received a large number of registrations, we have moved the workshop from the Elm Room to the Grand Ballroom at the Riverside Hotel.", ko: "신청자가 매우 많아 워크숍 장소를 엘름 룸에서 리버사이드 호텔 그랜드 볼룸으로 변경했습니다." },
        { text: "A complimentary lunch will be provided at 12:30, and all participants will receive a printed workbook upon arrival.", ko: "12시 30분에 무료 점심이 제공되며, 모든 참가자는 도착 시 인쇄된 워크북을 받으실 수 있습니다." },
        { text: "Please reply to our confirmation email if you have any dietary restrictions.", ko: "식이 제한 사항이 있으시면 확인 이메일에 회신해 주시기 바랍니다." }
      ],
      questions: [
        {
          num: 1,
          prompt: "Why was the workshop relocated?",
          options: {
            A: "The original room is being renovated.",
            B: "More people registered than expected.",
            C: "The speaker requested better equipment.",
            D: "A hotel offered a lower rate."
          },
          answer: "B",
          explanation: "`Because we received a large number of registrations`가 `(B) More people registered than expected`로 패러프레이징되었습니다."
        },
        {
          num: 2,
          prompt: "What will participants receive when they arrive?",
          options: {
            A: "A printed workbook",
            B: "A parking voucher",
            C: "A gift card",
            D: "A name tag"
          },
          answer: "A",
          explanation: "`all participants will receive a printed workbook upon arrival`이라고 직접 언급되었습니다."
        },
        {
          num: 3,
          prompt: "Why should the listener reply to the confirmation email?",
          options: {
            A: "To request a seat change",
            B: "To confirm attendance time",
            C: "To report dietary needs",
            D: "To download presentation slides"
          },
          answer: "C",
          explanation: "마지막 문장에서 `if you have any dietary restrictions`(식이 제한 사항이 있다면) 이메일에 회신해 달라고 했습니다."
        }
      ]
    }
  ]
};
