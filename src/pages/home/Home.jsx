import {  Container  ,Stack, Box ,CircularProgress,Alert } from '@mui/material';
import Categories from '../../components/categories/Categories';
import Hero from '../../components/hero/Hero';
import ProductsSection from '../../components/products/ProductsSection';
import useHome from '../../components/hooks/GetHome';
import { useTranslation } from 'react-i18next';
import Trust from '../../components/trust/Trust';


export default function Home() {
  const { t } = useTranslation()

  const { home, isLoading, error } = useHome()

  if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', pt: 40 }}><CircularProgress /></Box>
  if (error) return <Alert severity="error" sx={{ mt: 40 }}>{error.message}</Alert>



return <>
<Box sx={{ bgcolor: 'background.default', pt: { xs: 45, md: 35 }, pb: 10 }}>
      <Container maxWidth="xl"  sx={{ px: { xs: 4, md: 6 } }}>
        <Stack spacing={{ xs: 8, md: 12 }}>
          <Hero />
          <Categories />
          <ProductsSection title={t('home.deals')} products={home.deals} />
          <ProductsSection title={t('home.bestSellers')} products={home.bestSellers} />
          <ProductsSection title={t('home.newArrivals')} products={home.newArrivals} />
          <Trust/>

        </Stack>
  </Container>
  </Box>

  </>
}
