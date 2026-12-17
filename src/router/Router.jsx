import { createBrowserRouter } from 'react-router'
import MainLayout from '../layouts/mainLayout/MainLayout'
import AuthLayout from '../layouts/authLayout/AuthLayout'
import Home from '../pages/home/Home'
import Login from '../pages/login/Login'
import Register from '../pages/register/Register'
import ForgotPassword from '../pages/forgetPassword/ForgetPassword'
import VerifyCode from '../pages/verifyCode/VeryfiCode'
import ResetPassword from '../pages/resetPassword/ResetPassword'
import ProductDetails from '../components/products/ProductDetails'
import Cart from '../pages/cart/Cart'
import AllCategories from '../pages/categories/AllCategories'
import ProfileLayout from '../layouts/profileLayout/ProfileLayout'
import PersonalInformation from '../pages/profile/PersonalInformation'
import ProtectedRouter from './../ProtectedRouter'
import Checkout from '../pages/checkout/Checkout'
import ProfileOrder from '../pages/profile/ProfileOrder'
import ProfileAddress from '../pages/profile/ProfileAddress'
import ProfileWishlist from '../pages/profile/ProfileWishlist'
import ShopAll from '../pages/shopAll/ShopAll'
import ShopLayout from '../layouts/shopAllLayout/ShopLayout'
import ChangePassword from '../pages/profile/ChangePassword'


const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path:"products/:id",
        element: <ProductDetails/>
      },
      {
        path: "shopAll",
        element: <ShopLayout />,
        children: [{ index: true, element: <ShopAll /> }],
      },
     {
        element: <ProtectedRouter />,
        children: [
          {
            path: "cart",
            element: <Cart />,
          },
          {
            path: "profile",
            element: <ProfileLayout />,
            children: [
              {
                index: true,
                element: <PersonalInformation />,
              },
              {
                path:"orders",
                element:<ProfileOrder />
              },
              {
                path:"addresses",
                element:<ProfileAddress/>
              },
              {
                path:"wishList",
                element:<ProfileWishlist/>
              },
              {
                path:"changePassword",
                element:<ChangePassword/>
              },

            ],
          },
          {
            path:"checkout",
            element:<Checkout/>
          }
        ],
      },
      {
        path:"categories",
        element:<AllCategories/>
      }
    ]
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [{
        path: "login",
        element: <Login />
    },
    {
        path: "register",
        element: <Register />
    },
    {
        path: "forget-password",
        element: <ForgotPassword />
    },
    {
        path: "verify-code",
        element: <VerifyCode />
    },
    {
        path: "reset-password",
        element: <ResetPassword />
    }
  ]
  }
 ]);






export default router