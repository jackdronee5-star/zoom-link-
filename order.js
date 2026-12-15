const orderForm = document.getElementById("orderForm");

if (orderForm) {
  // Preselect a product when the customer clicks "Order this" on the products page.
  const requestedProduct = new URLSearchParams(window.location.search).get("product");
  const productSelect = document.getElementById("product");
  if (requestedProduct && productSelect) {
    const matchingOption = Array.from(productSelect.options).find(
      option => option.value.toLowerCase() === requestedProduct.toLowerCase()
    );
    if (matchingOption) productSelect.value = matchingOption.value;
  }

  orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!orderForm.reportValidity()) return;

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const product = document.getElementById("product").value;
    const quantity = document.getElementById("quantity").value;
    const location = document.getElementById("location").value.trim();
    const message = document.getElementById("message").value.trim();

    const orderMessage = [
      "NEW ZOOM LINK ORDER",
      "",
      `Name: ${name}`,
      `Customer phone: ${phone}`,
      `Product: ${product}`,
      `Quantity: ${quantity}`,
      `Delivery / collection location: ${location}`,
      `Additional information: ${message || "None"}`,
      "",
      "Please confirm availability, price and delivery arrangements."
    ].join("\n");

    // WhatsApp international format: Kenya country code + number, without the leading zero.
    const whatsappNumber = "254769845309";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderMessage)}`;

    const status = document.getElementById("formStatus");
    status.textContent = "Opening WhatsApp. Review your order and press Send to submit it.";
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}
