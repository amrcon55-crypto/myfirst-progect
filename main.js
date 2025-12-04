let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    document.getElementById('cart-btn').textContent = `Cart (${cart.length})`;
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price}`;
        cartItems.appendChild(li);
    });
    document.getElementById('total').textContent = total.toFixed(2);
}

document.getElementById('cart-btn').onclick = () => {
    document.getElementById('cart-modal').style.display = 'block';
};

document.querySelector('.close').onclick = () => {
    document.getElementById('cart-modal').style.display = 'none';
};

document.getElementById('checkout-btn').onclick = () => {
    alert('Checkout simulation: Thank you for your purchase!');
    cart = [];
    total = 0;
    updateCart();
    document.getElementById('cart-modal').style.display = 'none';
};

function showCategory(category) {
    // In a real site, this would load a new page or filter products.
    alert(`Showing ${category} games. (Implement page navigation here.)`);
}