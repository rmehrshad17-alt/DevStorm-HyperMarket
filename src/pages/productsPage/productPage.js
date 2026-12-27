import { Header, Footer, ProductCard , basket } from "../../components/index.js";
import { html } from "../../package/events/index.js";
import { useNavigation } from "../../package/router/router.js";

const products = import("../../mock/products/products.json", { with: { type: "json" } })
    .then((module) => module.default);

const categoryLabels = {
    superMarket: "سوپر مارکت",
    cosmetic: "آرایشی و بهداشتی",
    nuts: "آجیل و خشکبار",
    proteinProducts: "مواد پروتئینی",
    fruitsVegetables : "میوه و سبزیجات",
    Stationery: "لوازم تحریر",
    tobaccoProducts: "دخانیات",
};

let basketChangeListenerInitialized = false;

function updateSmartBasketVisibility() {
    const smartBasket = document.querySelector(".smart-basket");
    if (!smartBasket) return;

    const itemCount = basket().reduce((total, item) => total + Number(item.count || 0), 0);
    smartBasket.classList.toggle("is-visible", itemCount > 0);
    smartBasket.setAttribute("aria-hidden", String(itemCount === 0));
    const countElement = smartBasket.querySelector(".smart-basket-count");
    if (countElement) countElement.textContent = itemCount;
}

function basketFinal() {
    const itemCount = basket().reduce((total, item) => total + Number(item.count || 0), 0);
    return html`
        <button type="button" aria-label="انتقال به سبد خرید" aria-live="polite" aria-hidden="${itemCount === 0}" class="smart-basket${itemCount > 0 ? " is-visible" : ""}">
            <span class="smart-basket-icon" aria-hidden="true"></span>
            <span class="smart-basket-label">مشاهده سبد خرید</span>
            <span class="smart-basket-count">${itemCount}</span>
        </button>
    `;
}

export function ProductPage(productKind = "all"){
    return html`
        ${Header()}
        <main class="ProductPage" data-product-kind="${productKind}">
            <div class="ProductPage-layout">
                <aside class="ProductPage-filters" aria-label="فیلتر محصولات">
                    <h2>فیلتر محصولات</h2>
                    
                    <label class="ProductPage-discountFilter">
                        <input type="checkbox" class="ProductPage-DiscountFilter">
                        <span>فقط محصولات تخفیف‌دار</span>
                    </label>
                </aside>

                <section class="ProductPage-results" aria-label="محصولات">
                    <div class="ProductPage-heading">
                        <div class="ProductPage-headingStart">
                            <h1>${categoryLabels[productKind] || "محصولات"}</h1>
                            <div class="ProductPage-controls">
                                <label for="ProductPage-sort">مرتب‌سازی:</label>
                                <select id="ProductPage-sort" class="ProductPage-sort">
                                    <option value="default">لیست کشویی</option>
                                </select>
                            </div>
                        </div>
                        <p class="ProductPage-resultCount" aria-live="polite"></p>
                    </div>
                    <div class="ProductPage-products" aria-live="polite">
                        <p class="ProductPage-loading">در حال دریافت محصولات...</p>
                    </div>
                </section>
            </div>
            <nav class="ProductPage-pagination" aria-label="صفحه‌بندی محصولات"></nav>
        </main>
        ${basketFinal()}
        ${Footer()}
    `;
}

