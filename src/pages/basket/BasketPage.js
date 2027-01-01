import { Header, Footer, ProductCard, ProductsCarousel, basket, getFavoriteIds } from "../../components/index.js";
import { html } from "../../package/events/index.js";
import { normalizeProductCatalog } from "../../package/products/productMetadata.js";

const productsPromise = import("../../mock/products/products.json", { with: { type: "json" } })
    .then((module) => module.default);
const formatPrice = (value) => Number(value || 0).toLocaleString("fa-IR");
let activeBasketChangeHandler;
let activeFavoriteChangeHandler;
let basketRenderTimer;

export function BasketPage(){
    return html`
        ${Header()}
        <main class="BasketPage">
            <div class="BasketPage-layout">
                <section class="basketProductCards-section" aria-label="محصولات سبد خرید">
                    <h1 class="basketPage-title">سبد خرید</h1>
                    <div class="basketPage-products-result" aria-live="polite">
                        <p class="basketPage-loading">در حال دریافت سبد خرید...</p>
                    </div>
                </section>
                <aside class="basketPayment-section" aria-label="خلاصه سفارش">
                    <div class="basketPayment-section-header">
                        <div class="basketPayment-productCount">
                            <div class="basketPayment-productCount-text">تعداد محصولات :</div>
                            <div class="basketPayment-productCount-result">۰</div>
                        </div>
                        <div class="basketPayment-productPrice">
                            <div class="basketPayment-productPrice-text">قیمت همه :</div>
                            <div class="basketPayment-productPrice-result">
                                <span>۰</span>
                                <span class="basketPayment-currency">تومان</span>
                            </div>
                        </div>
                        <div class="basketPayment-productDiscount">
                            <div class="basketPayment-productDiscount-text">تخفیف :</div>
                            <div class="basketPayment-productDiscount-result">
                                <span>۰</span>
                                <span class="basketPayment-currency">تومان</span>
                            </div>
                        </div>
                    </div>
                    <div class="basketPayment-section-footer">
                        <div class="basketPayment-producTotal">
                            <div class="basketPayment-producTotal-text">جمع کل :</div>
                            <div class="basketPayment-producTotal-result">
                                <span>۰</span>
                                <span class="basketPayment-currency">تومان</span>
                            </div>
                        </div>
                        <div class="basketPayment-pay" aria-disabled="true">
                            <div class="basketPayment-pay-text">همین الان پرداخت کنید</div>
                            <div class="basketPayment-pay-icon" aria-hidden="true"></div>
                        </div>
                    </div>
                </aside>
            </div>
            <section class="basketPage-favorites" aria-label="محصولات مورد علاقه">
                <h2>محصولات مورد علاقه شما</h2>
                <div class="basketPage-favorites-slider">
                    <p class="basketPage-empty">در حال دریافت علاقه‌مندی‌ها...</p>
                </div>
            </section>
        </main>
        ${Footer()}
    `;
}

export function initBasketPageEffects(){
    const basketPage = document.querySelector(".BasketPage");
    if (!basketPage) return;

    if (activeBasketChangeHandler) {
        window.removeEventListener("basketchange", activeBasketChangeHandler);
    }
    if (activeFavoriteChangeHandler) {
        window.removeEventListener("favoritechange", activeFavoriteChangeHandler);
    }

    const productsContainer = basketPage.querySelector(".basketPage-products-result");
    const favoritesContainer = basketPage.querySelector(".basketPage-favorites-slider");
    let normalizedCatalog = {};
    const renderFavorites = () => {
        const favoriteIds = new Set(getFavoriteIds().map(String));
        const favorites = Object.values(normalizedCatalog)
            .flat()
            .filter((product) => favoriteIds.has(String(product.id)))
            .map((product) => ({
                ...product,
                image: new URL(product.img, new URL("../../mock/products/products.json", import.meta.url)).href,
                realPrice: product.realPrice ?? product.realprice,
                price: product.price ?? product.discountedprice,
            }));

        favoritesContainer.innerHTML = favorites.length
            ? ProductsCarousel({
                id: "basket-favorites-slider",
                title: "محصولات منتخب شما",
                PdTitle: "علاقه‌مندی‌ها",
                products: favorites,
            })
            : '<p class="basketPage-empty">هنوز محصولی را به علاقه‌مندی‌ها اضافه نکرده‌اید.</p>';
    };

    const renderBasket = () => {
        const catalogById = new Map();
        Object.entries(normalizedCatalog).forEach(([kind, items]) => {
            items.forEach((product) => {
                catalogById.set(String(product.id), {
                    ...product,
                    category: kind,
                    image: new URL(product.img, new URL("../../mock/products/products.json", import.meta.url)).href,
                    realPrice: product.realPrice ?? product.realprice,
                    price: product.price ?? product.discountedprice,
                });
            });
        });

        const savedItems = basket()
            .map((item) => ({ product: catalogById.get(String(item.id)), count: Math.max(0, Number(item.count) || 0) }))
            .filter(({ product, count }) => product && count > 0);

        if (savedItems.length === 0) {
            productsContainer.innerHTML = '<p class="basketPage-empty">سبد خرید شما خالی است. از صفحه محصولات، کالای موردنظر را اضافه کنید.</p>';
        } else {
            productsContainer.innerHTML = savedItems
                .map(({ product }) => ProductCard(product))
                .join("");
        }

        const count = savedItems.reduce((sum, item) => sum + item.count, 0);
        const realPrice = savedItems.reduce((sum, { product, count: quantity }) => sum + Number(product.realPrice || 0) * quantity, 0);
        const total = savedItems.reduce((sum, { product, count: quantity }) => sum + Number(product.price || 0) * quantity, 0);
        const discount = Math.max(0, realPrice - total);
        basketPage.querySelector(".basketPayment-productCount-result").textContent = formatPrice(count);
        basketPage.querySelector(".basketPayment-productPrice-result span").textContent = formatPrice(realPrice);
        basketPage.querySelector(".basketPayment-productDiscount-result span").textContent = formatPrice(discount);
        basketPage.querySelector(".basketPayment-producTotal-result span").textContent = formatPrice(total);
        basketPage.querySelector(".basketPayment-pay").setAttribute("aria-disabled", String(count === 0));
    };

    productsContainer.innerHTML = '<p class="basketPage-loading">در حال دریافت سبد خرید...</p>';
    productsPromise
        .then((catalog) => {
            normalizedCatalog = normalizeProductCatalog(catalog);
            renderBasket();
            renderFavorites();
        })
        .catch((error) => {
            console.error("Unable to load basket products:", error);
            productsContainer.innerHTML = '<p class="basketPage-empty">بارگذاری محصولات سبد خرید ناموفق بود. صفحه را دوباره بارگذاری کنید.</p>';
        });

    activeBasketChangeHandler = (event) => {
        clearTimeout(basketRenderTimer);
        if (event.detail?.removedCount) {
            const removedCard = [...productsContainer.querySelectorAll(".product-card")]
                .find((card) => card.querySelector(`.product-card-basket[data-product-id="${CSS.escape(String(event.detail.id))}"]`));
            removedCard?.classList.add("is-removing");
            basketRenderTimer = window.setTimeout(renderBasket, 200);
            return;
        }
        renderBasket();
    };
    activeFavoriteChangeHandler = renderFavorites;
    window.addEventListener("basketchange", activeBasketChangeHandler);
    window.addEventListener("favoritechange", activeFavoriteChangeHandler);
}