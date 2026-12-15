import { html } from "../../../package/events/index.js";


export function ProductCard(product){
    const discount = Number(product.discount ?? 0);
    const hasDiscount = discount > 0;

    return html`
        <div class="product-card${hasDiscount ? " has-discount" : ""}">
            ${hasDiscount ? `<div class="product-card-discount">
                <span>${discount}%</span>
                </div>` : ""}
            <img class="product-card-image" src="${product.image}" alt="${product.name}" />
            <div class="product-card-content">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-card-footer">
                    <div class="product-card-price">
                        ${hasDiscount ? `<span class="product-card-real-price">${product.realPrice} تومان</span>` : ""}
                        <span class="product-card-discount-price">${product.price} تومان</span>
                    </div>
                    <button class="product-card-button" type="button">افزودن به سبد خرید</button>
                </div>
            </div>
        </div>
        `
}