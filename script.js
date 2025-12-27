// Sample products
const products = [
  { id: 1, name: "Samsung Galaxy S23", category: "android", price: 799 },
  { id: 2, name: "iPhone 15", category: "iphone", price: 999 },
  { id: 3, name: "iPhone 14", category: "iphone", price: 899 },
  { id: 4, name: "Google Pixel 7", category: "android", price: 699 },
  { id: 5, name: "OnePlus 11", category: "others", price: 749 },
];

let selectedCategory = "all";

// Load products
function loadProducts() {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  products.forEach(product => {
    if (selectedCategory === "all" || product.category === selectedCategory) {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <h3>${product.name}</h3>
        <p>$${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      `;
      productList.appendChild(card);
    }
  });
}

// Add to cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  alert(`Added ${product.name} to cart!`);
}

// Filter by category
document.getElementById("categorySelect").addEventListener("change", (e) => {
  selectedCategory = e.target.value;
  loadProducts();
});

// Place order
function placeOrder() {
  const payment = document.querySelector('input[name="payment"]:checked').value;
  alert(`Order placed! Payment method: ${payment}`);
}