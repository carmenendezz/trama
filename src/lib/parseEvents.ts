export interface ParsedEvent {
  title: string
  date: string
  startTime: string
  endTime: string
  category: string
}

const DAY_MAP: Record<string, number> = {
  lunes: 1, martes: 2, jueves: 4, viernes: 5, domingo: 0,
}

const CATEGORY_HINTS: Record<string, string> = {
  trabajo: 'Trabajo', laia: 'Trabajo', proyecto: 'Trabajo',
  quedo: 'Vínculos', quedamos: 'Vínculos', cena: 'Vínculos',
  medico: 'Gestiones', gym: 'Cuerpo', deporte: 'Cuerpo',
  escribir: 'Escritura', escritura: 'Escritura',
}

function nextWeekday(day: number): string {
  const now = new Date()
  let diff = day - now.getDay()
  if (diff <= 0) diff += 7
  const target = new Date(now)
  target.setDate(now.getDate() + diff)
  return target.toISOString().split('T')[0]
}

function padTime(h: string, m?: string): string {
  return `${h.padStart(2, '0')}:${m || '00'}`
}

function guessCategory(text: string): string {
  const lower = text.toLowerCase()
  for (const [hint, cat] of Object.entries(CATEGORY_HINTS)) {
    if (lower.includes(hint)) return cat
  }
  return 'General'
}

export function parseEventPhrase(text: string): ParsedEvent[] {
  return [parseSingleEvent(text)]
}

function parseSingleEvent(segment: string): ParsedEvent {
  let date = new Date().toISOString().split('T')[0]
  let startTime = ''
  let endTime = ''

  for (const [dayName, dayNum] of Object.entries(DAY_MAP)) {
    if (new RegExp(`\\b${dayName}\\b`, 'i').test(segment)) {
      date = nextWeekday(dayNum)
      break
    }
  }

  if (/manana|mañana/i.test(segment)) {
    const t = new Date()
    t.setDate(t.getDate() + 1)
    date = t.toISOString().split('T')[0]
  }

  const rangeMatch = segment.match(/de\s+(\d{1,2})(?::(\d{2}))?\s+a\s+(\d{1,2})(?::(\d{2}))?/i)
  if (rangeMatch) {
    startTime = padTime(rangeMatch[1], rangeMatch[2])
    endTime = padTime(rangeMatch[3], rangeMatch[4])
  }

  const atMatch = segment.match(/a\s+las?\s+(\d{1,2})(?::(\d{2}))?/i)
  if (atMatch && !startTime) {
    startTime = padTime(atMatch[1], atMatch[2])
    const [h, m] = startTime.split(':').map(Number)
    const end = new Date()
    end.setHours(h + 2, m)
    endTime = `${String(end.getHours()).padStart(2, '0')}:${String(end.getMinutes()).padStart(2, '0')}`
  }

  let title = segment
    .replace(/de\s+\d{1,2}(?::\d{2})?\s+a\s+\d{1,2}(?::\d{2})?/gi, '')
    .replace(/a\s+las?\s+\d{1,2}(?::\d{2})?/gi, '')
    .replace(/\s+/g, ' ').trim()

  return { title: title || segment, date, startTime, endTime, category: guessCategory(segment) }
}