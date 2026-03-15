import { SELECTORS } from './constantins.js';

function toggleThumbnails() {
    SELECTORS.GALLERY.thumbnailsImage.forEach(thumbnail => {
        thumbnail.addEventListener('click', function(e) {
            SELECTORS.GALLERY.thumbnailsImage.forEach(thumb => {
                thumb.classList.remove('active');
            });

            const clickedThumbnail = e.currentTarget;
            clickedThumbnail.classList.add('active');

            const thumbnailImg = clickedThumbnail.querySelector('img');
            if (thumbnailImg) {
                SELECTORS.GALLERY.productImage.src = thumbnailImg.src.replace('-thumbnail', '');
                SELECTORS.LIGHTBOX.lightboxImage.src = thumbnailImg.src.replace('-thumbnail', '');
            }
        });
    });
}

export function nextImage() {
    const currentImageSrc = SELECTORS.GALLERY.productImage.src;
    const totalImages = SELECTORS.GALLERY.thumbnailsImage.length / 2;
    const currentIndex = parseInt(currentImageSrc.match(/image-product-(\d)/)[1]);
    const nextIndex = currentIndex === totalImages ? 1 : currentIndex + 1;
    SELECTORS.GALLERY.productImage.src = `images/image-product-${nextIndex}.jpg`;
    
    SELECTORS.GALLERY.thumbnailsImage.forEach(thumbnail => {
        thumbnail.classList.remove('active');
        const thumbnailImg = thumbnail.querySelector('img');
        if (thumbnailImg && thumbnailImg.src.includes(`image-product-${nextIndex}-thumbnail`)) {
            thumbnail.classList.add('active');
        }
    });
}

export function prevImage() {
    const currentImageSrc = SELECTORS.GALLERY.productImage.src;
    const totalImages = SELECTORS.GALLERY.thumbnailsImage.length / 2;
    const currentIndex = parseInt(currentImageSrc.match(/image-product-(\d)/)[1]);
    const prevIndex = currentIndex === 1 ? totalImages : currentIndex - 1;
    SELECTORS.GALLERY.productImage.src = `images/image-product-${prevIndex}.jpg`;

    SELECTORS.GALLERY.thumbnailsImage.forEach(thumbnail => {
        thumbnail.classList.remove('active');
        const thumbnailImg = thumbnail.querySelector('img');
        if (thumbnailImg && thumbnailImg.src.includes(`image-product-${prevIndex}-thumbnail`)) {
            thumbnail.classList.add('active');
        }
    });
}

export function galleryEventListener() {
    toggleThumbnails();
    SELECTORS.GALLERY.nextBtn.addEventListener('click', nextImage);
    SELECTORS.GALLERY.prevBtn.addEventListener('click', prevImage);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
            nextImage();
        } else if (event.key === 'ArrowLeft') {
            prevImage();
        }
    });
}