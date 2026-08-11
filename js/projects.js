document.addEventListener("DOMContentLoaded", function(){
    /* =========================================================
       PROJECTS HERO — 3D MOUSE PARALLAX
    ========================================================= */

    const projectsHero = document.querySelector(".projects-hero");
    const floatingScene = document.querySelector(".project-floating-scene");

    if (projectsHero && floatingScene) {

        const blocks = floatingScene.querySelectorAll(".floating-block");
        const particles = floatingScene.querySelectorAll(".earth-particle");

        projectsHero.addEventListener("mousemove", (event) => {

            const rect = projectsHero.getBoundingClientRect();

            const mouseX =
                (event.clientX - rect.left) / rect.width - 0.5;

            const mouseY =
                (event.clientY - rect.top) / rect.height - 0.5;


            /* DIFFERENT DEPTH FOR EACH BLOCK */

            blocks.forEach((block, index) => {

                const depth = (index + 1) * 7;

                block.style.translate =
                    `${mouseX * depth}px ${mouseY * depth}px`;

            });


            /* PARTICLES MOVE SLIGHTLY OPPOSITE */

            particles.forEach((particle, index) => {

                const depth = ((index % 3) + 1) * 3;

                particle.style.translate =
                    `${mouseX * -depth}px ${mouseY * -depth}px`;

            });

        });


        /* RETURN TO ORIGINAL POSITION */

        projectsHero.addEventListener("mouseleave", () => {

            blocks.forEach((block) => {

                block.style.translate = "0 0";

            });


            particles.forEach((particle) => {

                particle.style.translate = "0 0";

            });

        });

    }


});
