document.addEventListener("DOMContentLoaded", function () {

  const estimateForm =
    document.getElementById("estimateForm");

  const whatsappButton =
    document.getElementById("sendEstimateWhatsapp");

  const emailButton =
    document.getElementById("sendEstimateEmail");

  const estimateError =
    document.getElementById("estimateError");


  /* =========================================================
     GET FORM DATA
  ========================================================== */

  function getEstimateData() {

    const selectedProduct =
      document.querySelector(
        'input[name="estimateProduct"]:checked'
      );

    return {

      projectType:
        document.getElementById("projectType").value,

      projectLocation:
        document
          .getElementById("projectLocation")
          .value
          .trim(),

      projectStage:
        document.getElementById("projectStage").value,

      product:
        selectedProduct
          ? selectedProduct.value
          : "Not selected",

      quantity:
        document
          .getElementById("quantity")
          .value
          .trim(),

      wallArea:
        document
          .getElementById("wallArea")
          .value
          .trim(),

      requiredDate:
        document.getElementById("requiredDate").value,

      deliveryLocation:
        document
          .getElementById("deliveryLocation")
          .value
          .trim(),

      customerName:
        document
          .getElementById("customerName")
          .value
          .trim(),

      customerPhone:
        document
          .getElementById("customerPhone")
          .value
          .trim(),

      customerEmail:
        document
          .getElementById("customerEmail")
          .value
          .trim(),

      customerMessage:
        document
          .getElementById("customerMessage")
          .value
          .trim()

    };

  }


  /* =========================================================
     VALIDATION
  ========================================================== */

  function validateEstimate(data) {

    if (
      !data.projectType ||
      !data.projectLocation ||
      !data.customerName ||
      !data.customerPhone
    ) {

      estimateError.textContent =
        "Please complete Project Type, Project Location, Name and Phone Number before sending.";

      return false;
    }

    estimateError.textContent = "";

    return true;
  }


  /* =========================================================
     FORMAT DATE
  ========================================================== */

  function formatEstimateDate(dateValue) {

    if (!dateValue) {
      return "Not specified";
    }

    const date =
      new Date(dateValue + "T00:00:00");

    return date.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric"
      }
    );

  }


  /* =========================================================
     CREATE MESSAGE
  ========================================================== */

  function createEstimateMessage(data) {

    return `ISTIKA — NEW ESTIMATE REQUEST

CUSTOMER DETAILS
Name: ${data.customerName}
Phone: ${data.customerPhone}
Email: ${data.customerEmail || "Not provided"}

PROJECT DETAILS
Project Type: ${data.projectType}
Project Location: ${data.projectLocation}
Project Stage: ${data.projectStage || "Not specified"}

MATERIAL REQUIREMENT
Product: ${data.product}
Approx. Quantity: ${data.quantity || "Not specified"}
Approx. Wall Area: ${data.wallArea || "Not specified"}
Material Required By: ${formatEstimateDate(data.requiredDate)}
Delivery Location: ${data.deliveryLocation || data.projectLocation}

ADDITIONAL DETAILS
${data.customerMessage || "No additional details provided."}

Please contact me regarding product selection, availability, delivery and pricing.

— Estimate request submitted through the ISTIKA website`;

  }


  /* =========================================================
     WHATSAPP
  ========================================================== */

  if (whatsappButton) {

    whatsappButton.addEventListener(
      "click",
      function () {

        const data =
          getEstimateData();

        if (!validateEstimate(data)) {
          return;
        }

        const message =
          createEstimateMessage(data);

        const whatsappNumber =
          "916363782548";

        const whatsappURL =
          "https://wa.me/" +
          whatsappNumber +
          "?text=" +
          encodeURIComponent(message);

        window.open(
          whatsappURL,
          "_blank",
          "noopener,noreferrer"
        );

      }
    );

  }


  /* =========================================================
     EMAIL
  ========================================================== */

  if (emailButton) {

    emailButton.addEventListener(
      "click",
      function () {

        const data =
          getEstimateData();

        if (!validateEstimate(data)) {
          return;
        }

        const message =
          createEstimateMessage(data);

        const recipient =
          "care@istika.co.in";

        const subject =
          "ISTIKA — Estimate Request — " +
          data.customerName;

        const mailURL =
          "mailto:" +
          recipient +
          "?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(message);

        window.location.href =
          mailURL;

      }
    );

  }

});