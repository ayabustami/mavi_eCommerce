import { Alert, Box, CircularProgress } from '@mui/material'
import ShopProductCard from '../../components/products/productcard'
import useHome from '../../components/hooks/GetHome'

export default function ShopAll() {

  const { home, isLoading, error } = useHome()

  if (isLoading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', pt: 40 }}>
      <CircularProgress />
    </Box>
  )

  if (error) return (
    <Alert severity="error" sx={{ mt: 40 }}>
      {error.message}
    </Alert>
  )
    const categories=home?.categories
    const products = home?.categorySections?.flatMap((section) =>
    section.products.map((product) => ({
      ...product,
      categoryId: section.categoryId
    }))
  ) || []

  return (
    <Box sx={{  
      display: 'grid',gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' ,gap: 4}}>
      {products.map((product) => (
        <ShopProductCard
          key={product.id}
          product={product}
          categories={categories}
        />
      ))}

    </Box>
  )
}