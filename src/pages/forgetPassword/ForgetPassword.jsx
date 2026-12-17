import { Button, Container, Typography, Box, Grid, TextField, InputAdornment, Alert } from '@mui/material'
import LockResetIcon from '@mui/icons-material/LockReset'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import { Link, useNavigate } from 'react-router'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { forgotPasswordSchema } from '../../validations/AuthSchemas'
import { useState } from 'react'
import axios from 'axios'
import { useTranslation } from 'react-i18next'
import { UseThemeStore } from '../../store/UseThemeStore'
import Logo from '../../components/logo/Logo'
import WhiteLogo from '../../components/logo/WhiteLogo'

export default function ForgotPassword() {
    const { t } = useTranslation();
    const mode = UseThemeStore((state) => state.mode);
    const navigate = useNavigate();
    const [serverError, setServerError] = useState(null);
    const {register, handleSubmit, formState: { errors, isSubmitting }
    } = useForm({
    resolver: yupResolver(forgotPasswordSchema), mode: "onBlur" })

    const onSubmit = async (data) => {
        try {
        setServerError(null);
        await axios.post('https://knowledgeshop.runasp.net/api/auth/Account/SendCode', data);
        navigate('/auth/verify-code', { state: { email: data.email } });
        }
        catch (error) {
        setServerError(t('auth.sendFailed'));
        }
    }

    return <>
        <Container maxWidth="sm">
        <Box sx={{display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', bgcolor:'background.paper', border:'1px solid', borderColor:'divider', boxShadow:3, p:8, borderRadius:4, my:10}}>
            <Box sx={{mb:4}}>
            {mode === 'dark' ? <WhiteLogo /> : <Logo />}
            </Box>
            <Box sx={{display:'flex', alignItems:'center', justifyContent:'center', width:64, height:64, borderRadius:'50%', color:'primary.main', mb:2}}>
            <LockResetIcon fontSize="large" />
            </Box>
            <Typography variant="h4" component="h1" gutterBottom sx={{fontWeight:600, fontSize:'24px'}}>
            {t('auth.forgot')}
            </Typography>
            {serverError ? <Alert severity="error" sx={{width:'100%', mb:2}}>{serverError}</Alert> : null}
            <Typography variant="body1" component="p" gutterBottom sx={{fontSize:'14px', textAlign:'center', color:'text.secondary', mb:6}}>{t('auth.forgotSubtitle')}</Typography>
            <Box component="form" onSubmit={handleSubmit(onSubmit)} autoComplete="off" sx={{width:'100%'}}>
            <Grid container spacing={3}>
                <Grid size={12}>
                <Typography variant="body2" component="h3" gutterBottom sx={{fontWeight:600}}>{t('auth.email')}</Typography>
                <TextField fullWidth variant="outlined"
                slotProps={{ input: { startAdornment: <InputAdornment position="start"><EmailOutlinedIcon fontSize="small" /></InputAdornment> } }}
                {...register("email")} error={!!errors.email} helperText={errors.email?.message}
                />
                </Grid>
                <Grid size={12} sx={{mt:2}}>
                <Button type="submit" variant="contained" color="primary" fullWidth endIcon={<ArrowForwardIcon />} disabled={isSubmitting} sx={{py:2.5}}> {isSubmitting ? t('auth.loading') : t('auth.sendCode')} </Button>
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