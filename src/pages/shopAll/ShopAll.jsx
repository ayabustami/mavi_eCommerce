import { Box, Pagination } from '@mui/material'
import { useOutletContext } from 'react-router'
import ShopProductCard from '../../components/products/Productcard'

export default function ShopAll() {
  const { products, categories, page, pageCount, onPageChange } = useOutletContext()

  return <>
  <Box>
    <Box sx={{ display: 'grid', alignContent: 'start', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 4 }}>
      {products.map((product) => (
        <ShopProductCard key={product.id} product={product} categories={categories} />
        
      ))}
    </Box>
       <Pagination
          count={pageCount} page={page} color="primary" sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}
          onChange={(e, value) => onPageChange(value)}
           />
    </Box>
  </>
}