document.addEventListener('DOMContentLoaded', () => {
    loadCart();
});

// Cargar productos del LocalStorage
function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cartNiviru')) || [];
    const container = document.getElementById('cart-items-container');
    const emptyMsg = document.getElementById('empty-msg');
    const checkoutBtn = document.querySelector('.btn-checkout');

    // Limpiar contenedor
    container.innerHTML = '';

    if (cart.length === 0) {
        container.style.display = 'none';
        emptyMsg.style.display = 'block';
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = '0.5';
        updateTotals(0);
        return;
    }

    container.style.display = 'block';
    emptyMsg.style.display = 'none';
    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = '1';

    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="item-info">
                <h3>${item.name}</h3>
                <ul class="specs-preview">
                    <li>Marca: ${item.brand}</li>
                    <li>Categoría: ${item.category}</li>
                </ul>
                <span class="price">S/ ${item.price} c/u</span>
            </div>
            <div class="qty-selector">
                <button onclick="updateQty(${item.id}, -1)">-</button>
                <input type="text" value="${item.qty}" readonly>
                <button onclick="updateQty(${item.id}, 1)">+</button>
            </div>
            <button class="btn-delete" onclick="removeItem(${item.id})">
                <i class="fas fa-trash-alt"></i> 🗑️
            </button>
        `;
        container.appendChild(cartItem);
    });

    updateTotals(subtotal);
}

// Actualizar cantidad (+ o -)
function updateQty(id, change) {
    let cart = JSON.parse(localStorage.getItem('cartNiviru')) || [];
    const item = cart.find(p => p.id === id);

    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            // Si baja a 0, preguntar si quiere eliminar (o eliminar directo)
            const confirmDelete = confirm("¿Deseas eliminar este producto?");
            if (confirmDelete) {
                cart = cart.filter(p => p.id !== id);
            } else {
                item.qty = 1; // Revertir si cancela
            }
        }
    }

    localStorage.setItem('cartNiviru', JSON.stringify(cart));
    loadCart(); // Recargar vista
}

// Eliminar producto
function removeItem(id) {
    if(!confirm("¿Estás seguro de eliminar este producto?")) return;

    let cart = JSON.parse(localStorage.getItem('cartNiviru')) || [];
    cart = cart.filter(p => p.id !== id);
    
    localStorage.setItem('cartNiviru', JSON.stringify(cart));
    loadCart();
}

// Actualizar totales en pantalla
function updateTotals(subtotal) {
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');

    // Formatear a moneda
    const formatted = `S/ ${subtotal.toLocaleString('es-PE', {minimumFractionDigits: 2})}`;
    
    subtotalEl.textContent = formatted;
    totalEl.textContent = formatted;
}

// Simulación de Checkout (Proceso de Venta)
function processCheckout() {
    const cart = JSON.parse(localStorage.getItem('cartNiviru')) || [];
    
    if(cart.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    // Simular proceso
    const btn = document.querySelector('.btn-checkout');
    const originalText = btn.textContent;
    
    btn.textContent = "Procesando pago...";
    btn.disabled = true;

    setTimeout(() => {
        // Limpiar carrito
        localStorage.removeItem('cartNiviru');
        
        // Mensaje de éxito
        alert("¡Compra realizada con éxito! 🎉\nGracias por confiar en NIVIRU.");
        
        // Redirigir al inicio o recargar
        window.location.href = "index.html"; 
    }, 2000);
}