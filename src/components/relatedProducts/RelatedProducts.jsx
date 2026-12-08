import { Box, Typography, IconButton, Stack, CircularProgress } from '@mui/material'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import { useTranslation } from 'react-i18next'
import useProducts from '../hooks/GetProducts'
import ProductItem from '../products/ProductItem'
import { Alert } from '@mui/material'

export default function RelatedProducts() {
  const { t } = useTranslation()
  const { products, isLoading ,error} = useProducts()



  if (isLoading) return <CircularProgress />
  if (error) return <Alert severity="error">{error.message}</Alert>
  if (products.length === 0) return null

  return <>
    <Box sx={{ mt: 10 }}>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
        <Box>
          <Typography variant="caption" color="primary">{t('product.curatedPairings')}</Typography>
          <Typography variant="h2">{t('product.completeSanctuary')}</Typography>
        </Box>

        <Stack direction="row" spacing={2}>
          <IconButton  sx={{ border: 1, borderColor: 'divider' }}>
            <ChevronLeftIcon />
          </IconButton>
          <IconButton  sx={{ border: 1, borderColor: 'divider' }}>
            <ChevronRightIcon />
          </IconButton>
        </Stack>
      </Stack>

      <Box
        sx={{ display: 'flex', gap: 4, overflowX: 'auto', scrollbarWidth: 'none', pb: 2}}>
        {products.map((product) => (
          <Box key={product.id} sx={{ flex: { xs: '0 0 70%', sm: '0 0 40%', md: '0 0 23%' } }}>
            <ProductItem product={product} />
          </Box>
        ))}
      </Box>
    </Box>
  </>
}