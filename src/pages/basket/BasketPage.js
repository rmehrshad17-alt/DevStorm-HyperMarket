import { Header, Footer, ProductCard } from "../../components/index.js";
import { html } from "../../package/events/index.js";


export function BasketPage(products){
    const basketProducts = Array.isArray(products) ? products : [];
    const itemcount = basketProducts.reduce((total,item) => total + Number(item.count || 0), 0)
    const itemrealprice = basketProducts.reduce((total,item) => total + Number(item.realprice || 0), 0)
    const itemoff = basketProducts.reduce((total,item) => total + Number(item.off || 0), 0)
    const itemtotal = basketProducts.reduce((total,item) => total + Number(item.price || 0), 0) 
    return html`
        ${Header()}
        <main class="BasketPage">
            <div class="BasketPage-layout">
                <div class="basketProductCards-section">
                    <p class="basketPage-products-result" aria-live="polite"></p>    
                </div>
                <div class="basketPayment-section">
                    <div class="basketPayment-section-header">
                        <div class="basketPayment-productCount">
                            <div class="basketPayment-productCount-text">تعداد محصولات :</div>
                            <div class="basketPayment-productCount-result">${itemcount}</div>
                        </div>
                        <div class="basketPayment-productPrice">
                            <div class="basketPayment-productPrice-text">قیمت همه :</div>
                            <div class="basketPayment-productPrice-result">
                                <span>${itemrealprice}</span>
                                <span class="basketPayment-currency">تومان</span>
                            </div>
                        </div>
                        <div class="basketPayment-productDiscount">
                            <div class="basketPayment-productDiscount-text">تخفیف :</div>
                            <div class="basketPayment-productDiscount-result">
                                <span>${itemoff}</span>
                                <span class="basketPayment-currency">تومان</span>
                            </div>
                        </div>
                    </div>
                    <div class="basketPayment-section-footer">
                        <div class="basketPayment-producTotal">
                            <div class="basketPayment-producTotal-text">جمع کل : </div>
                            <div class="basketPayment-producTotal-result">
                                <span>${itemtotal}</span>
                                <span class="basketPayment-currency">تومان</span>
                            </div>
                        </div>
                        <div class="basketPayment-pay">
                            <div class="basketPayment-pay-text">همین الان پرداخت کنید</div>
                            <div class="basketPayment-pay-icon"></div>
                        </div>
                    </div>
                </div>

            </div>
        </main>
        ${Footer()}
    `
}

export function initBasketPageEffects(products){

    const productPage = document.querySelector(".ProductPage");
    if (!productPage) return;

}