/* =========================================================
   Mandato App Website — Client-Side Interactions
   ========================================================= */

(function () {
    "use strict";

    var ObjCurrentShotIndex = 0;
    var ObjShotCards = [];

    /**
     * Initializes the Light/Dark theme state from localStorage and binds toggle click events.
     * @returns {void}
     */
    function InitThemeToggle() {
        var ObjHtmlElement = document.documentElement;
        var ObjThemeToggleBtn = document.getElementById("themeToggle");
        var ObjSavedTheme = localStorage.getItem("mandato_theme");

        if (ObjSavedTheme === "light" || ObjSavedTheme === "dark") {
            ObjHtmlElement.setAttribute("data-theme", ObjSavedTheme);
        }

        if (ObjThemeToggleBtn) {
            ObjThemeToggleBtn.addEventListener("click", function () {
                var ObjCurrentTheme = ObjHtmlElement.getAttribute("data-theme");
                var ObjNextTheme = ObjCurrentTheme === "dark" ? "light" : "dark";
                ObjHtmlElement.setAttribute("data-theme", ObjNextTheme);
                localStorage.setItem("mandato_theme", ObjNextTheme);
            });
        }
    }

    /**
     * Initializes the mobile navigation menu toggle and closes the menu when a link is clicked.
     * @returns {void}
     */
    function InitMobileMenu() {
        var ObjMenuToggleBtn = document.getElementById("menuToggle");
        var ObjNavLinks = document.getElementById("navLinks");

        if (!ObjMenuToggleBtn || !ObjNavLinks) {
            return;
        }

        ObjMenuToggleBtn.addEventListener("click", function () {
            var ObjIsOpen = ObjNavLinks.classList.toggle("open");
            ObjMenuToggleBtn.setAttribute("aria-expanded", ObjIsOpen ? "true" : "false");
        });

        var ObjLinkItems = ObjNavLinks.querySelectorAll("a");
        for (var ObjIdx = 0; ObjIdx < ObjLinkItems.length; ObjIdx++) {
            ObjLinkItems[ObjIdx].addEventListener("click", function () {
                ObjNavLinks.classList.remove("open");
                ObjMenuToggleBtn.setAttribute("aria-expanded", "false");
            });
        }
    }

    /**
     * Adds a subtle elevation shadow to the sticky navigation bar when the page is scrolled.
     * @returns {void}
     */
    function InitNavbarScroll() {
        var ObjNavbar = document.getElementById("navbar");
        if (!ObjNavbar) {
            return;
        }

        window.addEventListener("scroll", function () {
            if (window.scrollY > 18) {
                ObjNavbar.classList.add("scrolled");
            } else {
                ObjNavbar.classList.remove("scrolled");
            }
        }, { passive: true });
    }

    /**
     * Updates the lightbox image, title, and caption for the given screenshot index.
     * @param {number} ObjIndex - Zero-based index into ObjShotCards.
     * @returns {void}
     */
    function RenderLightboxSlide(ObjIndex) {
        var ObjLightboxImg = document.getElementById("lightboxImage");
        var ObjLightboxTitle = document.getElementById("lightboxTitle");
        var ObjLightboxCaption = document.getElementById("lightboxCaption");

        if (ObjShotCards.length === 0) {
            return;
        }

        if (ObjIndex < 0) {
            ObjIndex = ObjShotCards.length - 1;
        } else if (ObjIndex >= ObjShotCards.length) {
            ObjIndex = 0;
        }

        ObjCurrentShotIndex = ObjIndex;

        var ObjSelectedCard = ObjShotCards[ObjCurrentShotIndex];
        var ObjCardImg = ObjSelectedCard.querySelector("img");

        if (ObjLightboxImg && ObjCardImg) {
            ObjLightboxImg.src = ObjCardImg.getAttribute("src");
            ObjLightboxImg.alt = ObjCardImg.getAttribute("alt");
        }
        if (ObjLightboxTitle) {
            ObjLightboxTitle.textContent = ObjSelectedCard.getAttribute("data-title") || "";
        }
        if (ObjLightboxCaption) {
            ObjLightboxCaption.textContent = ObjSelectedCard.getAttribute("data-caption") || "";
        }
    }

    /**
     * Opens the screenshot lightbox modal at the specified screenshot index.
     * @param {number} ObjIndex - Zero-based index of the clicked screenshot card.
     * @returns {void}
     */
    function OpenLightbox(ObjIndex) {
        var ObjLightbox = document.getElementById("lightbox");
        if (!ObjLightbox) {
            return;
        }

        RenderLightboxSlide(ObjIndex);
        ObjLightbox.classList.add("active");
        ObjLightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    /**
     * Closes the screenshot lightbox modal and restores page scrolling.
     * @returns {void}
     */
    function CloseLightbox() {
        var ObjLightbox = document.getElementById("lightbox");
        if (!ObjLightbox) {
            return;
        }

        ObjLightbox.classList.remove("active");
        ObjLightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    /**
     * Initializes the interactive screenshot gallery lightbox and keyboard controls.
     * @returns {void}
     */
    function InitGalleryLightbox() {
        var ObjLightbox = document.getElementById("lightbox");
        var ObjCloseBtn = document.getElementById("lightboxClose");
        var ObjPrevBtn = document.getElementById("lightboxPrev");
        var ObjNextBtn = document.getElementById("lightboxNext");
        var ObjNodeList = document.querySelectorAll(".shot-card");

        ObjShotCards = Array.prototype.slice.call(ObjNodeList);

        for (var ObjIdx = 0; ObjIdx < ObjShotCards.length; ObjIdx++) {
            (function (ObjCardIndex) {
                ObjShotCards[ObjCardIndex].addEventListener("click", function () {
                    OpenLightbox(ObjCardIndex);
                });
            })(ObjIdx);
        }

        if (ObjCloseBtn) {
            ObjCloseBtn.addEventListener("click", CloseLightbox);
        }
        if (ObjPrevBtn) {
            ObjPrevBtn.addEventListener("click", function () {
                RenderLightboxSlide(ObjCurrentShotIndex - 1);
            });
        }
        if (ObjNextBtn) {
            ObjNextBtn.addEventListener("click", function () {
                RenderLightboxSlide(ObjCurrentShotIndex + 1);
            });
        }
        if (ObjLightbox) {
            ObjLightbox.addEventListener("click", function (ObjEvent) {
                if (ObjEvent.target === ObjLightbox) {
                    CloseLightbox();
                }
            });
        }

        document.addEventListener("keydown", function (ObjEvent) {
            if (!ObjLightbox || !ObjLightbox.classList.contains("active")) {
                return;
            }
            if (ObjEvent.key === "Escape") {
                CloseLightbox();
            } else if (ObjEvent.key === "ArrowLeft") {
                RenderLightboxSlide(ObjCurrentShotIndex - 1);
            } else if (ObjEvent.key === "ArrowRight") {
                RenderLightboxSlide(ObjCurrentShotIndex + 1);
            }
        });
    }

    /**
     * Initializes the FAQ accordion so clicking a question smoothly expands or collapses its answer.
     * @returns {void}
     */
    function InitFaqAccordion() {
        var ObjFaqItems = document.querySelectorAll(".faq-item");

        for (var ObjIdx = 0; ObjIdx < ObjFaqItems.length; ObjIdx++) {
            (function (ObjItem) {
                var ObjQuestionBtn = ObjItem.querySelector(".faq-question");
                var ObjAnswerBox = ObjItem.querySelector(".faq-answer");

                if (!ObjQuestionBtn || !ObjAnswerBox) {
                    return;
                }

                ObjQuestionBtn.addEventListener("click", function () {
                    var ObjWasOpen = ObjItem.classList.contains("open");

                    for (var ObjResetIdx = 0; ObjResetIdx < ObjFaqItems.length; ObjResetIdx++) {
                        ObjFaqItems[ObjResetIdx].classList.remove("open");
                        var ObjResetBtn = ObjFaqItems[ObjResetIdx].querySelector(".faq-question");
                        var ObjResetAns = ObjFaqItems[ObjResetIdx].querySelector(".faq-answer");
                        if (ObjResetBtn) {
                            ObjResetBtn.setAttribute("aria-expanded", "false");
                        }
                        if (ObjResetAns) {
                            ObjResetAns.style.maxHeight = null;
                        }
                    }

                    if (!ObjWasOpen) {
                        ObjItem.classList.add("open");
                        ObjQuestionBtn.setAttribute("aria-expanded", "true");
                        ObjAnswerBox.style.maxHeight = ObjAnswerBox.scrollHeight + "px";
                    }
                });
            })(ObjFaqItems[ObjIdx]);
        }
    }

    /**
     * Initializes scroll-triggered reveal animations using IntersectionObserver.
     * @returns {void}
     */
    function InitScrollReveal() {
        var ObjRevealItems = document.querySelectorAll(".reveal");

        if (!("IntersectionObserver" in window)) {
            for (var ObjFallbackIdx = 0; ObjFallbackIdx < ObjRevealItems.length; ObjFallbackIdx++) {
                ObjRevealItems[ObjFallbackIdx].classList.add("visible");
            }
            return;
        }

        var ObjObserver = new IntersectionObserver(function (ObjEntries) {
            for (var ObjIdx = 0; ObjIdx < ObjEntries.length; ObjIdx++) {
                if (ObjEntries[ObjIdx].isIntersecting) {
                    ObjEntries[ObjIdx].target.classList.add("visible");
                    ObjObserver.unobserve(ObjEntries[ObjIdx].target);
                }
            }
        }, { threshold: 0.12 });

        for (var ObjItemIdx = 0; ObjItemIdx < ObjRevealItems.length; ObjItemIdx++) {
            ObjObserver.observe(ObjRevealItems[ObjItemIdx]);
        }
    }

    /**
     * Sets the current year in the footer copyright notice.
     * @returns {void}
     */
    function InitCurrentYear() {
        var ObjYearSpan = document.getElementById("currentYear");
        if (ObjYearSpan) {
            ObjYearSpan.textContent = String(new Date().getFullYear());
        }
    }

    /**
     * Bootstraps all interactive UI components once the DOM is ready.
     * @returns {void}
     */
    function InitApp() {
        InitThemeToggle();
        InitMobileMenu();
        InitNavbarScroll();
        InitGalleryLightbox();
        InitFaqAccordion();
        InitScrollReveal();
        InitCurrentYear();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", InitApp);
    } else {
        InitApp();
    }
})();
