(() => {
  'use strict'
  const { courses, edition } = window.PORTAL_DATA
  const student = window.PORTAL_STUDENT
  const library = window.PORTAL_LIBRARY
  const get = selector => document.querySelector(selector)
  const main = get('#content')
  const dialog = get('#sheet')
  const storeKey = 'ius-lgu.progress.' + edition
  const glyphs = {
    home: '<path d="M3 10.3 12 3l9 7.3v9.2A1.5 1.5 0 0 1 19.5 21H15v-7H9v7H4.5A1.5 1.5 0 0 1 3 19.5z"/>',
    book: '<path d="M12 6.2C9.7 4.5 6.2 4 2 4.6V19c3.9-.6 7.5 0 10 1.6 2.5-1.6 6.1-2.2 10-1.6V4.6c-4.2-.6-7.7-.1-10 1.6Zm0 0v14.4"/>',
    library: '<path d="M3 4h4v16H3zM10 4h4v16h-4zM16 5l3.6-.9 3.9 15.4-3.6.9zM3 8h4m3 0h4"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zm0 0v6h6M8 13h8m-8 4h6"/>',
    saveFile: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
    quiz: '<rect x="4" y="4.3" width="16" height="17.2" rx="3"/><rect x="8" y="2" width="8" height="4.5" rx="1.7" fill="var(--icon-bg,none)"/><path d="m8 13.5 2.5 2.5 5.5-5.5"/>',
    exam: '<path d="m1.7 9 10.3-5 10.3 5L12 14zm4 2.1v5.5q6.3 5.6 12.6 0v-5.5M22 9.5V16"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M3 10h18m-13 5h.2m3.7 0h.2m3.8 0h.2"/>',
    people: '<circle cx="9" cy="7.5" r="3.3"/><path d="M2.5 21v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2M16 4.3a3.3 3.3 0 0 1 0 6.4m2 3.5a4.8 4.8 0 0 1 3.5 4.8v2"/>',
    copy: '<rect x="8" y="8" width="12.5" height="12.5" rx="2.1"/><path d="M16 4H6a2 2 0 0 0-2 2v10"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.8 7 8.2 6 8.2-6"/>',
    phone: '<path d="M5 3.5h3L10 8l-2.2 2a13 13 0 0 0 6.2 6.2l2-2.2 4.5 2v3a1.6 1.6 0 0 1-1.6 1.6C10.4 20.6 3.4 13.6 3.4 5.1A1.6 1.6 0 0 1 5 3.5Z"/>',
    bookmark: '<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5v16l-6-4-6 4z"/>',
    moon: '<path d="M20.9 14.4A9.1 9.1 0 0 1 9.6 3.1a9.1 9.1 0 1 0 11.3 11.3Z"/>',
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42"/>',
    shuffle: '<path d="M3 6h2.5c5.5 0 7.5 12 13 12H21M17.5 14.5 21 18l-3.5 3.5M3 18h2.5c1.6 0 3-1.1 4.3-2.7M14.2 8.7C15.5 7 17 6 18.5 6H21M17.5 2.5 21 6l-3.5 3.5"/>',
    stats: '<path stroke-width="2.6" d="M5 19v-5m7 5V5m7 14V9"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
    list: '<path d="M8.5 5.5H21M8.5 12H21M8.5 18.5H21M3 5.5h.6M3 12h.6M3 18.5h.6" stroke-width="2.2"/>',
    diagonal: '<path d="M5.5 18.5 18 6M6.5 6H18v11.5"/>',
    right: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
    left: '<path d="M20 12H4m7-7-7 7 7 7"/>',
    info: '<circle cx="12" cy="12" r="9.3"/><path d="M12 11v5m0-9v.3"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    check: '<path d="M4.2 12.6 9.5 18 20 6.6"/>',
    clock: '<circle cx="12" cy="12" r="9.3"/><path d="M12 6.8V12l3.6 2.3"/>',
    ticket: '<path d="M3.3 5h17.4A1.3 1.3 0 0 1 22 6.3V10a2 2 0 0 0 0 4v3.7a1.3 1.3 0 0 1-1.3 1.3H3.3A1.3 1.3 0 0 1 2 17.7V14a2 2 0 0 0 0-4V6.3A1.3 1.3 0 0 1 3.3 5ZM15 5v2m0 4v2m0 4v2"/>',
    search: '<circle cx="10.6" cy="10.6" r="6.8"/><path d="m16 16 5 5"/>',
    reset: '<path d="M4 11a8 8 0 1 1 2 6M4 4v7h7"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>'
  }
  const icon = (name, size = 20) => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[name]}</svg>`
  const art = c => `<span class="art ${c.art}" aria-hidden="true"></span>`
  const esc = value => String(value ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[m]))
  const plural = new Intl.PluralRules('ru')
  const count = (n, one, few, many) => n + ' ' + ({one, few, many}[plural.select(n)] || many)
  const topicsCount = n => count(n, 'тема', 'темы', 'тем')
  const quizCount = n => count(n, 'тест', 'теста', 'тестов')
  const ticketCount = n => count(n, 'билет', 'билета', 'билетов')
  const questionsCount = n => count(n, 'вопрос', 'вопроса', 'вопросов')
  const key = (c, id) => c.id + '/' + id
  const courseById = id => courses.find(c => c.id === id)
  const byTopic = (c, id) => c.topics.find(t => t.id === id)
  const nav = [
    ['home', 'home', 'Главная'], ['theory', 'book', 'Теория'],
    ['tests', 'quiz', 'Тесты'], ['exam', 'exam', 'Экзамен'], ['schedule', 'calendar', 'Расписание']
  ]
  function migrateProgress() {
    const previous = JSON.parse(localStorage.getItem('ius-lgu.progress.materials-2'))
    const earlier = previous ? null : JSON.parse(localStorage.getItem('ius-lgu.progress.materials-1'))
    const progress = previous || earlier || JSON.parse(localStorage.getItem('ius-lgu.progress.demo-1')) || {}
    const updatedCourses = new Set(['philosophy', 'history'])
    const keep = (group, accepts) => {
      progress[group] = Object.fromEntries(
        Object.entries(progress[group] || {}).filter(([path]) => accepts(path.split('/')[0]))
      )
    }

    // У пробных тестов этих двух дисциплин был другой порядок вопросов.
    // Их попытки и баллы остаются в хранилище предыдущей версии.
    for (const group of ['attempts', 'results']) keep(group, id => !updatedCourses.has(id))
    if (!previous) {
      const keepTheoryAndExams = id => earlier && courseById(id) && !updatedCourses.has(id)
      progress.bookmarks = (progress.bookmarks || []).filter(path => keepTheoryAndExams(path.split('/')[1]))
      for (const group of ['studied', 'lastTopic', 'exams', 'reviewed']) keep(group, keepTheoryAndExams)
    }
    return progress
  }
  let persistent = true
  let saved = {}
  try {
    saved = JSON.parse(localStorage.getItem(storeKey)) || migrateProgress()
  } catch { persistent = false }
  const state = {
    layout: 'grid', bookmarks: [], studied: {}, lastTopic: {}, results: {}, attempts: {},
    exams: {}, reviewed: {}, practice: {}, duration: 30, course: courses[0].id,
    scheduleWeek: 'even', scheduleDay: '', sessionGroup: '', ...saved
  }
  let activeMode, course, currentId, timer, toastHandle
  const save = () => {
    try { localStorage.setItem(storeKey, JSON.stringify(state)) }
    catch {
      if (persistent) notify('Браузер не смог сохранить данные. Изменения доступны до закрытия страницы.')
      persistent = false
    }
  }
  function notify(message) {
    const toast = get('#toast')
    clearTimeout(toastHandle)
    toast.textContent = message
    toast.classList.add('visible')
    toastHandle = setTimeout(() => toast.classList.remove('visible'), 2600)
  }
  function renderHeader() {
    get('#navigation').innerHTML = nav.map(([path, glyph, label]) => `
      <a href="#${path}${path === 'home' || path === 'schedule' ? '' : '/' + course.id}" ${activeMode === path ? 'aria-current="page"' : ''}>
        ${icon(glyph, 19)}<span>${label}</span>
      </a>`).join('')
    get('#bookmarks').innerHTML = icon('bookmark', 21)
    get('#library').innerHTML = icon('library', 21) + '<span>Материалы и учебники</span>'
    get('#bookmarks').classList.toggle('has-marks', state.bookmarks.length > 0)
    get('#about').innerHTML = icon('info', 16) + 'О портале'
    updateTheme()
  }
  function updateTheme() {
    const dark = document.documentElement.dataset.theme === 'dark'
    get('#theme').innerHTML = icon(dark ? 'sun' : 'moon', 21)
    const label = dark ? 'Включить светлую тему' : 'Включить тёмную тему'
    get('#theme').setAttribute('aria-label', label)
    get('#theme').title = label
    get('meta[name=theme-color]').content = dark ? '#151519' : '#f5f5f7'
  }
  function homePage() {
    return `<section class="hero" aria-labelledby="headline">
      <div class="hero-text">
        <h1 id="headline">Подготовка <br>к зачётам <span class="last-words">и сессиям<span class="period">.</span></span></h1>
        <p>Теория, тесты и билеты <br class="desk-break">по гуманитарным дисциплинам.</p>
        <div class="hero-actions">
          <button type="button" class="btn primary" data-action="random-all">${icon('shuffle')}Случайный билет</button>
          <button type="button" class="btn glass" data-action="progress">${icon('stats')}Мой прогресс</button>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="cap-shadow"></div>
        <i class="bubble b1"></i><i class="bubble b2"></i><i class="bubble b3"></i>
        <img class="cap" src="assets/cap.png" width="1536" height="1024" alt="" fetchpriority="high" draggable="false">
      </div>
    </section>
    <section class="disciplines" aria-labelledby="subjects-title">
      <div class="section-top">
        <h2 id="subjects-title">Дисциплины</h2>
        <div class="layout-switch glass" role="group" aria-label="Вид дисциплин">
          ${[['grid','Плитка'], ['list','Список']].map(([value,label]) => `<button type="button" data-action="layout" data-value="${value}" aria-label="${label}" title="${label}" aria-pressed="${state.layout === value}">${icon(value,18)}</button>`).join('')}
        </div>
      </div>
      <div id="subjects" class="subject-grid ${state.layout === 'list' ? 'as-list' : ''}">
        ${courses.map(c => `<a class="subject glass ${c.art}-card" href="#theory/${c.id}" title="${esc(c.name)}" aria-label="${esc(c.name)}">
          ${art(c)}<span class="open-arrow">${icon('diagonal',20)}</span>
          <span class="subject-title"><span class="short-name">${esc(c.short)}</span><span class="full-name">${esc(c.name)}</span></span>
          <span class="subject-meta">
            ${c.sources ? `<span class="question-number">${questionsCount(c.topics.length)}</span><span class="short-number">${topicsCount(c.topics.length)}</span>` : topicsCount(c.topics.length)}
            <i></i><span class="quiz-number">${quizCount(c.quizzes.length)}</span><i></i>${ticketCount(c.tickets.length)}
          </span>
        </a>`).join('')}
      </div>
    </section>`
  }

  function workspace() {
    const title = nav.find(n => n[0] === activeMode)[2]
    const tabLabel = c => c.tab
      ? `<span class="wide-tab">${esc(c.short)}</span><span class="compact-tab">${esc(c.tab)}</span>`
      : esc(c.short)
    return `<div class="workspace">
      <nav class="course-tabs glass" aria-label="Дисциплины">
        ${courses.map(c => `<a href="#${activeMode}/${c.id}" ${c.id === course.id ? 'aria-current="page"' : ''} title="${esc(c.name)}" aria-label="${esc(c.name)}">${art(c)}${tabLabel(c)}</a>`).join('')}
      </nav>
      <div class="workspace-heading"><h1>${esc(course.name)}</h1></div>
      <section aria-label="${title}" class="mode-content">${activeMode === 'theory' ? theory() : activeMode === 'tests' ? tests() : exam()}</section>
    </div>`
  }
  function markButton(path, label) {
    const marked = state.bookmarks.includes(path)
    const text = marked ? 'Удалить из закладок' : 'Добавить в закладки'
    return `<button class="icon-btn subtle" data-action="mark" data-value="${path}" title="${text}" aria-label="${text} · ${esc(label)}" aria-pressed="${marked}">${icon('bookmark')}</button>`
  }
  // В index.html документы доступны по локальным путям. В автономной сборке они встроены.
  const sourceURLs = new Map()
  function embeddedURL(path, encoded, type) {
    if (!encoded) return path
    if (!sourceURLs.has(path)) {
      const parts = []
      if (typeof Uint8Array.fromBase64 === 'function') {
        parts.push(Uint8Array.fromBase64(encoded))
      } else {
        // Декодируем небольшими порциями, чтобы открывать и большие учебники.
        const chunkSize = 65536
        for (let offset = 0; offset < encoded.length; offset += chunkSize) {
          const text = atob(encoded.slice(offset, offset + chunkSize))
          parts.push(Uint8Array.from(text, ch => ch.charCodeAt(0)))
        }
      }
      sourceURLs.set(path, URL.createObjectURL(new Blob(parts, {type})))
    }
    return sourceURLs.get(path)
  }
  function sourceURL(file) {
    return embeddedURL('materials/' + file, window.PORTAL_PDFS?.[file], 'application/pdf')
  }
  function sourceLink(role, pages, label) {
    const file = course.sources[role]
    const range = pages?.length ? ' · с. ' + (pages.length === 1 ? pages[0] : pages[0] + '–' + pages.at(-1)) : ''
    const description = file.name + range + ' · Открыть в новой вкладке'
    return `<a class="source-link" href="${sourceURL(file.file)}#page=${pages?.[0] || 1}" target="_blank" rel="noopener" title="${esc(description)}" aria-label="${esc(description)}">
      ${esc(label || file.name)}${range}${icon('diagonal',15)}
    </a>`
  }
  const studentViews = {
    classes: {href: '#schedule', icon: 'calendar', label: 'Занятия', title: 'Расписание занятий',
      description: 'Юридический факультет · 1-й курс, группа 3', file: 'student-schedule.pdf', sourceLabel: 'Расписание в PDF'},
    sessions: {href: '#schedule/sessions', icon: 'exam', label: 'Сессии', title: 'Расписание сессий',
      description: 'Юридический факультет · 1-й курс · 2026/27 учебный год'},
    contacts: {href: '#schedule/contacts', icon: 'people', label: 'Преподаватели', title: 'Преподаватели',
      description: 'Нажмите на почту или номер, чтобы скопировать.', file: 'student-contacts.pdf', sourceLabel: 'Список в PDF'}
  }
  function referencePage(view, session, stage) {
    const {title, description, file, sourceLabel} = view
    const content = view === studentViews.sessions ? sessionPage(session, stage)
      : view === studentViews.contacts ? contactPage() : schedulePage()
    return `<div class="workspace student-page">
      <nav class="glass student-tabs" aria-label="Учебное расписание">
        ${Object.values(studentViews).map(item => `<a href="${item.href}" ${item === view ? 'aria-current="page"' : ''}>
          ${icon(item.icon,18)}${item.label}
        </a>`).join('')}
      </nav>
      <div class="workspace-heading student-heading">
        <div>
          <h1>${title}</h1>
          <p class="muted">${description}</p>
        </div>
        ${file ? `<a class="source-link glass student-source" href="${sourceURL(file)}" target="_blank" rel="noopener">
          ${icon('book',17)}${sourceLabel}${icon('diagonal',15)}
        </a>` : ''}
      </div>
      ${content}
    </div>`
  }
  const sessionStages = [
    ['main', 'Основная'], ['retakes', 'Пересдачи'], ['commissions', 'Комиссии']
  ]
  const sessionPath = (session, stage) => '#schedule/sessions/' + session + '/' + stage
  const sessionDate = new Intl.DateTimeFormat('ru-RU', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'})
  const sessionWeekday = new Intl.DateTimeFormat('ru-RU', {weekday:'long', timeZone:'UTC'})
  function sessionPage(session, stage) {
    const type = session === 'exams' ? 'exams' : 'credits'
    const mode = sessionStages.some(([id]) => id === stage) ? stage : 'main'
    const table = student.sessions[type]
    const mainSession = mode === 'main'
    const image = table.images[mainSession ? 'main' : 'followup']
    const imageURL = embeddedURL('assets/sessions/' + image, window.PORTAL_SESSION_IMAGES?.[image], 'image/png')
    const groupFilter = type === 'credits' && mainSession
    return `<div class="glass panel session-settings">
      <div class="session-switches">
        <nav class="week-switch session-switch session-type" aria-label="Вид сессии">
          ${Object.entries(student.sessions).map(([id,item]) => `<a href="${sessionPath(id, mode)}" ${id === type ? 'aria-current="page"' : ''}>${item.label}</a>`).join('')}
        </nav>
        <nav class="week-switch session-switch session-stage" aria-label="Этап сессии">
          ${sessionStages.map(([id,label]) => `<a href="${sessionPath(type, id)}" ${id === mode ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
        </nav>
      </div>
      <div class="session-info">
        <div>
          <h2>${table.title}</h2>
          <p class="muted small">${mainSession ? 'Гражданское право' : 'Уголовное право и гражданское право'} · Очная форма</p>
          ${mainSession && table.dates ? `<p class="muted small">Сроки сессии · ${table.dates}</p>` : ''}
        </div>
        <div class="session-tools">
          ${groupFilter ? `<label class="schedule-day-select"><span>Группа</span><select id="session-group">
            ${[['','Все группы'],['3','Группа 3'],['4','Группа 4']].map(([value,label]) =>
              `<option value="${value}" ${value === state.sessionGroup ? 'selected' : ''}>${label}</option>`).join('')}
          </select></label>` : ''}
          <a class="source-link glass student-source" href="${imageURL}" target="_blank" rel="noopener">${icon('book',17)}Снимок расписания${icon('diagonal',15)}</a>
        </div>
      </div>
    </div>
    <div class="session-timeline">
      ${sessionRows(table[mode], groupFilter ? state.sessionGroup : '')}
    </div>`
  }
  function sessionRows(entries, group) {
    const days = new Map()
    for (const [date, time, subject, kind, teacher, place, number] of entries) {
      if (group && String(number) !== group) continue
      if (!days.has(date)) days.set(date, [])
      days.get(date).push(`<li class="session-event">
        <span class="session-time">${esc(time)}</span>
        <div>
          <h3>${esc(student.subjects[subject])}</h3>
          ${teacher ? `<p class="muted lesson-teacher">${esc(student.teachers[teacher])}</p>` : ''}
          <div class="lesson-labels">
            <span class="lesson-note">${esc(kind)}</span>
            <span class="lesson-place">${esc(place)}</span>
            ${number ? `<span class="lesson-place">Группа ${number}</span>` : ''}
          </div>
        </div>
      </li>`)
    }
    return [...days].map(([date,items]) => `<section class="glass panel session-day">
      <div class="session-date">
        <span class="muted small">${sessionWeekday.format(new Date(date))}</span>
        <h2><time datetime="${date}">${sessionDate.format(new Date(date)).replace(/\sг\.$/u, '')}</time></h2>
      </div>
      <ul class="schedule-periods">${items.join('')}</ul>
    </section>`).join('')
  }
  function schedulePage() {
    return `<div class="glass panel schedule-filter">
      <div><strong>Осенний семестр 2026/27</strong><p class="small muted">01.09.2026 — 31.12.2026</p></div>
      <div class="schedule-controls">
        <div class="week-switch" role="group" aria-label="Неделя">
          ${[['even','Чётная'],['odd','Нечётная']].map(([value,label]) =>
            `<button type="button" data-action="schedule-week" data-value="${value}" aria-pressed="${state.scheduleWeek === value}">${label}</button>`).join('')}
        </div>
        <label class="schedule-day-select"><span>День</span><select id="schedule-day" aria-label="День недели">
          <option value="">Все дни</option>
          ${student.days.map(({name}) => `<option value="${esc(name)}" ${name === state.scheduleDay ? 'selected' : ''}>${esc(name)}</option>`).join('')}
        </select></label>
      </div>
    </div>
    <div class="student-grid schedule-grid" aria-label="Занятия по дням">${scheduleDays()}</div>
    <aside class="glass panel student-note student-note-contact">
      <div><h2>Контакт в расписании</h2><p class="muted">Карасева Я. В.</p></div>
      ${copyButton('470-56-74', 'phone', 'Карасева Я. В.')}
    </aside>`
  }
  function scheduleDays() {
    return student.days.filter(({name}) => !state.scheduleDay || state.scheduleDay === name).map(({name,periods}) => {
      const entries = periods.flatMap(([number, even, odd = even]) => {
        const lessons = state.scheduleWeek === 'odd' ? odd : even
        if (!lessons.length) return []
        return `<li class="schedule-period">
          <span class="period-number" aria-label="Пара ${number}">${number}</span>
          <div class="period-lessons">${lessons.map(scheduleLesson).join('')}</div>
        </li>`
      }).join('')
      return `<section class="glass panel day-card"><h2>${esc(name)}</h2>
        ${entries ? `<ol class="schedule-periods">${entries}</ol>` : '<p class="muted">Занятий нет</p>'}
      </section>`
    }).join('')
  }
  function scheduleLesson([subject, type, teacher, place, note]) {
    return `<div class="schedule-lesson">
      <h3>${esc(student.subjects[subject])}</h3>
      <p class="muted lesson-teacher">${esc(type)} · ${esc(student.teachers[teacher])}</p>
      <div class="lesson-labels">
        <span class="lesson-place">${esc(place)}</span>
        ${note ? `<span class="lesson-note">${esc(note)}</span>` : ''}
      </div>
    </div>`
  }
  function copyButton(value, kind, name) {
    const label = kind === 'phone' ? 'Копировать номер' : 'Копировать почту'
    return `<button type="button" class="contact-copy" data-action="copy-contact" data-kind="${kind}" data-value="${esc(value)}"
      title="${label}" aria-label="${label} · ${esc(name)} · ${esc(value)}">
      ${icon(kind,17)}<span>${esc(value)}</span>${icon('copy',17)}
    </button>`
  }
  function contactPage() {
    return `<div class="student-grid contacts-grid">
      ${student.contacts.map(({subject,name,email,phone}) => `<article class="glass panel contact-card">
        <p class="contact-subject muted">${esc(subject)}</p>
        <h2>${esc(name)}</h2>
        <div class="contact-values">
          ${copyButton(email, 'mail', name)}
          ${phone ? copyButton(phone, 'phone', name) : `<p class="contact-missing small muted">${icon('phone',17)}Телефон не указан</p>`}
        </div>
      </article>`).join('')}
    </div>
    <aside class="glass panel student-note">
      <h2>Заявления</h2>
      <p class="muted">На имя декана юридического факультета Марины Владимировны Рыбкиной.</p>
    </aside>`
  }
  async function copyContact(button) {
    const {value, kind} = button.dataset
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // Поддержка локальных HTML в браузерах, где API буфера обмена отключён.
      const field = document.createElement('textarea')
      field.value = value
      field.readOnly = true
      field.className = 'clipboard-field'
      document.body.append(field)
      let copied = false
      try {
        field.select()
        copied = document.execCommand('copy')
      } catch {
        // Если браузер запретил оба способа, откроется поле для ручного копирования.
      } finally {
        field.remove()
        if (button.isConnected) button.focus({preventScroll:true})
      }
      if (!copied) {
        if (!button.isConnected) return
        showSheet('Скопируйте контакт', `<label class="copy-dialog">Буфер обмена недоступен. Контакт выделен для копирования.
          <input readonly value="${esc(value)}"></label>`)
        const input = dialog.querySelector('input')
        input.focus()
        input.select()
        return
      }
    }
    notify(kind === 'phone' ? 'Номер скопирован' : 'Почта скопирована')
  }
  const rich = str => esc(str)
    .replace(/\*\*([^*]+?)\*\*/g,'<strong>$1</strong>')
    .replace(/([a-zа-яё])_([a-zа-яё0-9]+)/giu,'$1<sub>$2</sub>')
  function blockHTML(b) {
    if (b.type === 'ul' || b.type === 'ol') {
      return `<${b.type}>${b.items.map(item => `<li>${rich(item)}</li>`).join('')}</${b.type}>`
    }
    if (b.type === 'h') return `<h4>${rich(b.text)}</h4>`
    if (b.type === 'table') {
      const [head,...rows] = b.rows
      return `<div class="table-wrap" tabindex="0" role="region" aria-label="Сравнительная таблица"><table>
        <thead><tr>${head.map(text => `<th scope="col">${rich(text)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(row => `<tr>${row.map((text,i) => i
          ? `<td data-label="${esc(head[i].replaceAll('**',''))}">${rich(text)}</td>` : `<th scope="row">${rich(text)}</th>`).join('')}</tr>`).join('')}</tbody>
      </table></div>`
    }
    const formula = /^\*\*[^*]*=[^*]*\*\*$/.test(b.text)
    return `<p${formula ? ' class="formula"' : ''}>${rich(b.text)}</p>`
  }
  function lesson(topic, review = false) {
    if (topic.blocks) {
      if (review) return `<div class="prose materials"><div class="answer-copy">${topic.blocks.map(blockHTML).join('')}</div></div>`
      const title = course.id === 'tgp' ? 'Краткий курс' : 'Ответы и теория'
      return `<div class="prose materials">
        <div class="answer-copy">${topic.blocks.map(blockHTML).join('')}</div>
        <div class="references">
          ${sourceLink('answers',topic.pages,title)}
          ${sourceLink('questions',[topic.questionPage],'Перечень вопросов')}
        </div>
        ${topic.related ? `<a class="related-answer" href="#theory/${course.id}/${topic.related}">Другой ответ на этот вопрос · № ${topic.related} ${icon('right',16)}</a>` : ''}
        ${topic.notes?.length ? `<div class="more-notes">
          <h3>Из основного конспекта</h3>
          ${topic.notes.map(note => `<details class="note-fragment">
            <summary><span>${esc(note.title)}</span>${icon('chevron',18)}</summary>
            ${note.note ? `<p class="source-note">${esc(note.note)}</p>` : ''}
            <div class="answer-copy">${note.blocks.map(blockHTML).join('')}</div>
            <div class="references">${sourceLink('notes',note.pages,note.number ? 'Конспект, № ' + note.number : 'Конспект')}</div>
          </details>`).join('')}
        </div>` : ''}
      </div>`
    }
    return `<div class="prose">
      <p class="lead">${esc(topic.lead)}</p>
      ${topic.details.map(t => `<p>${esc(t)}</p>`).join('')}
      ${topic.example ? `<div class="example"><strong>Пример</strong>${esc(topic.example)}</div>` : ''}
      ${topic.source ? `<small>${esc(topic.source)}</small>` : ''}
    </div>`
  }
  function studiedCount() {
    return course.topics.filter(t => state.studied[key(course,t.id)]).length + ' из ' + course.topics.length
  }
  function sections() {
    const byName = new Map()
    for (const t of course.topics) {
      if (!byName.has(t.section)) byName.set(t.section, [])
      byName.get(t.section).push(t.number)
    }
    return `<select id="topic-section" aria-label="Раздел курса">
      <option value="">Все разделы</option>
      ${Array.from(byName,([name,items]) => `<option value="${esc(name)}">${items[0]}–${items.at(-1)} · ${esc(name)}</option>`).join('')}
    </select>`
  }
  function theory() {
    const current = byTopic(course, currentId) || byTopic(course, state.lastTopic[course.id]) || course.topics[0]
    const pos = course.topics.indexOf(current)
    const next = course.topics[pos+1]
    const prev = course.topics[pos-1]
    currentId = current.id
    state.lastTopic[course.id] = current.id
    const studied = state.studied[key(course,current.id)]
    const imported = !!course.sources
    const searchLabel = imported ? 'Номер или текст вопроса' : 'Поиск по темам'
    return `<div class="reading ${imported ? 'course-reading' : ''}">
      <aside class="glass panel toc">
        <div class="row"><h2>${imported ? 'Вопросы' : 'Темы'}</h2><span class="muted" id="studied-count" title="Изучено">${studiedCount()}</span></div>
        <label class="search">${icon('search',18)}<input type="search" placeholder="${searchLabel}" aria-label="${searchLabel}" id="topic-search" autocomplete="off"></label>
        ${imported ? sections() : ''}
        <div id="filter-status" class="row" hidden><span id="matches" aria-live="polite"></span><button class="link-btn" data-action="clear-filter">Сбросить</button></div>
        <nav class="topic-list" data-course="${course.id}" aria-label="${imported ? 'Перечень вопросов' : 'Список тем'}">
          ${course.topics.map((t,i) => `<a href="#theory/${key(course,t.id)}" ${t.id === current.id ? 'aria-current="page"' : ''} data-topic="${esc(t.title)}" data-index="${i}">
            <span class="index">${String(i+1).padStart(2,'0')}</span><span>${esc(t.title)}</span>
            <span class="read-mark" aria-label="Изучено" ${state.studied[key(course,t.id)] ? '' : 'hidden'}>${icon('check',16)}</span>
          </a>`).join('')}
          <p class="muted" id="no-topics" hidden>Ничего не найдено. Измените запрос или сбросьте фильтр.</p>
        </nav>
      </aside>
      <article class="glass panel reader" id="reader">
        <div class="row reader-top"><span class="eyebrow">${imported ? 'Вопрос' : 'Тема'} ${pos+1} из ${course.topics.length}</span>
          ${markButton('theory/' + key(course,current.id),current.title)}
        </div>
        ${current.section ? `<p class="chapter-label">${esc(current.section)}</p>` : ''}
        <h2>${esc(current.title)}</h2>
        ${lesson(current)}
        <div class="actions spaced reading-controls">
          <button type="button" class="btn subtle ${studied ? 'success' : ''}" aria-pressed="${!!studied}" data-action="studied">${icon('check',18)}${studied ? 'Изучено' : imported ? 'Отметить изученным' : 'Отметить изученной'}</button>
          <div class="inline">
            ${prev ? `<a class="icon-btn subtle" href="#theory/${key(course,prev.id)}" aria-label="Назад · ${esc(prev.title)}" title="${esc(prev.title)}">${icon('left',18)}</a>` : ''}
            <a class="btn primary" href="${next ? '#theory/' + key(course,next.id) : '#tests/' + course.id}">${next ? (imported ? 'Следующий вопрос' : 'Следующая тема') : 'К тестам'}${icon('right',18)}</a>
          </div>
        </div>
      </article>
    </div>`
  }

  // Собственные попытки хранят выбранные номера, поэтому состав не меняется при перезагрузке.
  const quizBank = c => c.quizzes.flatMap(q => q.items)
  const quizId = i => 'part-' + (i + 1)
  const isOwn = id => /^own-\d+$/.test(id)
  const ownTitle = (mode, id) => (mode === 'tests' ? 'Свой тест № ' : 'Свой билет № ') + id.slice(4)
  const records = mode => mode === 'tests' ? state.attempts : state.exams
  function ownRecords(mode, c) {
    return Object.entries(records(mode))
      .filter(([path]) => path.startsWith(c.id + '/own-'))
      .map(([path, record]) => ({id: path.split('/')[1], record}))
      .sort((a,b) => Number(b.id.slice(4)) - Number(a.id.slice(4)))
  }
  function shuffled(list) {
    const copy = [...list]
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      const temp = copy[i]
      copy[i] = copy[j]
      copy[j] = temp
    }
    return copy
  }
  function practiceOptions() {
    const test = activeMode === 'tests'
    const total = test ? quizBank(course).length : course.topics.length
    const prefs = state.practice[key(course, activeMode)] ||= {
      size: Math.min(total, test ? 10 : 2), random: !test
    }
    prefs.size = Math.min(total, Math.max(1, prefs.size))
    return {test, total, prefs}
  }
  function selectionText() {
    const {total, prefs: {size, random}} = practiceOptions()
    if (random) return `${size} из ${total} · В случайном порядке`
    if (size === total) return `Все ${questionsCount(total)} по порядку`
    return size === 1 ? `Первый вопрос из ${total}` : `Вопросы 1–${size} из ${total}`
  }
  function practiceStart() {
    const {test, total, prefs} = practiceOptions()
    const own = ownRecords(activeMode, course)
    const last = own[0]
    const open = last && !(test ? last.record.finished : last.record.done || (last.record.end && last.record.end <= Date.now()))
    return `<section class="glass panel practice-start" aria-labelledby="practice-title">
      <div class="practice-main">
        <div>
          <h2 id="practice-title">${test ? 'Тест по курсу' : 'Свой билет'}</h2>
          <p class="muted" id="selection" aria-live="polite">${selectionText()}</p>
        </div>
        <div class="practice-controls">
          <label class="quantity">Вопросов
            <select id="question-count" aria-label="Количество вопросов">
              ${Array.from({length: total}, (_,i) => `<option value="${i+1}" ${prefs.size === i+1 ? 'selected' : ''}>${i+1 === total ? 'Все ('+total+')' : i+1}</option>`).join('')}
            </select>
          </label>
          <button type="button" class="btn shuffle-questions" data-action="shuffle-questions" aria-pressed="${prefs.random}">
            ${icon('shuffle',18)}Случайные вопросы<span class="switch" aria-hidden="true"></span>
          </button>
          ${test ? '' : durationSelect()}
          <button type="button" class="btn primary" data-action="start-practice">${test ? 'Начать тест' : 'Начать экзамен'}${icon('right',18)}</button>
        </div>
      </div>
      ${last ? `<div class="recent-practice">
        <a class="link-btn" href="#${activeMode}/${key(course,last.id)}">${ownTitle(activeMode,last.id)} · ${open ? 'Продолжить' : test ? 'Результаты' : 'Разбор'} ${icon('right',16)}</a>
        <button type="button" class="link-btn" data-action="own-records">${icon('list',17)}Все попытки (${own.length})</button>
      </div>` : ''}
    </section>`
  }
  function showAttempts() {
    const test = activeMode === 'tests'
    const rows = ownRecords(activeMode,course).map(({id,record}) => {
      const size = test ? record.indexes.length : record.topics.length
      const k = key(course,id)
      const status = test ? record.finished ? `${state.results[k]} из ${size}` : 'Продолжить'
        : record.done || (record.end && record.end <= Date.now()) ? 'Разбор' : 'Продолжить'
      return `<a class="attempt-row" href="#${activeMode}/${k}">
        <span><strong>${ownTitle(activeMode,id)}</strong>
        <small>${questionsCount(size)} · ${record.random ? 'Случайно' : 'По порядку'}</small></span>
        <span>${status} ${icon('right',16)}</span></a>`
    }).join('')
    showSheet(test ? 'Мои тесты' : 'Мои билеты', `<p class="muted">${esc(course.name)}</p>${rows}`)
  }
  function startPractice(options) {
    const {test, total, prefs} = practiceOptions()
    const {size, random} = options || prefs
    let indexes = Array.from({length: total}, (_,i) => i)
    if (random) {
      indexes = shuffled(indexes)
      // В перечне по экономике есть одинаковые формулировки с разными номерами.
      // Сначала берём по одному варианту каждой, затем оставшиеся, если они нужны.
      if (!test && course.topics.some(t => t.related)) {
        const used = new Set(), unique = [], rest = []
        for (const i of indexes) {
          const t = course.topics[i]
          const group = t.related ? Math.min(t.number, t.related) : t.number
          if (used.has(group)) rest.push(i)
          else { used.add(group); unique.push(i) }
        }
        indexes = shuffled(unique).concat(rest)
      }
    }
    indexes = indexes.slice(0, size)
    const last = ownRecords(activeMode,course)[0]
    const id = 'own-' + (last ? Number(last.id.slice(4)) + 1 : 1)
    const k = key(course,id)
    if (test) state.attempts[k] = {choices: [], selected: null, indexes, random}
    else state.exams[k] = {...newExam(), topics: indexes.map(i => course.topics[i].id), random}
    save()
    visit(activeMode + '/' + k)
  }
  function currentQuiz() {
    if (!isOwn(currentId)) return course.quizzes.find((_,i) => quizId(i) === currentId)
    const attempt = state.attempts[key(course,currentId)]
    if (!attempt?.indexes) return
    const bank = quizBank(course)
    return {title: ownTitle('tests',currentId), items: attempt.indexes.map(i => bank[i])}
  }
  function theoryLink(id) {
    if (!id) return ''
    return `<a class="link-btn review-link" href="#theory/${key(course,id)}">${icon('book',16)}К теории · № ${id}${icon('right',15)}</a>`
  }

  function tests() {
    const quiz = currentQuiz()
    if (quiz) return quizView(quiz)
    return `${practiceStart()}
      <div class="mode-title"><h2>Тесты по разделам</h2><span class="muted">${quizCount(course.quizzes.length)}</span></div>
      <div class="quiz-grid">${course.quizzes.map((q,i) => {
        const k = key(course, quizId(i))
        const attempt = state.attempts[k]
        const best = state.results[k]
        return `<article class="glass panel quiz-preview">
          <div class="row"><span class="eyebrow">Вопросы ${q.items[0][4]}–${q.items.at(-1)[4]}</span>${icon('quiz',25)}</div>
          <h3>${esc(q.title)}</h3>
          <p class="muted">${questionsCount(q.items.length)} · Один верный ответ</p>
          <div class="actions spaced">
            <a class="btn primary" href="#tests/${k}">${!attempt ? 'Начать тест' : attempt.finished ? 'Результаты' : 'Продолжить'}${icon('right',18)}</a>
            ${best != null ? `<span class="score-text">Лучший результат · ${best} из ${q.items.length}</span>` : ''}
          </div>
        </article>`
      }).join('')}</div>`
  }
  const answerLetters = 'АБВГДЕЖЗ'
  const testScore = (q,a) => q.items.reduce((score,item,i) => score + Number(a.choices[i] === item[2]), 0)
  function quizView(q) {
    const k = key(course,currentId)
    const a = state.attempts[k] ||= {choices: [], selected: null}
    const n = q.items.length
    const back = `<a class="link-btn back" href="#tests/${course.id}">${icon('left',18)}Все тесты</a>`
    if (a.finished) {
      const score = testScore(q,a)
      return `<div class="focus-wrap">${back}
        <article class="glass panel test-result">
          <span class="eyebrow">Тест завершён</span>
          <h2>${esc(q.title)}</h2>
          <div class="big-score">${score} из ${n}<span>${Math.round(100*score/n)} %</span></div>
          <div class="result-list">${q.items.map(([text, options, correct, why, topicId], i) => {
            const ok = a.choices[i] === correct
            return `<div class="result-item">
              <strong>${icon(ok ? 'check' : 'close',18)}${i+1}. ${esc(text)}</strong>
              <p class="${ok ? 'correct-text' : 'wrong-text'}">Ваш ответ — ${esc(options[a.choices[i]-1])}</p>
              ${ok ? '' : `<p>Верный ответ — ${esc(options[correct-1])}</p>`}
              <p class="muted">${esc(why)}</p>
              ${theoryLink(topicId)}
            </div>`
          }).join('')}</div>
          <div class="actions"><button class="btn primary" data-action="retry">${icon('reset',18)}Пройти ещё раз</button>
            <a class="btn subtle" href="#tests/${course.id}">К списку тестов</a></div>
        </article></div>`
    }
    const i = a.choices.length - (a.checked ? 1 : 0)
    const [text, options, correct, why, topicId] = q.items[i]
    const topic = byTopic(course,topicId)
    const ok = a.selected === correct
    return `<div class="focus-wrap">${back}
      <article class="glass panel test-run">
        <div class="row"><span class="eyebrow">${isOwn(currentId) ? q.title : 'Тест ' + (course.quizzes.indexOf(q)+1)}</span><span class="muted">Вопрос ${i+1} из ${n}</span></div>
        <progress value="${a.choices.length}" max="${n}" aria-label="Прогресс теста"></progress>
        ${topic ? `<p class="question-source muted">№ ${topic.number} · ${esc(topic.title === text ? topic.section : topic.title)}</p>` : ''}
        <h2 id="question">${esc(text)}</h2>
        <div class="options" role="radiogroup" aria-labelledby="question">
          ${options.map((choice,j) => {
            const selected = a.selected === j+1
            const status = a.checked ? (j+1 === correct ? 'correct' : selected ? 'incorrect' : '') : ''
            return `<label class="option ${status}"><input type="radio" name="answer" value="${j+1}" ${selected ? 'checked' : ''} ${a.checked ? 'disabled' : ''}>
              <span class="letter">${answerLetters[j]}</span><span>${esc(choice)}</span>
              ${status ? icon(status === 'correct' ? 'check' : 'close') : ''}
            </label>`
          }).join('')}
        </div>
        ${a.checked ? `<div role="status" class="feedback ${ok ? 'correct' : 'incorrect'}">
          <strong>${ok ? 'Верно!' : 'Правильный ответ — ' + esc(options[correct-1])}</strong>${esc(why)}
          ${theoryLink(topicId)}
        </div>` : ''}
        <div class="actions end"><button class="btn primary" data-action="${a.checked ? 'next' : 'verify'}" ${a.selected == null ? 'disabled' : ''}>
          ${a.checked ? (i + 1 === n ? 'Результаты' : 'Далее') : 'Проверить'}${icon('right',18)}
        </button></div>
      </article></div>`
  }

  function durationSelect() {
    return `<label class="duration">${icon('clock',18)}<select aria-label="Время на подготовку" class="duration-select">
      ${[0,15,20,30,45,60].map(min => `<option value="${min}" ${min === state.duration ? 'selected' : ''}>${min ? min+' минут' : 'Без таймера'}</option>`).join('')}
    </select></label>`
  }
  function randomTicket(c, avoid = '') {
    let deck = (c ? [c] : courses).flatMap(subject => subject.tickets.map(t => key(subject,t.number)))
    if (avoid && deck.length > 1) deck = deck.filter(k => k !== avoid)
    const fresh = deck.filter(k => !state.exams[k])
    const pool = fresh.length ? fresh : deck
    const picked = pool[Math.floor(Math.random() * pool.length)]
    const previous = state.exams[picked]
    if (previous && (previous.done || previous.end && previous.end <= Date.now())) {
      if (previous.notes.some(note => note?.trim())) {
        const [cid, number] = picked.split('/')
        showSheet('Билет № ' + number + ' · ' + esc(courseById(cid).short), `<p class="muted">У вас есть записи по этому билету. Можно открыть их вместе с разбором или начать заново с пустым черновиком. При новой попытке прежние записи будут удалены.</p>
          <div class="actions">
            <button class="btn primary" data-action="repeat-drawn" data-value="${picked}">Начать заново</button>
            <a class="btn subtle" href="#exam/${picked}">Открыть разбор</a>
          </div>`)
        return
      }
      state.exams[picked] = newExam()
    } else if (previous) notify('Продолжаем начатый билет')
    visit('exam/' + picked)
  }
  function exam() {
    const own = isOwn(currentId) && state.exams[key(course,currentId)]
    const ticket = own ? {number: currentId, topics: own.topics}
      : course.tickets.find(t => String(t.number) === currentId)
    if (ticket) return ticketPage(ticket)
    return `${practiceStart()}
      <div class="mode-title ready-tickets">
        <h2>Готовые билеты</h2>
        <button class="btn glass" data-action="draw">${icon('shuffle',18)}Вытянуть билет</button>
      </div>
      <div class="ticket-grid ${course.sources ? 'practice-grid' : ''}">
        ${course.tickets.map(t => {
          const k = key(course,t.number)
          const status = state.exams[k]
          const label = status?.done || status?.end && status.end <= Date.now() ? 'К разбору' : status ? 'Продолжить' : questionsCount(t.topics.length)
          return `<a class="glass panel ticket-preview" href="#exam/${k}">
            <div class="row">${icon('ticket',28)}${state.reviewed[k] ? `<span class="tag">${icon('check',15)}Разобран</span>` : ''}</div>
            <h3>Билет № ${t.number}</h3>
            <div class="row muted">${label}${icon('right',19)}</div>
          </a>`
        }).join('')}
      </div>`
  }
  const newExam = () => ({notes: [], end: state.duration ? Date.now() + state.duration * 60000 : null, done: false})
  function timeRemaining(end) {
    const seconds = Math.max(0, Math.ceil((end - Date.now())/1000))
    return [Math.floor(seconds/60),seconds%60].map(n => String(n).padStart(2,'0')).join(':')
  }
  function ticketPage(t) {
    const k = key(course,t.number)
    const title = ticketTitle(t.number)
    const record = state.exams[k] ||= newExam()
    if (!record.done && record.end && record.end <= Date.now()) {
      record.done = record.expired = true
    }
    if (record.done) state.reviewed[k] = true
    if (record.end && !record.done) {
      timer = setInterval(() => {
        if (record.end <= Date.now()) {
          render()
          notify('Время вышло. Черновик сохранён.')
        } else {
          const clock = get('#countdown')
          if (clock) clock.textContent = timeRemaining(record.end)
        }
      }, 500)
    }
    return `<div class="focus-wrap ticket-page">
      <a class="link-btn back" href="#exam/${course.id}">${icon('left',18)}Все билеты</a>
      <article class="glass panel">
        <div class="row ticket-head">
          <h2>${title}</h2>
          <div class="inline">
            ${record.done ? `<span class="tag">${record.expired ? 'Время вышло' : 'Самопроверка'}</span>` :
            `<span class="clock">${icon('clock',17)}<span id="countdown">${record.end ? timeRemaining(record.end) : 'Без таймера'}</span></span>`}
            ${markButton('exam/'+k, title)}
          </div>
        </div>
        ${t.topics.map((id,i) => {
          const topic = byTopic(course,id)
          const note = record.notes[i] || ''
          return `<section class="exam-question">
            <span class="eyebrow">Вопрос ${i+1}${topic.number ? ' · № ' + topic.number + ' в перечне' : ''}</span>
            ${record.done ? `
              <details class="answer-review" ${i === 0 || t.topics.length <= 3 ? 'open' : ''}>
                <summary><h3>${esc(topic.question)}</h3> ${icon('chevron',19)}</summary>
                ${note.trim() ? `<blockquote class="note" aria-label="Ваш ответ"><p>${esc(note)}</p></blockquote>` : ''}
                ${lesson(topic,true)}
                <a class="link-btn" href="#theory/${key(course,id)}">Перейти к теме ${icon('right',16)}</a>
              </details>` :
              `<h3>${esc(topic.question)}</h3>
              <textarea data-note="${i}" aria-label="Черновик ответа на вопрос ${i+1}" placeholder="Запишите тезисы ответа или подготовьтесь устно…" rows="4">${esc(note)}</textarea>`}
          </section>`
        }).join('')}
        <div class="actions spaced">
          ${record.done ?
            `<button class="btn subtle" data-action="new-exam">${icon('reset',17)}Пройти заново</button>
            <button class="btn primary" data-action="another">${icon('shuffle',18)}${isOwn(t.number) ? 'Случайные вопросы' : 'Другой билет'}</button>` :
            `<span class="muted small">${persistent ? 'Черновик сохраняется в этом браузере' : 'Черновик доступен до закрытия страницы'}</span>
            <button class="btn primary" data-action="finish-exam">Сверить ответы${icon('right',18)}</button>`}
        </div>
      </article>
    </div>`
  }

  function showSheet(title, body) {
    dialog.innerHTML = `<div class="row modal-title"><h2 id="sheet-title">${title}</h2>
      <button class="icon-btn subtle" aria-label="Закрыть" data-action="close">${icon('close')}</button></div>${body}`
    if (!dialog.open) dialog.showModal()
  }
  function ticketTitle(id) {
    return isOwn(id) ? ownTitle('exam',id) : 'Билет № ' + esc(id)
  }
  function showBookmarks() {
    const cards = state.bookmarks.map(path => {
      const [mode,cid,id] = path.split('/')
      const c = courseById(cid)
      if (!c) return ''
      const title = mode === 'theory' ? byTopic(c,id)?.title : ticketTitle(id)
      if (!title) return ''
      return `<div class="bookmark-row">
        <a href="#${path}">${art(c)}<span><small>${esc(c.short)} · ${mode === 'theory' ? 'Теория' : 'Экзамен'}</small><strong>${esc(title)}</strong></span></a>
        ${markButton(path,title)}
      </div>`
    }).join('')
    showSheet('Закладки', cards ? `<div class="bookmarks-list">${cards}</div>` : `<div class="empty">
      ${icon('bookmark',38)}<h3>Здесь появятся ваши закладки</h3>
      <p class="muted">Нажмите на значок закладки в теме или билете, чтобы быстро вернуться к ним.</p>
      <a class="btn primary" href="#theory/${course.id}">Перейти к теории${icon('right',18)}</a>
    </div>`)
  }
  function showLibrary() {
    showSheet('Материалы и учебники', `<div class="library-list">
      ${library.map(({subject, files}) => `<section class="library-group">
        <h3>${esc(subject)}</h3>
        <ul class="library-files">${files.map(({title,file,pages}) => `<li class="library-row">
          <div class="library-item">
            <span class="library-file-icon">${icon('file',20)}</span>
            <div><h4>${esc(title)}</h4><p class="muted small">PDF · ${pages} с.</p></div>
          </div>
          <div class="library-actions">
            <button type="button" class="btn subtle" data-action="library-view" data-value="${esc(file)}"
              aria-label="Открыть ${esc(title)} в новой вкладке">${icon('diagonal',17)}Открыть</button>
            <button type="button" class="btn subtle" data-action="library-save" data-value="${esc(file)}"
              aria-label="Сохранить PDF · ${esc(title)}">${icon('saveFile',17)}Сохранить PDF</button>
          </div>
        </li>`).join('')}</ul>
      </section>`).join('')}
    </div>`)
  }
  function openLibraryFile(action, file) {
    const item = library.flatMap(group => group.files).find(entry => entry.file === file)
    if (!item) return
    try {
      const link = document.createElement('a')
      link.href = sourceURL(item.file)
      if (action === 'library-save') link.download = item.name
      // При открытии index.html с диска некоторые браузеры показывают PDF в своей вкладке.
      if (action === 'library-view' || link.protocol === 'file:') {
        link.target = '_blank'
        link.rel = 'noopener'
      }
      dialog.append(link)
      try { link.click() } finally { link.remove() }
    } catch {
      notify('Не удалось открыть PDF.')
    }
  }
  function showProgress() {
    showSheet('Мой прогресс', `<p class="muted">Изученные темы, завершённые тесты и разобранные билеты по каждой дисциплине.</p>
      <div class="progress-list">${courses.map(c => {
        const numbers = [
          [c.topics.filter(t => state.studied[key(c,t.id)]).length, c.topics.length, 'Теория', 'theory'],
          [c.quizzes.filter((_,i) => state.results[key(c,quizId(i))] != null).length, c.quizzes.length, 'Тесты', 'tests'],
          [c.tickets.filter(t => state.reviewed[key(c,t.number)]).length, c.tickets.length, 'Билеты', 'exam']
        ]
        const testsDone = ownRecords('tests',c).filter(a => a.record.finished).length
        const examsDone = ownRecords('exam',c).filter(a => a.record.done).length
        return `<section><h3>${art(c)}${esc(c.short)}</h3><div class="progress-links">
          ${numbers.map(([n,total,label,path]) => `<a href="#${path}/${c.id}"><span>${label} <b>${n}/${total}</b></span><progress aria-label="${label} · ${esc(c.short)}" max="${total}" value="${n}"></progress></a>`).join('')}
        </div>${testsDone || examsDone ? `<p class="small muted own-progress">Свои варианты · ${quizCount(testsDone)} · ${ticketCount(examsDone)}</p>` : ''}</section>`
      }).join('')}</div>`)
  }
  function randomSheet() {
    showSheet('Случайный билет', `<p class="muted">Сначала выпадают билеты, которые вы ещё не открывали. Выбранное время действует для новой попытки.</p>
      <div class="draw-settings">
        <label>Дисциплина<select id="draw-course">
          <option value="">Любая дисциплина</option>
          ${courses.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}
        </select></label>
        <div>Время на подготовку${durationSelect()}</div>
      </div>
      <button class="btn primary wide" data-action="draw-all">${icon('shuffle',19)}Вытянуть билет</button>`)
  }
  function showAbout() {
    showSheet('О портале', `<div class="prose about-text">
      <p>В разделе теории доступны вопросы и ответы по всем дисциплинам. Ссылки под ответами ведут на страницы исходных PDF.</p>
      <p>По ТГП краткие ответы взяты из дополнительного курса. Там, где найден материал по той же теме в основном конспекте, он открывается под ответом.</p>
      <p>Тесты охватывают все вопросы из перечней. После проверки можно прочитать пояснение и открыть теорию по этому вопросу.</p>
      <p>Готовые билеты составлены по спискам вопросов для тренировки. Их нумерация условная.</p>
      <p>${persistent ? 'Закладки, прогресс и черновики хранятся только в этом браузере на вашем устройстве.' : 'Браузер ограничил доступ к хранилищу. Прогресс доступен до закрытия страницы.'}</p>
    </div><button class="btn primary" data-action="close">Понятно</button>`)
  }

  function render(moveFocus = false) {
    clearInterval(timer)
    const list = get('.topic-list')
    const previous = list && {
      id: list.dataset.course, top: list.scrollTop, query: get('#topic-search').value,
      section: get('#topic-section')?.value || ''
    }
    let [path, cid, id, stage] = location.hash.slice(1).split('/')
    activeMode = nav.some(n => n[0] === path) ? path : 'home'
    course = courseById(cid) || courseById(state.course) || courses[0]
    state.course = course.id
    currentId = id || ''
    // У старых демонстрационных тестов в хранилище были числовые ключи.
    if (activeMode === 'tests' && /^\d+$/.test(currentId)) currentId = 'part-' + currentId
    document.body.classList.toggle('inner-page', activeMode !== 'home')
    const section = nav.find(n => n[0] === activeMode)[2]
    const studentView = cid === 'sessions' ? studentViews.sessions : cid === 'contacts' ? studentViews.contacts : studentViews.classes
    const pageTitle = activeMode === 'schedule' ? studentView.title : section + ' · ' + course.short
    document.title = (activeMode === 'home' ? '' : pageTitle + ' — ') + 'IUS-LGU Exams Portal'
    renderHeader()
    main.innerHTML = activeMode === 'schedule' ? referencePage(studentView, id, stage) : activeMode === 'home' ? homePage() : workspace()
    if (activeMode === 'theory') restoreList(previous)
    save()
    if (moveFocus) {
      main.focus({preventScroll: true})
      if (activeMode === 'theory' && id && matchMedia('(max-width: 760px)').matches) {
        get('#reader').scrollIntoView({block:'start'})
      } else if (activeMode === 'theory' && previous?.id === course.id && id) {
        const readerTop = get('#reader').getBoundingClientRect().top
        if (readerTop < 16) window.scrollBy(0, readerTop - 16)
      } else window.scrollTo(0,0)
    }
  }
  function visit(path) {
    if (dialog.open) dialog.close()
    if (location.hash === '#' + path) render(true)
    else location.hash = path
  }
  function toggleMark(path) {
    const index = state.bookmarks.indexOf(path)
    if (index >= 0) state.bookmarks.splice(index,1)
    else state.bookmarks.unshift(path)
    save()
    get('#bookmarks').classList.toggle('has-marks',state.bookmarks.length>0)
    const el = main.querySelector('[data-action="mark"]')
    if (el?.dataset.value === path) {
      const label = el.getAttribute('aria-label').split(' · ').slice(1).join(' · ')
      el.title = index >= 0 ? 'Добавить в закладки' : 'Удалить из закладок'
      el.setAttribute('aria-label', el.title + ' · ' + label)
      el.setAttribute('aria-pressed', String(index < 0))
    }
    if (dialog.open) showBookmarks()
    else notify(index >= 0 ? 'Закладка удалена' : 'Добавлено в закладки')
  }
  function handleAction(button) {
    const action = button.dataset.action
    const value = button.dataset.value
    const k = key(course,currentId)
    switch (action) {
      case 'copy-contact': void copyContact(button); break
      case 'schedule-week':
        state.scheduleWeek = value
        main.querySelectorAll('[data-action="schedule-week"]').forEach(el => {
          el.setAttribute('aria-pressed', String(el.dataset.value === value))
        })
        get('.schedule-grid').innerHTML = scheduleDays()
        save()
        break
      case 'theme': {
        const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
        document.documentElement.dataset.theme = theme
        try { localStorage.setItem('ius-lgu.theme', theme) } catch {}
        updateTheme()
        break
      }
      case 'layout':
        state.layout = value
        get('#subjects').classList.toggle('as-list',value === 'list')
        document.querySelectorAll('[data-action="layout"]').forEach(el => el.setAttribute('aria-pressed',el.dataset.value === value))
        save()
        break
      case 'close': dialog.close(); break
      case 'bookmarks': showBookmarks(); break
      case 'library': showLibrary(); break
      case 'library-view':
      case 'library-save': openLibraryFile(action, value); break
      case 'progress': showProgress(); break
      case 'about': showAbout(); break
      case 'shuffle-questions': {
        const {prefs} = practiceOptions()
        prefs.random = !prefs.random
        button.setAttribute('aria-pressed',String(prefs.random))
        get('#selection').textContent = selectionText()
        save()
        break
      }
      case 'start-practice': startPractice(); break
      case 'own-records': showAttempts(); break
      case 'clear-filter': clearFilter(); restoreList(); get('#topic-search').focus(); break
      case 'mark': toggleMark(value); break
      case 'studied': {
        state.studied[k] = !state.studied[k]
        button.setAttribute('aria-pressed',String(state.studied[k]))
        button.classList.toggle('success',state.studied[k])
        button.innerHTML = icon('check',18) + (state.studied[k] ? 'Изучено' : course.sources ? 'Отметить изученным' : 'Отметить изученной')
        get('#studied-count').textContent = studiedCount()
        get('.topic-list [aria-current] .read-mark').hidden = !state.studied[k]
        save()
        break
      }
      case 'verify': {
        const a = state.attempts[k]
        if (!a || a.checked || a.selected == null) break
        a.checked = true
        a.choices.push(a.selected)
        render()
        get('[data-action="next"]').focus({preventScroll:true})
        get('[data-action="next"]').scrollIntoView({block:'nearest'})
        break
      }
      case 'next': {
        const a = state.attempts[k]
        if (!a?.checked) break
        const quiz = currentQuiz()
        if (a.choices.length === quiz.items.length) {
          a.finished = true
          state.results[k] = Math.max(state.results[k] || 0, testScore(quiz,a))
        }
        a.selected = null
        a.checked = false
        render()
        main.focus({preventScroll:true})
        get('.focus-wrap').scrollIntoView({block:'start'})
        break
      }
      case 'retry': {
        const a = state.attempts[k]
        state.attempts[k] = {choices: [], selected: null, indexes: a.indexes, random: a.random}
        render(true)
        break
      }
      case 'random-all': randomSheet(); break
      case 'draw-all': randomTicket(courseById(get('#draw-course').value)); break
      case 'draw': randomTicket(course); break
      case 'repeat-drawn':
        state.exams[value] = newExam()
        visit('exam/' + value)
        break
      case 'finish-exam':
        state.exams[k].done = true
        render(true)
        break
      case 'another':
        if (isOwn(currentId)) startPractice({size: state.exams[k].topics.length, random: true})
        else randomTicket(course,k)
        break
      case 'new-exam':
        showSheet('Пройти билет заново?', `<p class="muted">Начнётся новая попытка с пустым черновиком. Прежние записи для этого билета будут удалены.</p>
          <div class="draw-settings">${durationSelect()}</div><div class="actions">
          <button class="btn primary" data-action="restart">Начать заново</button><button class="btn subtle" data-action="close">Отмена</button></div>`)
        break
      case 'restart':
        state.exams[k] = {...state.exams[k], ...newExam(), expired: false}
        dialog.close()
        render(true)
        break
    }
  }
  function filterTopics(query) {
    const normalize = value => value.toLocaleLowerCase('ru').replaceAll('ё','е').replace(/\s+/g,' ').trim()
    const term = normalize(query)
    const number = term.match(/^(?:№|#|вопрос)?\s*(\d+)\.?$/u)
    const section = get('#topic-section')?.value || ''
    const links = Array.from(document.querySelectorAll('[data-topic]'))
    let hits = 0
    for (const link of links) {
      const t = course.topics[Number(link.dataset.index)]
      const match = number ? Number(number[1]) === Number(link.dataset.index)+1 : normalize(t.title).includes(term)
      link.hidden = !match || !!section && section !== t.section
      if (!link.hidden) hits++
    }
    get('#filter-status').hidden = !section && !term
    get('#matches').textContent = 'Найдено ' + hits
    get('#no-topics').hidden = hits !== 0
    get('.topic-list').scrollTop = 0
  }
  function restoreList(previous) {
    const list = get('.topic-list')
    const selected = list.querySelector('[aria-current]')
    if (previous?.id === course.id) {
      get('#topic-search').value = previous.query
      if (get('#topic-section')) get('#topic-section').value = previous.section
      filterTopics(previous.query)
      if (selected.hidden) clearFilter()
      else list.scrollTop = previous.top
    }
    const top = selected.getBoundingClientRect().top - list.getBoundingClientRect().top
    if (top < 0 || top + selected.offsetHeight > list.clientHeight) {
      list.scrollTop += top - (list.clientHeight - selected.offsetHeight) / 2
    }
  }
  function clearFilter() {
    get('#topic-search').value = ''
    if (get('#topic-section')) get('#topic-section').value = ''
    filterTopics('')
  }

  window.addEventListener('hashchange', () => {
    if (dialog.open) dialog.close()
    window.transitionPortal(() => render(true))
  })
  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]')
    if (button && !button.disabled) handleAction(button)
    const link = event.target.closest('a[href^="#"]')
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      if (link.classList.contains('skip')) {
        event.preventDefault()
        main.focus()
      } else if (dialog.open) dialog.close()
    }
  })
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const bounds = dialog.getBoundingClientRect()
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close()
  })
  document.addEventListener('change', event => {
    const el = event.target
    if (el.id === 'schedule-day') {
      state.scheduleDay = el.value
      get('.schedule-grid').innerHTML = scheduleDays()
      save()
    }
    if (el.id === 'session-group') {
      const timeline = get('.session-timeline')
      state.sessionGroup = el.value
      timeline.innerHTML = sessionRows(student.sessions.credits.main, state.sessionGroup)
      save()
    }
    if (el.id === 'topic-section') filterTopics(get('#topic-search').value)
    if (el.id === 'question-count') {
      practiceOptions().prefs.size = Number(el.value)
      get('#selection').textContent = selectionText()
      save()
    }
    if (el.matches('input[name=answer]')) {
      state.attempts[key(course,currentId)].selected = Number(el.value)
      get('[data-action="verify"]').disabled = false
      save()
    } else if (el.classList.contains('duration-select')) {
      state.duration = Number(el.value)
      document.querySelectorAll('.duration-select').forEach(select => select.value = el.value)
      save()
    }
  })
  main.addEventListener('input', event => {
    const el = event.target
    if (el.id === 'topic-search') filterTopics(el.value)
    if (el.matches('textarea[data-note]')) {
      state.exams[key(course,currentId)].notes[Number(el.dataset.note)] = el.value
      save()
    }
  })
  render()
})()
