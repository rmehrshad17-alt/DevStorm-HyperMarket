import { html } from "../../../package/events/index.js";
import { useNavigation } from "../../../package/router/router.js";

const favoritesStorageKey = "devstorm-favorite-products";

function getFavoriteIds() {
    try {
        return JSON.parse(localStorage.getItem(favoritesStorageKey) || "[]");
    } catch {
        return [];
    }
}

function toggleFavorite(productId, button) {
    const favoriteIds = getFavoriteIds();
    const id = String(productId);
    const isFavorite = favoriteIds.includes(id);
    const updatedIds = isFavorite
        ? favoriteIds.filter((favoriteId) => favoriteId !== id)
        : [...favoriteIds, id];

    localStorage.setItem(favoritesStorageKey, JSON.stringify(updatedIds));
    button.classList.toggle("on", !isFavorite);
    button.setAttribute("aria-pressed", String(!isFavorite));
}

const basketStorageKey = "devstorm-basket-products";
const currentUserStorageKey = "devstorm-current-user";

function getBasketStorageKey() {
    try {
        const savedUser = localStorage.getItem(currentUserStorageKey);
        if (!savedUser) return `${basketStorageKey}:guest`;

        let user = savedUser;
        try {
            user = JSON.parse(savedUser);
        } catch {
            // A plain string user identifier is supported as well.
        }

        const userId = typeof user === "object" && user !== null
            ? user.id ?? user.email ?? user.username
            : user;
        return userId ? `${basketStorageKey}:${encodeURIComponent(String(userId))}` : `${basketStorageKey}:guest`;
    } catch {
        return `${basketStorageKey}:guest`;
    }
}

export function basket() {
    try {
        const storageKey = getBasketStorageKey();
        let savedBasket = JSON.parse(localStorage.getItem(storageKey) || "null");
        if (savedBasket === null) {
            const legacyBasket = localStorage.getItem(basketStorageKey);
            savedBasket = legacyBasket && storageKey.endsWith(":guest")
                ? JSON.parse(legacyBasket)
                : [];
            if (storageKey.endsWith(":guest") && savedBasket.length) {
                localStorage.setItem(storageKey, JSON.stringify(savedBasket));
            }
        }
        return Array.isArray(savedBasket) ? savedBasket : [];
    }
    catch {
        return [];
    }
}

function getBasketCount(productId) {
    const basketItem = basket().find((item) => String(item.id) === String(productId));
    return Number(basketItem?.count || 0);
}

function updateBasket(productId, change) {
    const id = String(productId);
    const basketItems = basket();
    const basketItem = basketItems.find((item) => String(item.id) === id);
    const count = Math.max(0, Number(basketItem?.count || 0) + change);
    const updatedBasket = basketItems.filter((item) => String(item.id) !== id);

    if (count > 0) {
        updatedBasket.push({ id, count });
    }

    localStorage.setItem(getBasketStorageKey(), JSON.stringify(updatedBasket));
    window.dispatchEvent(new CustomEvent("basketchange"));
}

export function changeBasket(product, change = 1) {
    if (!product?.id || !Number.isFinite(Number(change))) return;
    updateBasket(product.id, Number(change));
}

function BasketButton(productId, change, text, label, isAddButton = false) {
    return html`
        <button
            class="${isAddButton ? "product-card-button" : "product-card-countButton"}"
            type="button"
            aria-label="${label}"
            onclick=${() => updateBasket(productId, change)}
        >${text}</button>
    `;
}

function BasketControls(productId, count) {
    if (count === 0) {
        return BasketButton(productId, 1, "افزودن به سبد خرید", "افزودن به سبد خرید", true);
    }

    return html`
        ${BasketButton(productId, -1, "−", "کاهش تعداد")}
        <span class="product-card-count" aria-live="polite">${count}</span>
        ${BasketButton(productId, 1, "+", "افزایش تعداد")}
    `;
}





export function ProductCard(product) {
    const navigate = useNavigation();
    const discount = Number(product.discount ?? 0);
    const hasDiscount = discount > 0;
    const isFavorite = getFavoriteIds().includes(String(product.id));
    const productId = product.id ?? product.name;
    const count = getBasketCount(productId);
    const openProduct = (event) => {
        if (event.target.closest("button, a, input") || !product.category || productId == null) return;
        navigate(`/product/${encodeURIComponent(product.category)}/${encodeURIComponent(productId)}`);
    };

    return html`
        <article class="product-card${hasDiscount ? " has-discount" : ""}" tabindex="0" onclick=${openProduct} onkeydown=${(event, card) => {
            if (event.target === card) openProduct(event);
        }}>
            ${hasDiscount ? `<div class="product-card-discount">
                <span>${discount}%</span>
                </div>` : ""}
            <img class="product-card-image" src="${product.image}" alt="${product.name}" />
            <div class="product-card-content">
                <h3>${product.name}</h3>
                <div class="product-card-description-row">
                    <p>${product.description}</p>
                    <button
                        class="product-card-fav${isFavorite ? " on" : ""}"
                        type="button"
                        aria-label="افزودن به علاقه‌مندی‌ها"
                        aria-pressed="${isFavorite}"
                        onclick=${(event, button) => toggleFavorite(product.id, button)}
                    ></button>
                </div>
                <div class="product-card-footer">
                    <div class="product-card-price">
                        ${hasDiscount ? `<span class="product-card-real-price">${product.realPrice} تومان</span>` : ""}
                        <span class="product-card-discount-price">${product.price} تومان</span>
                    </div>
                    <div class="product-card-basket" data-product-id="${productId}">
                        ${BasketControls(productId, count)}
                    </div>
                </div>
            </div>
        </article>
        `;
}

function syncProductCardCounts() {
    document.querySelectorAll(".product-card-basket[data-product-id]").forEach((controls) => {
        const productId = controls.dataset.productId;
        controls.innerHTML = BasketControls(productId, getBasketCount(productId));
    });
}

window.addEventListener("basketchange", syncProductCardCounts);
window.addEventListener("storage", (event) => {
    if (event.key === getBasketStorageKey() || event.key === currentUserStorageKey) {
        syncProductCardCounts();
        window.dispatchEvent(new CustomEvent("basketchange"));
    }
});