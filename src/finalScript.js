import { createBrowserRouter, useNavigation } from "./package/router/router.js";
import { LandingPage, ProductListPage, AddProduct } from "./pages/index.js";
import { UserCardGenerator } from "./pages/landing/LandingPage.js";
import { usersData } from "./package/dataBase.js";
import { idGenerator } from "./package/idGenerator.js";

const navigation = useNavigation()
