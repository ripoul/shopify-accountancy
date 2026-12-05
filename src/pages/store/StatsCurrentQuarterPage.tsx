import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import ArrowDownwardRounded from '@mui/icons-material/ArrowDownwardRounded'
import ArrowUpwardRounded from '@mui/icons-material/ArrowUpwardRounded'
import SaveRounded from '@mui/icons-material/SaveRounded'
import SettingsRounded from '@mui/icons-material/SettingsRounded'
import PageLoading from '../../components/PageLoading'
import { useTranslation } from 'react-i18next'
import {
  getCurrentQuarterStats,
  getTreasuryStats,
  updateStore,
  type DashboardStats,
  type TreasuryStats,
} from '../../api/stores'
import { useFormatters } from '../../i18n/useFormatters'
import { EASE_OUT, FONT_MONO } from '../../theme'

const calcDiff = (
  current: string | number,
  previous: string | number,
): number | null => {
  const cur = parseFloat(String(current))
  const prev = parseFloat(String(previous))
  if (!prev || isNaN(cur) || isNaN(prev)) return null
  return ((cur - prev) / Math.abs(prev)) * 100
}

const ledgerCardSx = {
  pt: 1.5,
  pb: 1,
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: 0.5,
  border: 0,
  borderTop: '2px solid',
  borderColor: 'primary.main',
  borderRadius: 0,
  bgcolor: 'transparent',
  '& .MuiTypography-body2:first-of-type': { color: 'primary.dark' },
} as const

const leadCardSx = {
  p: 3,
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: 0.75,
  borderTop: '4px solid',
  borderTopColor: 'primary.main',
  borderRadius: 1,
  transition: `border-color 160ms ${EASE_OUT}, transform 200ms ${EASE_OUT}`,
  '&:hover': { transform: 'translateY(-2px)' },
  '& .MuiTypography-body2:first-of-type': { color: 'primary.dark' },
} as const

const leadValueSx = {
  fontFamily: FONT_MONO,
  fontSize: { xs: '1.9rem', md: '2.25rem', xl: '2.6rem' },
  overflowWrap: 'anywhere',
  minWidth: 0,
  fontWeight: 600,
  letterSpacing: '-0.035em',
  lineHeight: 1.1,
  fontVariantNumeric: 'tabular-nums',
} as const

const figureValueSx = {
  fontFamily: FONT_MONO,
  fontSize: { xs: '1.5rem', md: '1.65rem' },
  fontWeight: 600,
  letterSpacing: '-0.03em',
  lineHeight: 1.15,
  fontVariantNumeric: 'tabular-nums',
} as const

const figureGridSx = {
  display: 'grid',
  gap: 2,
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))',
  columnGap: 3,
  rowGap: 3,
} as const

interface StatCardProps {
  lead?: boolean
  label: string
  value: string
  diff: number | null
  exactCurrent: string
  exactPrevious: string
}

const StatCard = ({
  lead = false,
  label,
  value,
  diff,
  exactCurrent,
  exactPrevious,
}: StatCardProps) => {
  const { t } = useTranslation()
  const { percent } = useFormatters()
  const isUp = diff !== null && diff > 0
  const isDown = diff !== null && diff < 0
  const trendColor = isUp
    ? 'success.main'
    : isDown
      ? 'text.primary'
      : 'text.secondary'

  return (
    <Tooltip
      title={
        <>
          <Typography variant="caption" component="div">
            {t('statsQuarter.tooltipCurrent', { value: exactCurrent })}
          </Typography>
          <Typography variant="caption" component="div">
            {t('statsQuarter.tooltipPrevious', { value: exactPrevious })}
          </Typography>
        </>
      }
    >
      <Paper variant="outlined" sx={lead ? leadCardSx : ledgerCardSx}>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Typography sx={lead ? leadValueSx : figureValueSx}>{value}</Typography>
        {diff !== null && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {isUp && (
              <ArrowUpwardRounded
                sx={{ color: 'success.main', fontSize: 20 }}
              />
            )}
            {isDown && (
              <ArrowDownwardRounded
                sx={{ color: 'text.primary', fontSize: 20 }}
              />
            )}
            <Typography variant="body2" fontWeight={600} color={trendColor}>
              {percent(diff / 100, { signDisplay: 'exceptZero' })}
            </Typography>
          </Box>
        )}
      </Paper>
    </Tooltip>
  )
}

interface TreasuryCardProps {
  label: string
  value: string
}

const TreasuryCard = ({ label, value }: TreasuryCardProps) => (
  <Paper variant="outlined" sx={ledgerCardSx}>
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
    <Typography sx={figureValueSx}>{value}</Typography>
  </Paper>
)

