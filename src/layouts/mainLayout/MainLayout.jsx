import Header from '../../components/header/Header'
import MainFooter from '../../components/footer/mainFooter/MainFooter'
import { Outlet } from 'react-router'
import { ToastContainer } from 'react-toastify'
import { Box, Container } from '@mui/material'


export default function MainLayout() {
  
  return <>
  <Header />
   <Box component="main" sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <Container maxWidth="xl" sx={{ py: 4, px: { xs: 2, sm: 3, md: 10 } }}>
  <Outlet />
  </Container>
  </Box>
  

  <MainFooter />
  <ToastContainer position="top-center" autoClose={3000} />


  </>
  
}
