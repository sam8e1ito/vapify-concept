const heroTitle = document.getElementById("h1");
const menuButton = document.getElementById("burger-menu");
const menu = document.querySelector("header nav");
const subscribeForm = document.getElementById("subscribe-form");

const smoothScrollTo = (selector) => {
    const section = document.querySelector(selector);
    if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
};

const setupHeroTyping = () => {
    if (!heroTitle) return;

    const text = "Vape Your Way";
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
        heroTitle.textContent = text;
        return;
    }

    let letterIndex = 0;
    const typeNextLetter = () => {
        if (letterIndex >= text.length) return;
        heroTitle.textContent += text[letterIndex];
        letterIndex += 1;
        window.setTimeout(typeNextLetter, 95);
    };

    typeNextLetter();
};

const setupMenu = () => {
    if (!menuButton || !menu) return;

    const desktopBreakpoint = window.matchMedia("(min-width: 768px)");

    const setMenuState = (isOpen) => {
        menu.classList.toggle("active", isOpen);
        menuButton.classList.toggle("active", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menu.setAttribute("aria-hidden", String(!isOpen));
    };

    const closeMenu = () => setMenuState(false);

    const syncMenuForViewport = () => {
        if (desktopBreakpoint.matches) {
            menu.classList.remove("active");
            menuButton.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menu.setAttribute("aria-hidden", "false");
            return;
        }

        const isOpen = menu.classList.contains("active");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menu.setAttribute("aria-hidden", String(!isOpen));
    };

    menuButton.addEventListener("click", () => {
        const isOpen = menu.classList.contains("active");
        setMenuState(!isOpen);
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
        if (
            desktopBreakpoint.matches ||
            !menu.classList.contains("active") ||
            !(event.target instanceof Node)
        ) {
            return;
        }

        if (!menu.contains(event.target) && !menuButton.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", syncMenuForViewport);
    syncMenuForViewport();
};

const setupCtas = () => {
    const ctaButtons = [
        { id: "browse-products-btn", target: "#products" },
        { id: "shop-now-btn", target: "#subscribe" },
        { id: "products-view-all-btn", target: "#products" },
    ];

    ctaButtons.forEach(({ id, target }) => {
        const button = document.getElementById(id);
        if (!button) return;
        button.addEventListener("click", () => smoothScrollTo(target));
    });
};

const setupSubscribeForm = () => {
    if (!subscribeForm) return;

    const emailInput = subscribeForm.querySelector("input[type='email']");
    if (!emailInput) return;

    const statusMessage = document.createElement("p");
    statusMessage.setAttribute("aria-live", "polite");
    statusMessage.className = "form-status";
    subscribeForm.insertAdjacentElement("afterend", statusMessage);

    subscribeForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!emailInput.value.trim()) {
            statusMessage.textContent = "Please enter your email address.";
            emailInput.focus();
            return;
        }

        if (!emailInput.checkValidity()) {
            statusMessage.textContent = "Please enter a valid email address.";
            emailInput.focus();
            return;
        }

        statusMessage.textContent = "Thanks! Demo only: no data was submitted.";
        emailInput.value = "";
    });
};

setupHeroTyping();
setupMenu();
setupCtas();
setupSubscribeForm();
