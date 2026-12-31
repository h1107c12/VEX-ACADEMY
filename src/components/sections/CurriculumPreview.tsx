import CourseFees from "./CourseFees"
import { useEffect, useRef, useState } from "react"
import { academyData } from "../../data/academyData"
import "../../styles/curriculum-preview.css"

type AcademyGame = keyof typeof academyData

type DetailProps = {
  gameKey: AcademyGame
  onClose: () => void
}

function CurriculumDetail({ gameKey, onClose }: DetailProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const game = academyData[gameKey]

  useEffect(() => {
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = "hidden"

    if (dialog && !dialog.open) {
      dialog.showModal()
    }

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  const closeDialog = () => {
    dialogRef.current?.close()
  }

  return (
    <dialog
      ref={dialogRef}
      className={`course-dialog course-dialog--${gameKey}`}
      aria-labelledby="course-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeDialog()
        }
      }}
    >
      <div className="course-dialog__panel">
        <header className="course-dialog__header">
          <div>
            <span>VEX ACADEMY</span>
            <h2 id="course-dialog-title">
              {game.label} 교육 과정
            </h2>
          </div>

          <button
            type="button"
            className="course-dialog__close"
            aria-label="커리큘럼 상세 닫기"
            onClick={closeDialog}
          >
            ×
          </button>
        </header>

        <div className="course-dialog__body">
          <div className="course-dialog__introduction">
            <h3>{game.title}</h3>

            {game.introduction.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="course-dialog__courses">
            {game.courses.map((course) => (
              <article
                key={course.id}
                className="course-dialog__course"
              >
                <span className="course-dialog__label">
                  {game.label}
                </span>

                <h3>{course.name}</h3>
                <h4>{course.headline}</h4>

                <p className="course-dialog__audience">
                  {course.audience}
                </p>

                <p>{course.description}</p>

                <ol className="course-dialog__lessons">
                  {course.lessons.map((lesson) => (
                    <li key={lesson.title}>
                      <h5>{lesson.title}</h5>
                      <p>{lesson.text}</p>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>

          <CourseFees gameKey={gameKey} />
        </div>
      </div>
    </dialog>
  )
}

export default function CurriculumPreview() {
  const [selectedGame, setSelectedGame] =
    useState<AcademyGame | null>(null)

  const games: AcademyGame[] = ["pubg", "valorant"]

  return (
    <section
      id="course-preview"
      className="course-preview"
      aria-labelledby="course-preview-title"
    >
      <div className="course-preview__inner">
        <header className="course-preview__heading">
          <span>VEX ACADEMY CURRICULUM</span>
          <h2 id="course-preview-title">
            나에게 맞는 교육 과정
          </h2>
          <p>
            처음 시작하는 즐거움부터 다음 목표를 향한 도전까지.
            <br />
            종목별 교육 과정을 확인해보세요.
          </p>
        </header>

        <div className="course-preview__grid">
          {games.map((key) => {
            const game = academyData[key]

            return (
              <article
                key={key}
                className={`course-preview__card course-preview__card--${key}`}
              >
                <span className="course-preview__game">
                  {game.label}
                </span>

                <h3>
                  {key === "pubg"
                    ? "현역 1군 감독과 코치진의 직접 지도"
                    : "개인 실력부터 팀 운영까지"}
                </h3>

                <p>
                  {key === "pubg"
                    ? "기본기와 실전 판단을 배우고, 자신의 목표에 맞는 훈련을 시작하세요."
                    : "자신의 플레이를 이해하고, 상황에 맞는 판단과 팀워크를 배워보세요."}
                </p>

                <div className="course-preview__names">
                  {game.courses.map((course) => (
                    <span key={course.id}>{course.name}</span>
                  ))}
                </div>

                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`${game.label} 커리큘럼 자세히 보기`}
                  onClick={() => setSelectedGame(key)}
                >
                  커리큘럼 자세히 보기
                  <span aria-hidden="true">↗</span>
                </button>
              </article>
            )
          })}
        </div>
      </div>

      {selectedGame && (
        <CurriculumDetail
          gameKey={selectedGame}
          onClose={() => setSelectedGame(null)}
        />
      )}
    </section>
  )
}
