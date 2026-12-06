import Header from '../../components/header/Header'
import MainFooter from '../../components/footer/mainFooter/MainFooter'
import { Outlet } from 'react-router'
import { ToastContainer } from 'react-toastify'


export default function MainLayout() {
  
  return <>
  <Header />

  <Outlet />

  <MainFooter />
  <ToastContainer position="top-center" autoClose={3000} />


  </>
  
}
