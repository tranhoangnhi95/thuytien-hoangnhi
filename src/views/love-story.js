import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Helmet } from 'react-helmet'
import Navigation from '../components/navigation'
import Footer from '../components/footer'
import CountdownSection from '../components/CountdownSection'
import './love-story.css'

const RSVP_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbxE67Z14NLjc2Sf-6A3wLJMdt5XdriD_wVRttc-mcB1eoqYSu6JHFpe5ydGQ5ZSqe0/exec'
const PHONE_REGEX = /^(0|\+84)(3|5|7|8|9)\d{8}$/
const PHONE_PATTERN = '^(0|\\+84)(3|5|7|8|9)[0-9]{8}$'

const TIMELINE_EVENTS = [
  {
    id: 'how-we-met',
    date: '10 - 08 - 2024',
    title: 'How We Met',
    icon: 'heart',
    body: (
      <>
        Cuối tiệc sau giải giao lưu cầu lông <strong>ITKV5 Open</strong>, giữa
        những phút giây vội vàng, chúng mình có dịp được giới thiệu với nhau đôi
        lời giản dị. Một cuộc gặp gỡ ngắn ngủi, mộc mạc, nhưng đủ để lưu lại ấn
        tượng đầu tiên — nhẹ nhàng mà khó quên.
      </>
    ),
  },
  {
    id: 'first-date',
    date: '14 - 09 - 2024',
    title: 'The First Date',
    icon: 'dot',
    body: (
      <>
        Buổi hẹn đầu tiên bắt đầu với “Làm giàu với ma” và khép lại bằng một bàn
        dimsum nhiều đến mức cả hai chỉ biết nhìn nhau cười. Chỉ vậy thôi, mà
        trở thành một kỷ niệm thật đáng nhớ trong hành trình yêu thương của
        chúng tôi.
      </>
    ),
  },
  {
    id: 'big-move',
    date: '20 - 10 - 2024',
    title: 'The Big Move',
    icon: 'dot',
    body: (
      <>
        Tại <strong>&quot;Hide Away Bistro Ben Tre&quot;</strong> vào một ngày
        thật ý nghĩa, chúng tôi đã cùng nhau nói ra những điều chân thành nhất từ
        trái tim. Và khoảnh khắc nhận được cái gật đầu đồng ý ấy đã biến ngày
        hôm đó trở thành một dấu mốc đặc biệt — khi cả hai chính thức nắm tay
        nhau trên hành trình tìm đến bến bờ hạnh phúc.
      </>
    ),
  },
  {
    id: 'proposal',
    date: '20 - 10 - 2025',
    title: 'The Proposal',
    icon: 'heart',
    body: (
      <>
        Một lần nữa trở lại{' '}
        <strong>&quot;Hide Away Bistro Ben Tre&quot;</strong> — vẫn là nơi quen
        thuộc ấy, nhưng lần này là một dịp đặc biệt hơn. Đó là ngày lời cầu hôn
        được cất lên và nhận được cái gật đầu đồng ý. Giây phút ấy, mọi cảm xúc
        như vỡ òa, mở ra một chặng đường mới đầy yêu thương.
      </>
    ),
  },
]

const GALLERY_PHOTOS = [
  { src: '/assets/AB01_1.webp', alt: 'album01' },
  { src: '/assets/AB02_1.webp', alt: 'album02' },
  { src: '/assets/AB03_1.webp', alt: 'album03' },
  { src: '/assets/AB04_1.webp', alt: 'album04' },
  { src: '/assets/AB05_1.webp', alt: 'album05' },
  { src: '/assets/AB06_1.webp', alt: 'album06' },
]

