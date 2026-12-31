export type ActivityPhoto = {
  id: string
  title: string
  caption: string
  period: string
  src: string
}

export type ActivityCategory = {
  id: string
  label: string
  eyebrow: string
  title: string
  description: string
  photos: ActivityPhoto[]
}

type PhotoRow = [
  file: string,
  title: string,
  period?: string,
]

function photos(
  folder: string,
  rows: PhotoRow[],
): ActivityPhoto[] {
  return rows.map(([file, title, period]) => ({
    id: `${folder}/${file}`,
    title,
    caption: title,
    period: period ?? "2026 활동 기록",
    src: encodeURI(`/images/activities/${folder}/${file}`),
  }))
}

export const activityGallery: ActivityCategory[] = [
  {
    id: "first-team",
    label: "1군 프로팀",
    eyebrow: "PUBG PC FIRST TEAM",
    title: "프로팀의 경험을 교육 가까이",
    description:
      "Vex E-Sports는 PUBG PC 1군 프로팀을 운영합니다. 리그 무대에서 쌓은 경험과 현역 지도진의 시선을 아카데미 교육으로 연결하고, 발로란트를 비롯한 종목 확장도 이어가고 있습니다.",
    photos: photos("1군 프로 활동", [
      [
        "KakaoTalk_20261231_101704124.jpg",
        "PUBG PC 1군 하반기 로스터",
        "2026 하반기",
      ],
      [
        "KakaoTalk_20261231_102201537.png",
        "프로리그 경기 현장",
        "2026 하반기",
      ],
      [
        "KakaoTalk_20261231_102214830.png",
        "경기장에 함께 선 선수단",
      ],
      [
        "KakaoTalk_20261231_102600569.png",
        "ROY 선수 경기 하이라이트",
        "2026 하반기",
      ],
      [
        "KakaoTalk_20261231_104229410.png",
        "선수별 경기 기록",
        "2026 하반기",
      ],
      [
        "KakaoTalk_20261231_104804532.png",
        "하반기 팀 경기 지표",
        "2026 하반기",
      ],
      [
        "KakaoTalk_20261231_101534646.jpg",
        "PUBG PC 1군 상반기 로스터",
        "2026 상반기",
      ],
      [
        "KakaoTalk_20261231_102324828.png",
        "리그 중계에 소개된 선수단",
        "2026 상반기",
      ],
      [
        "KakaoTalk_20261231_102349564.png",
        "경기에 집중하는 순간",
        "2026 상반기",
      ],
      [
        "KakaoTalk_20261231_104520653.png",
        "공식 경기 현장의 선수단",
        "2026 상반기",
      ],
      [
        "KakaoTalk_20261231_101531336.png",
        "Nyeong 선수 경기 하이라이트",
        "2026 상반기",
      ],
      [
        "KakaoTalk_20261231_102501847.png",
        "팀으로 만든 경기",
        "2026 상반기",
      ],
      [
        "KakaoTalk_20261231_104211064.png",
        "상반기 팀 경기 지표",
        "2026 상반기",
      ],
      [
        "KakaoTalk_20261231_104752974.png",
        "선수별 경기 하이라이트",
        "2026 상반기",
      ],
      [
        "KakaoTalk_20261231_102616725.png",
        "주간 경기 돌아보기",
      ],
      [
        "KakaoTalk_20261231_104922171.png",
        "현장에서 함께한 응원",
      ],
      [
        "KakaoTalk_20261231_101522944.jpg",
        "선수단과 함께한 자리",
      ],
      [
        "KakaoTalk_20261231_101524106.jpg",
        "프로팀을 향한 응원",
      ],
    ]).concat(
      photos("프로리그 성적", [
        [
          "KakaoTalk_20261231_101536665.jpg",
          "프로리그 매치 결과",
        ],
        [
          "KakaoTalk_20261231_101538584.png",
          "주간 리그 기록",
        ],
        [
          "KakaoTalk_20261231_101539377.jpg",
          "주간 스테이지 결과",
        ],
        [
          "KakaoTalk_20261231_104213704.png",
          "파이널 경기 결과",
        ],
        [
          "KakaoTalk_20261231_104215480.png",
          "시즌 누적 포인트",
        ],
        [
          "KakaoTalk_20261231_104550625.png",
          "파이널 매치 기록",
        ],
        [
          "KakaoTalk_20261231_104832481.png",
          "주간 매치 기록",
        ],
        [
          "KakaoTalk_20261231_104900005.png",
          "주간 파이널 누적 결과",
        ],
        [
          "KakaoTalk_20261231_104938826.png",
          "파이널 누적 기록",
        ],
        [
          "KakaoTalk_20261231_104956735.png",
          "파이널 첫 경기 기록",
        ],
        [
          "KakaoTalk_20261231_105017665.png",
          "주간 리더보드",
        ],
      ]),
    ),
  },

  {
    id: "academy-team",
    label: "2군과 아카데미",
    eyebrow: "NEXT STEP WITH VEX",
    title: "배운 플레이를 실전 경험으로",
    description:
      "기본기를 다지는 교육에서 팀으로 호흡을 맞추는 경험까지. 2군과 아카데미의 활동을 통해 다음 목표를 준비합니다. 프로팀 테스트나 대회 참여는 개인 역량과 운영 일정에 따라 상담 후 안내합니다.",
    photos: photos("2군&아카데미", [
      [
        "KakaoTalk_20261231_101514762.jpg",
        "아카데미 선수들의 경기 준비",
      ],
      [
        "KakaoTalk_20261231_101516396.jpg",
        "팀으로 호흡을 맞추는 시간",
      ],
      [
        "KakaoTalk_20261231_101518906.jpg",
        "오프라인 대회 현장",
      ],
      [
        "KakaoTalk_20261231_102833620.png",
        "대회 결과 돌아보기",
      ],
    ]),
  },

  {
    id: "training-room",
    label: "구단 연습실",
    eyebrow: "TRAINING ENVIRONMENT",
    title: "함께 훈련하고 플레이를 나누는 공간",
    description:
      "개인 연습과 팀 소통이 이어지는 구단 연습 공간입니다. 온라인 수강과 오프라인 시설 이용은 별개이며, 이용 가능 여부는 수강 상담에서 확인해주세요.",
    photos: photos("구단 연습실", [
      [
        "KakaoTalk_20261231_103022698.jpg",
        "구단 연습실 전경",
      ],
      [
        "KakaoTalk_20261231_101742667.png",
        "일상 속 훈련 공간",
      ],
    ]).concat(
      photos("1군 프로 활동", [
        [
          "KakaoTalk_20261231_101807470.png",
          "프로 선수단의 훈련",
          "2026 하반기",
        ],
      ]),
    ),
  },

  {
    id: "creator",
    label: "스트리머 연계",
    eyebrow: "PLAY TOGETHER",
    title: "경기 밖에서도 이어지는 만남",
    description:
      "파트너 스트리머와 프로 선수들이 콘텐츠로 만납니다. 합동 방송과 코칭 콘텐츠를 통해 벡스의 플레이와 이야기를 더 가까이 전합니다.",
    photos: photos("스트리머 연계", [
      [
        "KakaoTalk_20261231_101543076.jpg",
        "프로 선수단과 함께한 콘텐츠",
      ],
      [
        "KakaoTalk_20261231_104216388.png",
        "밍진느와 함께한 콘텐츠",
      ],
      [
        "KakaoTalk_20261231_104217846.png",
        "선수와 함께하는 원데이 콘텐츠",
      ],
      [
        "KakaoTalk_20261231_104240681.png",
        "프로게이머 초대석",
      ],
    ]),
  },
]
