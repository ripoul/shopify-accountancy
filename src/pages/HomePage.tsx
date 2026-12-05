import { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Box,
  CardActionArea,
  Container,
  Typography,
  Alert,
  Card,
  CardContent,
  Grid,
} from '@mui/material'
import { ArrowForwardRounded, StorefrontRounded } from '@mui/icons-material'
import { keyframes } from '@mui/material/styles'
import { EASE_OUT } from '../theme'
import PageLoading from '../components/PageLoading'
import { useTranslation } from 'react-i18next'
import { listStores } from '../api/stores'

interface Store {
  id: number
  name: string
  shop_domain: string
  scopes?: string
}

interface StoreCardProps {
  store: Store
  index: number
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('')

const rise = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
`

const StoreCard = ({ store, index }: StoreCardProps) => (
  <Card
    variant="outlined"
    sx={{
      height: '100%',
      animation: `${rise} 320ms ${EASE_OUT} both`,
      animationDelay: `${Math.min(index, 8) * 45}ms`,
      transition: `border-color 160ms ${EASE_OUT}, transform 200ms ${EASE_OUT}, box-shadow 200ms ${EASE_OUT}`,
      '&:hover': {
        borderColor: 'primary.main',
        transform: 'translateY(-2px)',
        boxShadow: '0 14px 28px -18px rgba(20,24,31,0.45)',
      },
    }}
  >
    <CardActionArea
      component={RouterLink}
      to={`/store/${store.id}`}
      sx={{ height: '100%' }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
          <Box
            aria-hidden="true"
            sx={{
              width: 40,
              height: 40,
              borderRadius: 1.5,
              display: 'grid',
              placeItems: 'center',
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              fontWeight: 700,
              fontSize: '0.95rem',
              flexShrink: 0,
            }}
          >
            {initials(store.name)}
          </Box>
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography variant="h6" noWrap>
              {store.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" noWrap>
              {store.shop_domain}
            </Typography>
          </Box>
          <ArrowForwardRounded
            fontSize="small"
            sx={{ color: 'text.secondary' }}
          />
        </Box>
      </CardContent>
    </CardActionArea>
  </Card>
)

const HomePage = () => {
  const { t } = useTranslation()
  const [stores, setStores] = useState<Store[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const response = await listStores()
        setStores(response.data.results as Store[])
      } catch {
        setError(t('home.loadError'))
      } finally {
        setLoading(false)
      }
    }
    fetchStores()
  }, [t])

  return (
    <Container maxWidth="lg" disableGutters>
      <Typography variant="h5" component="h1" sx={{ mb: 3 }}>
        {t('home.title')}
      </Typography>

      {loading && <PageLoading variant="tiles" />}

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      {!loading && !error && stores.length === 0 && (
        <Box
          sx={{
            mt: 2,
            p: 5,
            textAlign: 'center',
            border: '1.5px dashed',
            borderColor: 'divider',
            borderRadius: 2,
            color: 'text.secondary',
          }}
        >
          <StorefrontRounded
            sx={{ fontSize: 40, mb: 1, color: 'primary.main' }}
          />
          <Typography>{t('home.empty')}</Typography>
        </Box>
      )}

      {!loading && !error && stores.length > 0 && (
        <Grid container spacing={2}>
          {stores.map((store, i) => (
            <Grid key={store.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <StoreCard store={store} index={i} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  )
}

export default HomePage