interface InvestableAmountCardProps {
  label: string
  value: string
  treasury: TreasuryStats
  onEditReserve: () => void
}

const InvestableAmountCard = ({
  label,
  value,
  treasury,
  onEditReserve,
}: InvestableAmountCardProps) => {
  const { t } = useTranslation()
  const { currency } = useFormatters()
  const exact = (v: string) =>
    currency(v, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const isNegative = parseFloat(treasury.investable_amount) < 0

  return (
    <Tooltip
      title={
        <>
          <Typography variant="caption" component="div">
            {t('statsQuarter.investableTooltipBank', {
              value: exact(treasury.bank_amount),
            })}
          </Typography>
          <Typography variant="caption" component="div">
            {t('statsQuarter.investableTooltipTaxes', {
              value: exact(treasury.unpaid_taxes_amount),
            })}
          </Typography>
          <Typography variant="caption" component="div">
            {t('statsQuarter.investableTooltipRoyalties', {
              value: exact(treasury.unpaid_royalties_amount),
            })}
          </Typography>
          <Typography variant="caption" component="div">
            {t('statsQuarter.investableTooltipReserve', {
              value: exact(treasury.fixed_costs_reserve),
            })}
          </Typography>
          <Divider sx={{ my: 0.5, opacity: 0.5 }} />
          <Typography variant="caption" component="div" fontWeight={700}>
            {t('statsQuarter.investableTooltipResult', {
              value: exact(treasury.investable_amount),
            })}
          </Typography>
        </>
      }
    >
      <Paper
        variant="outlined"
        sx={{ ...leadCardSx, position: 'relative', pr: 6 }}
      >
        <IconButton
          size="small"
          onClick={onEditReserve}
          aria-label={t('statsQuarter.editReserve')}
          sx={{ position: 'absolute', top: 8, right: 8 }}
        >
          <SettingsRounded fontSize="small" />
        </IconButton>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 1 }}>
          <Typography sx={leadValueSx}>{value}</Typography>
          {isNegative && (
            <Box
              component="span"
              role="img"
              aria-label={t('statsQuarter.investableNegative')}
              sx={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                bgcolor: 'error.main',
                flexShrink: 0,
              }}
            />
          )}
        </Box>
      </Paper>
    </Tooltip>
  )
}

interface ReserveDialogProps {
  storePk: string
  currentValue: string
  onClose: () => void
  onSaved: () => void
}

