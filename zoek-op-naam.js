const searchField = document.querySelector("#zoekveld");
const productList = document.querySelector("#producten");
const message = document.querySelector("#melding");

searchField.addEventListener("input", function () {
  const searchWord = searchField.value.toLowerCase();
  const productCards = Array.from(productList.querySelectorAll(".kaart"));

  const matchingCards = productCards.filter(function (card) {
    const productName = card
      .querySelector(".kaart-titel")
      .textContent.toLowerCase();

    return productName.includes(searchWord);
  });

  productCards.forEach(function (card) {
    if (matchingCards.includes(card)) {
      card.classList.remove("verborgen");
    } else {
      card.classList.add("verborgen");
    }
  });

  if (matchingCards.length === 0) {
    message.textContent = "Geen producten gevonden";
    message.classList.remove("verborgen");
  } else {
    message.classList.add("verborgen");
  }
});
