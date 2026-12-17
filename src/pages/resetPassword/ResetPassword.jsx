import { Button, Container, Typography, Box, Grid, TextField } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import GppGoodOutlinedIcon from '@mui/icons-material/GppGoodOutlined'
import { Link, Navigate, useLocation } from 'react-router'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { resetPasswordSchema } from '../../validations/AuthSchemas'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'
import Alert from '@mui/material/Alert';
import { useTranslation } from 'react-i18next'
import { UseThemeStore } from '../../store/UseThemeStore'
import Logo from '../../components/logo/Logo'
import WhiteLogo from '../../components/logo/WhiteLogo'

export default function ResetPassword() {
    const { t } = useTranslation();
    const mode = UseThemeStore((state) => state.mode);
    const navigate = useNavigate();
    const { state } = useLocation();
    const [serverError, setServerError] = useState(null);
    const {register, handleSubmit, formState: { errors, isSubmitting }
    }= useForm({
    resolver: yupResolver(resetPasswordSchema), mode: "onBlur" })

    const email = state?.email;
    const code = state?.code;

    const onSubmit = async (data) => {
        try {
        setServerError(null);
        await axios.patch('https://knowledgeshop.runasp.net/api/auth/Account/ResetPassword', { email, code, ...data });
        navigate('/auth/login');
        }
        catch (error) {
        setServerError(t('auth.resetFailed'));
        }
    }

    if (!email) return <Navigate to="/auth/forget-password" replace />


    return <>
        <Container maxWidth="sm">
        <Box sx={{display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', bgcolor:'background.paper', border:'1px solid', borderColor:'divider', boxShadow:3, p:8, borderRadius:4, my:10}}>
            <Box sx={{mb:4}}>
            {mode === 'dark' ? <WhiteLogo /> : <Logo />}
            </Box>
            <Box sx={{display:'flex', alignItems:'center', justifyContent:'center', width:64, height:64, borderRadius:'50%', color:'primary.main', mb:2}}>
            <GppGoodOutlinedIcon fontSize="large" />
            </Box>
            <Typography variant="h4" component="h1" gutterBottom sx={{fontWeight:600, fontSize:'24px'}}>
            {t('auth.resetTitle')}
            </Typography>
            {serverError ? <Alert severity="error" sx={{width:'100%', mb:2}}>{serverError}</Alert> : null}
            <Typography variant="body1" component="p" gutterBottom sx={{fontSize:'14px', textAlign:'center', color:'text.secondary', mb:6}}>{t('auth.resetSubtitle')}</Typography>
            <Box component="form" onSubmit={handleSubmit(onSubmit)} autoComplete="off" sx={{width:'100%'}}>
            <Grid container spacing={3}>
                <Grid size={12}>
                <Typography variant="body2" component="h3" gutterBottom sx={{fontWeight:600}}>{t('auth.newPassword')}</Typography>
                <TextField fullWidth type="password" variant="outlined" placeholder={t('auth.newPasswordHint')}
                {...register("newPassword")} error={!!errors.newPassword} helperText={errors.newPassword?.message}
                />
                </Grid>
                <Grid size={12}>
                <Typography variant="body2" component="h3" gutterBottom sx={{fontWeight:600}}>{t('auth.confirmNewPassword')}</Typography>
                <TextField fullWidth type="password" variant="outlined" placeholder={t('auth.confirmNewPasswordHint')}
                {...register("confirmNewPassword")} error={!!errors.confirmNewPassword} helperText={errors.confirmNewPassword?.message}
                />
                </Grid>
                <Grid size={12} sx={{mt:2}}>
                <Button type="submit" variant="contained" color="primary" fullWidth endIcon={<ArrowForwardIcon />} disabled={isSubmitting} sx={{py:2.5}}> {isSubmitting ? t('auth.loading') : t('auth.resetButton')} </Button>
                </Grid>
                <Grid size={12} sx={{mt:2, display:'flex', justifyContent:'center'}}>
                <Typography variant="body2" component={Link} to="/auth/login" sx={{display:'inline-flex', alignItems:'center', gap:1, color:'primary.main', textDecoration:'none'}}>
                    <ArrowBackIcon fontSize="small" /> {t('auth.backToLogin')}
                </Typography>
                </Grid>
            </Grid>
            </Box>
        </Box>
        </Container>
    </>
}