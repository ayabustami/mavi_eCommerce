import {Button , Container, Typography , Box, Grid, TextField } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { Link } from 'react-router'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import {loginSchema} from '../../validations/AuthSchemas'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'
import Alert from '@mui/material/Alert';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { UseAuthStore } from '../../store/UseAuthStore'
import WhiteLogo from '../../components/logo/WhiteLogo'
import { UseThemeStore } from '../../store/UseThemeStore'
import Logo from '../../components/logo/Logo'
import { useTranslation } from 'react-i18next'


export default function Login() {
  const { t } = useTranslation();
  const mode = UseThemeStore((state) => state.mode)
  const navigate = useNavigate();
  const login= UseAuthStore((state) => state.login);
  const [serverError, setServerError] = useState(null);
  const {register,handleSubmit,  formState: { errors , isSubmitting }
  }= useForm({
  resolver: yupResolver(loginSchema),mode: "onBlur" })
  const onSubmit = async (data) => {
    try {
      const response = await axios.post('https://knowledgeshop.runasp.net/api/auth/Account/Login', data);
      login(response.data.accessToken);

      navigate('/', { replace: true });

    }
    catch (error) {
      setServerError(t('auth.loginFailed'),{error});

    }
  }
  


  return <>
    <Container maxWidth="sm">
      <Box sx={{display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', bgcolor:'background.paper', border:'1px solid', borderColor:'divider', boxShadow:3, p:8, borderRadius:4, my:10}}>
        <Box sx={{ mb: 4 }}>
          {mode === 'dark' ? <WhiteLogo /> : <Logo />} 
        </Box>
        <Typography variant="h4" component="h1" gutterBottom sx={{fontWeight:600, fontSize:'24px'}}>
          {t('auth.welcome')}
        </Typography>
        {serverError ? <Alert severity="error" sx={{width:'100%', mb:2}}>{serverError}</Alert> : null}
        <Typography variant="body1" component="p" sx={{fontSize:'14px', color:'text.secondary', textAlign:'center', mb:6}}>{t('auth.subtitle')}</Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} autoComplete="off" sx={{width:'100%'}}>
          <Grid container spacing={3}>
            <Grid size={12}>
              <Typography variant="body2" component="h3" gutterBottom sx={{fontWeight:600}}>{t('auth.email')}</Typography>
              <TextField fullWidth variant="outlined"
              {...register("email")} error={!!errors.email} helperText={errors.email?.message}
              />
            </Grid>
            <Grid size={12}>
              <Typography variant="body2" component="h3" gutterBottom sx={{fontWeight:600}}>{t('auth.password')}</Typography>
              <TextField fullWidth type="password" variant="outlined"
              {...register("password")} error={!!errors.password} helperText={errors.password?.message}
              />
            </Grid>
            <Grid size={12} sx={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <FormControlLabel control={<Checkbox {...register("rememberMe")} />} label={t('auth.remember')} />
              <Link to="/auth/forget-password" style={{ textDecoration:'none', color:'#05808C', fontSize:'14px' }}>{t('auth.forgot')}</Link>
            </Grid>
            <Grid size={12}>
              <Button type="submit" variant="contained" color="primary" fullWidth endIcon={<ArrowForwardIcon />} disabled={isSubmitting} sx={{py:2.5}}> {isSubmitting ? t('auth.loading') : t('auth.login')} </Button>
            </Grid>
            <Grid size={12} sx={{mt:2, display:'flex', justifyContent:'center'}}>
              <Typography variant="body2" component="p">{t('auth.noAccount')}<Link to="/auth/register" style={{ color:'#05808C', fontWeight:600 }}>{t('auth.register')}</Link></Typography>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  </>
}
