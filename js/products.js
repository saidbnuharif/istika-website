document.addEventListener("DOMContentLoaded", function(){
    /* =========================================================
   PRODUCT CARDS — 3D MOUSE TILT
========================================================= */

    const productCards = document.querySelectorAll(".catalogue-card");

    productCards.forEach((card) => {

        card.addEventListener("mousemove", (e) => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -2.5;
            const rotateY = ((x - centerX) / centerX) * 2.5;

            card.style.transform =
                `perspective(1200px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-6px)`;

        });


        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)";

        });

    });


    /* =========================================================
       TEST REPORT MODAL
    ========================================================= */

    const reportModal = document.getElementById("reportModal");
    const openReport = document.getElementById("openReport");
    const reportPreview = document.getElementById("reportPreview");
    const closeReport = document.getElementById("closeReport");


    function showReport() {

        if (!reportModal) return;

        reportModal.classList.add("active");
        reportModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    }


    function hideReport() {

        if (!reportModal) return;

        reportModal.classList.remove("active");
        reportModal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    if (openReport) {
        openReport.addEventListener("click", showReport);
    }


    if (reportPreview) {
        reportPreview.addEventListener("click", showReport);
    }


    if (closeReport) {
        closeReport.addEventListener("click", hideReport);
    }


    if (reportModal) {

        reportModal.addEventListener("click", (event) => {

            if (event.target === reportModal) {
                hideReport();
            }

        });

    }


    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            hideReport();
        }

    });

/* =========================================================
   PRODUCT CATALOGUE — DETAIL MODAL
========================================================= */

const catalogueCards =
    document.querySelectorAll(".catalogue-card");

const productModal =
    document.getElementById("productModal");

const productModalClose =
    document.getElementById("productModalClose");

const productModalBackdrop =
    document.querySelector(".product-modal-backdrop");

const modalProductImage =
    document.getElementById("modalProductImage");

const modalProductIndex =
    document.getElementById("modalProductIndex");

const modalProductType =
    document.getElementById("modalProductType");

const modalProductSize =
    document.getElementById("modalProductSize");

const modalProductDescription =
    document.getElementById("modalProductDescription");

const modalSpecType =
    document.getElementById("modalSpecType");

const modalSpecSize =
    document.getElementById("modalSpecSize");


function openProductModal(card) {

    if (!productModal) {
        return;
    }


    const cardImage =
        card.querySelector(".catalogue-image img");

    const cardIndex =
        card.querySelector(".catalogue-index");

    const cardType =
        card.querySelector(".catalogue-type");

    const cardSize =
        card.querySelector(".catalogue-content h2");

    const cardDescription =
        card.querySelector(".catalogue-description");


    /* IMAGE */

    if (cardImage && modalProductImage) {

        modalProductImage.src =
            cardImage.getAttribute("src");

        modalProductImage.alt =
            cardImage.getAttribute("alt") || "";

    }


    /* PRODUCT NUMBER */

    if (cardIndex && modalProductIndex) {

        modalProductIndex.textContent =
            cardIndex.textContent.trim();

    }


    /* PRODUCT TYPE */

    if (cardType && modalProductType) {

        const type =
            cardType.textContent.trim();

        modalProductType.textContent =
            type;

        if (modalSpecType) {
            modalSpecType.textContent =
                type;
        }

    }


    /* PRODUCT SIZE */

    if (cardSize && modalProductSize) {

        const size =
            cardSize.textContent.trim();

        modalProductSize.textContent =
            size;

        if (modalSpecSize) {

            modalSpecSize.textContent =
                size + " inches";

        }

    }


    /* DESCRIPTION */

    if (
        cardDescription &&
        modalProductDescription
    ) {

        modalProductDescription.textContent =
            cardDescription.textContent.trim();

    }


    /* OPEN */

    productModal.classList.add("active");

    productModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow =
        "hidden";

}


function closeProductModal() {

    if (!productModal) {
        return;
    }


    productModal.classList.remove(
        "active"
    );

    productModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow =
        "";

}


/* CLICK PRODUCT CARD */

catalogueCards.forEach(function (card) {

    card.addEventListener(
        "click",
        function (event) {

            /*
               Keep existing links working.

               Clicking "Enquire about this block"
               still opens contact.html.
            */

            if (
                event.target.closest(
                    ".catalogue-link"
                )
            ) {
                return;
            }


            openProductModal(card);

        }
    );

});


/* CLOSE BUTTON */

if (productModalClose) {

    productModalClose.addEventListener(
        "click",
        closeProductModal
    );

}


/* CLICK DARK BACKGROUND */

if (productModalBackdrop) {

    productModalBackdrop.addEventListener(
        "click",
        closeProductModal
    );

}


/* ESC KEY */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            productModal &&
            productModal.classList.contains(
                "active"
            )
        ) {

            closeProductModal();

        }

    }
);

});
