let products = [];
const container = document.getElementById('productContainer');

const renderProducts = items => {
  container.innerHTML = items
    .map(({ name, price, category }) => `
      <div class="product">
        <strong>${name}</strong><br>
        Price: $${price}<br>
        Category: ${category}
      </div>
    `)
    .join('');
};

const loadProducts = async () => {
  try {
    const response = await fetch('Lab10.json');
    products = await response.json();
    renderProducts(products);
  } catch (error) {
    console.error("Error fetching JSON:", error);
  }
};

document.getElementById('sortPrice').addEventListener('click', () => {
  const sorted = [...products].sort((a, b) => a.price - b.price);
  renderProducts(sorted);
});

document.getElementById('filterElectronics').addEventListener('click', () => {
  const filtered = products.filter(item => item.category === 'Electronics');
  renderProducts(filtered);
});

document.getElementById('reset').addEventListener('click', () => {
  renderProducts(products);
});

loadProducts();
