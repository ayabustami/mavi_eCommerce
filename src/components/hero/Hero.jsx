import { Box, Button, Typography } from '@mui/material'
import { Link } from 'react-router'
import heroImg from '../../assets/hero/hero.webp'
import { useTranslation } from "react-i18next";

export default function Hero() {
    const { t } = useTranslation();
  return (
    <Box
      sx={{ display: 'grid',  gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, bgcolor: 'background.paper', borderRadius: 4, overflow: 'hidden', boxShadow: 1, mb: 6,}}>
      <Box sx={{ p: { xs: 4, md: 10 }, display: 'flex', flexDirection: 'column', gap: 4, justifyContent: 'center' }}>
        <Typography variant="caption" color="primary">
          {t('hero.badge')}
        </Typography>
        <Typography variant="h1">
          {t('hero.title')}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t('hero.description')}
        </Typography>
        <Box sx={{ display: 'flex', gap: 3 }}>
          <Button component={Link} to="/shopAll" variant="contained">
            {t('hero.shopNow')}
          </Button>
          <Button variant="outlined" component={Link} to='/categories' color="inherit">
            {t('hero.browseCategories')}
          </Button>
        </Box>
        <Box sx={{ display: 'flex', gap: 10, borderTop: '1px solid', borderColor: 'divider', pt: 4 }}>
          <Box>
            <Typography variant="h3">4,200+</Typography>
            <Typography variant="caption" color="text.secondary">{t('hero.curatedGoods')}</Typography>
          </Box>
          <Box>
            <Typography variant="h3">100%</Typography>
            <Typography variant="caption" color="text.secondary">{t('hero.verifiedMakers')}</Typography>
          </Box>
          <Box>
            <Typography variant="h3">{t('hero.returnsValue')}</Typography>
            <Typography variant="caption" color="text.secondary">{t('hero.mindfulReturns')}</Typography>
          </Box>
        </Box>
      </Box>
      <Box sx={{ display: { xs: 'none', md: 'block' }, p: 6 }}>
        <Box component="img"  src={heroImg} alt="Hero" sx={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 3 }}/>
      </Box>
    </Box>
  )
}