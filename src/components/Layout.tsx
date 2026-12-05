import { Box, CssBaseline, ThemeProvider } from '@mui/material'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'
import { INK, SECTION_TONES, makeTheme } from '../theme'

interface LayoutProps {
  children?: React.ReactNode
}

const theme = makeTheme('account')
const tone = SECTION_TONES.account

const AUTH_ROUTES = ['/login', '/register']

const Layout = ({ children }: LayoutProps) => {
  const { pathname } = useLocation()
  const narrow = AUTH_ROUTES.includes(pathname)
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
        }}
      >
        <Navbar />
        <Box
          component="main"
          sx={{
            flex: narrow ? 'none' : 1,
            width: narrow ? { xs: 'auto', sm: 480 } : 'auto',
            maxWidth: '100%',
            alignSelf: narrow ? 'center' : 'stretch',
            mt: narrow ? { xs: 1, md: 4 } : 0,
            mb: narrow ? 3 : 0,
            mx: narrow ? { xs: 1, sm: 'auto' } : { xs: 1, md: 3 },
            bgcolor: 'background.paper',
            color: INK,
            borderRadius: narrow ? '12px' : '12px 12px 0 0',
            boxShadow: '0 18px 40px -20px rgba(0,0,0,0.45)',
            px: { xs: 2, md: 4 },
            pt: { xs: 3, md: 4 },
            pb: 4,
          }}
        >
          {children ?? <Outlet />}
        </Box>
        <Footer onFrame />
      </Box>
    </ThemeProvider>
  )
}

export default Layout
