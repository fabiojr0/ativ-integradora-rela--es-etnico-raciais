/**
 * Design tokens do app "Raízes".
 *
 * Paleta pensada para acolhimento + instituição, conforme o briefing:
 *  - Tons de terra modernos (identidade/conteúdo)
 *  - Azul institucional (apoio e confiança)
 *  - Cinzas limpos (texto e superfícies)
 *
 * Acessibilidade (A11y): os pares texto/fundo abaixo foram escolhidos para
 * manter contraste alto (>= 4.5:1 no texto principal sobre `surface`/`cloud`).
 */

export const Colors = {
  // Tons de terra
  terracotta: '#C0623F',
  terracottaDark: '#9E4A2B',
  clay: '#7A4A33',
  sand: '#E8DCCB',

  // Azul institucional (apoio)
  institutional: '#1F4E79',
  institutionalLight: '#3A6EA5',
  institutionalSoft: '#E7EEF5',

  // Cinzas / superfícies
  ink: '#1A1A1A', // texto principal (alto contraste)
  graphite: '#3F3F46', // texto secundário
  gray: '#6B7280', // texto de apoio
  mist: '#9CA3AF', // ícones desativados/placeholder
  border: '#E4E0D8',
  cloud: '#F4F4F1', // fundo do app
  surface: '#FFFFFF', // cartões

  // Estados
  danger: '#C0392B', // denúncia/emergência
  dangerDark: '#922B21',
  dangerSoft: '#FBEAE8',
  success: '#2E7D52',
  warning: '#B8860B',

  white: '#FFFFFF',
  black: '#000000',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 28,
  pill: 999,
} as const;

export const Typography = {
  display: { fontSize: 28, fontWeight: '800' as const, lineHeight: 34 },
  title: { fontSize: 22, fontWeight: '700' as const, lineHeight: 28 },
  heading: { fontSize: 18, fontWeight: '700' as const, lineHeight: 24 },
  body: { fontSize: 16, fontWeight: '400' as const, lineHeight: 24 },
  bodyStrong: { fontSize: 16, fontWeight: '600' as const, lineHeight: 24 },
  caption: { fontSize: 13, fontWeight: '500' as const, lineHeight: 18 },
} as const;

/** Sombra suave reutilizável (iOS + Android). */
export const Shadow = {
  card: {
    shadowColor: Colors.ink,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
} as const;
