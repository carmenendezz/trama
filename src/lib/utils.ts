export const CATEGORIES = [
  'Trabajo', 'Escritura', 'Dinero', 'Casa', 'Cuerpo',
  'Vínculos', 'Gestiones', 'Ideas', 'No urgente pero importante', 'General'
] as const

export const CAT_CLASS: Record<string, string> = {
  Trabajo: 'work', Escritura: 'write', Dinero: 'money', Casa: 'house',
  Cuerpo: 'body', Vínculos: 'social', Gestiones: 'rest', Ideas: 'write',
  'No urgente pero importante': 'rest', General: 'rest', Social: 'social',
  Urgente: 'urgent',
}

export function catClass(cat: string) {
  return CAT_CLASS[cat] || 'rest'
}

export const EVENT_CATEGORIES = ['Trabajo', 'Escritura', 'Vínculos', 'Social', 'Cuerpo', 'Casa', 'Gestiones']
export const MOOD_OPTIONS = ['Bien', 'Regular', 'Bajo', 'Disperso', 'En llamas', 'Tranquila'] as const
export const MENTAL_STATES = ['bajo', 'medio', 'alto', 'disperso', 'en llamas'] as const

export function formatDate(date: string): string {
  return new Date(date + 'T12:00:00').toLocaleDateString('es-ES', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  })
}

export function today(): string {
  return new Date().toISOString().split('T')[0]
}

export function genId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}
