// Kijk in index.html welke id's en classes je kunt gebruiken.
// API: https://dummyjson.com/products?limit=0

// maak een variabel productList aan en plaats hier het ID  producten in
const productList = document.getElementById('producten');
const sorteren = document.getElementById('sorteren')
let allProducts = []

function renderProducts(products) {
  let out = ""

  for (let product of products) {
      out += `
        <section>
          <h2>${product.title}</h2>
          <h3>Merk: ${product.brand}</h3>
          <h3>Categorie: ${product.category}</h3>
          <h4>Prijs: €${product.price}</h4>
          <img src="${product.images[0]}">
        </section>
      `;

      productList.innerHTML = out
    }

}

function loadProducts() {
  fetch('https://dummyjson.com/products?limit=0')
  .then(response => response.json())
  .then(data => {
    allProducts = data.products
    renderProducts(allProducts)
    //if de lengte van array allProducts > 0
    //dan krijgt id melding een display none
    if (allProducts.length > 0) {
      document.getElementById('melding').style.display = 'none';
    }
  });
}



function sortProducts(sort) {
 let sortedProducts = [...allProducts]
 if(sort === 'laag-hoog'){
  renderProducts(sortedProducts.sort((a, b) => a.price - b.price))
 }
  if(sort === 'hoog-laag'){
  renderProducts(sortedProducts.sort((a, b) => b.price - a.price))
 }
}

sorteren.addEventListener("click", (e) => {

  sortProducts(e.target.value)
});

loadProducts()