const whatsappButton = document.getElementById("whatsappButton");
const phoneNumber = "5598996145914";
const message = encodeURIComponent("Olá mv conveniência!");

whatsappButton.addEventListener("click", () => {
  const url = `https://wa.me/${phoneNumber}?text=${message}`;
  window.open(url, "_blank");
});
