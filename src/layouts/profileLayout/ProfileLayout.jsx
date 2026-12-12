import { Navigate, Outlet} from 'react-router'
import { Box, Link, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { UseAuthStore } from '../../store/UseAuthStore'
import { NavLink } from 'react-router'
import ProfileSideBar from '../../pages/profile/ProfileSideBar'

export default function ProfileLayout() {
  const { t } = useTranslation()
  const token = UseAuthStore((state) => state.Token)

  if (!token) return <Navigate to="/auth/login" replace />

  return <>
    <Box sx={{ maxWidth: '1400px', mx: 'auto', px: { xs: 2, md: 4 }, pt: { xs: 40, md: 25 }, pb: 10 }}>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
        <Link component={NavLink} to="/" underline="hover" color="text.secondary" variant="caption"> {t('nav.home')} /</Link>
        <Typography variant="caption" color="text.secondary"> {t('profile.account')} /  </Typography>
        <Typography variant="caption" color="primary"> {t('profile.personalInfo')} </Typography>
      </Box>

      <Box sx={{ display: 'grid',  gridTemplateColumns:{ md:'20% 80%', xs: '1fr'}, gap:  { xs: 4, md: 6 }}} >
        <Box sx={{ minWidth: 0 }}>
          <ProfileSideBar />
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Outlet />
        </Box>
        

      </Box>
    </Box>
  </>

}