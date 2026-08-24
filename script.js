// ===== MAIN SCRIPT FILE =====

// Mobile menu toggle
const menuIcon = document.getElementById('menuIcon');
const navMenu = document.getElementById('navMenu');

if (menuIcon) {
    menuIcon.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Initialize products
function initializeProducts() {
    const phonePanelsGrid = document.getElementById('phonePanelsGrid');
    const pcPanelsGrid = document.getElementById('pcPanelsGrid');

    // Render phone panels
    CONFIG.products.phonePanels.forEach(product => {
        phonePanelsGrid.appendChild(createProductCard(product));
    });

    // Render PC panels
    CONFIG.products.pcPanels.forEach(product => {
        pcPanelsGrid.appendChild(createProductCard(product));
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-name">${product.name}</div>
        <div class="product-category">${product.category}</div>
        <div class="product-description">${product.description}</div>
        <div class="product-status">AVAILABLE</div>
        <div class="product-buttons">
            <button class="btn btn-secondary" onclick="openProductModal('${product.name}', '${product.category}', '${product.description}')">VIEW DETAILS</button>
            <button class="btn btn-primary" onclick="contactForPurchase('${product.name}')">CONTACT / PURCHASE</button>
        </div>
    `;
    return card;
}

// Open product modal
function openProductModal(name, category, description) {
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h2 class="modal-detail-title">${name}</h2>
        
        <div class="modal-detail-section">
            <div class="modal-detail-label">Category</div>
            <div class="modal-detail-content">${category}</div>
        </div>
        
        <div class="modal-detail-section">
            <div class="modal-detail-label">Description</div>
            <div class="modal-detail-content">${description}</div>
        </div>
        
        <div class="modal-detail-section">
            <div class="modal-detail-label">Features</div>
            <div class="modal-detail-content">
                <ul style="margin-left: 1.5rem; color: var(--text-secondary);">
                    <li>Premium quality performance</li>
                    <li>Professional grade tools</li>
                    <li>Dedicated support</li>
                    <li>Regular updates</li>
                </ul>
            </div>
        </div>
        
        <div class="modal-detail-section">
            <div class="modal-detail-label">Compatibility</div>
            <div class="modal-detail-content">Compatible with ${category === 'iOS' ? 'iOS devices' : category === 'Mobile' ? 'Android devices' : 'Windows PC'}</div>
        </div>
        
        <div class="modal-detail-section">
            <div class="modal-detail-label">Availability</div>
            <div class="modal-detail-content">Available for purchase</div>
        </div>
        
        <div style="margin-top: 2rem; display: flex; gap: 1rem;">
            <button class="btn btn-primary" style="flex: 1;" onclick="contactForPurchase('${name}')">PURCHASE NOW</button>
            <button class="btn btn-secondary" style="flex: 1;" onclick="closeModal()">CLOSE</button>
        </div>
    `;

    modal.style.display = 'block';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
}

// Contact for purchase
function contactForPurchase(productName) {
    const discordLink = CONFIG.discord.invite;
    const email = CONFIG.contact.email;
    
    const message = `Product: ${productName}\n\nYou can reach us via:\nDiscord: ${discordLink}\nEmail: ${email}`;
    
    alert(message);
}

// Initialize FAQ
function initializeFAQ() {
    const faqContainer = document.getElementById('faqContainer');

    CONFIG.faq.forEach(item => {
        const faqItem = document.createElement('div');
        faqItem.className = 'faq-item';
        faqItem.innerHTML = `
            <div class="faq-question" onclick="toggleFAQ(this)">
                <span>${item.question}</span>
                <span class="faq-icon"><i class="fas fa-chevron-down"></i></span>
            </div>
            <div class="faq-answer">
                <div class="faq-answer-content">${item.answer}</div>
            </div>
        `;
        faqContainer.appendChild(faqItem);
    });
}

// Toggle FAQ item
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    
    // Close other open FAQs
    document.querySelectorAll('.faq-item.active').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
        }
    });
    
    // Toggle current FAQ
    faqItem.classList.toggle('active');
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Update Discord button link
function updateDiscordLink() {
    const discordBtn = document.getElementById('discordBtn');
    if (discordBtn && CONFIG.discord.invite) {
        discordBtn.href = CONFIG.discord.invite;
    }
}

// Initialize everything on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeProducts();
    initializeFAQ();
    updateDiscordLink();
});
