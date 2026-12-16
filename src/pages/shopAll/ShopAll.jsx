import { Box } from '@mui/material'
import { useOutletContext } from 'react-router'
import ShopProductCard from '../../components/products/productcard'

export default function ShopAll() {
  const { products, categories } = useOutletContext()

  return <>
    <Box sx={{ display: 'grid', alignContent: 'start', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 4 }}>
      {products.map((product) => (
        <ShopProductCard key={product.id} product={product} categories={categories} />
      ))}
    </Box>
  </>
}