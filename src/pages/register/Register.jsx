import { Button, Container, Typography, Box, Grid, TextField } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { Link, useNavigate } from 'react-router'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { registerSchema } from '../../validations/AuthSchemas'
import { useState } from 'react'
import axios from 'axios'
import Alert from '@mui/material/Alert';
import { useTranslation } from 'react-i18next'
import { UseThemeStore } from '../../store/UseThemeStore'
import Logo from '../../components/logo/Logo'
import WhiteLogo from '../../components/logo/WhiteLogo'

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const mode = UseThemeStore((state) => state.mode);
  const [serverError, setServerError] = useState(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(registerSchema), mode: "onBlur" })

  const onSubmit = async (data) => {
    try {
      setServerError(null);
      await axios.post('https://knowledgeshop.runasp.net/api/auth/Account/Register', data);
      navigate('/auth/login');
    }
    catch {
      setServerError(t('auth.registerFailed'));
    }
  }

  return <>
    <Container maxWidth="sm">
      <Box sx={{display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', bgcolor:'background.paper', border:'1px solid', borderColor:'divider', boxShadow:3, p:8, borderRadius:4, my:10}}>
        <Box sx={{mb:4}}>
          {mode === 'dark' ? <WhiteLogo /> : <Logo />}
        </Box>
        <Typography variant="h4" component="h1" gutterBottom sx={{fontWeight:600, fontSize:'24px'}}>
          {t('auth.createTitle')}
        </Typography>
        {serverError ? <Alert severity="error" sx={{width:'100%', mb:2}}>{serverError}</Alert> : null}
        <Typography variant="body1" component="p" sx={{fontSize:'14px', color:'text.secondary', textAlign:'center', mb:6}}>
          {t('auth.createSubtitle')}
        </Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} autoComplete="off" sx={{width:'100%'}}>
          <Grid container spacing={3}>
            <Grid size={12}>
              <Typography variant="body2" component="h3" gutterBottom sx={{fontWeight:600}}>{t('auth.userName')}</Typography>
              <TextField fullWidth variant="outlined"
              {...register("userName")} error={!!errors.userName} helperText={errors.userName?.message}
              />
            </Grid>
            <Grid size={12}>
              <Typography variant="body2" component="h3" gutterBottom sx={{fontWeight:600}}>{t('auth.fullName')}</Typography>
              <TextField fullWidth variant="outlined"
              {...register("fullName")} error={!!errors.fullName} helperText={errors.fullName?.message}
              />
            </Grid>
            <Grid size={12}>
              <Typography variant="body2" component="h3" gutterBottom sx={{fontWeight:600}}>{t('auth.email')}</Typography>
              <TextField fullWidth variant="outlined"
              {...register("email")} error={!!errors.email} helperText={errors.email?.message}
              />
            </Grid>
            <Grid size={12}>
              <Typography variant="body2" component="h3" gutterBottom sx={{fontWeight:600}}>{t('auth.phone')}</Typography>
              <TextField fullWidth variant="outlined"
              {...register("phoneNumber")} error={!!errors.phoneNumber} helperText={errors.phoneNumber?.message}
              />
            </Grid>
            <Grid size={12}>
              <Typography variant="body2" component="h3" gutterBottom sx={{fontWeight:600}}>{t('auth.password')}</Typography>
              <TextField fullWidth type="password" variant="outlined"
              {...register("password")} error={!!errors.password} helperText={errors.password?.message}
              />
            </Grid>
            <Grid size={12}>
              <Typography variant="body2" component="h3" gutterBottom sx={{fontWeight:600}}>{t('auth.confirmPassword')}</Typography>
              <TextField fullWidth type="password" variant="outlined"
              {...register("confirmPassword")} error={!!errors.confirmPassword} helperText={errors.confirmPassword?.message}
              />
            </Grid>
            <Grid size={12} sx={{mt:2}}>
              <Button type="submit" variant="contained" color="primary" fullWidth endIcon={<ArrowForwardIcon />} disabled={isSubmitting} sx={{py:2.5}}>
                {isSubmitting ? t('auth.loading') : t('auth.register')}
              </Button>
            </Grid>
            <Grid size={12} sx={{mt:2, display:'flex', justifyContent:'center', gap:1}}>
              <Typography variant="body2">{t('auth.haveAccount')}</Typography>
              <Typography variant="body2" component={Link} to="/auth/login" sx={{color:'primary.main', fontWeight:600}}>
                {t('auth.login')}
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  </>
}