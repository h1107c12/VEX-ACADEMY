import ActivityGallery from "./components/sections/ActivityGallery"
import CurriculumPreview from "./components/sections/CurriculumPreview"
import { useEffect, useRef, useState } from "react"
import type { GameType } from "./data/gameData"
import Header from "./components/layout/Header"
import HeroSection from "./components/sections/HeroSection"
import MOUSection from "./components/sections/MOUSection"
import CurriculumSection from "./components/sections/CurriculumSection"
import UniversitySection from "./components/sections/UniversitySection"
import ReviewSection from "./components/sections/ReviewSection"
import AboutSection from "./components/sections/AboutSection"
import CTASection from "./components/sections/CTASection"
import InstructorsSection from "./components/instructors/InstructorsSection"
import AcademySection from "./components/sections/AcademySection"

export type PageSection = "academy" | "people" | "hub" | "apply" | null

type PeopleTarget = "instructors" | "reviews"

const HEADER_OFFSET = 96
const MOBILE_REVIEW_EXTRA_DOWN = 90

const waitForFrame = () => {
  return new Promise<void>((resolve) => {
    window.requestAnimationFrame(() => resolve())
  })
}

const waitForFrames = async (count: number) => {
  for (let i = 0; i < count; i += 1) {
    await waitForFrame()
  }
}

const waitForElement = async (targetId: string, maxFrame = 80) => {
  for (let i = 0; i < maxFrame; i += 1) {
    const target = document.getElementById(targetId)

    if (target) return target

    await waitForFrame()
  }

  return null
}

const waitForImages = async (selector: string, timeout = 1200) => {
  const images = Array.from(document.querySelectorAll<HTMLImageElement>(selector))

  if (images.length === 0) return

  const imagePromises = images.map((img) => {
    if (img.complete) return Promise.resolve()

    return new Promise<void>((resolve) => {
      img.addEventListener("load", () => resolve(), { once: true })
      img.addEventListener("error", () => resolve(), { once: true })
    })
  })

  await Promise.race([
    Promise.all(imagePromises),
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, timeout)
    }),
  ])
}

  const getTargetTop = (targetId: string) => {
    const target = document.getElementById(targetId)

    if (!target) return null

    const isMobile = window.innerWidth <= 640
    const extraDown =
      isMobile && targetId === "reviews" ? MOBILE_REVIEW_EXTRA_DOWN : 0

    return Math.max(
      target.getBoundingClientRect().top +
        window.scrollY -
        HEADER_OFFSET +
        extraDown,
      0,
    )
  }

  const scrollToTarget = (targetId: string) => {
    const top = getTargetTop(targetId)

    if (top === null) return false

    window.scrollTo({
      top,
      behavior: "smooth",
    })

    return true
  }

