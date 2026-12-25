import { html } from "../../package/events/index.js";
import { useNavigation } from "../../package/router/router.js";

export function Header(){
    
    const navigate = useNavigation()

    return html`
        <div id="header">
            <div class="searchAction">
                <div class="holder">
                    <div onclick=${() => navigate("/")} class="logo">
                        <img src="/src/assets/Icons/hyper/store-01.svg">
                        <p> نام برند </p>
                    </div>
                    <div class="searchBox">
                        <input id="search" type="search" placeholder="جستجوی محصول مورد نظر..."/>
                        <img src="/src/assets/Icons/hyper/search-01.svg">
                    </div>
                    <div class="iconList">
                        <div onclick=${() => navigate("/auth/login")} class="userIcon">
                            <img src="/src/assets/Icons/hyper/user.svg">
                        </div>
                        <div onclick=${() => navigate("/basket")} class="shoppingIcon">
                            <img src="/src/assets/Icons/hyper/shopping-basket-01.svg">
                        </div>
                    </div>
                </div>
            </div>
            <div class="menu">
                <div class="holder">
                    <div class="menuBox">
                        <div onclick=${() => navigate("/")} class="menuItems home">
                            <img src="/src/assets/Icons/hyper/Polygon 1.svg">
                            خانه 
                        </div>
                        <div onclick=${() => navigate("/products/superMarket")} class="menuItems"> سوپر مارکت </div>
                        <div onclick=${() => navigate("/products/cosmetic")} class="menuItems"> آرایشی بهداشتی </div>
                        <div onclick=${() => navigate("/products/nuts")} class="menuItems"> آجیل و خشکبار </div>
                        <div onclick=${() => navigate("/products/proteinProducts")} class="menuItems"> مواد پروتئینی </div>
                        <div onclick=${() => navigate("/products/fruitsVegetables")} class="menuItems"> میوه و سبزیجات </div>
                        <div onclick=${() => navigate("/products/Stationery")} class="menuItems"> لوازم تحریر </div>
                        <div onclick=${() => navigate("/products/tobaccoProducts")} class="menuItems"> دخانیات </div>
                    </div>
                    <div class="location">
                        <img src="/src/assets/Icons/hyper/location-06.svg">
                        <p> انتخاب موقعیت مکانی </p>
                    </div>
                </div>
            </div> 
        </div>
    `
}