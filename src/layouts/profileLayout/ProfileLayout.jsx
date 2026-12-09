import { Navigate, Outlet} from 'react-router'
import { Box, Link, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { UseAuthStore } from '../../store/UseAuthStore'
import { NavLink } from 'react-router'

export default function ProfileLayout() {
  const { t } = useTranslation()
  const token = UseAuthStore((state) => state.Token)

  if (!token) return <Navigate to="/auth/login" replace />

  return <>
    <Box sx={{ pt: 35, pb: 10 }}>
      <Box sx={{ mb: 4 }}>
        <Link   component={NavLink} to="/" underline="hover" color="text.secondary" variant="caption">{t('nav.home')}/ </Link>
        <Typography variant="caption" color="text.secondary">{t('profile.account')}/ </Typography>
        <Typography variant="caption" color="primary">{t('profile.personalInfo')}</Typography>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '300px 1fr' }, gap: 6, alignItems: 'start' }}>
        <Outlet />
      </Box>
    </Box>
  </>
}