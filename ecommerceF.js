function changeProduct(img) {
  // Change the main image
  document.getElementById('mainImage').src = img.src;

  // Change product title, price, and description
  document.getElementById('productTitle').textContent = img.dataset.title;
  document.getElementById('productPrice').textContent = img.dataset.price;
  document.getElementById('productDescription').textContent = img.dataset.description;
}

function addToCart() {
  const qty = document.getElementById('qty').value;
  const productName = document.getElementById('productTitle').textContent;
  if (qty < 1) {
    alert("Please select a valid quantity.");
    return;
  }

  document.getElementById('cartMessage').textContent =
    `Added ${qty} x "${productName}" to your cart!`;
}
