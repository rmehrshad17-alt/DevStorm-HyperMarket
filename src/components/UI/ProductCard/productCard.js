import { html } from "../../../package/events/index.js";
import { useNavigation } from "../../../package/router/router.js";

const favoritesStorageKey = "devstorm-favorite-products";

export function getFavoriteIds() {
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
    window.dispatchEvent(new CustomEvent("favoritechange"));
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

function saveBasket(basketItems, changeDetail) {
    localStorage.setItem(getBasketStorageKey(), JSON.stringify(basketItems));
    window.dispatchEvent(new CustomEvent("basketchange", { detail: changeDetail }));
}

function updateBasket(productId, change) {
    const id = String(productId);
    const basketItems = basket();
    const basketItem = basketItems.find((item) => String(item.id) === id);
    const previousCount = Number(basketItem?.count || 0);
    const count = Math.max(0, previousCount + change);
    const updatedBasket = basketItems.filter((item) => String(item.id) !== id);

    if (count > 0) {
        updatedBasket.push({ id, count });
    }

    saveBasket(updatedBasket, {
        id,
        previousCount,
        count,
        removedCount: count === 0 && previousCount > 0 ? previousCount : 0,
        reason: "quantity",
    });
}

export function changeBasket(product, change = 1) {
    if (!product?.id || !Number.isFinite(Number(change))) return;
    updateBasket(product.id, Number(change));
}

export function removeBasketProduct(productId) {
    const id = String(productId);
    const basketItems = basket();
    const item = basketItems.find((basketItem) => String(basketItem.id) === id);
    if (!item) return;
    saveBasket(
        basketItems.filter((basketItem) => String(basketItem.id) !== id),
        { id, previousCount: Number(item.count) || 0, count: 0, removedCount: Number(item.count) || 0, reason: "trash" },
    );
}

export function restoreBasketProduct(productId, count) {
    const id = String(productId);
    const amount = Math.max(0, Number(count) || 0);
    if (!id || !amount) return;
    const basketItems = basket();
    const item = basketItems.find((basketItem) => String(basketItem.id) === id);
    const previousCount = Number(item?.count) || 0;
    const updatedBasket = basketItems.filter((basketItem) => String(basketItem.id) !== id);
    updatedBasket.push({ id, count: previousCount + amount });
    saveBasket(updatedBasket, { id, previousCount, count: previousCount + amount, removedCount: 0, reason: "undo" });
}

let undoTimer;
let undoInterval;
let pendingUndo;

function showBasketUndo(changeDetail) {
    if (!changeDetail?.removedCount) return;
    const duration = 6000;
    const expiresAt = Date.now() + duration;
    pendingUndo = { id: changeDetail.id, count: changeDetail.removedCount };
    clearTimeout(undoTimer);
    clearInterval(undoInterval);

    let snackbar = document.querySelector(".basket-undo");
    if (!snackbar) {
        snackbar = document.createElement("div");
        snackbar.className = "basket-undo";
        snackbar.setAttribute("role", "status");
        snackbar.setAttribute("aria-live", "polite");
        document.body.append(snackbar);
    }

    snackbar.innerHTML = `
        <button type="button" class="basket-undo-action">محصول حذف شد · بازگردانی</button>
        <span class="basket-undo-countdown"></span>
        <span class="basket-undo-progress" aria-hidden="true"></span>
    `;
    snackbar.classList.add("is-visible");
    const syncBasketButton = (hidden) => document.querySelectorAll(".smart-basket")
        .forEach((button) => button.classList.toggle("is-suppressed", hidden));
    syncBasketButton(true);
    snackbar.querySelector(".basket-undo-action").addEventListener("click", () => {
        if (pendingUndo) restoreBasketProduct(pendingUndo.id, pendingUndo.count);
        pendingUndo = null;
        clearTimeout(undoTimer);
        clearInterval(undoInterval);
        snackbar.classList.remove("is-visible");
        syncBasketButton(false);
    }, { once: true });

    const updateCountdown = () => {
        const remaining = Math.max(0, expiresAt - Date.now());
        const seconds = Math.ceil(remaining / 1000);
        snackbar.querySelector(".basket-undo-countdown").textContent = `${seconds} ثانیه`;
        snackbar.querySelector(".basket-undo-progress").style.transform = `scaleX(${remaining / duration})`;
        syncBasketButton(true);
        if (remaining === 0) {
            pendingUndo = null;
            clearInterval(undoInterval);
            snackbar.classList.remove("is-visible");
            syncBasketButton(false);
        }
    };

    updateCountdown();
    undoInterval = window.setInterval(updateCountdown, 100);
    undoTimer = window.setTimeout(() => {
        pendingUndo = null;
        clearInterval(undoInterval);
        snackbar.classList.remove("is-visible");
        syncBasketButton(false);
    }, duration);
}

window.addEventListener("basketchange", (event) => showBasketUndo(event.detail));

function BasketButton(productId, change, text, label, isAddButton = false) {
    return html`
        <button
            class="${isAddButton ? "product-card-button" : "product-card-countButton"}"
            type="button"
            aria-label="${label}"
            onclick=${() => updateBasket(productId, change)}
        >${isAddButton ? html`
            <span>افزودن</span>
            <img src="/src/assets/Icons/hyper/shopping-basket-01.svg" alt="" aria-hidden="true">
        ` : text}</button>
    `;
}

function BasketControls(productId, count) {
    if (count === 0) {
        return BasketButton(productId, 1, "", "افزودن به سبد خرید", true);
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
                ${product.brand ? `<span class="product-card-brand">برند: ${product.brand}</span>` : ""}
                <div class="product-card-description-row">
                    <p>${product.description}</p>
                    <button
                        class="product-card-fav${isFavorite ? " on" : ""}"
                        data-product-id="${product.id}"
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
                    <button class="product-card-remove" type="button" aria-label="حذف کامل محصول از سبد خرید" title="حذف از سبد خرید" onclick=${() => removeBasketProduct(productId)}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg>
                    </button>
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
window.addEventListener("favoritechange", () => {
    const favoriteIds = new Set(getFavoriteIds());
    document.querySelectorAll(".product-card-fav[data-product-id]").forEach((button) => {
        const isFavorite = favoriteIds.has(String(button.dataset.productId));
        button.classList.toggle("on", isFavorite);
        button.setAttribute("aria-pressed", String(isFavorite));
    });
});
window.addEventListener("storage", (event) => {
    if (event.key === getBasketStorageKey() || event.key === currentUserStorageKey) {
        syncProductCardCounts();
        window.dispatchEvent(new CustomEvent("basketchange"));
    }
    if (event.key === favoritesStorageKey) {
        window.dispatchEvent(new CustomEvent("favoritechange"));
    }
});