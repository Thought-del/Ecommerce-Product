import { menuEventListener } from "./menu.js";
import { galleryEventListener } from "./gallery.js";
import { lightboxEventListener } from "./lightbox.js";
import { buttonsEventListener } from "./buttons.js"
import { cartEventListener, loadCartFromLocalStorage } from "./cart.js";

document.addEventListener('DOMContentLoaded', () => {
    menuEventListener();
    galleryEventListener();
    lightboxEventListener();
    buttonsEventListener();
    cartEventListener();
    loadCartFromLocalStorage();
})