import { useMemo } from 'react'
import {
  Link as RouterLink,
  Outlet,
  useNavigate,
  useParams,
  useLocation,
} from 'react-router-dom'
import {
  Box,
  Button,
  CssBaseline,
  IconButton,
  ThemeProvider,
  Typography,
  useMediaQuery,
} from '@mui/material'
import {
  AccountBalanceRounded,
  BarChartRounded,
  LogoutRounded,
  StorefrontRounded,
  TableChartRounded,
} from '@mui/icons-material'
import { keyframes } from '@mui/material/styles'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/useAuth'
import { NAV_SECTIONS, sectionFromPath, type NavSection } from '../navigation'
import {
  EASE_OUT,
  INK,
  LINE,
  SECTION_TONES,
  makeTheme,
  type SectionKey,
} from '../theme'
import BrandMark from './BrandMark'
import Footer from './Footer'
import LanguageSwitcher from './LanguageSwitcher'
import { FRAME_BAR_HEIGHT } from './Navbar'

const BOTTOM_BAR_HEIGHT = 60

const SECTION_ICONS: Record<NavSection['key'], React.ReactNode> = {
  stats: <BarChartRounded fontSize="small" />,
  data: <TableChartRounded fontSize="small" />,
  fiscal: <AccountBalanceRounded fontSize="small" />,
}

const leafSwing = keyframes`
  from { opacity: 0.2; transform: perspective(1400px) rotateY(-7deg) translateX(-22px); }
  to { opacity: 1; transform: none; }
`

const leafRise = keyframes`
  from { opacity: 0.2; transform: translateY(24px); }
  to { opacity: 1; transform: none; }
`

