// Banco de dados simulado de produtos
const products = [
    {
        id: 1,
        name: "Planner Floral 2026",
        category: "planners",
        price: 89.90,
        description: "Capa dura laminada com seu nome em hot stamping dourado e divisórias mensais.",
        icon: "📓"
    },
    {
        id: 2,
        name: "Kit Convites Casamento Minimal",
        category: "eventos",
        price: 145.00,
        description: "Conjunto com 20 convites em papel texturizado 250g, lacre de cera e tag dos convidados.",
        icon: "💌"
    },
    {
        id: 3,
        name: "Caderno Inteligente A5",
        category: "planners",
        price: 64.90,
        description: "Sistema de discos para reposicionar folhas, acompanha bolsa plástica e adesivos.",
        icon: "📒"
    },
    {
        id: 4,
        name: "Kit Boas-Vindas Corporativo",
        category: "corporativo",
        price: 110.00,
        description: "Caderneta personalizada com a logo da empresa, caneta metálica e bloco de notas.",
        icon: "💼"
    },
    {
        id: 5,
        name: "Topos de Bolo & Tags Festa",
        category: "eventos",
        price: 45.00,
        description: "Kit completo em camadas 3D com tema personalizado para aniversários.",
        icon: "🎂"
    },
    {
        id: 6,
        name: "Bloco de Mesa Semanal",
        category: "corporativo",
        price: 38.50,
        description: "50 folhas destacáveis em papel offset 90g para organizar suas metas da semana.",
        icon: "🗓️"
    }
];

let cart = [];

// Elementos do DOM
const productGrid = document.getElementById('product-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const customForm = document.getElementById('custom-form');
const formFeedback = document.getElementById('form-feedback');

// Formatar moeda para Real (BRL)
function formatCurrency(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Renderizar produtos na tela
function renderProducts(category = 'todos') {
    productGrid.innerHTML = '';

    const filtered = category === 'todos' 
        ? products 
        : products.filter(p => p.category === category);

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img">${product.icon}</div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-footer">
                    <span class="price">${formatCurrency(product.price)}</span>
                    <button class="add-btn" onclick="addToCart(${product.id})">+ Adicionar</button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Filtragem por categoria
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.category);
    });
});

// Adicionar item ao carrinho
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
}

// Remover item do carrinho
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Atualizar interface do carrinho
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    cartItemsContainer.innerHTML = '';
    let totalValue = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color: #7a6f6b; text-align: center;">Seu carrinho está vazio.</p>';
    } else {
        cart.forEach(item => {
            totalValue += item.price * item.quantity;
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <div>
                    <strong>${item.name}</strong>
                    <div style="font-size: 0.85rem; color: #7a6f6b;">
                        ${item.quantity}x ${formatCurrency(item.price)}
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remover</button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
    }

    cartTotal.textContent = formatCurrency(totalValue);
}

// Abrir e fechar modal do carrinho
cartBtn.addEventListener('click', () => cartModal.classList.add('open'));
closeCartBtn.addEventListener('click', () => cartModal.classList.remove('open'));
window.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.classList.remove('open');
});

// Finalizar pedido gerando mensagem pronta para WhatsApp
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Adicione pelo menos um produto ao carrinho antes de finalizar.');
        return;
    }

    let message = 'Olá! Gostaria de fazer um pedido na *Atelier Papel & Arte*:%0A%0A';
    cart.forEach(item => {
        message += `- ${item.quantity}x ${item.name} (${formatCurrency(item.price * item.quantity)})%0A`;
    });
    message += `%0A*Total:* ${cartTotal.textContent}`;

    // Substitua o número abaixo pelo WhatsApp real da loja (com DDI + DDD)
    const phone = '5511999999999';
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
});

// Envio do formulário de orçamento personalizado
customForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const tipo = document.getElementById('tipo').value;
    
    formFeedback.textContent = `Obrigada, ${nome}! Recebemos sua solicitação para "${tipo}" e responderemos em breve.`;
    customForm.reset();
});

// Inicializar catálogo ao carregar a página
renderProducts();
updateCartUI();