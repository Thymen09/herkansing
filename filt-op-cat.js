const categorySelect = document.querySelector("#categorie");
const products = document.querySelector("#producten");

categorySelect.querySelector('option[value="alle"]').textContent = "All categories";

fetch("https://dummyjson.com/products/categories")
  .then(function (response) {
    return response.json();
  })
  .then(function (categories) {
    for (let i = 0; i < categories.length; i++) {
      const option = document.createElement("option");
      option.value = categories[i].slug;
      option.textContent = categories[i].name;
      categorySelect.appendChild(option);
    }
  })
  .catch(function (error) {
    console.log("Can't load categories:", error);
  });

categorySelect.addEventListener("change", function () {
  const selectedCategory = categorySelect.value;
  const productCards = products.querySelectorAll(".kaart");

  for (let i = 0; i < productCards.length; i++) {
    const productCategory = productCards[i]
      .querySelector(".kaart-categorie")
      .textContent.trim();

    if (selectedCategory === "alle" || productCategory === selectedCategory) {
      productCards[i].hidden = false;
    } else {
      productCards[i].hidden = true;
    }
  }
});