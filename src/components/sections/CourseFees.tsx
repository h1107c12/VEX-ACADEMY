import "../../styles/course-fees.css"

type FeeGroup = {
  title: string
  note?: string
  rows: [string, string][]
}

type FeeData = {
  groups: FeeGroup[]
  discount: string
  conditions: string
}

const fees: Record<"pubg" | "valorant", FeeData> = {
  pubg: {
    groups: [
      {
        title: "프로 데뷔반",
        rows: [
          ["평일 주 2회 (6시간)", "월 300,000원"],
          ["주말 주 2회 (7시간)", "월 400,000원"],
        ],
      },
      {
        title: "취미반",
        rows: [
          ["평일 주 1회 (3시간)", "월 150,000원"],
          ["주말 주 1회 (3시간)", "월 200,000원"],
        ],
      },
      {
        title: "원데이 클래스",
        rows: [
          ["1시간 클래스", "30,000원"],
          ["3시간 클래스", "70,000원"],
        ],
      },
    ],
    discount: "친구와 함께 등록하면 20,000원 할인",
    conditions:
      "원데이 클래스는 제외됩니다. 할인 적용을 위해 등록 전에 동반 신청 사실을 알려주세요.",
  },

  valorant: {
    groups: [
      {
        title: "운영 전문 강의",
        rows: [
          ["기초 1시간", "32,000원"],
          ["중급 3시간", "95,000원"],
          ["심화 9시간", "230,000원"],
          ["프리미엄 20시간", "520,000원"],
        ],
      },
      {
        title: "개인 1:1 강의",
        rows: [
          ["1시간", "35,000원"],
          ["3시간", "100,000원"],
          ["9시간", "250,000원"],
          ["20시간", "550,000원"],
        ],
      },
      {
        title: "단체 스쿼드 강의",
        note: "5인 수업이며 아래 금액은 1인당 수강료입니다.",
        rows: [
          ["3시간", "90,000원"],
          ["9시간", "230,000원"],
          ["20시간", "530,000원"],
          ["40시간", "990,000원"],
        ],
      },
    ],
    discount:
      "개인 1:1 강의, 친구와 함께 등록하면 10,000원 할인",
    conditions:
      "개인 1:1 강의에 적용됩니다. 할인 적용을 위해 등록 전에 동반 신청 사실을 알려주세요.",
  },
}

export default function CourseFees({
  gameKey,
}: {
  gameKey: "pubg" | "valorant"
}) {
  const data = fees[gameKey]

  return (
    <section
      className="course-fees"
      aria-labelledby={`course-fees-title-${gameKey}`}
    >
      <header>
        <span>COURSE FEES</span>

        <h3 id={`course-fees-title-${gameKey}`}>
          {gameKey === "pubg" ? "PUBG PC" : "VALORANT"}
          {" 수강료 안내"}
        </h3>

        <p>
          교육 과정과 수업 시간을 비교하고
          나에게 맞는 수강 계획을 선택하세요.
        </p>
      </header>

      <div className="course-fees__grid">
        {data.groups.map((group) => (
          <div
            className="course-fees__group"
            key={group.title}
          >
            <h4>{group.title}</h4>

            {group.note && (
              <p className="course-fees__note">
                {group.note}
              </p>
            )}

            <table>
              <caption className="course-fees__sr">
                {group.title} 수업 일정과 수강료
              </caption>

              <thead>
                <tr>
                  <th scope="col">일정 / 시간</th>
                  <th scope="col">수강료</th>
                </tr>
              </thead>

              <tbody>
                {group.rows.map(([label, amount]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      <aside className="course-fees__discount">
        <span>함께 시작하는 혜택</span>
        <strong>{data.discount}</strong>
        <p>{data.conditions}</p>
      </aside>

      <p className="course-fees__footer">
        상세 수업 일정과 과정 선택은
        수강 상담에서 안내받으실 수 있습니다.
      </p>
    </section>
  )
}
