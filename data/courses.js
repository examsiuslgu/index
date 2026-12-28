// Тренировочные билеты объединяют вопросы из двух половин списка.
// Если число вопросов нечётное, последний билет содержит ещё один вопрос.
function courseMaterials(id) {
  const { sources, topics: entries } = window.EXAM_MATERIALS[id]
  const topics = entries.map(t => ({ ...t, id: String(t.number), question: t.title }))
  const half = Math.floor(topics.length / 2)
  const tickets = Array.from({ length: half }, (_, i) => ({
    number: i + 1, topics: [topics[i].id, topics[half + i].id]
  }))
  if (topics.length % 2) tickets.at(-1).topics.push(topics.at(-1).id)
  const questions = window.PORTAL_QUESTIONS[id]

  // В каждом разделе сохраняем порядок и исходный номер темы для перехода к теории.
  const groups = new Map()
  for (const t of topics) {
    const [prompt, options, correct, why] = questions[t.number]
    if (!groups.has(t.section)) groups.set(t.section, { title: t.section, items: [] })
    groups.get(t.section).items.push([prompt || t.title, options, correct, why, t.id])
  }
  return { sources, topics, tickets, quizzes: [...groups.values()] }
}

window.PORTAL_DATA = {
  edition: 'materials-3',
  courses: [
    {
      id: 'tgp', short: 'ТГП', name: 'Теория государства и права', art: 'scales',
      ...courseMaterials('tgp')
    },
    {
      id: 'economics', short: 'Экономика', name: 'Экономика', art: 'chart',
      ...courseMaterials('economics')
    },
    {
      id: 'philosophy', short: 'Философия', name: 'Философия', art: 'bust',
      ...courseMaterials('philosophy')
    },
    {
      id: 'history', short: 'ИГПЗС', name: 'История государства и права зарубежных стран', art: 'temple',
      ...courseMaterials('history')
    },
    {
      id: 'russia', short: 'История России', name: 'История России', tab: 'История', art: 'tower',
      ...courseMaterials('russia')
    }
  ]
}
