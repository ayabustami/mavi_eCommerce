import { Box,  Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
export default function CategoryItem({ Category }) {
  const {  id,name ,image ,productsCount } = Category

  const { t } = useTranslation();
    return <>
    <Box component={Link} to={`/shopAll?categoryId=${id}`}
      sx={{ position: 'relative', display: 'block', flex: { xs: '0 0 150px', md: 'auto' }, height: { xs: 120, md: 182 }, borderRadius: 3, overflow: 'hidden', textDecoration: 'none', color: '#fff',
        '&:hover img': { transform: 'scale(1.06)' } }}>
      <Box component="img" src={image} alt={name} sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} />
      <Box sx={{ position: 'absolute', inset: 0, p: 2, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        background: 'linear-gradient(to top, rgba(1, 28, 64, 0.75), rgba(1, 28, 64, 0.05))' }}>
        <Typography variant="caption" sx={{ fontWeight: 600, lineHeight: 1.3 }}>{name}</Typography>
        <Typography variant="caption" sx={{ opacity: 0.8, fontSize: '0.7rem' }}>  {t('categories.productsCount', { productsCount: productsCount })}</Typography>
      </Box>
    </Box>
  </>
}