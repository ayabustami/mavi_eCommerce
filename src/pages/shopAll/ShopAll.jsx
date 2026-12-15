import { Alert, Box, CircularProgress } from '@mui/material'
import useProducts from '../../components/hooks/GetProducts'
import ShopProductCard from '../../components/products/productcard'
import useCategories from '../../components/hooks/GetCategories'
import { useTranslation } from 'react-i18next'

export default function ShopAll() {
  const {t}=useTranslation;
  const { products, isLoading :productsLoading, error :productsError} = useProducts()
  const { categories } = useCategories()

  if (productsLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', pt: 40 }}><CircularProgress /></Box>
  if (productsError) return <Alert severity="error" sx={{ mt: 40 }}>{productsError.message}</Alert>

  return <>
    <Box sx={{ pt: 35, pb: 10, display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' }, gap: 4 }}>
      {products.map((product) => (
        <ShopProductCard key={product.id} product={product} Categories={categories} />
      ))}
    </Box>
  </>
}