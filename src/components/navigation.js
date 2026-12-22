import React, { useCallback, useEffect, useRef, useState } from 'react'
import './navigation.css'

const NAV_LINKS = [
  { href: '#invitation', label: 'Lời mời' },
  { href: '#timeline', label: 'Câu chuyện' },
  { href: '#gallery', label: 'Album' },
  { href: '#wedding-info', label: 'Thông tin tiệc' },
]

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const toggleBtnRef = useRef(null)
  const closeBtnRef = useRef(null)
  const drawerRef = useRef(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false)
  }, [])

  useEffect(() => {
    if (isDrawerOpen) {
      wasOpenRef.current = true
      const prevOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'

      if (closeBtnRef.current) {
        closeBtnRef.current.focus()
      }

      const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          closeDrawer()
          return
        }

        if (event.key !== 'Tab' || !drawerRef.current) {
          return
        }

        const focusables = drawerRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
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

      document.addEventListener('keydown', handleKeyDown)
      return () => {
        document.body.style.overflow = prevOverflow
        document.removeEventListener('keydown', handleKeyDown)
      }
    }

    if (wasOpenRef.current && toggleBtnRef.current) {
      toggleBtnRef.current.focus()
      wasOpenRef.current = false
    }

    return undefined
  }, [isDrawerOpen, closeDrawer])

  return (
    <>
      <header className={`site-nav ${isScrolled ? 'site-nav--scrolled' : ''}`}>
        <div className="site-nav__inner">
          <a href="#hero" className="site-nav__brand" aria-label="Hoàng Nhi & Thủy Tiên — Về đầu trang">
            <svg
              className="site-nav__brand-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 21s-7-4.5-9.2-9A5.4 5.4 0 0 1 12 6.2 5.4 5.4 0 0 1 21.2 12C19 16.5 12 21 12 21Z" />
            </svg>
            <span className="site-nav__brand-text">
              Hoàng Nhi <span className="site-nav__amp">&amp;</span> Thủy Tiên
            </span>
          </a>

          <nav className="site-nav__links" aria-label="Điều hướng chính">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="site-nav__link">
                {item.label}
              </a>
            ))}
            <a href="#rsvp" className="site-nav__cta">
              Gửi lời chúc
            </a>
          </nav>

          <button
            ref={toggleBtnRef}
            type="button"
            className="site-nav__toggle"
            aria-label="Mở menu điều hướng"
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsDrawerOpen(true)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>
      </header>

      {isDrawerOpen && (
        <div
          className="nav-drawer-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeDrawer()
            }
          }}
        >
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            className="nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu điều hướng"
          >
            <div className="nav-drawer__header">
              <span className="nav-drawer__title">
                Hoàng Nhi <span>&amp;</span> Thủy Tiên
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                className="nav-drawer__close"
                aria-label="Đóng menu điều hướng"
                onClick={closeDrawer}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </div>

            <nav className="nav-drawer__body" aria-label="Menu di động">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="nav-drawer__link"
                  onClick={closeDrawer}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#rsvp"
                className="btn-cta nav-drawer__cta"
                onClick={closeDrawer}
              >
                Gửi lời chúc
              </a>
            </nav>

            <p className="nav-drawer__date">12 · 04 · 2026</p>
          </div>
        </div>
      )}
    </>
  )
}

export default Navigation
