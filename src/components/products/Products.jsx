import useProducts from '../hooks/GetProducts';
import { CircularProgress, Alert, Typography, Box } from '@mui/material';
import ProductItem from './ProductItem';
import { useTranslation } from "react-i18next";
export default function Products() {
 const {t} = useTranslation();
const { products, isLoading, error } = useProducts();

  if (isLoading) return <CircularProgress />;
  if (error) return <Alert severity="error">Error loading products</Alert>;
  return <>
      <Box sx={{ py: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="caption" color="primary" sx={{ cursor: 'pointer' }}>
              {t('product.viewAll')}
            </Typography>
          </Box>
          <Box sx={{display: 'grid',gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },gap: 4, }}>
            {products.map((product) => (
              <ProductItem key={product.id} product={product} />
                      ))}
          </Box>
      </Box>
      

  </>
  
}
   