import { createBrowserRouter } from "./package/router/router.js";
import { LandingPage , initLandingPageEffects } from "./pages/Landing/LandingPage.js";
import { AuthLayout } from "./pages/auth/AuthLayout.js";
import { ProductPage, initProductPageEffects } from "./pages/productsPage/productPage.js";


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
    }
])

