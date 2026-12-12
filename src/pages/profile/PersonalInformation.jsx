import { Alert, Box, CircularProgress, Paper, Stack, Typography ,Grid ,Divider, TextField, MenuItem , Checkbox, FormControlLabel,Button ,InputAdornment} from '@mui/material'
import { useTranslation } from 'react-i18next'
import useProfile from '../../components/hooks/GetProfile'
import { useLanguageStore } from '../../store/languageStore'
import GppGoodOutlinedIcon from '@mui/icons-material/GppGoodOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import styles from './Profile.module.css';

export default function PersonalInformation() {
  const { t } = useTranslation()
  const { data, isLoading, error } = useProfile()
  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
    
  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">Error loading profile</Alert>;
  

  
  return <>
    <Paper sx={{ p: { xs: 4, md: 8 }, borderRadius: 4 }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
            <Box sx={{ minWidth: 0 }}>
                <Typography variant="h2" sx={{ fontSize: { xs: '14px', md: '18px' } }}>{t('profile.personalInfo')}</Typography>
                <Typography variant="caption" color="text.secondary">{t('profile.personalInfoSubtitle')}</Typography>
            </Box>
        </Stack>

        <Divider sx={{ my: { xs: 4, md: 5 } }} />

        <Box component="form">
            <Grid container spacing={{ xs: 3, md: 4 }}>
                <Grid size={12}>
                    <Typography variant="body2" component="h3"  className={styles.label} >{t('profile.fullName')} *</Typography>
                    <TextField fullWidth disabled label={data?.fullName}  className={styles.field}/>
                </Grid>
                <Grid size={12}>
                     <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" component="h3" className={styles.label} >{t('profile.email')}</Typography>
                     <Stack direction="row"sx={{ alignItems:"center"}} spacing={1}>
                        <LockOutlinedIcon fontSize="small" color="action"  />
                        <Typography variant="caption"  color="text.secondary" sx={{pb:1}}>
                            {t('profile.primaryIdentifier')}
                        </Typography>
                    </Stack>
                    </Stack>
                    <TextField className={styles.field} fullWidth disabled label={data?.email}  slotProps={{ input: { endAdornment: <InputAdornment position="end"><LockOutlinedIcon fontSize="small" /></InputAdornment> } }}/>
                    <Typography variant="caption" color="error" sx={{ display: 'block', mt: 1 }}>{t('profile.emailLocked')}</Typography>
                </Grid>
                <Grid size={12}>
                    <Typography variant="body2" component="h3"  className={styles.label} >{t('profile.phone')} *</Typography>
                    <TextField   fullWidth disabled label={data?.phoneNumber} className={styles.field} />
                </Grid>
                <Grid container sx={{ width: '100%' }} spacing={2} columns={12}>

                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="body2" component="h3" gutterBottom   className={styles.label}>{t('profile.languagePreference')}</Typography>
                        <TextField select fullWidth value={language} onChange={toggleLanguage} className={styles.field}>
                        <MenuItem value="en">English</MenuItem>
                        <MenuItem value="ar">العربية</MenuItem>
                        </TextField>
                        </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="body2" component="h3"  className={styles.label} >{t('profile.displayCurrency')}</Typography>
                        <TextField select value="ILS" fullWidth  disabled className={styles.field}>
                            <MenuItem value="ILS" selected>ILS</MenuItem>
                            <MenuItem value="USD">USD</MenuItem>
                            <MenuItem value="JOD">JOD</MenuItem>
                        </TextField>
                    </Grid>
                </Grid>
            </Grid>
            
            <Divider sx={{ my: 5 }} />
            
            <Typography variant="h3" sx={{ mb: 2 }}  className={styles.label}>{t('profile.communicationPrefs')}</Typography>
            <Stack sx={{ gap: 1 }}>
                <FormControlLabel sx={{ alignItems: 'flex-start' }}control={<Checkbox size="small"   />}
                label={
                <Box sx={{ pt: 0.5 }}>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{t('profile.orderAlerts')}</Typography>
                    <Typography variant="caption" color="text.secondary">{t('profile.orderAlertsText')}</Typography>
                </Box>
                }
                 />
                <FormControlLabel sx={{ alignItems: 'flex-start' }}control={<Checkbox size="small"/>}
                    label={
                    <Box sx={{ pt: 0.5 }}>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>{t('profile.curatedOffers')}</Typography>
                        <Typography variant="caption" color="text.secondary">{t('profile.curatedOffersText')}</Typography>
                    </Box>
                    }
                />
            </Stack>

            <Box sx={{  mt: 5, p: 3, borderRadius: 3, bgcolor: 'background.default', border: 1, borderColor: 'divider',display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { sm: 'center' }, justifyContent: 'space-between', gap: 3,}}>
                <Stack direction="row" sx={{ alignItems: 'center', gap: 3 }}>
                    <Box sx={{ display: 'flex', p: 1.5, borderRadius: 2, bgcolor: 'primary.light', color: 'primary.contrastText' }}>
                        <GppGoodOutlinedIcon />
                    </Box>
                    <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{t('profile.twoFactor')}</Typography>
                        <Typography variant="caption" color="text.secondary">{t('profile.twoFactorText')}</Typography>
                    </Box>
                </Stack>
                <Button variant="outlined" color="inherit" disabled sx={{ flexShrink: 0 }}>{t('profile.manage2fa')}</Button>
            </Box>
        </Box>
    </Paper>
            



    
            
    
    </>
}