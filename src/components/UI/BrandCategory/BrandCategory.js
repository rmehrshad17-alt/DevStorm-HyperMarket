import { html } from "../../../package/events/index.js";
import { useNavigation } from "../../../package/router/router.js";
import { normalizeBrandName, normalizeProductCatalog } from "../../../package/products/productMetadata.js";


const CATEGORY_IMAGE_BASE = "/src/assets/Icons/hyper/category/";

export function BrandCategory({ id = "product-slider", title = "", categorys = [], moreText = "مشاهده همه", PdTitle="",image="store-03.svg" , shape="circle"}){

    const navigate = useNavigation(); 
    const list = Array.isArray(categorys) ? categorys : (categorys.category || categorys.brand || []);

    const toAbsPath = (src) => {
        if (!src || src === "none") return "";
        if (/^(https?:|data:|\/)/.test(src)) return src;
        return CATEGORY_IMAGE_BASE + src.replace(/^(\.\.\/)+/, "").replace(/^\.\//, "");
    };

    const normalized = list.map((p) => ({
        ...p,
        title: p.title || p.name || "",
        count: p.count ?? p.productCount ?? p.productsCount ?? "",
        image: toAbsPath(p.image || p.img)
    }));

    const isRectangle = shape === "rectangle";

    const navigateToBrand = async (brandName) => {
        const canonicalBrand = normalizeBrandName(brandName);
        try {
            const productsModule = await import("../../../mock/products/products.json", { with: { type: "json" } });
            const catalog = normalizeProductCatalog(productsModule.default);
            const matchingKinds = Object.entries(catalog)
                .filter(([, products]) => products.some((product) =>
                    normalizeBrandName(product.brand) === canonicalBrand,
                ))
                .map(([kind]) => kind);
            const productKind = matchingKinds.length === 1 ? matchingKinds[0] : "all";
            navigate(`/products/${productKind}?brand=${encodeURIComponent(canonicalBrand)}`);
        } catch (error) {
            console.error("Unable to resolve brand products:", error);
            navigate(`/products/all?brand=${encodeURIComponent(canonicalBrand)}`);
        }
    };

    const CategoryCard = (category) => html`
        <button class="category-card${isRectangle ? " is-rectangle" : ""}" type="button" aria-label="${isRectangle ? `مشاهده محصولات برند ${category.title}` : category.title}" onclick=${() => isRectangle && navigateToBrand(category.title)}>
            ${category.image ? html`<img class="category-card-img${isRectangle ? " is-rectangle" : ""}" src="${category.image}" alt="${category.title}">` : ""}
            ${!isRectangle && category.title ? html`<span class="category-card-title">${category.title}</span>` : ""}
            ${!isRectangle && category.count !== "" && category.count != null ? html`<span class="category-card-count">(${category.count} محصول)</span>` : ""}
        </button>
    `;

    return html`
        <div id="holderCategory">
            <div id="category">
                <section class="category-slider${isRectangle ? " is-rectangle" : ""}" id="${id}" data-shift="0">
                    <div class="category-slider-top">
                        <div class="image">
                            <img src="/src/assets/Icons/hyper/${image}">
                        </div>
                        <div class="titleCategory">${PdTitle}</div>
                    </div>
                    <div class="category-slider-head">
                        <h2>${title}</h2>
                        <a class="category-slider-more" href="#" onclick=${(event) => { event.preventDefault(); navigate("/products/all"); }}>${moreText} <span aria-hidden="true">←</span></a>
                    </div>

                    <div class="category-slider-viewport">
                        <div class="category-slider-track">
                            ${normalized.map((category) => CategoryCard(category))}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    `
}
