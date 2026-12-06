import {  Container  , Box} from '@mui/material';
import Products from '../../components/products/Products';
import Categories from '../../components/categories/Categories';
import Hero from '../../components/hero/Hero';
export default function Home() {


return <>
<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' , bgcolor: 'background.default' , pt:35 ,pb:10 }}>
  <Container maxWidth="xl">
    <Hero/>
      
    <Categories/>
    <Products/>
  </Container>
  </Box>

  </>
}
