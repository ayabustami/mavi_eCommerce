import { UseAuthStore } from './store/UseAuthStore'
import { Navigate ,Outlet } from 'react-router'

export default function ProtectedRouter() {
    const token = UseAuthStore(state => state.Token)
      console.log("Token:", token);

    if(!token){
        return <Navigate to="/auth/login" replace />
    }

  return <Outlet/>
        
}
