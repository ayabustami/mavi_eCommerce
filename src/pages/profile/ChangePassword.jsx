
import { Button,Paper, Typography, Box, Grid, TextField} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LockResetOutlinedIcon from '@mui/icons-material/LockResetOutlined';
import axios from 'axios'
import { Link, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import Alert from '@mui/material/Alert';
import { useTranslation } from 'react-i18next';
import { UseThemeStore } from '../../store/UseThemeStore';
import { changePasswordSchema } from '../../validations/AuthSchemas';
import Logo from '../../components/logo/Logo';
import WhiteLogo from '../../components/logo/WhiteLogo';
import { UseAuthStore } from '../../store/UseAuthStore';

export default function ChangePassword() {
  const { t } = useTranslation();
  const mode = UseThemeStore((state) => state.mode);
  const [serverError, setServerError] = useState(null);

  const { register,handleSubmit,
    formState: { errors, isSubmitting }} = useForm({
    resolver: yupResolver(changePasswordSchema),
    mode: "onBlur"
  });
 const navigate = useNavigate();


 const onSubmit = async (data) => {
  try {
    setServerError(null);

    const token = UseAuthStore.getState().Token;

    await axios.patch(
      'https://knowledgeshop.runasp.net/api/Profile/change-password',
      {
        CurrentPassword: data.currentPassword,
        NewPassword: data.newPassword,
        ConfirmNewPassword: data.confirmNewPassword
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    navigate('/auth/login');

  } catch (error) {
    setServerError(
      error.response?.data?.message || t('auth.sendFailed')
    );
  }
};

  return <>
     <Paper sx={{ p: { xs: 4, md: 8 } , borderRadius: 4 }}>
        <Box sx={{ mb: 4 }}>
          {mode === 'dark' ? <WhiteLogo /> : <Logo />}
        </Box>

        <Typography variant="h4" component="h1" gutterBottom
          sx={{ fontWeight: 600, fontSize: '24px' }}>
          {t('auth.changePasswordTitle')}
        </Typography>

        <Typography variant="body1" gutterBottom
          sx={{ fontSize: '14px',  color: 'text.secondary', mb: 4 }}>
          {t('auth.changePasswordSubtitle')}
        </Typography>

        {serverError && (
          <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
            {serverError}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)}
          autoComplete="off" sx={{ width: '100%' }}>
          <Grid container spacing={3}>

            <Grid size={12}>
              <Typography variant="body2" fontWeight={600} gutterBottom>
                {t('auth.currentPassword')}
              </Typography>
              <TextField fullWidth type="password" placeholder={t('auth.currentPasswordHint')} 
              {...register("currentPassword")} error={!!errors.currentPassword} helperText={errors.currentPassword?.message} />
            </Grid>

            <Grid size={12}>
              <Typography variant="body2" fontWeight={600} gutterBottom>
                {t('auth.newPassword')}
              </Typography>
              <TextField  fullWidth  type="password"  placeholder={t('auth.newPasswordHint')} 
              {...register("newPassword")} error={!!errors.newPassword}   helperText={errors.newPassword?.message} />
            </Grid>

            <Grid size={12}>
              <Typography variant="body2" fontWeight={600} gutterBottom>
                {t('auth.confirmNewPassword')}
              </Typography>
              <TextField   fullWidth type="password" placeholder={t('auth.confirmNewPasswordHint')}
                {...register("confirmNewPassword")} error={!!errors.confirmNewPassword} helperText={errors.confirmNewPassword?.message} />
            </Grid>

            <Box  sx={{ display: {md:'flex', s:'block'} }}>
              <Button type="submit" variant="contained"  fullWidth disabled={isSubmitting} sx={{ m:2}} >
                {isSubmitting
                  ? t('auth.loading')
                  : t('auth.saveChanges')}
              </Button>
              <Button component={Link} to="/profile" variant="contained"  sx={{ m: 2 }}>
                {t('auth.backToProfile')}
              </Button>
            </Box>
            </Grid>

        </Box>
    </Paper>
  </>
}
