document.addEventListener("DOMContentLoaded", function(){
    /* =====================================
       HERO CAROUSEL
    ===================================== */

    const carousel =
        document.getElementById("carousel");


    const slides =
        document.querySelectorAll(
            "#carousel .slide"
        );


    const dots =
        document.querySelectorAll(
            "#carousel .dot"
        );


    const nextBtn =
        document.getElementById("nextSlide");


    const prevBtn =
        document.getElementById("prevSlide");


    let currentSlide = 0;

    let carouselTimer = null;



    function showSlide(index) {

        if (slides.length === 0) {
            return;
        }


        if (index >= slides.length) {
            index = 0;
        }


        if (index < 0) {
            index = slides.length - 1;
        }


        slides.forEach(
            function (slide, slideIndex) {

                slide.classList.toggle(
                    "active",
                    slideIndex === index
                );

            }
        );


        dots.forEach(
            function (dot, dotIndex) {

                dot.classList.toggle(
                    "active",
                    dotIndex === index
                );

            }
        );


        currentSlide = index;
    }



    function nextSlide() {

        showSlide(
            currentSlide + 1
        );
    }



    function previousSlide() {

        showSlide(
            currentSlide - 1
        );
    }



    function startCarousel() {

        if (slides.length <= 1) {
            return;
        }


        if (carouselTimer) {

            clearInterval(
                carouselTimer
            );

        }


        carouselTimer =
            setInterval(
                function () {

                    nextSlide();

                },
                4000
            );
    }



    function restartCarousel() {

        startCarousel();
    }



    /* =====================================
       CAROUSEL BUTTONS
    ===================================== */

    if (nextBtn) {

        nextBtn.addEventListener(
            "click",
            function () {

                nextSlide();

                restartCarousel();

            }
        );
    }


    if (prevBtn) {

        prevBtn.addEventListener(
            "click",
            function () {

                previousSlide();

                restartCarousel();

            }
        );
    }



    /* =====================================
       CAROUSEL DOTS
    ===================================== */

    dots.forEach(
        function (dot, index) {

            dot.addEventListener(
                "click",
                function () {

                    showSlide(index);

                    restartCarousel();

                }
            );

        }
    );



    /* =====================================
       MOBILE SWIPE
    ===================================== */

    if (carousel) {

        let touchStartX = 0;

        let touchEndX = 0;


        carousel.addEventListener(
            "touchstart",
            function (event) {

                touchStartX =
                    event.changedTouches[0].clientX;

            },
            {
                passive: true
            }
        );


        carousel.addEventListener(
            "touchend",
            function (event) {

                touchEndX =
                    event.changedTouches[0].clientX;


                const difference =
                    touchStartX - touchEndX;


                if (
                    Math.abs(difference) < 45
                ) {
                    return;
                }


                if (difference > 0) {

                    nextSlide();

                } else {

                    previousSlide();

                }


                restartCarousel();

            },
            {
                passive: true
            }
        );

    }



    /* =====================================
       START CAROUSEL
    ===================================== */

    if (slides.length > 0) {

        showSlide(0);

        startCarousel();

    }



    /* =====================================
       PAUSE CAROUSEL WHEN TAB IS HIDDEN
    ===================================== */

    document.addEventListener(
        "visibilitychange",
        function () {

            if (document.hidden) {

                if (carouselTimer) {

                    clearInterval(
                        carouselTimer
                    );

                }

            } else {

                startCarousel();

            }

        }
    );



    /* =====================================
   FAQ — DESKTOP PANEL + MOBILE ACCORDION
===================================== */

    const faqItems = document.querySelectorAll(".faq-item");

    const faqDisplay = document.querySelector(".faq-display");
    const faqDisplayNumber = document.querySelector(".faq-display-number");
    const faqDisplayQuestion = document.querySelector(".faq-display-question");
    const faqDisplayAnswer = document.querySelector(".faq-display-answer");


    faqItems.forEach(function (item) {

        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");
        const plus = item.querySelector(".plus");

        if (!question || !answer) {
            return;
        }


        question.addEventListener("click", function () {

            /* =================================
               DESKTOP — LEFT ANSWER PANEL
            ================================= */

            if (window.innerWidth > 900) {

                const questionText =
                    question.querySelector("span:first-child").textContent.trim();

                const answerHTML =
                    answer.innerHTML;

                const number =
                    item.dataset.faqNumber || "";


                /* Remove active state from all */

                faqItems.forEach(function (otherItem) {

                    otherItem.classList.remove("active");

                    const otherPlus =
                        otherItem.querySelector(".plus");

                    if (otherPlus) {
                        otherPlus.textContent = "+";
                    }

                });


                /* Activate clicked question */

                item.classList.add("active");

                if (plus) {
                    plus.textContent = "→";
                }


                /* Animate old panel out */

                if (faqDisplay) {
                    faqDisplay.classList.add("changing");
                }


                setTimeout(function () {

                    if (faqDisplayNumber) {
                        faqDisplayNumber.textContent = number;
                    }

                    if (faqDisplayQuestion) {
                        faqDisplayQuestion.textContent = questionText;
                    }

                    if (faqDisplayAnswer) {
                        faqDisplayAnswer.innerHTML = answerHTML;
                    }


                    /* Animate new answer in */

                    if (faqDisplay) {
                        faqDisplay.classList.remove("changing");
                    }

                }, 220);

            }


            /* =================================
               MOBILE — NORMAL ACCORDION
            ================================= */

            else {

                const alreadyOpen =
                    item.classList.contains("active");


                faqItems.forEach(function (otherItem) {

                    otherItem.classList.remove("active");

                    const otherAnswer =
                        otherItem.querySelector(".faq-answer");

                    const otherPlus =
                        otherItem.querySelector(".plus");


                    if (otherAnswer) {
                        otherAnswer.style.maxHeight = null;
                    }

                    if (otherPlus) {
                        otherPlus.textContent = "+";
                    }

                });


                if (!alreadyOpen) {

                    item.classList.add("active");

                    answer.style.maxHeight =
                        answer.scrollHeight + "px";

                    if (plus) {
                        plus.textContent = "−";
                    }

                }

            }

        });

    });


    /* =====================================
       WHY ISTIKA
       SIGNATURE CARD REVEAL
    ===================================== */

    const whySection =
        document.querySelector(
            ".why-signature"
        );


    const whyCards =
        document.querySelectorAll(
            ".why-signature-card"
        );


    /*
       Reveal cards when they enter
       the viewport.
    */

    if (whyCards.length > 0) {

        if (
            "IntersectionObserver" in window
        ) {

            const whyRevealObserver =
                new IntersectionObserver(
                    function (entries, observer) {

                        entries.forEach(
                            function (entry) {

                                if (
                                    entry.isIntersecting
                                ) {

                                    entry.target.classList.add(
                                        "why-visible"
                                    );

                                    observer.unobserve(
                                        entry.target
                                    );

                                }

                            }
                        );

                    },
                    {
                        threshold: 0.15,
                        rootMargin:
                            "0px 0px -40px 0px"
                    }
                );


            whyCards.forEach(
                function (card) {

                    whyRevealObserver.observe(
                        card
                    );

                }
            );

        } else {

            /*
               Fallback for older browsers
            */

            whyCards.forEach(
                function (card) {

                    card.classList.add(
                        "why-visible"
                    );

                }
            );

        }

    }



    /* =====================================
       WHY ISTIKA
       MOBILE ACTIVE CARD
    ===================================== */

    let mobileWhyObserver = null;


    function setupMobileWhyCards() {

        /*
           Disconnect previous observer
           when resizing.
        */

        if (mobileWhyObserver) {

            mobileWhyObserver.disconnect();

            mobileWhyObserver = null;

        }


        /*
           Remove mobile animation when
           screen becomes desktop.
        */

        if (window.innerWidth > 700) {

            whyCards.forEach(
                function (card) {

                    card.classList.remove(
                        "mobile-active"
                    );

                }
            );

            return;
        }


        if (
            whyCards.length === 0 ||
            !("IntersectionObserver" in window)
        ) {
            return;
        }


        /*
           Automatically highlight the card
           currently passing through the
           centre of the mobile screen.
        */

        mobileWhyObserver =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                whyCards.forEach(
                                    function (card) {

                                        card.classList.remove(
                                            "mobile-active"
                                        );

                                    }
                                );


                                entry.target.classList.add(
                                    "mobile-active"
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.55
                }
            );


        whyCards.forEach(
            function (card) {

                mobileWhyObserver.observe(
                    card
                );

            }
        );

    }


    setupMobileWhyCards();



    /* =====================================
       WHY ISTIKA
       DESKTOP MOUSE INTERACTION
    ===================================== */

    whyCards.forEach(
        function (card) {

            card.addEventListener(
                "mouseenter",
                function () {

                    if (
                        window.innerWidth <= 700
                    ) {
                        return;
                    }


                    whyCards.forEach(
                        function (otherCard) {

                            if (
                                otherCard !== card
                            ) {

                                otherCard.classList.add(
                                    "why-dimmed"
                                );

                            }

                        }
                    );

                }
            );


            card.addEventListener(
                "mouseleave",
                function () {

                    whyCards.forEach(
                        function (otherCard) {

                            otherCard.classList.remove(
                                "why-dimmed"
                            );

                        }
                    );

                }
            );

        }
    );



    /* =====================================
       WHY ISTIKA
       BACKGROUND WORD PARALLAX
    ===================================== */

    const whyMarquee =
        document.querySelector(
            ".why-marquee"
        );


    let ticking = false;


    function updateWhyParallax() {

        if (
            !whySection ||
            !whyMarquee
        ) {

            ticking = false;

            return;
        }


        /*
           Disable extra parallax movement
           on smaller devices for smoother
           mobile performance.
        */

        if (window.innerWidth <= 700) {

            whyMarquee.style.transform = "";

            ticking = false;

            return;
        }


        const rect =
            whySection.getBoundingClientRect();


        /*
           Only calculate while the section
           is near the viewport.
        */

        if (
            rect.bottom >= 0 &&
            rect.top <= window.innerHeight
        ) {

            const sectionProgress =
                (
                    window.innerHeight -
                    rect.top
                ) /
                (
                    window.innerHeight +
                    rect.height
                );


            const movement =
                (
                    sectionProgress -
                    0.5
                ) * 70;


            whyMarquee.style.transform =
                "translate3d(" +
                movement +
                "px, 0, 0)";

        }


        ticking = false;
    }



    function requestWhyParallax() {

        if (!ticking) {

            window.requestAnimationFrame(
                updateWhyParallax
            );

            ticking = true;

        }

    }


    if (
        whySection &&
        whyMarquee
    ) {

        window.addEventListener(
            "scroll",
            requestWhyParallax,
            {
                passive: true
            }
        );

    }



    /* =====================================
       WINDOW RESIZE
    ===================================== */

    let resizeTimer = null;


    window.addEventListener(
        "resize",
        function () {

            clearTimeout(
                resizeTimer
            );


            resizeTimer =
                setTimeout(
                    function () {

                        setupMobileWhyCards();

                        updateWhyParallax();

                    },
                    150
                );

        }
    );



    /* =====================================
       SMOOTH INTERNAL LINKS
    ===================================== */

    const internalLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    internalLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function (event) {

                    const href =
                        link.getAttribute(
                            "href"
                        );


                    if (
                        !href ||
                        href === "#"
                    ) {
                        return;
                    }


                    const target =
                        document.querySelector(
                            href
                        );


                    if (!target) {
                        return;
                    }


                    event.preventDefault();


                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }
            );

        }
    );



    /* =====================================
       REDUCED MOTION
    ===================================== */

    const prefersReducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );


    if (prefersReducedMotion.matches) {

        whyCards.forEach(
            function (card) {

                card.classList.add(
                    "why-visible"
                );

                card.classList.remove(
                    "mobile-active"
                );

            }
        );

    }

    /* =========================================================
   ISTIKA — PARTNERS SECTION
   SCROLL REVEAL + NUMBER COUNTERS
========================================================= */