function App() {
  const [activeSection, setActiveSection] = useState<PageSection>(null)
  const [selectedGame, setSelectedGame] = useState<GameType>("pubg")
  const [partnersScrollNonce, setPartnersScrollNonce] = useState(0)
  const pendingPartnersRef = useRef(false)
  const [peopleScrollNonce, setPeopleScrollNonce] = useState(0)

  const pageRef = useRef<HTMLDivElement | null>(null)
  const pendingPeopleTargetRef = useRef<PeopleTarget | null>(null)

  const handleNavigate = async (sectionId: PageSection) => {
    pendingPeopleTargetRef.current = null
    pendingPartnersRef.current = false
    setActiveSection(sectionId)

    await waitForFrames(2)

    const top = pageRef.current
      ? Math.max(
          pageRef.current.getBoundingClientRect().top +
            window.scrollY -
            HEADER_OFFSET,
          0,
        )
      : 0

    window.scrollTo({
      top,
      behavior: "smooth",
    })
  }
  useEffect(() => {
    const handleHash = () => {
      if (
        ["#vex-activities", "#course-preview"].includes(
          window.location.hash,
        )
      ) {
        setActiveSection(null)
      }
    }

    window.addEventListener("hashchange", handleHash)
    handleHash()

    return () => {
      window.removeEventListener("hashchange", handleHash)
    }
  }, [])

  useEffect(() => {
    if (activeSection !== null) return

    let cancelled = false
    let navigationId = 0

    const scrollFromHash = async () => {
      const currentNavigation = ++navigationId
      const id = window.location.hash.slice(1)

      if (!["vex-activities", "course-preview"].includes(id)) {
        return
      }

      const target = await waitForElement(id)

      await waitForImages("#top img", 1500)

      await Promise.race([
        document.fonts.ready,
        new Promise<void>((resolve) => {
          window.setTimeout(resolve, 1200)
        }),
      ])

      await waitForFrames(2)

      if (
        cancelled ||
        currentNavigation !== navigationId ||
        !target
      ) {
        return
      }

      target.scrollIntoView({
        block: "start",
        behavior: "instant",
      })
    }

    void scrollFromHash()
    window.addEventListener("hashchange", scrollFromHash)

    return () => {
      cancelled = true
      window.removeEventListener(
        "hashchange",
        scrollFromHash,
      )
    }
  }, [activeSection])
  const openPartners = () => {
    pendingPeopleTargetRef.current = null
    pendingPartnersRef.current = true
    setActiveSection(null)
    setPartnersScrollNonce((previous) => previous + 1)
  }

  useEffect(() => {
    if (activeSection !== null || !pendingPartnersRef.current) return
    let cancelled = false
    const run = async () => {
      await waitForFrames(2)
      const target = document.getElementById("university-partners")
      if (cancelled || !target || !pendingPartnersRef.current) return
      pendingPartnersRef.current = false
      target.focus({ preventScroll: true })
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "start",
      })
    }
    void run()
    return () => { cancelled = true }
  }, [activeSection, partnersScrollNonce])

  const openPeopleAndScrollTo = (targetId: PeopleTarget) => {
    pendingPartnersRef.current = false
    pendingPeopleTargetRef.current = targetId
    setActiveSection("people")
    setPeopleScrollNonce((prev) => prev + 1)
  }

  useEffect(() => {
    if (activeSection !== "people") return

    const targetId = pendingPeopleTargetRef.current

    if (!targetId) return

    let cancelled = false

    const run = async () => {
      await waitForFrames(3)

      const target = await waitForElement(targetId)

      if (!target || cancelled) return

      await waitForImages("#page-content img", 1200)

      await waitForFrames(window.innerWidth <= 640 ? 8 : 10)

      if (cancelled) return

      scrollToTarget(targetId)

      pendingPeopleTargetRef.current = null
    }

    run()

    return () => {
      cancelled = true
    }
  }, [activeSection, peopleScrollNonce])

  return (
    <>
      <div className={`app app--${selectedGame}`} data-game={selectedGame}>
      <Header onNavigate={handleNavigate} />

      <main>
        <HeroSection
          game={selectedGame}
          onGameChange={setSelectedGame}
          onOpenPeople={() => openPeopleAndScrollTo("instructors")}
          onOpenReviews={() => openPeopleAndScrollTo("reviews")}
        />

        {activeSection === null && (
          <>
            <CurriculumPreview />
            <ActivityGallery />
            <MOUSection />
          </>
        )}

        <div id="page-content" ref={pageRef}>
          {activeSection === "academy" && (
            <div className="academy-page">
              <AboutSection />
              <div className="academy-divider" aria-hidden="true" />
              <CurriculumSection game={selectedGame} />
              <div className="academy-divider" aria-hidden="true" />
              <UniversitySection onViewPartners={openPartners} />
              <CTASection game={selectedGame} />
            </div>
          )}

          {activeSection === "people" && (
            <>
              <InstructorsSection game={selectedGame} />
              <ReviewSection game={selectedGame} />
            </>
          )}

          {activeSection === "hub" && <AcademySection />}

          {activeSection === "apply" && <CTASection game={selectedGame} />}
        </div>
      </main>
      </div>
    </>
  )
}

export default App