const pageFade = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`

const StoreLayout = () => {
  const { id } = useParams()
  const { logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useTranslation()

  const sectionKey: SectionKey = sectionFromPath(location.pathname)
  const theme = useMemo(() => makeTheme(sectionKey), [sectionKey])
  const tone = SECTION_TONES[sectionKey]
  const section = NAV_SECTIONS.find((s) => s.key === sectionKey)!
  const isDesktop = useMediaQuery('(min-width:900px)', { noSsr: true })

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const sectionPath = (s: NavSection) => `/store/${id}/${s.items[0].to}`

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100dvh',
          bgcolor: tone.hue,
          color: tone.onHue,
          transition: `background-color 320ms ${EASE_OUT}, color 320ms ${EASE_OUT}`,
        }}
      >
        <Box
          component="header"
          sx={{
            height: FRAME_BAR_HEIGHT,
            px: { xs: 2, md: 3 },
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            '& .MuiButton-root:hover, & .MuiIconButton-root:hover': {
              bgcolor: 'rgba(255,255,255,0.16)',
            },
          }}
        >
          <BrandMark />
          <Typography
            component="span"
            sx={{
              ml: 1,
              fontWeight: 700,
              letterSpacing: '-0.01em',
              fontSize: '1.05rem',
              flexGrow: 1,
            }}
          >
            Shopify Accountancy
          </Typography>
          <LanguageSwitcher />
          {isDesktop ? (
            <>
              <Button
                color="inherit"
                component={RouterLink}
                to="/"
                startIcon={<StorefrontRounded />}
                sx={{ ml: 1 }}
              >
                {t('nav.myStores')}
              </Button>
              <Button color="inherit" onClick={handleLogout}>
                {t('nav.logout')}
              </Button>
            </>
          ) : (
            <>
              <IconButton
                color="inherit"
                component={RouterLink}
                to="/"
                aria-label={t('nav.myStores')}
              >
                <StorefrontRounded />
              </IconButton>
              <IconButton
                color="inherit"
                onClick={handleLogout}
                aria-label={t('nav.logout')}
              >
                <LogoutRounded />
              </IconButton>
            </>
          )}
        </Box>

        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'stretch',
            pl: { xs: 1, md: 3 },
            pr: { xs: 1, md: 0 },
            pb: { xs: `${BOTTOM_BAR_HEIGHT}px`, md: 0 },
            minWidth: 0,
          }}
        >
          <Box
            component="main"
            key={sectionKey}
            sx={{
              transformOrigin: 'left center',
              animation: `${isDesktop ? leafSwing : leafRise} 420ms ${EASE_OUT} both`,
              flex: 1,
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              bgcolor: 'background.paper',
              color: INK,
              position: 'relative',
              zIndex: 1,
              borderRadius: { xs: '12px 12px 0 0', md: '12px 0 0 0' },
              boxShadow: '0 18px 40px -20px rgba(0,0,0,0.5)',
            }}
          >
            <Box
              component="nav"
              aria-label={t('nav.subPages')}
              sx={{
                display: 'flex',
                gap: 0.5,
                px: { xs: 1, md: 3 },
                pt: 1,
                borderBottom: `1px solid ${LINE}`,
                overflowX: 'auto',
                scrollbarWidth: 'none',
                '&::-webkit-scrollbar': { display: 'none' },
              }}
            >
              {section.items.map((item) => {
                const path = `/store/${id}/${item.to}`
                const active = location.pathname === path
                return (
                  <Box
                    key={item.to}
                    component={RouterLink}
                    to={path}
                    aria-current={active ? 'page' : undefined}
                    sx={{
                      px: 1.5,
                      py: 1.25,
                      whiteSpace: 'nowrap',
                      fontSize: '0.9rem',
                      fontWeight: active ? 650 : 500,
                      textDecoration: 'none',
                      color: active ? tone.deep : 'text.secondary',
                      borderRadius: '6px 6px 0 0',
                      boxShadow: active
                        ? `inset 0 -3px 0 ${tone.hue}`
                        : 'inset 0 -3px 0 transparent',
                      transition: `color 150ms ${EASE_OUT}, background-color 150ms ${EASE_OUT}, box-shadow 200ms ${EASE_OUT}`,
                      '&:hover': {
                        bgcolor: tone.soft,
                        color: tone.deep,
                      },
                    }}
                  >
                    {t(item.labelKey)}
                  </Box>
                )
              })}
            </Box>

            <Box
              key={location.pathname}
              sx={{
                flex: 1,
                p: { xs: 2, md: 4 },
                minWidth: 0,
                animation: `${pageFade} 180ms ${EASE_OUT} both`,
              }}
            >
              <Outlet />
            </Box>
            <Footer />
          </Box>

          {isDesktop && (
            <Box
              component="nav"
              aria-label={t('nav.sections')}
              sx={{
                width: 132,
                flexShrink: 0,
                pt: 4,
                display: 'flex',
                flexDirection: 'column',
                gap: 0.75,
                alignSelf: 'flex-start',
                position: 'sticky',
                top: 0,
              }}
            >
              {NAV_SECTIONS.map((s) => {
                const active = s.key === sectionKey
                const st = SECTION_TONES[s.key]
                return (
                  <Box
                    key={s.key}
                    component={RouterLink}
                    to={sectionPath(s)}
                    aria-current={active ? 'true' : undefined}
                    sx={{
                      ml: active ? '-8px' : '-2px',
                      pl: active ? 'calc(1.75rem + 8px)' : 1.75,
                      pr: 1,
                      minHeight: 52 + s.items.length * 14,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      gap: 0.5,
                      textDecoration: 'none',
                      fontWeight: 650,
                      fontSize: '0.9rem',
                      borderRadius: '0 10px 10px 0',
                      bgcolor: active ? 'background.paper' : st.hue,
                      color: active ? st.deep : st.onHue,
                      position: 'relative',
                      zIndex: active ? 2 : 0,
                      transition: `transform 220ms ${EASE_OUT}, background-color 220ms ${EASE_OUT}, margin 220ms ${EASE_OUT}, padding 220ms ${EASE_OUT}`,
                      '&:hover': {
                        transform: active ? 'none' : 'translateX(6px)',
                      },
                    }}
                  >
                    {SECTION_ICONS[s.key]}
                    {t(s.labelKey)}
                  </Box>
                )
              })}
            </Box>
          )}
        </Box>

        {!isDesktop && (
          <Box
            component="nav"
            aria-label={t('nav.sections')}
            sx={{
              position: 'fixed',
              left: 0,
              right: 0,
              bottom: 0,
              height: BOTTOM_BAR_HEIGHT,
              display: 'grid',
              gridTemplateColumns: `repeat(${NAV_SECTIONS.length}, 1fr)`,
              gap: '2px',
              bgcolor: INK,
              zIndex: 10,
            }}
          >
            {NAV_SECTIONS.map((s) => {
              const active = s.key === sectionKey
              const st = SECTION_TONES[s.key]
              return (
                <Box
                  key={s.key}
                  component={RouterLink}
                  to={sectionPath(s)}
                  aria-current={active ? 'true' : undefined}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 0.25,
                    textDecoration: 'none',
                    fontSize: '0.75rem',
                    fontWeight: 650,
                    bgcolor: active ? 'background.paper' : st.hue,
                    color: active ? st.deep : st.onHue,
                    borderRadius: active ? '10px 10px 0 0' : 0,
                    transition: `background-color 200ms ${EASE_OUT}`,
                  }}
                >
                  {SECTION_ICONS[s.key]}
                  {t(s.labelKey)}
                </Box>
              )
            })}
          </Box>
        )}
      </Box>
    </ThemeProvider>
  )
}

export default StoreLayout
