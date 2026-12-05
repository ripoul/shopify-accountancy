import { Box, Link, Typography } from '@mui/material'

interface FooterProps {
  /** Use light text when the footer sits on a coloured frame. */
  onFrame?: boolean
}

const Footer = ({ onFrame = false }: FooterProps) => (
  <Box
    component="footer"
    sx={{
      py: 2,
      textAlign: 'center',
      mt: 'auto',
      color: onFrame ? 'inherit' : 'text.secondary',
      opacity: onFrame ? 0.85 : 1,
    }}
  >
    <Typography variant="body2" color="inherit">
      {'© 2026 '}
      <Link
        href="https://github.com/ripoul"
        target="_blank"
        rel="noopener noreferrer"
        underline="hover"
        color="inherit"
        sx={{ fontWeight: 700 }}
      >
        ripoul
      </Link>
    </Typography>
  </Box>
)

export default Footer
