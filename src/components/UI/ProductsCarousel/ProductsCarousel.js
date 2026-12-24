// import { html } from "../../../package/events/index.js";
// import { ProductCard } from "./productCard.js";
import { html } from "../../../package/events/index.js";
import { ProductCard } from "../ProductCard/productCard.js";

/**
 * ProductSlider({ id, title, products, moreText })
 * id: شناسه یکتا، مثلاً "offer-slider"
 * products: آرایه محصولات (همان آبجکت‌هایی که به ProductCard می‌دهی)
 */
export function ProductsCarousel({ id = "product-slider", title = "", products = [], moreText = "مشاهده همه", bgColor = "none", txColor="black"}) {
    // products.json آبجکت {superMarket:[...], cosmetic:[...]} است، نه آرایه
    const list = Array.isArray(products) ? products : (products.superMarket || []);
    // نام فیلدهای JSON (img, discountedprice, realprice) را به فرم موردنیاز ProductCard تبدیل کن
    // مسیر عکس‌های JSON نسبی‌اند (../../assets/... یا ./assets/...) و نسبت به آدرس صفحه حل می‌شوند؛
    // آن‌ها را به مسیر مطلق از ریشه پروژه تبدیل کن تا همیشه پیدا شوند
    const toAbsPath = (src) => {
        if (!src || /^(https?:|data:|\/)/.test(src)) return src;
        return "/src/" + src.replace(/^(\.\.\/)+/, "").replace(/^\.\//, "");
    };
    const normalized = list.map((p) => ({
        ...p,
        image: toAbsPath(p.image || p.img),
        price: p.price ?? p.discountedprice,
        realPrice: p.realPrice ?? p.realprice,
    }));

    function step(slider, dir) {
        const track = slider.querySelector(".product-slider-track");
        const viewport = slider.querySelector(".product-slider-viewport");
        if (!track || !viewport) return;

        const gap = 16;
        const card = track.querySelector(".product-card");
        const cardStep = card ? card.offsetWidth + gap : 286;
        // هر کلیک: فقط یک کارت (نه یک صفحه کامل)
        const page = cardStep;

        const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
        const current = Number(slider.dataset.shift || 0);
        // در RTL کارت‌های بعدی سمت چپ‌اند؛ برای دیدنشان track را به راست (+X) حرکت می‌دهیم
        const next = Math.min(maxShift, Math.max(0, current + dir * page));

        slider.dataset.shift = next;
        track.style.transform = `translateX(${next}px)`;

        slider.querySelector('[data-dir="prev"]').disabled = next >= maxShift;
        slider.querySelector('[data-dir="next"]').disabled = next <= 0;
    }

    return html`
        <div id="holder">
        <div id="productCardSlider">
        <section class="product-slider${bgColor === "red" ? " is-red" : ""}" id="${id}" data-shift="0">
            <div class="product-slider-head">
                <h2 class="${txColor === "white" ? " is-white" : ""}">${title}</h2>
                <a class="product-slider-more${txColor === "white" ? " is-white" : ""}" href="#">${moreText} <span aria-hidden="true">></span></a>
            </div>

            <div class="product-slider-viewport">
                <div class="product-slider-track">
                    ${normalized.map((product) => ProductCard(product))}
                </div>
            </div>

            <div class="product-slider-nav">
                <button type="button" data-dir="next" aria-label="قبلی"
                    onclick=${(e, btn) => step(btn.closest(".product-slider"), -1)}>‹</button>
                <button type="button" data-dir="prev" aria-label="بعدی"
                    onclick=${(e, btn) => step(btn.closest(".product-slider"), 1)}>›</button>
            </div>
        </section>
        </div>
        </div>
    `;
}
