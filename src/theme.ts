import { createTheme, type Theme } from '@mui/material/styles'

export type SectionKey = 'stats' | 'data' | 'fiscal' | 'account'

interface SectionTone {
  /** Full-strength hue: frame, tab, primary actions. */
  hue: string
  /** Text colour that holds 4.5:1 on the hue. */
  onHue: string
  /** Very light tint of the hue, for selected rows and hover. */
  soft: string
  /** Darker shade of the hue, for text on white. */
  deep: string
}

export const SECTION_TONES: Record<SectionKey, SectionTone> = {
  stats: { hue: '#0F6F6A', onHue: '#FFFFFF', soft: '#E4F1F0', deep: '#0B5753' },
  data: { hue: '#E8A317', onHue: '#1B1403', soft: '#FDF3DC', deep: '#8A5F00' },
  fiscal: {
    hue: '#3B3FD6',
    onHue: '#FFFFFF',
    soft: '#E9E9FB',
    deep: '#2D31AE',
  },
  account: {
    hue: '#6A3CC8',
    onHue: '#FFFFFF',
    soft: '#EEE8FA',
    deep: '#522EA3',
  },
}

export const INK = '#14181F'
export const INK_MUTED = '#4F5967'
export const LINE = '#DCE1E6'
export const ERRATA = '#C93A1F'
export const GOOD = '#0A7A46'

export const FONT_SANS =
  "'Geist Variable', system-ui, -apple-system, sans-serif"
export const FONT_MONO =
  "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace"

/** Exponential ease-out: quick start, long settle. */
export const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)'

export const makeTheme = (section: SectionKey): Theme => {
  const tone = SECTION_TONES[section]
  return createTheme({
    palette: {
      primary: {
        main: tone.hue,
        dark: tone.deep,
        contrastText: tone.onHue,
      },
      secondary: { main: INK },
      error: { main: ERRATA },
      success: { main: GOOD },
      text: { primary: INK, secondary: INK_MUTED },
      divider: LINE,
      action: { hover: '#F5F8F9' },
      background: { default: '#FFFFFF', paper: '#FFFFFF' },
    },
    shape: { borderRadius: 6 },
    typography: {
      fontFamily: FONT_SANS,
      h4: { fontWeight: 650, letterSpacing: '-0.02em' },
      h5: { fontWeight: 650, letterSpacing: '-0.015em', fontSize: '1.5rem' },
      h6: { fontWeight: 650, letterSpacing: '-0.01em', fontSize: '1.0625rem' },
      button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
      body2: { fontSize: '0.875rem' },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { colorScheme: 'light' },
          body: { fontFeatureSettings: '"ss01", "cv11"' },
          '::selection': { background: tone.hue, color: tone.onHue },
          'td, th, input[type="number"]': {
            fontVariantNumeric: 'tabular-nums',
          },
          ':focus-visible': {
            outline: `2px solid ${tone.hue}`,
            outlineOffset: 2,
          },
          '*': { scrollbarColor: `${LINE} transparent` },
          '@media (prefers-reduced-motion: reduce)': {
            '*, *::before, *::after': {
              animationDuration: '0.01ms !important',
              transitionDuration: '0.01ms !important',
            },
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: 6,
            transition: `background-color 150ms ${EASE_OUT}, transform 150ms ${EASE_OUT}, border-color 150ms ${EASE_OUT}`,
            '&:active': { transform: 'translateY(1px)' },
          },
          outlined: { borderColor: LINE, color: INK },
        },
      },
      MuiIconButton: {
        styleOverrides: { root: { borderRadius: 6 } },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: 'none' },
          outlined: { borderColor: LINE },
          elevation1: { boxShadow: 'none', border: `1px solid ${LINE}` },
          elevation2: { boxShadow: 'none', border: `1px solid ${LINE}` },
          elevation3: {
            boxShadow: '0 10px 30px -12px rgba(20,24,31,0.25)',
            border: `1px solid ${LINE}`,
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 10,
            boxShadow: '0 24px 60px -20px rgba(20,24,31,0.45)',
          },
        },
      },
      MuiDialogTitle: {
        styleOverrides: { root: { fontWeight: 650, letterSpacing: '-0.01em' } },
      },
      MuiTableCell: {
        styleOverrides: {
          root: { borderColor: LINE, paddingTop: 11, paddingBottom: 11 },
          head: {
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            color: INK_MUTED,
            backgroundColor: '#F6F8F9',
            whiteSpace: 'nowrap',
          },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: {
            transition: `background-color 120ms ${EASE_OUT}`,
            '&.MuiTableRow-hover:hover': { backgroundColor: tone.soft },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 6,
            backgroundColor: '#FFFFFF',
            '& .MuiOutlinedInput-notchedOutline': { borderColor: '#C3CAD2' },
          },
        },
      },
      MuiChip: {
        styleOverrides: { root: { borderRadius: 6, fontWeight: 600 } },
      },
      MuiTooltip: {
        defaultProps: { arrow: true },
        styleOverrides: {
          tooltip: {
            backgroundColor: INK,
            borderRadius: 6,
            fontSize: '0.75rem',
            padding: '8px 10px',
          },
          arrow: { color: INK },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: { borderRadius: 6 },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: 8,
            border: `1px solid ${LINE}`,
            boxShadow: '0 16px 40px -16px rgba(20,24,31,0.35)',
          },
        },
      },
      MuiSkeleton: {
        defaultProps: { animation: 'wave' },
        styleOverrides: { root: { backgroundColor: '#EAEEF1' } },
      },
    },
  })
}