export function initProductPageEffects(productKind = "all") {
    const productPage = document.querySelector(".ProductPage");
    if (!productPage) return;

    updateSmartBasketVisibility();
    if (!basketChangeListenerInitialized) {
        window.addEventListener("basketchange", updateSmartBasketVisibility);
        basketChangeListenerInitialized = true;
    }

    productKind = productKind === "all" ? productPage.dataset.productKind || "all" : productKind;
    const productsContainer = productPage.querySelector(".ProductPage-products");
    const paginationContainer = productPage.querySelector(".ProductPage-pagination");
    const discountFilter = productPage.querySelector(".ProductPage-DiscountFilter");
    const resultCount = productPage.querySelector(".ProductPage-resultCount");
    const pageSize = 8;
    let productsData = {};
    let currentPage = 1;
    let selectedCategories = productKind === "all" ? [] : [productKind];


    const getFilteredProducts = () => {
        const categories = selectedCategories.length ? selectedCategories : "all";
        return ProductPageGeneratorFilters(
            productsData,
            discountFilter.checked ? "discount" : "",
            categories,
        );
    };

    const renderPagination = (pageCount) => {
        if (pageCount <= 1) {
            paginationContainer.innerHTML = "";
            return;
        }

        let buttons = `
            <button type="button" class="ProductPage-pageButton" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>قبلی</button>
        `;

        for (let page = 1; page <= pageCount; page += 1) {
            buttons += `
                <button type="button" class="ProductPage-pageButton${page === currentPage ? " is-active" : ""}" data-page="${page}" aria-current="${page === currentPage ? "page" : "false"}">${page}</button>
            `;
        }

        buttons += `
            <button type="button" class="ProductPage-pageButton" data-page="${currentPage + 1}" ${currentPage === pageCount ? "disabled" : ""}>بعدی</button>
        `;
        paginationContainer.innerHTML = buttons;
    };

    const renderProducts = () => {
        const filteredProducts = getFilteredProducts();
        const productCount = Object.values(filteredProducts)
            .reduce((count, categoryProducts) => count + Object.keys(categoryProducts).length, 0);
        const pageCount = Math.ceil(productCount / pageSize);
        currentPage = Math.min(currentPage, Math.max(pageCount, 1));
        resultCount.textContent = `${productCount} محصول`;

        if (productCount === 0) {
            productsContainer.innerHTML = `<p class="ProductPage-empty">محصولی برای نمایش پیدا نشد.</p>`;
            renderPagination(0);
            return;
        }

        const firstProductIndex = (currentPage - 1) * pageSize;
        productsContainer.innerHTML = ProductPageGenerator(filteredProducts, firstProductIndex, pageSize);
        renderPagination(pageCount);
    };

    discountFilter.addEventListener("change", () => {
        currentPage = 1;
        renderProducts();
    });

    paginationContainer.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-page]");
        if (!button || button.disabled) return;

        const nextPage = Number(button.dataset.page);
        if (!Number.isInteger(nextPage) || nextPage < 1) return;

        currentPage = nextPage;
        renderProducts();
        productPage.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    products
        .then((data) => {
            productsData = data;
            renderProducts();
        })
        .catch((error) => {
            console.error("Unable to load products:", error);
            productsContainer.innerHTML = `<p class="ProductPage-error">دریافت محصولات با خطا روبه‌رو شد. لطفاً صفحه را دوباره بارگذاری کنید.</p>`;
            paginationContainer.innerHTML = "";
        });
}

export function ProductPageGenerator(productsData, firstProductIndex = 0, pageSize = Infinity) {
    let markup = "";
    let productIndex = 0;

    Object.entries(productsData).forEach(([category, categoryProducts]) => {
        Object.values(categoryProducts).forEach((product) => {
            if (productIndex >= firstProductIndex && productIndex < firstProductIndex + pageSize) {
                const navigate = useNavigation();
                markup += html`<div class="ProductPage-cardLink" onclick=${() => navigate(`/product/${category}/${encodeURIComponent(product.id ?? product.name ?? productIndex)}`)}>${ProductCard({
                    ...product,
                    category,
                    image: new URL(product.img, new URL("../../mock/products/products.json", import.meta.url)).href,
                    realPrice: product.realprice,
                    price: product.discountedprice,
                })}</div>`;
            }
            productIndex += 1;
        });
    });

    return markup;
}

export function ProductPageGeneratorFilters(productsData, productFilter = "", productKind = "all") {
    const filteredProducts = {};
    const selectedCategories = productKind === "all"
        ? Object.keys(productsData)
        : Array.isArray(productKind) ? productKind : [productKind];

    selectedCategories.forEach((category) => {
        const categoryProducts = Object.fromEntries(
            Object.entries(productsData[category] || {}).filter(([, product]) =>
                productFilter !== "discount" || Number(product.discount) > 0,
            ),
        );

        if (Object.keys(categoryProducts).length > 0) {
            filteredProducts[category] = categoryProducts;
        }
    });

    return filteredProducts;
}