const WEDDING_PARTIES = [
  {
    id: 'bride',
    title: 'Nhà Cô Dâu',
    dateSolar: 'Thứ Bảy, 11/04/2026',
    dateLunar: '24 tháng 02 năm Bính Ngọ',
    address: 'Tư gia nhà gái, Mỏ Cày Nam, Bến Tre',
    mapLink:
      "https://www.google.com/maps/place/10%C2%B002'49.7%22N+106%C2%B022'12.4%22E/@10.047139,106.370111,1110m/data=!3m1!1e3!4m4!3m3!8m2!3d10.0471389!4d106.3701111?hl=vi&entry=ttu&g_ep=EgoyMDI2MDMwMS4xIKXMDSoASAFQAw%3D%3D",
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1869.6813071755787!2d106.37011109999999!3d10.0471389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTDCsDAyJzQ5LjciTiAxMDbCsDIyJzEyLjQiRQ!5e1!3m2!1svi!2s!4v1771916910470!5m2!1svi!2s',
    iframeTitle: 'Map Bride',
    reverse: false,
  },
  {
    id: 'groom',
    title: 'Nhà Chú Rể',
    dateSolar: 'Chủ Nhật, 12/04/2026',
    dateLunar: '25 tháng 02 năm Bính Ngọ',
    address: 'Thị trấn Búng Tàu, Phụng Hiệp, Hậu Giang',
    mapLink:
      'https://www.google.com/maps?ll=9.712528,105.778278&z=18&t=h&hl=vi&gl=US&mapclient=embed&q=9%C2%B042%2745.1%22N+105%C2%B046%2741.8%22E+9.712528,+105.778278@9.7125278,105.7782778',
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d935.7920007072033!2d105.7782778!3d9.712527799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zOcKwNDInNDUuMSJOIDEwNcKwNDYnNDEuOCJF!5e1!3m2!1svi!2s!4v1771916956778!5m2!1svi!2s',
    iframeTitle: 'Map Groom',
    reverse: true,
  },
]

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'

