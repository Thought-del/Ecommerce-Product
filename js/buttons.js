import { SELECTORS } from "./constantins.js";
import { saveCartToLocalStorage } from "./cart.js";

let count = parseInt(SELECTORS.BUTTONS.productQuantity.textContent);

function productCounter() {
    SELECTORS.BUTTONS.decreaseQuantity.addEventListener('click', () => {
        count = Math.max(0, count - 1);
        SELECTORS.BUTTONS.productQuantity.textContent = count;
    });

    SELECTORS.BUTTONS.increaseQuantity.addEventListener('click', () => {
        count += 1;
        SELECTORS.BUTTONS.productQuantity.textContent = count;
    });
}

function addToCart() {
    SELECTORS.BUTTONS.addToCartBtn.addEventListener('click', () => {
        if (count > 0) {
            const itemTotal = parseFloat(SELECTORS.CART.cartPrice.textContent.replace('$', '')) || 0;
            SELECTORS.CART.cartBadge.textContent = count;
            SELECTORS.CART.cartBadge.hidden = false;
            SELECTORS.CART.cartEmpty.hidden = true;
            SELECTORS.CART.cartFilled.hidden = false;
            SELECTORS.CART.cartCount.textContent = count;
            SELECTORS.CART.cartTotal.textContent = `$${count * itemTotal}.00`;

            saveCartToLocalStorage(count, `$${count * itemTotal}.00`);
        }
    });
}
        

export function buttonsEventListener() {
    productCounter();
    addToCart();
}