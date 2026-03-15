 export const SELECTORS = {
    MENU: {
        openBtn: document.querySelector('#open-menu'),
        closeBtn: document.querySelector('#close-menu'),
        mobileMenu: document.querySelector('.mobile-menu'),
        overlay: document.querySelector('.overlay')
    },

    GALLERY: {
        nextBtn: document.querySelector('#next-image'),
        prevBtn: document.querySelector('#prev-image'),
        productImage: document.querySelector('#main-product-image'),
        thumbnailsImage: document.querySelectorAll('.thumbnail')
    },

    LIGHTBOX: {
        lightbox: document.querySelector('.lightbox'),
        lightboxImage: document.querySelector('#lightbox-image'),
        nextBtn: document.querySelector('.lightbox-next'),
        prevBtn: document.querySelector('.lightbox-prev'),
        closeBtn: document.querySelector('.lightbox-close'),
        overlay: document.querySelector('.overlay')


    },

    CART: {
        cartBtn: document.querySelector('#cart-btn'),
        cartDropdown: document.querySelector('.cart-dropdown'),
        cartEmpty: document.querySelector('.cart-empty'),
        cartFilled: document.querySelector('.cart-filled'),
        cartMultiply: document.querySelector('.cart-item-multiply'),
        cartCount: document.querySelector('.cart-item-count'),
        cartPrice: document.querySelector('.cart-item-price-single'),
        cartTotal: document.querySelector('.cart-item-total'),
        cartDeleteBtn: document.querySelector('.cart-item-delete'),
        cartBadge: document.querySelector('.cart-badge'),
    },

    BUTTONS: {
        addToCartBtn: document.querySelector('#add-to-cart'),
        decreaseQuantity: document.querySelector('#decrease-quantity'),
        productQuantity: document.querySelector('#product-quantity'),
        increaseQuantity: document.querySelector('#increase-quantity')
    }
};