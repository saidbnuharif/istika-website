
/* =========================================================
   HOME — CUSTOMER REVIEW SLIDER
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const slider = document.querySelector(".home-reviews-slider");
    const track = document.querySelector(".home-reviews-track");
    const cards = track
        ? Array.from(track.querySelectorAll(".home-review-card"))
        : [];

    const prev = document.querySelector(".home-review-prev");
    const next = document.querySelector(".home-review-next");
    const dotsWrap = document.querySelector(".home-reviews-dots");

    if (!slider || !track || !cards.length) return;

    let index = 0;
    let timer = null;


    function visibleCards() {
        if (window.innerWidth <= 650) return 1;
        if (window.innerWidth <= 1000) return 2;
        return 3;
    }


    function maxIndex() {
        return Math.max(0, cards.length - visibleCards());
    }


    function gap() {
        return parseFloat(getComputedStyle(track).gap) || 0;
    }


    function buildDots() {

        if (!dotsWrap) return;

        dotsWrap.innerHTML = "";

        for (let i = 0; i <= maxIndex(); i++) {

            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "home-review-dot";
            dot.setAttribute("aria-label", `Show review ${i + 1}`);

            dot.addEventListener("click", () => {
                goTo(i);
                restart();
            });

            dotsWrap.appendChild(dot);
        }

        updateDots();
    }


    function updateDots() {

        if (!dotsWrap) return;

        dotsWrap
            .querySelectorAll(".home-review-dot")
            .forEach((dot, i) => {
                dot.classList.toggle("active", i === index);
            });
    }


    function goTo(target) {

        const max = maxIndex();

        index = Math.max(0, Math.min(target, max));

        const width = cards[0].getBoundingClientRect().width;
        const distance = index * (width + gap());

        track.style.transform =
            `translate3d(-${distance}px, 0, 0)`;

        updateDots();
    }


    function nextSlide() {
        goTo(index >= maxIndex() ? 0 : index + 1);
    }


    function previousSlide() {
        goTo(index <= 0 ? maxIndex() : index - 1);
    }


    function stop() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }


    function start() {
        stop();

        if (cards.length <= visibleCards()) return;

        timer = setInterval(nextSlide, 5000);
    }


    function restart() {
        start();
    }


    if (next) {
        next.addEventListener("click", () => {
            nextSlide();
            restart();
        });
    }


    if (prev) {
        prev.addEventListener("click", () => {
            previousSlide();
            restart();
        });
    }


    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);


    let touchStartX = 0;

    slider.addEventListener("touchstart", event => {
        touchStartX = event.changedTouches[0].screenX;
        stop();
    }, { passive: true });


    slider.addEventListener("touchend", event => {

        const touchEndX = event.changedTouches[0].screenX;
        const distance = touchStartX - touchEndX;

        if (Math.abs(distance) > 50) {
            distance > 0 ? nextSlide() : previousSlide();
        }

        start();

    }, { passive: true });


    window.addEventListener("resize", () => {

        const max = maxIndex();

        if (index > max) {
            index = max;
        }

        buildDots();
        goTo(index);

    });


    buildDots();
    goTo(0);
    start();

});
