document.addEventListener("DOMContentLoaded", function () {

    /* =========================================================
       ISTIKA — CONTACT FORM TO WHATSAPP
    ========================================================= */

    const contactForm =
        document.getElementById("contactForm");


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                /* =================================================
                   WHATSAPP NUMBER
                ================================================= */

                const whatsappNumber =
                    "916363782548";


                /* =================================================
                   GET FORM VALUES
                ================================================= */

                const name =
                    document
                        .getElementById("contactName")
                        .value
                        .trim();

                const phone =
                    document
                        .getElementById("contactPhone")
                        .value
                        .trim();

                const email =
                    document
                        .getElementById("contactEmail")
                        .value
                        .trim();

                const projectType =
                    document
                        .getElementById("projectType")
                        .value;

                const message =
                    document
                        .getElementById("contactMessage")
                        .value
                        .trim();


                /* =================================================
                   CREATE WHATSAPP MESSAGE
                ================================================= */

                const whatsappMessage =
`Hello ISTIKA,

I would like to enquire about your Eco Blocks.

Name: ${name}
Phone: ${phone}
Email: ${email || "Not provided"}
Interested in: ${projectType || "General enquiry"}

Project Details:
${message || "No additional details provided"}

Please contact me regarding my requirement.

Thank you.`;


                /* =================================================
                   ENCODE MESSAGE
                ================================================= */

                const encodedMessage =
                    encodeURIComponent(
                        whatsappMessage
                    );


                /* =================================================
                   CREATE WHATSAPP URL
                ================================================= */

                const whatsappURL =
                    `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;


                /* =================================================
                   OPEN WHATSAPP
                ================================================= */

                window.open(
                    whatsappURL,
                    "_blank",
                    "noopener,noreferrer"
                );

            }
        );

    }

});