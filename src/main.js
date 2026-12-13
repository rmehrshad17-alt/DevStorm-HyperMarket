import { createBrowserRouter, useNavigation } from "./package/router/router.js";
import { idGenerator } from "./package/idGenerator.js";
import { LandingPage } from "./components/index.js";

// const navigation = useNavigation()

createBrowserRouter(
    { path: "/", element: () => LandingPage() }
)