const ReserveDialog = ({
  storePk,
  currentValue,
  onClose,
  onSaved,
}: ReserveDialogProps) => {
  const { t } = useTranslation()
  const [value, setValue] = useState(currentValue)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const canSubmit =
    value.trim() !== '' && !isNaN(parseFloat(value)) && parseFloat(value) >= 0

  const handleSubmit = async () => {
    setSaving(true)
    setError('')
    try {
      await updateStore(storePk, { fixed_costs_reserve: value })
      onSaved()
    } catch {
      setError(t('common.saveFailed'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>{t('statsQuarter.editReserveTitle')}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label={t('statsQuarter.reserveFieldLabel')}
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            helperText={t('statsQuarter.reserveFieldHelper')}
            autoFocus
            fullWidth
            slotProps={{
              input: {
                endAdornment: <InputAdornment position="end">€</InputAdornment>,
                inputProps: { step: '0.01', min: '0' },
              },
            }}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>
          {t('common.cancel')}
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={saving || !canSubmit}
          startIcon={
            saving ? (
              <CircularProgress size={16} color="inherit" />
            ) : (
              <SaveRounded fontSize="small" />
            )
          }
        >
          {t('common.save')}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

const StatsCurrentQuarterPage = () => {
  const { id } = useParams<{ id: string }>()
  const { t } = useTranslation()
  const { currency, date } = useFormatters()
  const [data, setData] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const [treasury, setTreasury] = useState<TreasuryStats | null>(null)
  const [treasuryLoading, setTreasuryLoading] = useState(true)
  const [treasuryError, setTreasuryError] = useState(false)
  const [treasuryReloadKey, setTreasuryReloadKey] = useState(0)
  const [reserveDialogOpen, setReserveDialogOpen] = useState(false)
  const [reserveSuccess, setReserveSuccess] = useState('')

  useEffect(() => {
    if (!id) return
    let cancelled = false
    const load = async () => {
      setLoading(true)
      setError(false)
      try {
        const res = await getCurrentQuarterStats(id)
        if (!cancelled) setData(res.data)
      } catch {
        if (!cancelled) setError(true)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [id])

  useEffect(() => {
    if (!id) return
    let cancelled = false
    const load = async () => {
      setTreasuryLoading(true)
      setTreasuryError(false)
      try {
        const res = await getTreasuryStats(id)
        if (!cancelled) setTreasury(res.data)
      } catch {
        if (!cancelled) setTreasuryError(true)
      } finally {
        if (!cancelled) setTreasuryLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [id, treasuryReloadKey])

  if (loading) {
    return <PageLoading variant="tiles" />
  }

  if (error || !data) {
    return <Alert severity="error">{t('statsQuarter.loadError')}</Alert>
  }

  const { current_quarter: cq, previous_quarter: pq } = data

  const leadKeys = new Set([
    t('statsQuarter.revenue'),
    t('statsQuarter.profitAfterTax'),
  ])

  const currencyStat = (
    label: string,
    current: string,
    previous: string,
  ): StatCardProps => ({
    label,
    value: currency(current, { maximumFractionDigits: 0 }),
    lead: leadKeys.has(label),
    diff: calcDiff(current, previous),
    exactCurrent: currency(current, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }),
    exactPrevious: currency(previous, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }),
  })

  const cards: StatCardProps[] = [
    currencyStat(t('statsQuarter.revenue'), cq.revenue, pq.revenue),
    currencyStat(
      t('statsQuarter.cashVariation'),
      cq.cash_variation,
      pq.cash_variation,
    ),
    currencyStat(
      t('statsQuarter.profitBeforeTax'),
      cq.profit_before_tax,
      pq.profit_before_tax,
    ),
    currencyStat(
      t('statsQuarter.profitAfterTax'),
      cq.profit_after_tax,
      pq.profit_after_tax,
    ),
    currencyStat(
      t('statsQuarter.profitAfterTaxAfterPurchase'),
      cq.profit_after_tax_after_purchase,
      pq.profit_after_tax_after_purchase,
    ),
    {
      label: t('statsQuarter.orderCount'),
      value: String(cq.order_count),
      diff: calcDiff(cq.order_count, pq.order_count),
      exactCurrent: String(cq.order_count),
      exactPrevious: String(pq.order_count),
    },
    currencyStat(
      t('statsQuarter.avgProfitPerOrder'),
      cq.average_profit_per_order,
      pq.average_profit_per_order,
    ),
    currencyStat(
      t('statsQuarter.avgBasket'),
      cq.average_basket,
      pq.average_basket,
    ),
  ]

  return (
    <Box>
      <Typography variant="h5" component="h1" sx={{ mb: 3 }}>
        {t('statsQuarter.title')}
        <Typography
          component="span"
          variant="body2"
          color="text.secondary"
          sx={{ ml: 2 }}
        >
          {cq.period} · {date(cq.start_date)} – {date(cq.end_date)}
        </Typography>
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
          mb: 4,
        }}
      >
        {cards
          .filter((c) => c.lead)
          .map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
      </Box>
      <Box sx={figureGridSx}>
        {cards
          .filter((c) => !c.lead)
          .map((card) => (
            <Box key={card.label}>
              <StatCard {...card} />
            </Box>
          ))}
      </Box>

      <Typography variant="h6" component="h2" sx={{ mt: 5, mb: 2 }}>
        {t('statsQuarter.treasuryTitle')}
      </Typography>

      {reserveSuccess && (
        <Alert
          severity="success"
          sx={{ mb: 3 }}
          onClose={() => setReserveSuccess('')}
        >
          {reserveSuccess}
        </Alert>
      )}

      {treasuryLoading ? (
        <PageLoading variant="tiles" />
      ) : treasuryError || !treasury ? (
        <Alert severity="error">{t('statsQuarter.treasuryLoadError')}</Alert>
      ) : (
        <Box
          sx={{
            display: 'grid',
            columnGap: 3,
            rowGap: 3,
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              lg: '1fr 1fr 1.6fr',
            },
          }}
        >
          <Box>
            <TreasuryCard
              label={t('statsQuarter.bankAmount')}
              value={currency(treasury.bank_amount)}
            />
          </Box>
          <Box>
            <TreasuryCard
              label={t('statsQuarter.cashAmount')}
              value={currency(treasury.cash_amount)}
            />
          </Box>
          <Box>
            <InvestableAmountCard
              label={t('statsQuarter.investableAmount')}
              value={currency(treasury.investable_amount)}
              treasury={treasury}
              onEditReserve={() => setReserveDialogOpen(true)}
            />
          </Box>
        </Box>
      )}

      {reserveDialogOpen && treasury && (
        <ReserveDialog
          storePk={id!}
          currentValue={treasury.fixed_costs_reserve}
          onClose={() => setReserveDialogOpen(false)}
          onSaved={() => {
            setReserveDialogOpen(false)
            setReserveSuccess(t('statsQuarter.reserveUpdateSuccess'))
            setTreasuryReloadKey((k) => k + 1)
          }}
        />
      )}
    </Box>
  )
}

export default StatsCurrentQuarterPage
