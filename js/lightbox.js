import { SELECTORS } from './constantins.js';

function showLightbox() {
    SELECTORS.LIGHTBOX.overlay.hidden = false;
    SELECTORS.LIGHTBOX.lightbox.hidden = false;
    SELECTORS.LIGHTBOX.closeBtn.focus();
    SELECTORS.LIGHTBOX.lightboxImage.src = SELECTORS.GALLERY.productImage.src;;
}

function hideLightbox() {
    SELECTORS.LIGHTBOX.overlay.hidden = true;
    SELECTORS.LIGHTBOX.lightbox.hidden = true;
    SELECTORS.GALLERY.productImage.focus();
}

function nextLightboxImage() {
    const currentImageSrc = SELECTORS.LIGHTBOX.lightboxImage.src;
    const totalImages = SELECTORS.GALLERY.thumbnailsImage.length / 2;
    const currentIndex = parseInt(currentImageSrc.match(/image-product-(\d)/)[1]);
    const nextIndex = currentIndex === totalImages ? 1 : currentIndex + 1;
    SELECTORS.LIGHTBOX.lightboxImage.src = `images/image-product-${nextIndex}.jpg`;
    SELECTORS.GALLERY.productImage.src = `images/image-product-${nextIndex}.jpg`;

    SELECTORS.GALLERY.thumbnailsImage.forEach(thumbnail => {
            thumbnail.classList.remove('active');
            const thumbnailImg = thumbnail.querySelector('img');
            if (thumbnailImg && thumbnailImg.src.includes(`image-product-${nextIndex}-thumbnail`)) {
                thumbnail.classList.add('active');
            }
        });
}

function prevLightboxImage() {
    const currentImageSrc = SELECTORS.LIGHTBOX.lightboxImage.src;
    const totalImages = SELECTORS.GALLERY.thumbnailsImage.length / 2;
    const currentIndex = parseInt(currentImageSrc.match(/image-product-(\d)/)[1]);
    const prevIndex = currentIndex === 1 ? totalImages : currentIndex - 1;
    SELECTORS.LIGHTBOX.lightboxImage.src = `images/image-product-${prevIndex}.jpg`;
    SELECTORS.GALLERY.productImage.src = `images/image-product-${prevIndex}.jpg`;

    SELECTORS.GALLERY.thumbnailsImage.forEach(thumbnail => {
        thumbnail.classList.remove('active');
        const thumbnailImg = thumbnail.querySelector('img');
        if (thumbnailImg && thumbnailImg.src.includes(`image-product-${prevIndex}-thumbnail`)) {
            thumbnail.classList.add('active');
        }
    });
}

export function lightboxEventListener() {
    SELECTORS.GALLERY.productImage.addEventListener('click', showLightbox);
    SELECTORS.LIGHTBOX.nextBtn.addEventListener('click', nextLightboxImage);
    SELECTORS.LIGHTBOX.prevBtn.addEventListener('click', prevLightboxImage);
    SELECTORS.LIGHTBOX.closeBtn.addEventListener('click', hideLightbox);
    document.addEventListener('keydown', (event) => {
        if (!SELECTORS.LIGHTBOX.lightbox.hidden) {
            if (event.key === 'Escape') {
                hideLightbox();
            } else if (event.key === 'ArrowRight') {
                nextLightboxImage();
            } else if (event.key === 'ArrowLeft') {
                prevLightboxImage();
            }
        }
    });

    SELECTORS.LIGHTBOX.lightbox.addEventListener('click', (event) => {
        if (event.target === SELECTORS.LIGHTBOX.lightbox) {
            hideLightbox();
        }
    });
}