/**
 * Qahwa & Co. — brand tokens (single source of truth).
 * Mirrored in ../../../QAHWA_BRAND.md for reuse in sibling projects.
 */

export const BRAND = {
  name: 'Qahwa & Co.',
  arabicName: 'قهوة',
  tagline: { en: 'Slow coffee, Algiers soul.', fr: 'Café lent, âme d’Alger.', ar: 'قهوة على مهل، بروح الجزائر.' },
  descriptor: 'Specialty coffee · Algiers',
  founded: 2024,
  address: '14 Rue Didouche Mourad, Alger Centre',
  hours: 'Sat–Thu 7:30–22:00 · Fri 14:00–23:00',
  instagram: '@qahwa.andco',
  website: 'qahwaandco.dz',
  email: 'salam@qahwaandco.dz',
  phone: '+213 (0)23 00 14 14',
} as const

export const COLORS = {
  espresso: '#2B1B14',
  cream: '#F5EDE0',
  clay: '#C4673A',
  cedar: '#6E3B23',
  saffron: '#D9A441',
  teal: '#1E5B58',
  sand: '#E7DCCB',
} as const

export type ColorToken = keyof typeof COLORS

export interface Swatch {
  token: ColorToken
  name: string
  role: string
  usage: number
  onColor: string
}

export const PALETTE: Swatch[] = [
  { token: 'espresso', name: 'Kasbah Espresso', role: 'Primary ink, text and dark surfaces', usage: 38, onColor: COLORS.cream },
  { token: 'cream', name: 'Medina Cream', role: 'Primary background, paper stock', usage: 30, onColor: COLORS.espresso },
  { token: 'clay', name: 'Bab Azoun Clay', role: 'Signature accent, steam and star', usage: 12, onColor: COLORS.espresso },
  { token: 'cedar', name: 'Roasted Cedar', role: 'Secondary ink, packaging, wood tones', usage: 8, onColor: COLORS.cream },
  { token: 'saffron', name: 'Saffron Brass', role: 'Highlights, seasonal and festive', usage: 5, onColor: COLORS.espresso },
  { token: 'teal', name: 'Zellige Teal', role: 'Cool contrast: tea, cold drinks, info', usage: 4, onColor: COLORS.cream },
  { token: 'sand', name: 'Sand Mist', role: 'Secondary surfaces and dividers', usage: 3, onColor: COLORS.espresso },
]

export const FONTS = {
  display: { family: 'Fraunces', role: 'Display & headlines', weights: '300–800, italics', fallback: 'Georgia, serif' },
  text: { family: 'Manrope', role: 'Body, UI and labels', weights: '400, 500, 600, 700', fallback: 'system-ui, sans-serif' },
  arabic: { family: 'Reem Kufi', role: 'Arabic headlines & wordmark', weights: '400–700', fallback: 'sans-serif' },
} as const

export const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..700&family=Manrope:wght@400;500;600;700&family=Reem+Kufi:wght@400..700&display=swap'

export const TYPE_SCALE = [
  { name: 'Display', font: 'display', size: 72, line: 76, weight: 600, tracking: '-0.03em', sample: 'Slow coffee' },
  { name: 'Heading 1', font: 'display', size: 48, line: 52, weight: 600, tracking: '-0.02em', sample: 'Roasted in Algiers' },
  { name: 'Heading 2', font: 'display', size: 32, line: 38, weight: 500, tracking: '-0.01em', sample: 'This week’s single origin' },
  { name: 'Heading 3', font: 'text', size: 22, line: 30, weight: 700, tracking: '0', sample: 'Ethiopia Guji — washed' },
  { name: 'Body', font: 'text', size: 17, line: 28, weight: 400, tracking: '0', sample: 'Apricot, jasmine and a honeyed finish that lingers.' },
  { name: 'Caption', font: 'text', size: 12, line: 16, weight: 700, tracking: '0.18em', sample: 'SPECIALTY COFFEE · ALGIERS' },
] as const

export const VOICE = {
  summary: 'Warm, unhurried and proudly Algerian. We talk like a good barista: precise about coffee, never snobbish about it.',
  principles: [
    { title: 'Warm, never syrupy', body: 'We greet people like regulars. Friendly and generous, without exclamation-mark overload.' },
    { title: 'Rooted in Algiers', body: 'We borrow from the city: its streets, its light, its Darija. French, English and Arabic sit side by side.' },
    { title: 'Precise, not precious', body: 'We name the farm, the process and the notes, then explain them in plain words.' },
    { title: 'Unhurried', body: 'Short sentences. Room to breathe. We never shout “limited time” — good things take their time.' },
  ],
  weSay: ['Take your time — we’ll bring it to your table.', 'Notes of apricot and jasmine.', 'Saha! Your usual?', 'Back tomorrow at 7:30.'],
  weAvoid: ['HURRY!!! Offer ends tonight!!!', 'An artisanal, curated, elevated experience.', 'Dear valued customer,', 'Closed.'],
} as const
