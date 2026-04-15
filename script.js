let allProducts = [];
let cart = 0;

// Fetch products from API
async function fetchProducts() {
  try {
    document.getElementById("loader").innerText = "Loading...";

    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();

    allProducts = data;

    renderProducts(data);
    loadCategories(data); // we’ll define next

    document.getElementById("loader").innerText = "";

  } catch (err) {
    document.getElementById("loader").innerText = "Error loading products";
  }
}
function loadCategories(products) {
  const dropdown = document.getElementById("category");

  const categories = [...new Set(products.map(p => p.category))];

  categories.forEach(cat => {
    dropdown.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
}

// Filter on change
document.getElementById("category").addEventListener("change", (e) => {
  const value = e.target.value;

  if (value === "all") {
    renderProducts(allProducts);
  } else {
    const filtered = allProducts.filter(p => p.category === value);
    renderProducts(filtered);
  }
});
// Search
document.getElementById("search").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const result = allProducts.filter(p =>
    p.title.toLowerCase().includes(value)
  );

  renderProducts(result);
});

// Sort
document.getElementById("sort").addEventListener("change", (e) => {
  let sorted = [...allProducts];

  if (e.target.value === "low") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (e.target.value === "high") {
    sorted.sort((a, b) => b.price - a.price);
  }

  renderProducts(sorted);
});
function renderProducts(products) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(p => {
    container.innerHTML += `
      <div class="col-md-3 mb-3">
        <div class="card p-2 h-100">
          <img src="${p.image}" height="150" style="object-fit:contain">
          <h6>${p.title}</h6>
          <p>₹${p.price}</p>

          <button onclick="addToCart()" class="btn btn-success btn-sm">Add</button>
          <button onclick="showDetails('${p.description}')" class="btn btn-info btn-sm">View</button>
        </div>
      </div>
    `;
  });
}
function addToCart() {
  cart++;
  document.getElementById("cart").innerText = cart;
}

function showDetails(desc) {
  alert(desc);
}

fetchProducts();