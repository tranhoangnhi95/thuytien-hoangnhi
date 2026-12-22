import React from 'react'
import ReactDOM from 'react-dom'
import { act, Simulate } from 'react-dom/test-utils'
import { MemoryRouter } from 'react-router-dom'
import LoveStory from '../views/love-story'
import NotFound from '../views/not-found'

const RSVP_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbxE67Z14NLjc2Sf-6A3wLJMdt5XdriD_wVRttc-mcB1eoqYSu6JHFpe5ydGQ5ZSqe0/exec'

describe('WED-UI-02 LoveStory & NotFound', () => {
  let container = null
  const originalFetch = global.fetch

  beforeEach(() => {
    container = document.createElement('div')
    document.body.appendChild(container)
  })

  afterEach(() => {
    if (container) {
      act(() => {
        ReactDOM.unmountComponentAtNode(container)
      })
      container.remove()
      container = null
    }
    global.fetch = originalFetch
    document.body.style.overflow = ''
    jest.restoreAllMocks()
  })

  const renderLoveStory = () => {
    act(() => {
      ReactDOM.render(<LoveStory />, container)
    })
  }

  test('1. Bao toan 100% 10 asset prod va khong chua noi dung placeholder/mau ngoai lai', () => {
    renderLoveStory()

    const expectedAssets = [
      '/assets/NEN01.webp',
      '/assets/NEN02.webp',
      '/assets/T_1.webp',
      '/assets/N_1.webp',
      '/assets/AB01_1.webp',
      '/assets/AB02_1.webp',
      '/assets/AB03_1.webp',
      '/assets/AB04_1.webp',
      '/assets/AB05_1.webp',
      '/assets/AB06_1.webp',
    ]

    const html = container.innerHTML
    expectedAssets.forEach((assetPath) => {
      expect(html).toContain(assetPath)
    })

    const imgSrcs = Array.from(container.querySelectorAll('img')).map((el) =>
      el.getAttribute('src')
    )
    const sourceSrcSets = Array.from(
      container.querySelectorAll('source')
    ).map((el) => el.getAttribute('srcset') || el.getAttribute('srcSet'))

    expect(imgSrcs).toContain('/assets/NEN01.webp')
    expect(sourceSrcSets).toContain('/assets/NEN02.webp')
    expect(imgSrcs).toContain('/assets/T_1.webp')
    expect(imgSrcs).toContain('/assets/N_1.webp')
    for (let i = 1; i <= 6; i += 1) {
      expect(imgSrcs).toContain(`/assets/AB0${i}_1.webp`)
    }

    const forbiddenStrings = [
      'pexels',
      'IvoryVows',
      'Julian &',
      'Milestone Stories',
      "Loved Ones' Notes",
      'Looking Ahead',
    ]

    forbiddenStrings.forEach((term) => {
      expect(html.toLowerCase()).not.toContain(term.toLowerCase())
    })
  })

  test('2. Mobile Navigation Drawer: mo/dong qua toggle/close button va dong bang phim Escape', () => {
    renderLoveStory()

    const toggleBtn = container.querySelector('button.site-nav__toggle')
    expect(toggleBtn).not.toBeNull()
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false')
    expect(container.querySelector('#mobile-nav-drawer')).toBeNull()

    // Mo drawer qua toggle button
    act(() => {
      Simulate.click(toggleBtn)
    })

    let drawer = container.querySelector('#mobile-nav-drawer')
    expect(drawer).not.toBeNull()
    expect(drawer.getAttribute('role')).toBe('dialog')
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('true')

    // Dong drawer qua nut close
    const closeBtn = container.querySelector('.nav-drawer__close')
    expect(closeBtn).not.toBeNull()
    act(() => {
      Simulate.click(closeBtn)
    })

    expect(container.querySelector('#mobile-nav-drawer')).toBeNull()
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false')

    // Mo lai va dong bang phim Escape
    act(() => {
      Simulate.click(toggleBtn)
    })
    expect(container.querySelector('#mobile-nav-drawer')).not.toBeNull()

    act(() => {
      document.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })
      )
    })

    expect(container.querySelector('#mobile-nav-drawer')).toBeNull()
    expect(toggleBtn.getAttribute('aria-expanded')).toBe('false')
  })

  test('3. Album Lightbox Modal: mo anh dau (1 / 6), Next (2 / 6), Prev (1 / 6), ArrowRight (2 / 6), Escape dong', () => {
    renderLoveStory()

    const firstPhotoBtn = container.querySelector('.gallery-item')
    expect(firstPhotoBtn).not.toBeNull()

    // Click anh dau tien mo dialog
    act(() => {
      Simulate.click(firstPhotoBtn)
    })

    const dialog = container.querySelector('.lightbox-dialog[role="dialog"]')
    expect(dialog).not.toBeNull()
    expect(container.querySelector('.lightbox-counter').textContent).toBe(
      '1 / 6'
    )
    expect(
      container.querySelector('.lightbox-image').getAttribute('src')
    ).toBe('/assets/AB01_1.webp')

    // Next -> 2 / 6
    const nextBtn = container.querySelector('.lightbox-nav--next')
    act(() => {
      Simulate.click(nextBtn)
    })
    expect(container.querySelector('.lightbox-counter').textContent).toBe(
      '2 / 6'
    )
    expect(
      container.querySelector('.lightbox-image').getAttribute('src')
    ).toBe('/assets/AB02_1.webp')

    // Prev -> 1 / 6
    const prevBtn = container.querySelector('.lightbox-nav--prev')
    act(() => {
      Simulate.click(prevBtn)
    })
    expect(container.querySelector('.lightbox-counter').textContent).toBe(
      '1 / 6'
    )
    expect(
      container.querySelector('.lightbox-image').getAttribute('src')
    ).toBe('/assets/AB01_1.webp')

    // ArrowRight -> 2 / 6
    act(() => {
      document.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })
      )
    })
    expect(container.querySelector('.lightbox-counter').textContent).toBe(
      '2 / 6'
    )
    expect(
      container.querySelector('.lightbox-image').getAttribute('src')
    ).toBe('/assets/AB02_1.webp')

    // Escape -> dong modal
    act(() => {
      document.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })
      )
    })
    expect(container.querySelector('.lightbox-dialog')).toBeNull()
  })

  test('4. RSVP Form (#rsvp): validate rong, SDT sai dinh dang, va POST JSON dung endpoint + hien thong bao cam on', async () => {
    const fetchMock = jest
      .fn()
      .mockResolvedValue({ ok: true, type: 'cors' })
    global.fetch = fetchMock

    renderLoveStory()

    const rsvpSection = container.querySelector('#rsvp')
    expect(rsvpSection).not.toBeNull()
    const form = rsvpSection.querySelector('form.rsvp-form')
    const nameInput = rsvpSection.querySelector('#rsvp-name')
    const phoneInput = rsvpSection.querySelector('#rsvp-phone')
    const messageInput = rsvpSection.querySelector('#rsvp-message')

    // Submit rong -> bao loi inline role="alert"
    act(() => {
      Simulate.submit(form)
    })

    const alertsAfterEmpty = rsvpSection.querySelectorAll('[role="alert"]')
    expect(alertsAfterEmpty.length).toBe(3)
    expect(rsvpSection.querySelector('#rsvp-name-error').textContent).toBe(
      'Vui lòng nhập họ tên'
    )
    expect(rsvpSection.querySelector('#rsvp-phone-error').textContent).toBe(
      'Vui lòng nhập số điện thoại'
    )
    expect(rsvpSection.querySelector('#rsvp-message-error').textContent).toBe(
      'Vui lòng nhập lời chúc'
    )
    expect(fetchMock).not.toHaveBeenCalled()

    // Nhap SDT sai dinh dang -> bao loi inline role="alert"
    act(() => {
      Simulate.change(phoneInput, {
        target: { name: 'phone', value: '12345' },
      })
    })
    act(() => {
      Simulate.submit(form)
    })

    expect(rsvpSection.querySelector('#rsvp-phone-error').textContent).toBe(
      'Số điện thoại không đúng định dạng'
    )
    expect(
      rsvpSection.querySelector('#rsvp-phone-error').getAttribute('role')
    ).toBe('alert')
    expect(fetchMock).not.toHaveBeenCalled()

    // Nhap du lieu hop le (tach moi Simulate.change thanh 1 act() rieng)
    act(() => {
      Simulate.change(nameInput, {
        target: { name: 'name', value: 'Khach Moi Test' },
      })
    })
    act(() => {
      Simulate.change(phoneInput, {
        target: { name: 'phone', value: '0901234567' },
      })
    })
    act(() => {
      Simulate.change(messageInput, {
        target: { name: 'message', value: 'Chuc mung hanh phuc!' },
      })
    })

    await act(async () => {
      Simulate.submit(form)
      await Promise.resolve()
    })

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(RSVP_ENDPOINT, {
      method: 'POST',
      body: JSON.stringify({
        name: 'Khach Moi Test',
        phone: '0901234567',
        message: 'Chuc mung hanh phuc!',
      }),
    })

    const statusEl = rsvpSection.querySelector('[role="status"]')
    expect(statusEl).not.toBeNull()
    expect(statusEl.textContent).toContain('Cảm ơn bạn đã gửi lời chúc')
  })

  test('5. Thong Tin Tiec (#wedding-info) & <NotFound />: render Nha Co Dau / Nha Chu Re, 2 iframe va Link to="/"', () => {
    renderLoveStory()

    const weddingInfo = container.querySelector('#wedding-info')
    expect(weddingInfo).not.toBeNull()
    expect(weddingInfo.textContent).toContain('Nhà Cô Dâu')
    expect(weddingInfo.textContent).toContain('Nhà Chú Rể')

    const iframes = weddingInfo.querySelectorAll('iframe')
    expect(iframes.length).toBe(2)
    const iframeTitles = Array.from(iframes).map((el) =>
      el.getAttribute('title')
    )
    expect(iframeTitles).toEqual(['Map Bride', 'Map Groom'])

    // Render <NotFound /> trong <MemoryRouter>
    act(() => {
      ReactDOM.render(
        <MemoryRouter>
          <NotFound />
        </MemoryRouter>,
        container
      )
    })

    const homeLink = container.querySelector('a[href="/"]')
    expect(homeLink).not.toBeNull()
    expect(homeLink.textContent).toContain('Quay về trang chủ')
  })
})
