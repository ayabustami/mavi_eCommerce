import { Box } from '@mui/material'
import logoUrl from '../../assets/logo/whiteLogo.svg'
import { Link } from 'react-router'

export default function WhiteLogo() {
  return <>
      <Link to="/" aria-label="mavı home" style={{ display: 'inline-flex' }}>
      <Box component="img" src={logoUrl} alt="mavı" sx={{ height: { xs: 28, md: 40 }, display: 'block' }} />
    </Link>
  </>
}