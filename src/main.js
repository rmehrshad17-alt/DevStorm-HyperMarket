import { createBrowserRouter,useNavigation } from "./package/router/router.js";
import { LandingPage } from "./pages/Landing/LandingPage.js";
import { AuthLayout } from "./pages/auth/AuthLayout.js";

createBrowserRouter([
    { path: "/", element: () => LandingPage() } ,
    { path: "/auth/login", element: () => AuthLayout("login") },
    { path: "/auth/register", element: () => AuthLayout("register") }
])

