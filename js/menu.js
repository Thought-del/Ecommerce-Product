import { SELECTORS } from "./constantins.js";

function openMenu() {
    SELECTORS.MENU.mobileMenu.hidden = false;
    SELECTORS.MENU.overlay.hidden = false;
    SELECTORS.MENU.openBtn.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
    SELECTORS.MENU.mobileMenu.hidden = true;
    SELECTORS.MENU.overlay.hidden = true;
    SELECTORS.MENU.openBtn.setAttribute('aria-expanded', 'false');
}

export function menuEventListener() {
    SELECTORS.MENU.openBtn.addEventListener('click', openMenu);
    SELECTORS.MENU.closeBtn.addEventListener('click', closeMenu);

    document.addEventListener('click', (e) => {
        if (!SELECTORS.MENU.mobileMenu.contains(e.target) && !SELECTORS.MENU.openBtn.contains(e.target)) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });
}