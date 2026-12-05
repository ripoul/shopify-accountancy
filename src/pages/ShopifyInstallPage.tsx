import { useEffect, useMemo, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import {
  Box,
  CircularProgress,
  Container,
  Typography,
  Alert,
  Button,
  Paper,
} from '@mui/material'
import { useTranslation } from 'react-i18next'
import { installStore } from '../api/stores'

const REQUIRED_PARAMS = ['shop', 'hmac', 'timestamp']

const ShopifyInstallPage = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { t } = useTranslation()

  const shop = searchParams.get('shop')
  const hmac = searchParams.get('hmac')
  const host = searchParams.get('host')
  const timestamp = searchParams.get('timestamp')
  const session = searchParams.get('session')

  const params = useMemo(
    () => ({ shop, hmac, host, timestamp, session }),
    [shop, hmac, host, timestamp, session],
  )
  const hasMissingParams = REQUIRED_PARAMS.some(
    (k) => !params[k as keyof typeof params],
  )
  const [status, setStatus] = useState<'loading' | 'error'>('loading')
  const [errorMessage, setErrorMessage] = useState('')
  const visibleStatus = hasMissingParams ? 'missing_params' : status

  useEffect(() => {
    if (hasMissingParams) {
      return
    }

    const run = async () => {
      try {
        const res = await installStore(params)
        window.location.href = (
          res.data as { authorization_url: string }
        ).authorization_url
      } catch (err) {
        const data = (err as { response?: { data?: Record<string, unknown> } })
          .response?.data
        if (data) {
          const messages = Object.values(data).flat().join(' ')
          setErrorMessage(messages || t('common.genericError'))
        } else {
          setErrorMessage(t('shopify.installError'))
        }
        setStatus('error')
      }
    }

    run()
  }, [hasMissingParams, params, t])

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: { xs: 1, md: 6 } }}>
        <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
          {visibleStatus === 'loading' && (
            <>
              <CircularProgress sx={{ mb: 2 }} />
              <Typography variant="h6">
                {t('shopify.installLoading')}
              </Typography>
            </>
          )}

          {visibleStatus === 'error' && (
            <>
              <Alert severity="error" sx={{ mb: 3, textAlign: 'left' }}>
                {errorMessage}
              </Alert>
              <Button variant="outlined" onClick={() => navigate('/')}>
                {t('shopify.backToHome')}
              </Button>
            </>
          )}

          {visibleStatus === 'missing_params' && (
            <>
              <Alert severity="warning" sx={{ mb: 3, textAlign: 'left' }}>
                {t('shopify.missingParams')}
              </Alert>
              <Button variant="outlined" onClick={() => navigate('/')}>
                {t('shopify.backToHome')}
              </Button>
            </>
          )}
        </Paper>
      </Box>
    </Container>
  )
}

export default ShopifyInstallPage
