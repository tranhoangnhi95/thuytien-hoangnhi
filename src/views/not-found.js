import React from 'react'
import { Helmet } from 'react-helmet'
import { Link } from 'react-router-dom'
import './not-found.css'

const NotFound = () => {
  return (
    <main className="not-found-page">
      <Helmet>
        <title>404 - Không tìm thấy trang | Hoàng Nhi &amp; Thủy Tiên</title>
      </Helmet>

      <div className="not-found-card">
        <span className="section-eyebrow">Hoàng Nhi &amp; Thủy Tiên</span>
        <h1 className="not-found-code">404</h1>
        <hr className="section-title-rule" />
        <h2 className="not-found-title">Không tìm thấy trang bạn yêu cầu</h2>
        <p className="not-found-desc">
          Có thể liên kết đã thay đổi hoặc không còn tồn tại. Mời bạn quay lại
          trang thiệp cưới chính nhé.
        </p>
        <Link to="/" className="btn-cta not-found-home-btn">
          Quay về trang chủ
        </Link>
      </div>
    </main>
  )
}

export default NotFound
