import { Alert, Box, CircularProgress, Paper, Stack, Typography } from '@mui/material'


import { useTranslation } from 'react-i18next'
import useProfile from '../../components/hooks/GetProfile'



export default function PersonalInformation() {
  const { t } = useTranslation()
  const { data: profile, isLoading, error } = useProfile()

  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">Error loading profile</Alert>;

  return <>

    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 6, alignItems: 'start' }}>
        <Paper sx={{ p: 4 }}>
        <Stack spacing={2}>
            <Typography variant="h6">{t('profile.personalInfo')}</Typography>
                <Stack spacing={1}>
                    <Typography variant="body1"><strong>{t('profile.name')}:</strong> {profile.name}</Typography>
                    <Typography variant="body1"><strong>{t('profile.email')}:</strong> {profile.email}</Typography>
                    <Typography variant="body1"><strong>{t('profile.phone')}:</strong> {profile.phone}</Typography>
                </Stack>
            </Stack>
        </Paper>
    </Box>
        
  
  </>
}