// Kijk in index.html welke id's en classes je kunt gebruiken.
// API: https://dummyjson.com/products?limit=0

// maak een variabel productList aan en plaats hier het ID  producten in
const productList = document.getElementById('producten');

fetch('https://dummyjson.com/products?limit=0')
  .then(response => response.json())
  .then(data => {
    let out = '';
    for (let product of data.products) {
      console.log(product)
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
    console.log(data.products);
  });
