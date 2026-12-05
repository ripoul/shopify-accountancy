import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom'
import { Box, Button, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/useAuth'
import BrandMark from './BrandMark'
import LanguageSwitcher from './LanguageSwitcher'

export const FRAME_BAR_HEIGHT = 60

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useTranslation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const rightAction = () => {
    if (isAuthenticated) {
      return (
        <Button color="inherit" onClick={handleLogout}>
          {t('nav.logout')}
        </Button>
      )
    }
    if (location.pathname === '/login') {
      return (
        <Button color="inherit" component={RouterLink} to="/register">
          {t('nav.register')}
        </Button>
      )
    }
    return (
      <Button color="inherit" component={RouterLink} to="/login">
        {t('nav.login')}
      </Button>
    )
  }

  return (
    <Box
      component="header"
      sx={{
        height: FRAME_BAR_HEIGHT,
        px: { xs: 2, md: 3 },
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        color: 'inherit',
      }}
    >
      <Box
        component={RouterLink}
        to="/"
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          flexGrow: 1,
          textDecoration: 'none',
          color: 'inherit',
        }}
      >
        <BrandMark />
        <Typography
          component="span"
          sx={{
            fontWeight: 700,
            letterSpacing: '-0.01em',
            fontSize: '1.05rem',
          }}
        >
          Shopify Accountancy
        </Typography>
      </Box>
      <LanguageSwitcher />
      <Box
        sx={{
          '& .MuiButton-root:hover': { bgcolor: 'rgba(255,255,255,0.16)' },
        }}
      >
        {rightAction()}
      </Box>
    </Box>
  )
}

export default Navbar
