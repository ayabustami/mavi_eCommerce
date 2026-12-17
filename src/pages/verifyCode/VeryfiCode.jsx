import { Button, Container, Typography, Box, Grid, TextField } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import MarkEmailReadOutlinedIcon from '@mui/icons-material/MarkEmailReadOutlined'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { verifyCodeSchema } from '../../validations/AuthSchemas'
import { useEffect, useState } from 'react'
import axios from 'axios'
import Alert from '@mui/material/Alert';
import { useTranslation } from 'react-i18next'
import { UseThemeStore } from '../../store/UseThemeStore'
import Logo from '../../components/logo/Logo'
import WhiteLogo from '../../components/logo/WhiteLogo'

const RESEND_SECONDS = 60
const SEND_CODE_URL = 'https://knowledgeshop.runasp.net/api/auth/Account/SendCode'

export default function VerifyCode() {
    const { t } = useTranslation();
    const mode = UseThemeStore((state) => state.mode);
    const navigate = useNavigate();
    const { state } = useLocation();
    const email = state?.email;
    const [serverError, setServerError] = useState(null);
    const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
    const {register, handleSubmit, reset, formState: { errors }
    } = useForm({
    resolver: yupResolver(verifyCodeSchema), mode: "onBlur" })

    useEffect(() => {
        if (secondsLeft <= 0) return;
        const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
        return () => clearTimeout(timer);
    }, [secondsLeft]);

    const handleResend = async () => {
        try {
        setServerError(null);
        await axios.post(SEND_CODE_URL, { email });
        reset();
        setSecondsLeft(RESEND_SECONDS);
        }
        catch (error) {
        setServerError(t('auth.resendFailed'));
        }
    }

    const onSubmit = (data) => {
        navigate('/auth/reset-password', { state: { email, code: data.code } });
    }

    if (!email) return <Navigate to="/auth/forget-password" replace />


    return <>
        <Container maxWidth="sm">
        <Box sx={{display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', bgcolor:'background.paper', border:'1px solid', borderColor:'divider', boxShadow:3, p:8, borderRadius:4, my:10}}>
            <Box sx={{mb:4}}>
            {mode === 'dark' ? <WhiteLogo /> : <Logo />}
            </Box>
            <Box sx={{display:'flex', alignItems:'center', justifyContent:'center', width:64, height:64, borderRadius:'50%', color:'primary.main', mb:2}}>
            <MarkEmailReadOutlinedIcon fontSize="large" />
            </Box>
            <Typography variant="h4" component="h1" gutterBottom sx={{fontWeight:600, fontSize:'24px'}}>
            {t('auth.verifyTitle')}
            </Typography>
            {serverError ? <Alert severity="error" sx={{width:'100%', mb:2}}>{serverError}</Alert> : null}
            <Typography variant="body2" component="p" sx={{color:'text.secondary'}}>{t('auth.codeSent')}</Typography>
            <Box sx={{display:'inline-flex', alignItems:'center', gap:2, mt:2, mb:6, px:3, py:1, borderRadius:10, border:'1px solid', borderColor:'divider'}}>
            <Typography variant="body2" sx={{fontWeight:600}}>{email}</Typography>
            <Typography variant="body2" component={Link} to="/auth/forget-password" sx={{color:'primary.main', textDecoration:'none'}}>{t('auth.edit')}</Typography>
            </Box>
            <Box component="form" onSubmit={handleSubmit(onSubmit)} autoComplete="off" sx={{width:'100%'}}>
            <Grid container spacing={3}>
                <Grid size={12}>
                <Typography variant="body2" component="h3" gutterBottom sx={{fontWeight:600}}>{t('auth.code')}</Typography>
                <TextField fullWidth variant="outlined" placeholder="000000"
                slotProps={{ htmlInput: { inputMode:'numeric', maxLength:6, style:{ textAlign:'center', fontSize:24, fontWeight:600, letterSpacing:'0.5em', height:'auto', padding:'12px 14px' } } }}
                {...register("code")} error={!!errors.code} helperText={errors.code?.message}
                />
                </Grid>
                <Grid size={12} sx={{display:'flex', justifyContent:'center'}}>
                <Typography variant="body2" component="p" sx={{color:'text.secondary'}}>
                    {t('auth.noCode')}{' '}
                    {secondsLeft > 0
                    ? <>{t('auth.resendIn')} <Box component="span" sx={{fontWeight:600}}>00:{String(secondsLeft).padStart(2, '0')}</Box></>
                    : <Box component="button" type="button" onClick={handleResend} sx={{border:0, p:0, bgcolor:'transparent', color:'primary.main', cursor:'pointer', font:'inherit', fontWeight:600}}>{t('auth.resend')}</Box>}
                </Typography>
                </Grid>
                <Grid size={12} sx={{mt:2}}>
                <Button type="submit" variant="contained" fullWidth endIcon={<ArrowForwardIcon />} sx={{py:2.5}}> {t('auth.verify')} </Button>
                </Grid>
                <Grid size={12} sx={{mt:2, display:'flex', justifyContent:'center'}}>
                <Typography variant="body2" component={Link} to="/auth/login" sx={{display:'inline-flex', alignItems:'center', color:'primary.main', textDecoration:'none'}}>
                    <ChevronLeftIcon fontSize="small" /> {t('auth.backToLogin')}
                </Typography>
                </Grid>
            </Grid>
            </Box>
        </Box>
        </Container>
    </>
}