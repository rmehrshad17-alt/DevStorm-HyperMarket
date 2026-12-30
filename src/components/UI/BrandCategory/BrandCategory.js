import { html } from "../../../package/events/index.js";

const CATEGORY_IMAGE_BASE = "/src/assets/Icons/hyper/category/";

export function BrandCategory({ id = "product-slider", title = "", categorys = [], moreText = "مشاهده همه", PdTitle="",image="store-03.svg" , shape="circle"}){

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

    const CategoryCard = (category) => html`
        <a class="category-card${isRectangle ? " is-rectangle" : ""}" href="#">
            ${category.image ? html`<img class="category-card-img${isRectangle ? " is-rectangle" : ""}" src="${category.image}" alt="${category.title}">` : ""}
            ${!isRectangle && category.title ? html`<span class="category-card-title">${category.title}</span>` : ""}
            ${!isRectangle && category.count !== "" && category.count != null ? html`<span class="category-card-count">(${category.count} محصول)</span>` : ""}
        </a>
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
                        <a class="category-slider-more" href="#">${moreText} <span aria-hidden="true">></span></a>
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
