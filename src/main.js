import { createBrowserRouter } from "./package/router/router.js";
import {ProductPage,
     initProductPageEffects ,
     AuthLayout ,
     LandingPage , 
     initLandingPageEffects,
     BasketPage ,
     initBasketPageEffects} from "./pages/index.js"
     
createBrowserRouter([
    { path: "/",
    element: LandingPage,
    onRender: initLandingPageEffects
    } ,
    { path: "/auth/login", element: () => AuthLayout("login") },
    { path: "/auth/register", element: () => AuthLayout("register") },
    {
    path: "/products/:productKind?",
    element: ({ productKind }) => ProductPage(productKind),
    onRender: ({ productKind }) => initProductPageEffects(productKind)
    },
    {
        path:"/basket",
        element:({basketProducts}) => BasketPage(basketProducts),
        onRender:({basketProducts}) => initBasketPageEffects(basketProducts)
    }
])

