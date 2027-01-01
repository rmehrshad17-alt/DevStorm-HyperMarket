import { html } from "../../../package/events/index.js";
import { ProductCard } from "../ProductCard/productCard.js";
import { normalizeProduct } from "../../../package/products/productMetadata.js";
import { useNavigation } from "../../../package/router/router.js";

export function ProductsCarousel({ id = "product-slider", title = "", products = [], category = "", moreText = "مشاهده همه", bgColor = "none", txColor="black", PdTitle="",image="store-03.svg"}) {
    const navigate = useNavigation();
    const list = Array.isArray(products) ? products : (products.superMarket || []);
    const toAbsPath = (src) => {
        if (!src || /^(https?:|data:|\/)/.test(src)) return src;
        return "/src/" + src.replace(/^(\.\.\/)+/, "").replace(/^\.\//, "");
    };
    const normalized = list.map((p, index) => ({
        ...normalizeProduct(category || p.productKind || "superMarket", p, index),
        category: category || p.productKind || p.category,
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
        const page = cardStep;

        const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
        const current = Number(slider.dataset.shift || 0);
        const next = Math.min(maxShift, Math.max(0, current + dir * page));

        slider.dataset.shift = next;
        track.style.transform = `translateX(${next}px)`;

        slider.querySelector('[data-dir="prev"]').disabled = next >= maxShift;
        slider.querySelector('[data-dir="next"]').disabled = next <= 0;
    }

    return html`
        <div id="holderProductSlider">
        <div id="productCardSlider">
        <section class="product-slider${bgColor === "red" ? " is-red" : ""}" id="${id}" data-shift="0">
            <div class="product-slider-top">
                <div class="image">
                    ${image ? html`<img src="/src/assets/Icons/hyper/${image}">` : ""}
                </div>
                <div class="titleProducts">${PdTitle}</div>
            </div>
            <div class="product-slider-head">
                <h2 class="${txColor === "white" ? " is-white" : ""}">${title}</h2>
                <a class="product-slider-more${txColor === "white" ? " is-white" : ""}" href="#" onclick=${(event) => { event.preventDefault(); navigate(`/products/${category || "all"}`); }}>${moreText} <span aria-hidden="true">←</span></a>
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
