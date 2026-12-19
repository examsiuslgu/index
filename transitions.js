// Маршрут, фокус и прокрутку обновляет приложение. Анимации не задерживают переход.
(() => {
  'use strict'

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const timing = { duration: 285, easing: 'cubic-bezier(.22,.74,.28,1)' }
  const active = bar => bar?.querySelector('a[aria-current]')
  let backgroundMotion

  // Координаты внутри панели не меняются при прокрутке страницы.
  function bounds(bar, element) {
    const box = element.getBoundingClientRect()
    const parent = bar.getBoundingClientRect()
    return { x: box.left - parent.left - bar.clientLeft, y: box.top - parent.top - bar.clientTop,
      width: box.width, height: box.height }
  }

  function selection(bar) {
    const link = active(bar)
    if (!link) return null
    // При быстром переключении продолжаем движение с текущей позиции.
    const pill = bar.querySelector('[data-moving-pill]')
    return { index: Array.from(bar.children).indexOf(link), ...bounds(bar, pill || link) }
  }

  // Внутри непрозрачного индикатора видна только попавшая под него часть подписи.
  // Внешние ссылки остаются на своих местах и принимают нажатия даже во время движения.
  function drawLabels(bar, pill, from, to, ink) {
    const track = document.createElement('span')
    Object.assign(track.style, { position: 'absolute', top: '0', left: -to.x + 'px', color: ink })
    for (const link of bar.querySelectorAll('a')) {
      const label = document.createElement('span')
      const box = bounds(bar, link)
      const style = getComputedStyle(link)
      Object.assign(label.style, {
        position: 'absolute', left: box.x + 'px', width: box.width + 'px', height: to.height + 'px',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: style.columnGap,
        fontWeight: style.fontWeight, fontSize: style.fontSize, whiteSpace: 'nowrap'
      })
      const original = link.querySelector('.icon')
      if (original && getComputedStyle(original).display !== 'none') {
        const icon = original.cloneNode(true)
        icon.style.width = getComputedStyle(original).width
        label.append(icon)
      }
      label.append(link.textContent.trim())
      track.append(label)
    }
    pill.append(track)
    track.animate([{ left: -from.x + 'px' }, { left: -to.x + 'px' }], timing)
  }

  function slide(bar, from) {
    const selected = active(bar)
    if (!from || !selected) return
    const to = bounds(bar, selected)
    if (Math.abs(to.x - from.x) < 1 && Math.abs(to.width - from.width) < 1) return

    const links = Array.from(bar.querySelectorAll('a'))
    const inactive = links.find(link => link !== selected)
    if (!inactive) return
    const style = getComputedStyle(selected)
    const primary = bar.id === 'navigation'
    const muted = getComputedStyle(inactive).color
    const pill = document.createElement('span')
    pill.dataset.movingPill = ''
    pill.setAttribute('aria-hidden', 'true')
    bar.style.position = 'relative'
    bar.style.isolation = 'isolate'
    Object.assign(pill.style, {
      position: 'absolute', pointerEvents: 'none', zIndex: primary ? '1' : '-1', overflow: 'hidden',
      background: style.backgroundColor, boxShadow: style.boxShadow, borderRadius: style.borderRadius,
      left: to.x + 'px', top: to.y + 'px', width: to.width + 'px', height: to.height + 'px'
    })
    bar.append(pill)
    if (primary) drawLabels(bar, pill, from, to, style.color)
    for (const link of links) {
      const off = { color: muted, backgroundColor: 'transparent', boxShadow: 'none' }
      link.animate([off, { ...off, color: primary ? muted : getComputedStyle(link).color }], timing)
    }
    const animation = pill.animate([
      { left: from.x + 'px', width: from.width + 'px' },
      { left: to.x + 'px', width: to.width + 'px' }
    ], timing)
    animation.onfinish = animation.oncancel = () => pill.remove()
  }

  function reveal(selector) {
    for (const element of document.querySelectorAll(selector)) {
      element.animate([
        { opacity: .15, transform: 'translateY(9px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], timing)
    }
  }

  function glow() {
    const style = getComputedStyle(document.querySelector('.bloom'))
    return { transform: style.transform, top: parseFloat(style.top), opacity: style.opacity }
  }

  window.transitionPortal = render => {
    if (motion.matches || !Element.prototype.animate) return render()
    const mode = selection(document.querySelector('#navigation'))
    const subject = selection(document.querySelector('.course-tabs'))
    const before = glow()
    backgroundMotion?.cancel()
    render()
    const nav = document.querySelector('#navigation')
    const courses = document.querySelector('.course-tabs')
    slide(nav, mode)
    slide(courses, subject)

    if (!subject || !courses) {
      const after = glow()
      backgroundMotion = document.querySelector('.bloom').animate([
        { transform: `translateY(${before.top - after.top}px) ${before.transform}`, opacity: before.opacity },
        { transform: after.transform, opacity: after.opacity }
      ], { ...timing, duration: 380 })
      reveal('.workspace, .hero, .disciplines')
    } else if (subject.index !== selection(courses).index) {
      reveal('.workspace-heading, .mode-content')
    } else if (mode?.index === selection(nav)?.index && document.querySelector('#reader')) {
      reveal('#reader')
    } else {
      reveal('.mode-content')
    }
  }
})()
