import { useEffect, useRef, useState } from "react"
import { activityGallery } from "../../data/activityGallery"
import type { ActivityPhoto } from "../../data/activityGallery"
import "../../styles/activity-gallery.css"

function PhotoViewer({
  photo,
  onClose,
}: {
  photo: ActivityPhoto
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const overflow = document.body.style.overflow

    document.body.style.overflow = "hidden"
    if (dialog && !dialog.open) dialog.showModal()

    return () => {
      document.body.style.overflow = overflow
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
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(!document.hidden)
  const [viewer, setViewer] = useState<ActivityPhoto | null>(null)

  const touchStart = useRef<number | null>(null)
  const thumbnails = useRef<HTMLDivElement>(null)

  const category = activityGallery[categoryIndex]
  const photo = category.photos[index]
  const count = category.photos.length

  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener("visibilitychange", update)

    return () => {
      document.removeEventListener("visibilitychange", update)
    }
  }, [])

  useEffect(() => {
    // 사진 위에 마우스가 있거나 확대 화면을 보는 동안 정지합니다.
    if (hovered || !visible || viewer || count < 2) return

    // 마우스를 빼거나 사진을 바꾸면 그 시점부터 5초를 셉니다.
    const timer = window.setTimeout(() => {
      setIndex((previous) => (previous + 1) % count)
    }, 5000)

    return () => window.clearTimeout(timer)
  }, [hovered, visible, viewer, count, categoryIndex, index])

  useEffect(() => {
    const container = thumbnails.current
    const target = container?.children[index] as HTMLElement | undefined

    if (container && target) {
      container.scrollTo({
        left: Math.max(
          0,
          target.offsetLeft - container.clientWidth / 2 + target.clientWidth / 2,
        ),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      })
    }
  }, [index, categoryIndex])

  useEffect(() => {
    // 다음 사진의 원본을 미리 불러옵니다.
    const nextPhoto = category.photos[(index + 1) % count]
    const nextImage = new Image()
    nextImage.src = nextPhoto.src
    void nextImage.decode().catch(() => {})
  }, [category, count, index])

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
            PUBG PC 1군 프로팀 운영부터 아카데미와 크리에이터 활동까지.
            <br />
            사진으로 만나는 Vex E-Sports의 이야기입니다.
          </p>
        </header>

        <div className="activity-gallery__tabs" aria-label="활동 분류">
          {activityGallery.map((item, n) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={categoryIndex === n}
              aria-controls="activity-gallery-panel"
              onClick={() => {
                setCategoryIndex(n)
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
        >
          <div
            className="activity-gallery__stage"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onTouchStart={(event) => {
              touchStart.current = event.touches[0].clientX
            }}
            onTouchEnd={(event) => {
              if (touchStart.current === null) return

              const delta =
                event.changedTouches[0].clientX - touchStart.current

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
              <img src={photo.src} alt={photo.title} decoding="async" />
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

            <div className="activity-gallery__caption" aria-live="off">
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
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="다음 사진"
              >
                →
              </button>
            </div>

            <small>
              5초마다 자동으로 넘어갑니다. 사진에 마우스를 올리면 멈추고,
              빼면 5초 후 다시 넘어갑니다.
            </small>
          </div>
        </div>

        <div
          className="activity-gallery__thumbnails"
          ref={thumbnails}
          aria-label="사진 목록, 좌우로 스크롤"
          tabIndex={0}
        >
          {category.photos.map((item, n) => (
            <button
              key={item.id}
              type="button"
              aria-label={`${n + 1}번째 사진: ${item.title}`}
              aria-pressed={index === n}
              onClick={() => setIndex(n)}
            >
              <img src={item.src} alt="" loading="lazy" />
              <span>{String(n + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>

        <aside className="activity-gallery__university">
          <div>
            <span>BEYOND THE GAME</span>
            <h3>
              게임을 배우는 시간에서, 다음 진로를 준비하는 시간으로
            </h3>
            <p>
              협약 대학 진학이 궁금하다면 아카데미에서 입학 정보와 준비
              과정을 상담받을 수 있습니다. 학교별 전형과 지원 자격에 맞춰
              안내합니다.
            </p>
          </div>
          <a href="#university-partners">
            협약 대학교 살펴보기 ↓
          </a>
        </aside>
      </div>

      {viewer && (
        <PhotoViewer photo={viewer} onClose={() => setViewer(null)} />
      )}
    </section>
  )
}
