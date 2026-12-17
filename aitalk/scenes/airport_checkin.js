/* Welcome English — AI talk scene (our own lines; American English). */
window.AITALK_SCENES=window.AITALK_SCENES||{};
window.AITALK_SCENES["airport_checkin"]={
 "id": "airport_checkin",
 "title_ko": "공항 출국 — 체크인 카운터",
 "title_en": "Airport — Check-in",
 "role_ko": "체크인 카운터 직원",
 "intro_ko": "단기 선교 출발 날, 인천공항 체크인 카운터입니다. 직원의 말을 먼저 소리로 듣고, 영어 순서대로 대답해 보세요.",
 "intro_ko_general": "해외여행 출발 날, 인천공항 체크인 카운터입니다. 직원의 말을 먼저 소리로 듣고, 영어 순서대로 대답해 보세요.",
 "turns": [
  {
   "id": "t1",
   "ai": {
    "en": "Hi there! Can I see your passport, please?",
    "ko": "안녕하세요! 여권 좀 보여 주시겠어요?",
    "cs": [
     [
      "Can I",
      "kə-nai",
      "두 단어가 한 덩어리로 이어짐"
     ]
    ]
   },
   "you": {
    "en": "Here you are.",
    "ko": "여기 있습니다.",
    "accept": [
     "here you are",
     "here it is",
     "here you go",
     "sure here you are",
     "sure here it is",
     "sure here you go",
     "yes here you are",
     "yes here it is"
    ],
    "keys": [
     [
      "here"
     ],
     [
      "you",
      "it"
     ],
     [
      "are",
      "is",
      "go"
     ]
    ],
    "slots": [
     "Here",
     "you / it",
     "are / is / go"
    ],
    "labels": [
     "여기",
     "당신/그것",
     "있다"
    ]
   },
   "ok": {
    "en": "Thank you.",
    "ko": "고맙습니다."
   }
  },
  {
   "id": "t2",
   "ai": {
    "en": "Where are you flying to today?",
    "ko": "오늘 어디로 가세요?",
    "cs": [
     [
      "Where are you",
      "wher-ər-yə",
      "are가 약해지고 you와 붙음"
     ]
    ]
   },
   "you": {
    "en": "I'm flying to Los Angeles.",
    "ko": "로스앤젤레스로 갑니다.",
    "accept": [
     "i am flying to los angeles",
     "i am going to los angeles",
     "to los angeles",
     "los angeles",
     "i am flying to la",
     "i am flying to l a"
    ],
    "keys": [
     [
      "i"
     ],
     [
      "flying",
      "going",
      "fly"
     ],
     [
      "to"
     ],
     [
      "los",
      "la",
      "l"
     ]
    ],
    "slots": [
     "I'm",
     "flying",
     "to",
     "Los Angeles"
    ],
    "labels": [
     "나는",
     "비행기로 가요",
     "~로",
     "로스앤젤레스"
    ],
    "freeLast": true
   },
   "ok": {
    "en": "Los Angeles, great.",
    "ko": "로스앤젤레스요, 좋습니다."
   }
  },
  {
   "id": "t3",
   "ai": {
    "en": "Are you checking any bags today?",
    "ko": "오늘 부치실 짐이 있으세요?",
    "cs": [
     [
      "checking any",
      "che-king-e-ny",
      "-ing 끝소리가 any에 이어짐"
     ]
    ]
   },
   "you": {
    "en": "Yes, I'm checking two bags.",
    "ko": "네, 가방 두 개 부칠게요.",
    "accept": [
     "yes i am checking two bags",
     "i am checking two bags",
     "yes two bags",
     "two bags",
     "yes i have two bags",
     "i have two bags",
     "yes i am checking one bag",
     "i am checking one bag",
     "yes one bag",
     "just one bag",
     "one bag",
     "no i do not have any bags",
     "no bags",
     "no i do not",
     "i do not have any bags",
     "no just carry on",
     "no only a carry on",
     "i have no bags",
     "i do not have bags",
     "no",
     "no thank you",
     "nope"
    ],
    "keys": [
     [
      "i"
     ],
     [
      "checking",
      "have"
     ],
     [
      "two",
      "one",
      "2",
      "1"
     ],
     [
      "bags",
      "bag"
     ]
    ],
    "slots": [
     "I'm",
     "checking",
     "two",
     "bags"
    ],
    "labels": [
     "나는",
     "부칠게요",
     "두 개",
     "가방"
    ],
    "branch": {
     "no": {
      "en": "Okay, no checked bags.",
      "ko": "네, 부치는 짐은 없으시군요.",
      "skip": "t4"
     },
     "one": {
      "en": "One bag. Okay.",
      "ko": "한 개요. 알겠습니다."
     },
     "two": {
      "en": "Two bags. Okay.",
      "ko": "두 개요. 알겠습니다."
     }
    }
   },
   "ok": {
    "en": "Okay.",
    "ko": "알겠습니다."
   }
  },
  {
   "id": "t4",
   "ai": {
    "en": "Please put your bags on the scale.",
    "ko": "짐을 저울 위에 올려 주세요.",
    "cs": [
     [
      "put your",
      "pu-chər",
      "t와 y가 만나 「ch」 소리"
     ],
     [
      "on the",
      "ah-nə",
      "the가 아주 약하게"
     ]
    ]
   },
   "you": {
    "en": "Sure. Here they are.",
    "ko": "네. 여기 있어요.",
    "accept": [
     "sure here they are",
     "here they are",
     "okay here they are",
     "sure",
     "okay",
     "sure no problem",
     "okay here you are",
     "sure here you are"
    ],
    "keys": [
     [
      "here",
      "sure",
      "okay"
     ],
     [
      "they",
      "you"
     ],
     [
      "are"
     ]
    ],
    "slots": [
     "Here",
     "they",
     "are"
    ],
    "labels": [
     "여기",
     "그것들이",
     "있다"
    ],
    "loose": true
   },
   "ok": {
    "en": "Thank you.",
    "ko": "고맙습니다."
   }
  },
  {
   "id": "t5",
   "ai": {
    "en": "Would you like a window seat or an aisle seat?",
    "ko": "창가 자리로 드릴까요, 통로 자리로 드릴까요?",
    "cs": [
     [
      "Would you",
      "wu-jə",
      "d와 y가 만나 「j」 소리"
     ],
     [
      "an aisle",
      "ə-nail",
      "n이 aisle에 붙음"
     ]
    ]
   },
   "you": {
    "en": "A window seat, please.",
    "ko": "창가 자리로 주세요.",
    "accept": [
     "a window seat please",
     "window seat please",
     "window please",
     "a window seat",
     "window seat",
     "an aisle seat please",
     "aisle seat please",
     "aisle please",
     "an aisle seat",
     "aisle seat",
     "i would like a window seat",
     "i would like an aisle seat",
     "window",
     "aisle"
    ],
    "keys": [
     [
      "window",
      "aisle",
      "isle",
      "i will"
     ],
     [
      "seat"
     ],
     [
      "please"
     ]
    ],
    "slots": [
     "a window",
     "seat",
     "please"
    ],
    "labels": [
     "창가",
     "자리",
     "주세요"
    ],
    "loose": true,
    "branch": {
     "aisle": {
      "en": "An aisle seat, no problem.",
      "ko": "통로 자리요, 알겠습니다."
     },
     "isle": {
      "en": "An aisle seat, no problem.",
      "ko": "통로 자리요, 알겠습니다."
     },
     "window": {
      "en": "A window seat, no problem.",
      "ko": "창가 자리요, 알겠습니다."
     },
     "i will seat": {
      "en": "An aisle seat, no problem.",
      "ko": "통로 자리요, 알겠습니다."
     }
    }
   },
   "ok": {
    "en": "No problem.",
    "ko": "알겠습니다."
   }
  },
  {
   "id": "t6",
   "ai": {
    "en": "Here's your boarding pass. Your gate is twenty-five, and boarding starts at nine thirty. Do you have any questions?",
    "ko": "탑승권 여기 있습니다. 탑승구는 25번이고, 탑승은 9시 30분에 시작합니다. 궁금한 점 있으세요?",
    "cs": [
     [
      "Here's your",
      "hir-zyər",
      "s가 your에 붙음"
     ],
     [
      "starts at",
      "star-tsət",
      "ts가 at에 이어짐"
     ]
    ]
   },
   "you": {
    "en": "No, thank you. Have a nice day!",
    "ko": "아니요, 고맙습니다. 좋은 하루 보내세요!",
    "accept": [
     "no thank you have a nice day",
     "no thank you",
     "thank you have a nice day",
     "thank you so much",
     "thank you",
     "no thanks",
     "thanks have a nice day",
     "have a nice day",
     "thank you very much"
    ],
    "keys": [
     [
      "thank",
      "thanks"
     ],
     [
      "you",
      "have"
     ],
     [
      "nice",
      "day",
      "so",
      "much"
     ]
    ],
    "slots": [
     "Thank you",
     "have a",
     "nice day"
    ],
    "labels": [
     "고맙습니다",
     "보내세요",
     "좋은 하루"
    ],
    "loose": true
   },
   "ok": {
    "en": "You too! Have a safe trip!",
    "ko": "고객님도요! 안전한 여행 되세요!"
   }
  }
 ],
 "lines": {
  "retry": {
   "en": "Sorry, could you say that again?",
   "ko": "죄송하지만, 다시 말씀해 주시겠어요?"
  },
  "order": {
   "en": "Oh, you mean:",
   "ko": "아, 이런 뜻이죠:"
  },
  "reprompt": {
   "en": "Take your time.",
   "ko": "천천히 하셔도 돼요."
  },
  "move": {
   "en": "That's okay. Let's keep going.",
   "ko": "괜찮아요. 계속할게요."
  },
  "done": {
   "en": "You did a great job today!",
   "ko": "오늘 정말 잘하셨어요!"
  }
 }
};
