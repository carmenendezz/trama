export interface SimpleEvent {
  id: string
  title: string
  date: string
  start_time: string
  end_time?: string
  reminder_minutes?: number
  notes?: string
}

function icsDate(date: string, time: string): string {
  const [y, m, d] = date.split('-')
  const [h, min] = (time || '09:00').split(':')
  return `${y}${m}${d}T${h}${min}00`
}

export function generateICS(events: SimpleEvent[]): string {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Trama//ES']
  for (const ev of events) {
    const dtStart = icsDate(ev.date, ev.start_time)
    const dtEnd = ev.end_time
      ? icsDate(ev.date, ev.end_time)
      : icsDate(ev.date, String(parseInt(ev.start_time) + 1).padStart(2, '0') + ':00')
    lines.push('BEGIN:VEVENT', `UID:${ev.id}@trama`, `SUMMARY:${ev.title}`, `DTSTART:${dtStart}`, `DTEND:${dtEnd}`)
    if (ev.notes) lines.push(`DESCRIPTION:${ev.notes}`)
    if (ev.reminder_minutes && ev.reminder_minutes > 0) {
      lines.push('BEGIN:VALARM', `TRIGGER:-PT${ev.reminder_minutes}M`, 'ACTION:DISPLAY', `DESCRIPTION:${ev.title}`, 'END:VALARM')
    }
    lines.push('END:VEVENT')
  }
  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}

export function downloadICS(events: SimpleEvent[]): void {
  const blob = new Blob([generateICS(events)], { type: 'text/calendar' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'trama.ics'
  a.click()
}