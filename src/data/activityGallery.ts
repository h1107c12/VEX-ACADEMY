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

type PhotoRow = [file: string, title: string, period?: string]

function photos(folder: string, rows: PhotoRow[]): ActivityPhoto[] {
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
      "PUBG PC 프로 무대에서 도전을 이어가는 Vex E-Sports.\n\n선수들이 현장에서 쌓아가는 경험을 아카데미의 배움으로 연결하며, 발로란트를 비롯한 새로운 종목으로도 이야기를 넓혀가고 있습니다.\n\n경기장 안팎에서 이어질 벡스의 다음 도전을 함께 응원해주세요.",
    photos: photos("1군 프로 활동", [
      // 상반기: 흰색 유니폼
      ["KakaoTalk_20261231_101534646.jpg", "PUBG PC 1군 상반기 로스터", "2026 상반기"],
      ["KakaoTalk_20261231_102324828.png", "리그 중계에 소개된 선수단", "2026 상반기"],
      ["KakaoTalk_20261231_102349564.png", "경기에 집중하는 순간", "2026 상반기"],
      ["KakaoTalk_20261231_104520653.png", "공식 경기 현장의 선수단", "2026 상반기"],
      ["KakaoTalk_20261231_101531336.png", "Nyeong 선수 경기 하이라이트", "2026 상반기"],
      ["KakaoTalk_20261231_102501847.png", "팀으로 만든 경기", "2026 상반기"],
      ["KakaoTalk_20261231_104211064.png", "상반기 팀 경기 지표", "2026 상반기"],
      ["KakaoTalk_20261231_104752974.png", "선수별 경기 하이라이트", "2026 상반기"],

      // 하반기: 검정색 유니폼
      ["KakaoTalk_20261231_101704124.jpg", "PUBG PC 1군 하반기 로스터", "2026 하반기"],
      ["KakaoTalk_20261231_101807470.png", "프로 선수단의 훈련", "2026 하반기"],
      ["KakaoTalk_20261231_102201537.png", "프로리그 경기 현장", "2026 하반기"],
      ["KakaoTalk_20261231_102214830.png", "경기장에 함께 선 선수단", "2026 하반기"],
      ["KakaoTalk_20261231_102600569.png", "ROY 선수 경기 하이라이트", "2026 하반기"],
      ["KakaoTalk_20261231_104229410.png", "선수별 경기 기록", "2026 하반기"],
      ["KakaoTalk_20261231_104804532.png", "하반기 팀 경기 지표", "2026 하반기"],
      ["KakaoTalk_20261231_102616725.png", "주간 경기 돌아보기", "2026 하반기"],

      // 시기를 확정하지 않은 기타 활동 사진
      ["KakaoTalk_20261231_104922171.png", "현장에서 함께한 응원"],
      ["KakaoTalk_20261231_101522944.jpg", "선수단과 함께한 자리"],
      ["KakaoTalk_20261231_101524106.jpg", "프로팀을 향한 응원"],
    ]),
  },
  {
    id: "league-results",
    label: "1군 프로리그 성적",
    eyebrow: "PUBG PC LEAGUE RESULTS",
    title: "리그 무대에 남긴 기록",
    description:
      "치열했던 경기, 끝까지 집중했던 순간, 그리고 팀으로 함께 만들어낸 결과들.\n\n리그 무대에 남긴 벡스의 발자취를 만나보세요. 앞으로 더해질 새로운 기록도 함께 지켜봐주세요.",
    photos: photos("프로리그 성적", [
      // 상반기
      ["KakaoTalk_20261231_104832481.png", "주간 매치 기록", "2026 상반기"],
      ["KakaoTalk_20261231_104900005.png", "주간 파이널 누적 결과", "2026 상반기"],
      ["KakaoTalk_20261231_104550625.png", "파이널 매치 기록", "2026 상반기"],
      ["KakaoTalk_20261231_104213704.png", "파이널 경기 결과", "2026 상반기"],
      ["KakaoTalk_20261231_104215480.png", "시즌 누적 포인트", "2026 상반기"],

      // 하반기
      ["KakaoTalk_20261231_101536665.jpg", "프로리그 매치 결과", "2026 하반기"],
      ["KakaoTalk_20261231_101538584.png", "주간 리그 기록", "2026 하반기"],
      ["KakaoTalk_20261231_101539377.jpg", "주간 스테이지 결과", "2026 하반기"],
      ["KakaoTalk_20261231_105017665.png", "주간 리더보드", "2026 하반기"],
      ["KakaoTalk_20261231_104956735.png", "파이널 첫 경기 기록", "2026 하반기"],
      ["KakaoTalk_20261231_104938826.png", "파이널 누적 기록", "2026 하반기"],
    ]),
  },
  {
    id: "academy-team",
    label: "2군과 아카데미",
    eyebrow: "NEXT STEP WITH VEX",
    title: "배운 플레이를 실전 경험으로",
    description:
      "좋아하는 게임이 나의 다음 목표가 될 수 있도록.\n\n기본기를 배우고, 팀원들과 호흡을 맞추고, 실전에 도전하며 자신만의 가능성을 찾아갑니다.\n\n프로를 꿈꾸는 유망주도, 더 잘하고 싶은 플레이어도. 벡스와 함께 다음 한 걸음을 준비해보세요.",
    photos: photos("2군&아카데미", [
      ["KakaoTalk_20261231_101514762.jpg", "아카데미 선수들의 경기 준비"],
      ["KakaoTalk_20261231_101516396.jpg", "팀으로 호흡을 맞추는 시간"],
      ["KakaoTalk_20261231_101518906.jpg", "오프라인 대회 현장"],
      ["KakaoTalk_20261231_102833620.png", "대회 결과 돌아보기"],
    ]),
  },
  {
    id: "training-room",
    label: "구단 연습실",
    eyebrow: "TRAINING ENVIRONMENT",
    title: "함께 훈련하고 플레이를 나누는 공간",
    description:
      "함께 연습하고, 서로의 플레이를 돌아보며 같은 꿈을 키워가는 공간입니다.\n\n오늘은 아쉬웠던 플레이가 내일은 자신 있는 플레이가 될 수 있도록. 작은 연습과 도전이 쌓여 더 큰 무대로 향하는 힘이 되길 바랍니다.\n\n벡스는 이곳에서 꿈을 향해 나아가는 선수들의 하루를 함께 만들어갑니다.",
    photos: photos("구단 연습실", [
      ["KakaoTalk_20261231_103022698.jpg", "구단 연습실 전경"],
      ["KakaoTalk_20261231_101742667.png", "일상 속 훈련 공간"],
    ]),
  },
  {
    id: "creator",
    label: "스트리머 연계",
    eyebrow: "PLAY TOGETHER",
    title: "경기 밖에서도 이어지는 만남",
    description:
      "경기장에서 보던 선수들의 또 다른 모습이 궁금하다면?\n\n파트너 스트리머와 함께하는 방송부터 유쾌한 도전과 코칭 콘텐츠까지. 게임을 즐기는 다양한 순간 속에서 벡스를 만나보세요.\n\n콘텐츠를 통해 하나씩 보여드릴 벡스의 새로운 모습도 함께 지켜봐주세요!",
    photos: photos("스트리머 연계", [
      ["KakaoTalk_20261231_104216388.png", "밍진느와 함께한 콘텐츠"],
      ["KakaoTalk_20261231_104217846.png", "선수와 함께하는 원데이 콘텐츠"],
      ["KakaoTalk_20261231_104240681.png", "프로게이머 초대석"],
      ["KakaoTalk_20261231_101543076.jpg", "프로 선수단과 함께한 콘텐츠"],
    ]),
  },
]