const partnerRevealItems =
    document.querySelectorAll(".partners-reveal");

const partnerCounters =
    document.querySelectorAll(".count-number");


/* =========================
   REVEAL ELEMENTS
========================= */

if (partnerRevealItems.length > 0) {

    if ("IntersectionObserver" in window) {

        const partnerRevealObserver =
            new IntersectionObserver(
                function (entries, observer) {

                    entries.forEach(function (entry) {

                        if (!entry.isIntersecting) {
                            return;
                        }

                        const element =
                            entry.target;

                        const delay =
                            element.classList.contains("partner-card")
                                ? Array.from(
                                    document.querySelectorAll(".partner-card")
                                  ).indexOf(element) * 80
                                : 0;


                        setTimeout(function () {

                            element.classList.add(
                                "partner-visible"
                            );

                        }, delay);


                        observer.unobserve(element);

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -30px 0px"
                }
            );


        partnerRevealItems.forEach(function (item) {

            partnerRevealObserver.observe(item);

        });

    }

    else {

        partnerRevealItems.forEach(function (item) {

            item.classList.add(
                "partner-visible"
            );

        });

    }

}


/* =========================
   ANIMATED COUNTERS
========================= */

function animatePartnerCounter(element) {

    if (element.dataset.counted === "true") {
        return;
    }


    element.dataset.counted = "true";


    const target =
        Number(element.dataset.target);

    const suffix =
        element.dataset.suffix || "";

    const duration = 1400;

    const startTime =
        performance.now();


    function updateCounter(currentTime) {

        const elapsed =
            currentTime - startTime;

        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        /* Smooth ease-out */

        const eased =
            1 - Math.pow(
                1 - progress,
                3
            );


        const currentValue =
            Math.round(
                target * eased
            );


        element.textContent =
            currentValue + suffix;


        if (progress < 1) {

            requestAnimationFrame(
                updateCounter
            );

        }

        else {

            element.textContent =
                target + suffix;

        }

    }


    requestAnimationFrame(
        updateCounter
    );

}


if (
    partnerCounters.length > 0 &&
    "IntersectionObserver" in window
) {

    const counterObserver =
        new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(
                    function (entry) {

                        if (entry.isIntersecting) {

                            animatePartnerCounter(
                                entry.target
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.5
            }
        );


    partnerCounters.forEach(
        function (counter) {

            counterObserver.observe(
                counter
            );

        }
    );

}


});
