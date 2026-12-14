import { Box, Stack, Typography } from '@mui/material'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import AutorenewIcon from '@mui/icons-material/Autorenew'
import { useTranslation } from 'react-i18next'


export default function Trust() {
  const { t } = useTranslation()

  return <>
    <Box sx={{ bgcolor:'background.box', p: { xs: 4, md: 6 }, borderRadius: 4, border: 1, borderColor: 'divider',
      display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 4 }}>
        <Stack   direction="row" sx={{ gap: 2, alignItems: 'flex-start' }}>
          <Box sx={{ display: 'flex', p: 1.5, borderRadius: 2, bgcolor: 'background.paper', color: 'primary.main' }}><VerifiedOutlinedIcon fontSize="small" /></Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>{t('trust.materials')}</Typography>
            <Typography variant="caption" color="text.secondary">{t('trust.materialsText')}</Typography>
          </Box>
        </Stack>
        <Stack   direction="row" sx={{ gap: 2, alignItems: 'flex-start' }}>
          <Box sx={{ display: 'flex', p: 1.5, borderRadius: 2, bgcolor: 'background.paper', color: 'primary.main' }}><LocalShippingOutlinedIcon fontSize="small" /></Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>{t('trust.artisan')}</Typography>
            <Typography variant="caption" color="text.secondary">{t('trust.artisanText')}</Typography>
          </Box>
        </Stack>
        <Stack   direction="row" sx={{ gap: 2, alignItems: 'flex-start' }}>
          <Box sx={{ display: 'flex', p: 1.5, borderRadius: 2, bgcolor: 'background.paper', color: 'primary.main' }}><AutorenewIcon fontSize="small" /></Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>{t('trust.packing')}</Typography>
            <Typography variant="caption" color="text.secondary">{t('trust.packingText')}</Typography>
          </Box>
        </Stack>
    </Box>
  </>
}