import React from 'react'
import './footer.css'

const FOOTER_LINKS = [
  { href: '#invitation', label: 'Lời mời' },
  { href: '#timeline', label: 'Câu chuyện' },
  { href: '#gallery', label: 'Album' },
  { href: '#rsvp', label: 'Gửi lời chúc' },
  { href: '#wedding-info', label: 'Thông tin tiệc' },
]

const Footer = () => {
  const handleBackToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__ornament" aria-hidden="true">
          <span className="site-footer__line" />
          <svg
            className="site-footer__heart"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span className="site-footer__line" />
        </div>

        <p className="site-footer__thank-you">
          Thank you for being part of our journey.
        </p>

        <p className="site-footer__couple">Hoàng Nhi &amp; Thủy Tiên</p>

        <p className="site-footer__date">12 · 04 · 2026</p>

        <nav className="site-footer__nav" aria-label="Điều hướng chân trang">
          {FOOTER_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="site-footer__link">
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="site-footer__top-btn"
          onClick={handleBackToTop}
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
            <polyline points="18 15 12 9 6 15" />
          </svg>
          <span>Về đầu trang</span>
        </button>
      </div>
    </footer>
  )
}

export default Footer