function validateRsvpField(field, value) {
  const trimmed = value.trim()
  if (field === 'name') {
    return trimmed ? '' : 'Vui lòng nhập họ tên'
  }
  if (field === 'phone') {
    if (!trimmed) {
      return 'Vui lòng nhập số điện thoại'
    }
    return PHONE_REGEX.test(trimmed)
      ? ''
      : 'Số điện thoại không đúng định dạng'
  }
  if (field === 'message') {
    return trimmed ? '' : 'Vui lòng nhập lời chúc'
  }
  return ''
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

const LoveStory = () => {
  const [isRsvpVisible, setIsRsvpVisible] = useState(false)
  const [revealEnabled, setRevealEnabled] = useState(false)
  const [visibleTimelineIds, setVisibleTimelineIds] = useState({})

  // Lightbox state
  const [activePhotoIndex, setActivePhotoIndex] = useState(null)
  const isLightboxOpen = activePhotoIndex !== null
  const lightboxRef = useRef(null)
  const lightboxCloseBtnRef = useRef(null)
  const lastGalleryTriggerRef = useRef(null)

  // Floating hearts container
  const heartsContainerRef = useRef(null)
  const rsvpSectionRef = useRef(null)
  const timelineListRef = useRef(null)

  // RSVP form state
  const [formValues, setFormValues] = useState({
    name: '',
    phone: '',
    message: '',
  })
  const [touched, setTouched] = useState({
    name: false,
    phone: false,
    message: false,
  })
  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  // Floating CTA visibility via IntersectionObserver
  useEffect(() => {
    const rsvpEl = rsvpSectionRef.current
    if (!rsvpEl || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsRsvpVisible(entry.isIntersecting)
      },
      { threshold: 0.35 }
    )

    observer.observe(rsvpEl)
    return () => observer.disconnect()
  }, [])

  // Timeline scroll reveal (progressive enhancement, respects reduced motion)
  useEffect(() => {
    const container = timelineListRef.current
    if (
      !container ||
      typeof IntersectionObserver === 'undefined' ||
      prefersReducedMotion()
    ) {
      return undefined
    }

    setRevealEnabled(true)

    const items = container.querySelectorAll('.timeline-entry')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-timeline-id')
            if (id) {
              setVisibleTimelineIds((prev) =>
                prev[id] ? prev : { ...prev, [id]: true }
              )
            }
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  // Floating hearts on Hero (skipped under prefers-reduced-motion)
  useEffect(() => {
    const container = heartsContainerRef.current
    if (!container || prefersReducedMotion()) {
      return undefined
    }

    const icons = ['♡', '♥']
    const colors = ['#ffdbe6', '#ffe6ef', '#fbe4ff', '#fff0f5']
    const timers = new Set()

    const createHeart = () => {
      const heart = document.createElement('div')
      heart.className = 'heart'
      heart.style.color = colors[Math.floor(Math.random() * colors.length)]
      heart.textContent = icons[Math.floor(Math.random() * icons.length)]
      heart.style.left = `${Math.random() * 100}%`

      const size = 14 + Math.random() * 20
      heart.style.fontSize = `${size}px`

      const duration = 12 + Math.random() * 6
      heart.style.animationDuration = `${duration}s`

      container.appendChild(heart)

      const timerId = setTimeout(() => {
        heart.remove()
        timers.delete(timerId)
      }, duration * 1000)

      timers.add(timerId)
    }

    const interval = setInterval(createHeart, 1100)

    return () => {
      clearInterval(interval)
      timers.forEach((timerId) => clearTimeout(timerId))
      timers.clear()
      while (container.firstChild) {
        container.removeChild(container.firstChild)
      }
    }
  }, [])

  // Lightbox controls & focus management
  const openLightbox = useCallback((index, triggerElement) => {
    lastGalleryTriggerRef.current = triggerElement
    setActivePhotoIndex(index)
  }, [])

  const closeLightbox = useCallback(() => {
    setActivePhotoIndex(null)
  }, [])

  const showPrevPhoto = useCallback(() => {
    setActivePhotoIndex((prev) => {
      if (prev === null) {
        return null
      }
      return (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    })
  }, [])

  const showNextPhoto = useCallback(() => {
    setActivePhotoIndex((prev) => {
      if (prev === null) {
        return null
      }
      return (prev + 1) % GALLERY_PHOTOS.length
    })
  }, [])

  useEffect(() => {
    if (!isLightboxOpen) {
      if (lastGalleryTriggerRef.current) {
        lastGalleryTriggerRef.current.focus()
        lastGalleryTriggerRef.current = null
      }
      return undefined
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    if (lightboxCloseBtnRef.current) {
      lightboxCloseBtnRef.current.focus()
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeLightbox()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        showPrevPhoto()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        showNextPhoto()
      } else if (event.key === 'Tab' && lightboxRef.current) {
        const focusables =
          lightboxRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        if (!focusables.length) {
          return
        }
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isLightboxOpen, closeLightbox, showPrevPhoto, showNextPhoto])

  // RSVP handlers
  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
    if (submitStatus) {
      setSubmitStatus(null)
    }
    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateRsvpField(name, value),
      }))
    }
  }

  const handleFieldBlur = (event) => {
    const { name, value } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({
      ...prev,
      [name]: validateRsvpField(name, value),
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) {
      return
    }

    const nextErrors = {
      name: validateRsvpField('name', formValues.name),
      phone: validateRsvpField('phone', formValues.phone),
      message: validateRsvpField('message', formValues.message),
    }

    setTouched({ name: true, phone: true, message: true })
    setErrors(nextErrors)

    const firstInvalidField = ['name', 'phone', 'message'].find(
      (field) => nextErrors[field]
    )

    if (firstInvalidField) {
      const targetEl = event.target.elements[firstInvalidField]
      if (targetEl && typeof targetEl.focus === 'function') {
        targetEl.focus()
      }
      return
    }

    const payload = {
      name: formValues.name.trim(),
      phone: formValues.phone.trim(),
      message: formValues.message.trim(),
    }

    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await fetch(RSVP_ENDPOINT, {
        method: 'POST',
        body: JSON.stringify(payload),
      })

      if (response && response.type !== 'opaque' && response.ok === false) {
        throw new Error('Request failed')
      }

      setSubmitStatus({
        type: 'success',
        text: 'Cảm ơn bạn đã gửi lời chúc 💖',
      })
      setFormValues({ name: '', phone: '', message: '' })
      setTouched({ name: false, phone: false, message: false })
      setErrors({ name: '', phone: '', message: '' })
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        text: 'Có lỗi xảy ra, vui lòng thử lại.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const activePhoto =
    activePhotoIndex !== null ? GALLERY_PHOTOS[activePhotoIndex] : null

  return (
    <div id="lovestory" className="wedding-page">
      <Helmet>
        <title>Hoàng Nhi &amp; Thủy Tiên - Wedding Invitation</title>
        <meta
          property="og:title"
          content="Hoàng Nhi & Thủy Tiên - Wedding Invitation"
        />
        <link rel="canonical" href="https://haongnhithuytien.vercel.app/" />
      </Helmet>

      <a href="#main-content" className="skip-link">
        Bỏ qua đến nội dung chính
      </a>

      <Navigation />

      <main id="main-content">
        {/* HERO */}
        <section id="hero" className="love-story-hero">
          <div
            className="floating-hearts"
            ref={heartsContainerRef}
            aria-hidden="true"
          />

          <picture className="hero-picture">
            <source
              srcSet="/assets/NEN02.webp"
              media="(orientation: portrait)"
            />
            <img
              src="/assets/NEN01.webp"
              alt="Wedding Hero"
              className="hero-image"
              loading="eager"
              decoding="async"
            />
          </picture>

          <div className="hero-overlay" aria-hidden="true" />

          <div className="hero-content">
            <p className="hero-subtitle">SAVE THE DATE</p>

            <h1 className="hero-main-title">
              <span className="hero-name">Hoàng Nhi</span>
              <span className="hero-amp">&amp;</span>
              <span className="hero-name">Thủy Tiên</span>
            </h1>

            <div className="hero-divider" aria-hidden="true">
              <span className="hero-divider__diamond" />
            </div>

            <p className="hero-date">12 April, 2026</p>

            <CountdownSection />

            <div className="hero-actions">
              <a
                href="#invitation"
                className="scroll-down-btn"
                aria-label="Cuộn xuống phần lời mời"
              >
                <span className="arrow" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* INVITATION & COUPLE */}
        <section className="invitation-section" id="invitation">
          <div className="invitation-container">
            <div className="section-header-block">
              <span className="section-eyebrow">Thiệp Mời</span>
              <h2 className="section-title">Trân Trọng Kính Mời</h2>
              <hr className="section-title-rule" />
              <p className="section-subtitle">
                Hạnh phúc được vun đắp không chỉ bởi những khoảnh khắc riêng tư,
                mà còn bởi những lời chúc phúc chân thành và sự đồng hành ấm áp
                từ người thân và bạn bè
              </p>
            </div>

            <div className="invitation-body">
              <div className="invitation-card">
                <span className="invitation-card__ornament" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 21s-7-4.5-9.2-9A5.4 5.4 0 0 1 12 6.2 5.4 5.4 0 0 1 21.2 12C19 16.5 12 21 12 21Z" />
                  </svg>
                </span>
                <p>
                  Chúng tôi vô cùng biết ơn vì đã có gia đình, bạn bè và những
                  người thân yêu luôn đồng hành, yêu thương và chúc phúc suốt
                  hành trình vừa qua.
                </p>
                <p>
                  Trân trọng kính mời bạn đến chung vui trong{' '}
                  <strong>Lễ Thành Hôn</strong> của chúng tôi, để cùng chia sẻ
                  khoảnh khắc đặc biệt khi chúng tôi bắt đầu một chương mới của
                  cuộc đời.
                </p>
                <p className="invitation-card__signature">
                  Hoàng Nhi &amp; Thủy Tiên
                </p>
              </div>

              <div className="couple-grid">
                <article className="person-card">
                  <div className="person-image">
                    <img
                      src="/assets/T_1.webp"
                      alt="Cô dâu"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <span className="person-role">Cô dâu</span>
                  <h3 className="person-name">Thủy Tiên</h3>
                  <p className="person-bio">
                    Xin chảo! Mình là cô dâu. Mình thích cá.
                  </p>
                </article>

                <article className="person-card">
                  <div className="person-image">
                    <img
                      src="/assets/N_1.webp"
                      alt="Chú rể"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <span className="person-role">Chú rể</span>
                  <h3 className="person-name">Hoàng Nhi</h3>
                  <p className="person-bio">
                    Xin chào! Mình là chú rể. Mình thích bơi trong nước.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section id="timeline" className="timeline-overview">
          <div className="timeline-container">
            <div className="section-header-block">
              <span className="section-eyebrow">Love Story</span>
              <h2 className="section-title">Những Chương Đầu Của Chúng Mình</h2>
              <hr className="section-title-rule" />
              <p className="section-subtitle">
                Những cột mốc đã đưa chúng mình đến với khoảnh khắc này
              </p>
            </div>

            <div
              ref={timelineListRef}
              className={`timeline-vertical-path ${
                revealEnabled ? 'is-reveal-enabled' : ''
              }`}
            >
              {TIMELINE_EVENTS.map((event) => {
                const isRevealed =
                  !revealEnabled || Boolean(visibleTimelineIds[event.id])
                return (
                  <article
                    key={event.id}
                    data-timeline-id={event.id}
                    className={`timeline-entry ${
                      isRevealed ? 'is-visible' : ''
                    }`}
                  >
                    <div className="timeline-marker" aria-hidden="true">
                      {event.icon === 'heart' ? (
                        <svg
                          fill="none"
                          width="20"
                          height="20"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3.019 0L5 15c-1.5-1.5-3-3.2-3-5.5" />
                        </svg>
                      ) : (
                        <span className="timeline-marker__dot" />
                      )}
                    </div>

                    <div className="timeline-content-card">
                      <span className="timeline-date">{event.date}</span>
                      <h3 className="timeline-card-title">{event.title}</h3>
                      <p className="section-content">{event.body}</p>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section id="gallery" className="moments-gallery">
          <div className="gallery-wrapper">
            <div className="section-header-block">
              <span className="section-eyebrow">Gallery</span>
              <h2 className="section-title">Album Hình Cưới</h2>
              <hr className="section-title-rule" />
              <p className="section-subtitle">
                We come to love not by finding a perfect person but by learning
                to see an imperfect person perfectly
              </p>
            </div>

            <div className="gallery-grid-3x2">
              {GALLERY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  className="gallery-item"
                  aria-label={`Xem ảnh ${index + 1} / ${GALLERY_PHOTOS.length}`}
                  onClick={(event) => openLightbox(index, event.currentTarget)}
                >
                  <img
                    alt={photo.alt}
                    src={photo.src}
                    className="gallery-image"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="gallery-hover-overlay" aria-hidden="true">
                    <span className="gallery-zoom-badge">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="11" cy="11" r="7" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        <line x1="11" y1="8" x2="11" y2="14" />
                        <line x1="8" y1="11" x2="14" y2="11" />
                      </svg>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* RSVP */}
        <section
          className="rsvp-section"
          id="rsvp"
          ref={rsvpSectionRef}
        >
          <div className="rsvp-container">
            <div className="rsvp-header">
              <span className="section-eyebrow">Guestbook</span>
              <h2 className="section-title">R.S.V.P – Gửi Lời Chúc</h2>
              <hr className="section-title-rule" />
              <p className="section-subtitle">
                Sự hiện diện và lời chúc của bạn là món quà ý nghĩa nhất dành
                cho chúng tôi 💖
              </p>
            </div>

            <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="rsvp-name">
                  Họ và tên <span aria-hidden="true">*</span>
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Nhập họ và tên"
                  value={formValues.name}
                  onChange={handleFieldChange}
                  onBlur={handleFieldBlur}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'rsvp-name-error' : undefined}
                />
                {errors.name && (
                  <span
                    id="rsvp-name-error"
                    className="error-text"
                    role="alert"
                  >
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="rsvp-phone">
                  Số điện thoại <span aria-hidden="true">*</span>
                </label>
                <input
                  id="rsvp-phone"
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  pattern={PHONE_PATTERN}
                  placeholder="VD: 0901234567"
                  value={formValues.phone}
                  onChange={handleFieldChange}
                  onBlur={handleFieldBlur}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? 'rsvp-phone-error' : undefined
                  }
                />
                {errors.phone && (
                  <span
                    id="rsvp-phone-error"
                    className="error-text"
                    role="alert"
                  >
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="rsvp-message">
                  Lời chúc <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="rsvp-message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Gửi lời chúc đến cô dâu chú rể"
                  value={formValues.message}
                  onChange={handleFieldChange}
                  onBlur={handleFieldBlur}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'rsvp-message-error' : undefined
                  }
                />
                {errors.message && (
                  <span
                    id="rsvp-message-error"
                    className="error-text"
                    role="alert"
                  >
                    {errors.message}
                  </span>
                )}
              </div>

              {submitStatus && (
                <div
                  className={`rsvp-status rsvp-status--${submitStatus.type}`}
                  role={submitStatus.type === 'error' ? 'alert' : 'status'}
                >
                  {submitStatus.text}
                </div>
              )}

              <button
                type="submit"
                className="btn-cta rsvp-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Đang gửi...' : 'Gửi lời chúc'}
              </button>
            </form>
          </div>
        </section>

        {/* WEDDING INFO */}
        <section id="wedding-info" className="wedding-info-section">
          <div className="wedding-info-container">
            <div className="section-header-block">
              <span className="section-eyebrow">Save The Details</span>
              <h2 className="section-title">Thông Tin Tiệc</h2>
              <hr className="section-title-rule" />
              <p className="section-subtitle">
                Chúng tôi rất mong chờ được đón tiếp quý vị
              </p>
            </div>

            <div className="wedding-info-list">
              {WEDDING_PARTIES.map((party) => (
                <article
                  key={party.id}
                  className={`wedding-info-card ${
                    party.reverse ? 'wedding-info-card--reverse' : ''
                  }`}
                >
                  <div className="info-content">
                    <h3 className="info-title">{party.title}</h3>

                    <div className="info-meta">
                      <div className="info-meta-item">
                        <span className="info-meta-icon" aria-hidden="true">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect
                              x="3"
                              y="4"
                              width="18"
                              height="18"
                              rx="2"
                              ry="2"
                            />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                        </span>
                        <div className="info-meta-text">
                          <p className="info-time-solar">{party.dateSolar}</p>
                          <p className="info-time-lunar">{party.dateLunar}</p>
                        </div>
                      </div>

                      <div className="info-meta-item">
                        <span className="info-meta-icon" aria-hidden="true">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                        </span>
                        <p className="info-address">{party.address}</p>
                      </div>
                    </div>

                    <a
                      href={party.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cta info-button"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polygon points="3 11 22 2 13 21 11 13 3 11" />
                      </svg>
                      <span>Chỉ Đường</span>
                    </a>
                  </div>

                  <div className="info-map">
                    <iframe
                      src={party.embedUrl}
                      width="100%"
                      height="100%"
                      loading="lazy"
                      allowFullScreen
                      title={party.iframeTitle}
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <a
        href="#rsvp"
        aria-label="Gửi lời chúc mừng"
        aria-hidden={isRsvpVisible}
        tabIndex={isRsvpVisible ? -1 : 0}
        className={`floating-rsvp-cta ${isRsvpVisible ? 'is-hidden' : ''}`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <span>Gửi lời chúc mừng</span>
      </a>

      {/* LIGHTBOX MODAL */}
      {activePhoto && (
        <div
          className="lightbox-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox()
            }
          }}
        >
          <div
            ref={lightboxRef}
            className="lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`Xem ảnh cưới ${activePhotoIndex + 1} trên ${GALLERY_PHOTOS.length}`}
          >
            <div className="lightbox-topbar">
              <span className="lightbox-counter" aria-live="polite">
                {activePhotoIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
              <button
                ref={lightboxCloseBtnRef}
                type="button"
                className="lightbox-btn lightbox-close"
                aria-label="Đóng trình xem ảnh"
                onClick={closeLightbox}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </div>

            <div className="lightbox-stage">
              <button
                type="button"
                className="lightbox-btn lightbox-nav lightbox-nav--prev"
                aria-label="Ảnh trước"
                onClick={showPrevPhoto}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="lightbox-image"
              />

              <button
                type="button"
                className="lightbox-btn lightbox-nav lightbox-nav--next"
                aria-label="Ảnh tiếp theo"
                onClick={showNextPhoto}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default React.memo(LoveStory)
