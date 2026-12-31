import { useEffect, useRef, useState } from "react"
import { activityGallery } from "../../data/activityGallery"
import type { ActivityPhoto } from "../../data/activityGallery"
import "../../styles/activity-gallery.css"

type PhotoViewerProps = {
  photo: ActivityPhoto
  onClose: () => void
}

function PhotoViewer({ photo, onClose }: PhotoViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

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

  return (
    <dialog
      ref={dialogRef}
      className="activity-viewer"
      aria-labelledby="activity-viewer-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current?.close()
        }
      }}
    >
      <div className="activity-viewer__panel">
        <header>
          <h2 id="activity-viewer-title">{photo.title}</h2>

          <button
            type="button"
            aria-label="사진 닫기"
            onClick={() => dialogRef.current?.close()}
          >
            ×
          </button>
        </header>

        <img src={photo.src} alt={photo.caption} />
        <p>{photo.caption}</p>
      </div>
    </dialog>
  )
}

export default function ActivityGallery() {
  const [categoryIndex, setCategoryIndex] = useState(0)
  const [index, setIndex] = useState(0)

  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )

  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [visible, setVisible] = useState(!document.hidden)
  const [viewer, setViewer] = useState<ActivityPhoto | null>(null)

  const touchStart = useRef<number | null>(null)
  const thumbnails = useRef<HTMLDivElement>(null)

  const category = activityGallery[categoryIndex]
  const photo = category.photos[index]
  const count = category.photos.length

  useEffect(() => {
    const updateVisibility = () => {
      setVisible(!document.hidden)
    }

    document.addEventListener("visibilitychange", updateVisibility)

    return () => {
      document.removeEventListener(
        "visibilitychange",
        updateVisibility,
      )
    }
  }, [])

  useEffect(() => {
    if (
      paused ||
      hovered ||
      focused ||
      !visible ||
      viewer ||
      count < 2
    ) {
      return
    }

    const timer = window.setInterval(() => {
      setIndex((previous) => (previous + 1) % count)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [
    paused,
    hovered,
    focused,
    visible,
    viewer,
    count,
    categoryIndex,
  ])

  useEffect(() => {
    const container = thumbnails.current
    const target = container?.children[index] as
      | HTMLElement
      | undefined

    if (!container || !target) return

    container.scrollTo({
      left: Math.max(
        0,
        target.offsetLeft -
          container.clientWidth / 2 +
          target.clientWidth / 2,
      ),
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches
        ? "instant"
        : "smooth",
    })
  }, [index, categoryIndex])

  const move = (direction: number) => {
    setIndex((previous) => (previous + direction + count) % count)
  }

  return (
    <section
      id="vex-activities"
      className="activity-gallery"
      tabIndex={-1}
      aria-labelledby="activity-gallery-title"
    >
      <div className="activity-gallery__inner">
        <header className="activity-gallery__heading">
          <span>INSIDE VEX E-SPORTS</span>

          <h2 id="activity-gallery-title">
            프로팀이 뛰는 현장,
            <br />
            배움이 이어지는 벡스
          </h2>

          <p>
            PUBG PC 1군 프로팀 운영부터
            아카데미와 크리에이터 활동까지.
            <br />
            사진으로 만나는 Vex E-Sports의 이야기입니다.
          </p>
        </header>

        <div
          className="activity-gallery__tabs"
          aria-label="활동 분류"
        >
          {activityGallery.map((item, number) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={categoryIndex === number}
              aria-controls="activity-gallery-panel"
              onClick={() => {
                setCategoryIndex(number)
                setIndex(0)
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          id="activity-gallery-panel"
          className="activity-gallery__panel"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget as Node | null,
              )
            ) {
              setFocused(false)
            }
          }}
        >
          <div
            className="activity-gallery__stage"
            onTouchStart={(event) => {
              touchStart.current = event.touches[0].clientX
            }}
            onTouchEnd={(event) => {
              if (touchStart.current === null) return

              const delta =
                event.changedTouches[0].clientX -
                touchStart.current

              if (Math.abs(delta) > 45) {
                move(delta < 0 ? 1 : -1)
              }

              touchStart.current = null
            }}
            onTouchCancel={() => {
              touchStart.current = null
            }}
          >
            <button
              className="activity-gallery__photo"
              type="button"
              onClick={() => setViewer(photo)}
              aria-label={`${photo.title} 사진 크게 보기`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                decoding="async"
              />
              <span>크게 보기 ↗</span>
            </button>

            <span className="activity-gallery__period">
              {photo.period}
            </span>
          </div>

          <div className="activity-gallery__copy">
            <span className="activity-gallery__eyebrow">
              {category.eyebrow}
            </span>

            <h3>{category.title}</h3>
            <p>{category.description}</p>

            <div
              className="activity-gallery__caption"
              aria-live={
                paused || hovered || focused ? "polite" : "off"
              }
            >
              <strong>{photo.title}</strong>
              <p>{photo.caption}</p>
            </div>

            <div className="activity-gallery__controls">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="이전 사진"
              >
                ←
              </button>

              <span>
                {String(index + 1).padStart(2, "0")}
                {" / "}
                {String(count).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => move(1)}
                aria-label="다음 사진"
              >
                →
              </button>

              <button
                type="button"
                className="activity-gallery__play"
                aria-pressed={paused}
                onClick={() => setPaused(!paused)}
              >
                {paused ? "자동 재생" : "일시 정지"}
              </button>
            </div>

            <small>
              5초마다 다음 사진으로 이동합니다.
              사진 위에 마우스를 올리면 잠시 멈춥니다.
            </small>
          </div>
        </div>

        <div
          className="activity-gallery__thumbnails"
          ref={thumbnails}
          aria-label="사진 목록, 좌우로 스크롤"
          tabIndex={0}
        >
          {category.photos.map((item, number) => (
            <button
              key={item.id}
              type="button"
              aria-label={`${number + 1}번째 사진: ${item.title}`}
              aria-pressed={index === number}
              onClick={() => setIndex(number)}
            >
              <img
                src={item.src}
                alt=""
                loading="lazy"
              />
              <span>
                {String(number + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>

        <aside className="activity-gallery__university">
          <div>
            <span>BEYOND THE GAME</span>

            <h3>
              게임을 배우는 시간에서,
              다음 진로를 준비하는 시간으로
            </h3>

            <p>
              협약 대학 진학이 궁금하다면 아카데미에서
              입학 정보와 준비 과정을 상담받을 수 있습니다.
              학교별 전형과 지원 자격에 맞춰 안내합니다.
            </p>
          </div>

          <a href="#university-partners">
            협약 대학교 살펴보기 ↓
          </a>
        </aside>
      </div>

      {viewer && (
        <PhotoViewer
          photo={viewer}
          onClose={() => setViewer(null)}
        />
      )}
    </section>
  )
}
