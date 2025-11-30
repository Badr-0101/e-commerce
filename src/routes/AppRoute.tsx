import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { lazy, Suspense } from "react"
import LottiHandler from "@components/feedback/lottiHandler/lottiHandler"
import ProtectedRoute from "@components/common/Auth/ProtectedRoute"
const  Orders = lazy(()=>import( "@pages/Orders") ) 
const  ProfileLayout = lazy(()=>import ( "@layouts/profileLayout/ProfileLayout")) 
const  MainLayout = lazy(()=> import ("@layouts/MainLayout"))  
const Categories= lazy(()=>import( "@pages/Categories"))
const Home = lazy(()=>import( "@pages/Home"))
const Products= lazy(()=>import( "@pages/Products"))
const AbutUs = lazy(()=>import("@pages/AbutUs"))
const SignInForm= lazy(()=>import( "@pages/SignInForm"))
const Register = lazy(()=>import("@pages/Register"))
const Cart= lazy(()=>import( "@pages/Cart"))
const Error= lazy(()=>import( "@pages/Error"))
const WishList= lazy(()=>import( "@pages/WishList"))
const Account = lazy(() => import("@pages/Account"))

const router = createBrowserRouter([
    {
  path: "/",
    element: <Suspense fallback={<LottiHandler type="loading" message="loading pleas waiting"/>}><MainLayout /></Suspense>,
    errorElement: <Error/>,
    children: [
      {
        index: true,
        element:
         <Suspense fallback={<LottiHandler type="loading" message="loading pleas waiting"/>}><Home /></Suspense>
      }, 
      {
        path: "categories",
        element: <Suspense fallback={<LottiHandler type="loading" message="loading pleas waiting"/>}> <Categories /></Suspense>
      },
      {
        path: "categories/product/:prefix",
        element: <Suspense fallback={<LottiHandler type="loading" message="loading pleas waiting"/>}><Products /></Suspense> ,
          loader: ({ params }) => {
          if (
            typeof params.prefix !== "string" ||
            !/^[a-z]+$/i.test(params.prefix)
          ) {
            throw new Response("Bad Request", {
              statusText: "Category not found",
              status: 400,
            });
          }
          return true;
        },
      },
      {
        path: "cart",
        element:<Suspense fallback={<LottiHandler type="loading" message="loading pleas waiting"/>}><Cart/></Suspense>
      }, {
        path: "wishList",
        element:<Suspense fallback={<LottiHandler type="loading" message="loading pleas waiting"/>}><ProtectedRoute ><WishList/></ProtectedRoute></Suspense>
      },
      {
        path: "aboutus",
        element:<Suspense fallback={<LottiHandler type="loading" message="loading pleas waiting"/>}><AbutUs/></Suspense>
      },
      {
        path: "login",
        element:<Suspense fallback={<LottiHandler type="loading" message="loading pleas waiting"/>}><SignInForm/></Suspense>
      },
      {
        path: "register",
        element: <Suspense fallback={<LottiHandler type="loading" message="loading pleas waiting"/>}><Register /></Suspense>
      },
      {
        path: "profile",
        element:
         <Suspense fallback={<LottiHandler type="loading" message="loading pleas waiting"/>}>
            <ProtectedRoute >
              <ProfileLayout />
            </ProtectedRoute>
          </Suspense>,
        children: [
          {
            index: true,
            element:
            <ProtectedRoute>
              <Account/>
            </ProtectedRoute>
          },
          {
            path: "orders",
            element:
              <ProtectedRoute>
                <Orders/>
            </ProtectedRoute>
          }
        ]
      }
    ]
  }
])


function AppRoute() {
  return (

     <RouterProvider router={router} />
  )
}

export default AppRoute
