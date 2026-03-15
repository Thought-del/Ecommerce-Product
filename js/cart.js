import { SELECTORS } from "./constantins.js";

export function availabilitOfProducts() {
    SELECTORS.CART.cartBtn.addEventListener('click', (e) => {
        if (SELECTORS.CART.cartDropdown.hidden) SELECTORS.CART.cartDropdown.hidden = false;
        else SELECTORS.CART.cartDropdown.hidden = true;
    });

    document.addEventListener('click', (e) => {
        if (!SELECTORS.CART.cartBtn.contains(e.target) && !SELECTORS.CART.cartDropdown.contains(e.target)) {
            SELECTORS.CART.cartDropdown.hidden = true;
        }
    });

    SELECTORS.CART.cartDeleteBtn.addEventListener('click', () => {
        SELECTORS.CART.cartBadge.hidden = true;
        SELECTORS.CART.cartEmpty.hidden = false;
        SELECTORS.CART.cartFilled.hidden = true;

        clearCartFromLocalStorage();
    });
}

export function saveCartToLocalStorage(count, total) {
    localStorage.setItem('cartCount', count);
    localStorage.setItem('cartTotal', total);
}

function clearCartFromLocalStorage() {
    localStorage.removeItem('cartCount');
    localStorage.removeItem('cartTotal');
}

export function loadCartFromLocalStorage() {
    const cartCount = localStorage.getItem('cartCount');
    const cartTotal = localStorage.getItem('cartTotal');

    if (cartCount && cartTotal) {
        SELECTORS.CART.cartBadge.textContent = cartCount;
        SELECTORS.CART.cartBadge.hidden = false;
        SELECTORS.CART.cartEmpty.hidden = true;
        SELECTORS.CART.cartFilled.hidden = false;
        SELECTORS.CART.cartCount.textContent = cartCount;
        SELECTORS.CART.cartTotal.textContent = cartTotal;
    }
}

export function cartEventListener() {
    availabilitOfProducts();
}