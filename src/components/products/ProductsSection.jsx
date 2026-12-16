import { Box, Stack, Typography } from '@mui/material'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import ProductItem from './ProductItem'

export default function ProductsSection({ title, products = []}) {
  const { t } = useTranslation()

  if (!products.length) return null

  return <>
    <Box component="section">
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 3,mb: { xs: 3, md: 5 }, gap: 2, flexWrap: 'wrap'  }}>
        <Typography variant="h2"sx={{ fontSize: { xs: '1.25rem', md: '1.625rem' } }}>{title}</Typography>
        <Typography component={Link} to={'/shopAll' } variant="caption" color="primary" sx={{ textDecoration: 'none' }}>
          {t('product.viewAll')}
        </Typography>
      </Stack>

      <Box sx={{
        display: 'flex', gap: 4, overflowX: 'auto', pt: 1, pb: 3,
        scrollSnapType: 'x mandatory',
        '&::-webkit-scrollbar': { height: '6px' },
        '&::-webkit-scrollbar-thumb': { bgcolor: 'primary.main', borderRadius: 3 },
      }}>
        {products.map((product) => (
          <Box key={product.id} sx={{ flex: '0 0 250px', scrollSnapAlign: 'start' }}>
            <ProductItem product={product} />
          </Box>
        ))}
      </Box>
    </Box>
  </>
}