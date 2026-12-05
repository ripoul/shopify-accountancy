import { Box, Skeleton } from '@mui/material'

interface PageLoadingProps {
  /** `rows` for tables and lists, `tiles` for key-figure grids. */
  variant?: 'rows' | 'tiles'
}

/** Skeleton placeholder shaped like the content it stands in for. */
const PageLoading = ({ variant = 'rows' }: PageLoadingProps) => (
  <Box role="progressbar" aria-busy="true" aria-label="Loading" sx={{ mt: 2 }}>
    {variant === 'tiles' ? (
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
        }}
      >
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} variant="rounded" height={118} />
        ))}
      </Box>
    ) : (
      <Box sx={{ display: 'grid', gap: 1 }}>
        <Skeleton variant="rounded" height={40} />
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} variant="rounded" height={34} />
        ))}
      </Box>
    )}
  </Box>
)

export default PageLoading
