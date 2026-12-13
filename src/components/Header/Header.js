export function Header(){
    return`
        <div id="header">
            <div class="searchAction">
                <div class="holder">
                    <div class="logo">
                        <img src="/src/assets/icons/hyper/store-01.svg">
                        <p> نام برند </p>
                    </div>
                    <div class="searchBox">
                        <input id="search" type="search" placeholder="جستجوی محصول مورد نظر..."/>
                        <img src="/src/assets/icons/hyper/search-01.svg">
                    </div>
                    <div class="iconList">
                        <div class="userIcon">
                            <img src="/src/assets/icons/hyper/user.svg">
                        </div>
                        <div class="shoppingIcon">
                            <img src="/src/assets/icons/hyper/shopping-basket-01.svg">
                        </div>
                    </div>
                </div>
            </div>
            <div class="menu">
                <div class="holder">
                    <div class="menuBox">
                        <div class="menuItems home">
                            <img src="/src/assets/icons/hyper/Polygon 1.svg">
                            خانه 
                        </div>
                        <div class="menuItems"> سوپر مارکت </div>
                        <div class="menuItems"> آرایشی بهداشتی </div>
                        <div class="menuItems"> آجیل و خشکبار </div>
                        <div class="menuItems"> مواد پروتئینی </div>
                        <div class="menuItems"> میوه و سبزیجات </div>
                        <div class="menuItems"> لوازم تحریر </div>
                        <div class="menuItems"> دخانیات </div>
                    </div>
                    <div class="location">
                        <img src="/src/assets/icons/hyper/location-06.svg">
                        <p> انتخاب موقعیت مکانی </p>
                    </div>
                </div>
            </div> 
        </div>
    `
}