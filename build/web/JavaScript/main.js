const products = [
        { id: 1, name: 'Cá diêu hồng', price: 39900, category: 'ca_haisan',sale : 15 ,  hinh_anh: "hinh_anh/cadieuhong.png" },
        { id: 2, name: 'Bắp bò', price: 69000, category: 'thit', hinh_anh: "hinh_anh/bapbo.png" },
        { id: 3, name: 'Cải thìa', price: 5000, category: 'rau', hinh_anh: "hinh_anh/caithia.png" },
        { id: 4, name: 'Bưởi', price: 30000, category: 'traicay', sale : 10 ,  hinh_anh: "hinh_anh/buoi.png" },
        { id: 5, name: 'Cháo SG Food', price: 18000, category: 'an_lien', hinh_anh: "hinh_anh/chao.png" },
        { id: 6, name: 'Dưa hấu', price: 25000, category: 'traicay', hinh_anh: "hinh_anh/dua_hau.png" },
        { id: 7, name: 'Gạo nếp nương', price: 220000, category: 'gao', hinh_anh: "hinh_anh/gao_nepnuong.png" },
        { id: 8, name: 'Gạo ST25', price: 250000, category: 'gao', hinh_anh: "hinh_anh/gao_st25.png" },
        { id: 9, name: 'Trứng cút', price: 30000, category: 'trung', hinh_anh: "hinh_anh/trungcut.png" },
        { id: 10, name: 'Lựu', price: 20000, category: 'traicay', hinh_anh: "hinh_anh/luu.png" },
        { id: 11, name: 'Mì omachi', price: 10000, category: 'mi', hinh_anh: "hinh_anh/mi.png" },
        { id: 12, name: 'Phở bò', price: 15000, category: 'an_lien', hinh_anh: "hinh_anh/pho_bo.png" },
        { id: 13, name: 'Hạt nêm Knor', price: 70000, category: 'gia_vi', hinh_anh: "hinh_anh/hatnem.png" },
        { id: 14, name: 'Trứng gà', price: 30000, category: 'trung', hinh_anh: "hinh_anh/trung.png" },
        { id: 15, name: 'Cá basa cắt khúc', price: 45000, category: 'ca_haisan', hinh_anh: "hinh_anh/ca_basa.png" }
    ];

    let cart = [];
    let currentCategory = 'all';

    function formatPrice(price) {
        return price.toLocaleString('vi-VN') + ' VNĐ';
    }

    function renderProducts() {
        const productsGrid = document.querySelector('.products-grid');
        const filteredProducts = currentCategory === 'all'
            ? products
            : products.filter(p => p.category === currentCategory);

        productsGrid.innerHTML = filteredProducts.map(product => {
            // Nếu có khuyến mãi
            const isSale = product.sale && product.sale > 0;
            const newPrice = isSale ? product.price * (1 - product.sale / 100) : product.price;

            return `
                <div class="product-card" style="position: relative;">
                    <div class="product-image" style="position: relative;">
                        <img src="${product.hinh_anh}" alt="${product.name}"
                            style="width:260px; height:150px; object-fit:cover; border-radius:10px;">
                        ${isSale ? `<span class="sale-badge" 
                            style="position:absolute; top:8px; right:8px; background:#ff4757; color:#fff; 
                            padding:4px 8px; border-radius:8px; font-weight:bold; font-size:0.9rem;">
                            -${product.sale}%
                        </span>` : ''}
                    </div>

                    <h3 class="product-name">${product.name}</h3>

                    <div class="product-price" style="display:flex; flex-direction:column; align-items:flex-start;">
                        ${isSale 
                            ? `
                                <span class="sale-price" style="color:#e74c3c; font-weight:700; font-size:1.2rem;">
                                    ${formatPrice(newPrice)}
                                </span>
                                <span class="old-price" style="text-decoration:line-through; color:#888; font-size:0.9rem;">
                                    ${formatPrice(product.price)}
                                </span>
                              `
                            : `<span>${formatPrice(product.price)}</span>`
                        }
                    </div>

                    <button class="add-to-cart" onclick="addToCart(${product.id})">Thêm vào giỏ</button>
                </div>
            `;
        }).join('');
    }

    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        updateCart();
        showNotification(`Đã thêm ${product.name} vào giỏ hàng! 🎉`);
    }

    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCart();
        refreshCartModal(); // 🟢 cập nhật lại modal ngay sau khi xóa
    }

    function updateQuantity(productId, change) {
        const item = cart.find(p => p.id === productId);
        if (!item) return;

        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(p => p.id !== productId);
        }

        updateCart();
        refreshCartModal();
    }

    function updateCart() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        document.querySelector('.cart-info').innerHTML = `
            <p>Giỏ hàng hiện có</p>
            <strong>${totalItems}</strong>
            <p>sản phẩm</p>
            <p style="margin-top: 0.5rem; font-size: 0.9rem;">Tổng: <strong style="color: #d63031;">${formatPrice(totalPrice)}</strong></p>
            ${totalItems > 0 ? '<button onclick="showCartModal()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: linear-gradient(135deg, #ff6b6b 0%, #feca57 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">Xem chi tiết</button>' : ''}
        `;
        
        const cartButton = document.querySelector('.cart-btn');
        if (cartButton) {
            cartButton.textContent = `🛒 Giỏ hàng (${totalItems})`;
        }
    }

    // 🆕 Hàm làm mới lại modal giỏ hàng
    function refreshCartModal() {
        const modal = document.querySelector('.cart-modal');
        if (modal) {
            modal.remove();
            showCartModal();
        }
    }

    function filterCategory(category) {
        currentCategory = category;

        document.querySelectorAll('.category-item').forEach(item => {
            item.classList.remove('active');
        });
        event.target.classList.add('active');

        renderProducts();
    }

    function showCartModal() {
        if (cart.length === 0) return;

        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        const modal = document.createElement('div');
        modal.className = 'cart-modal';
        modal.innerHTML = `
            <div class="cart-modal-content">
                <div class="cart-modal-header">
                    <h2>🛒 Giỏ hàng của bạn</h2>
                    <button onclick="closeCartModal()" class="close-modal">✕</button>
                </div>
                <div class="cart-items">
                    ${cart.map(item => `
                        <div class="cart-item">
                            <div class="cart-item-icon">
                                <img src="${item.hinh_anh}" alt="${item.name}" class="cart-item-image" 
                                    style="width:60px; height:60px; border-radius:12px; object-fit:cover;">
                            </div>
                            <div class="cart-item-info">
                                <h4>${item.name}</h4>
                                <p class="cart-item-price">${formatPrice(item.price)}</p>
                            </div>
                            <div class="cart-item-controls">
                                <button onclick="updateQuantity(${item.id}, -1)">−</button>
                                <span>${item.quantity}</span>
                                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                            </div>
                            <div class="cart-item-total">${formatPrice(item.price * item.quantity)}</div>
                            <button onclick="removeFromCart(${item.id})" class="remove-item">🗑️</button>
                        </div>
                    `).join('')}
                </div>
                <div class="cart-modal-footer">
                    <div class="cart-total">
                        <span>Tổng cộng:</span>
                        <strong>${formatPrice(totalPrice)}</strong>
                    </div>
                    <button class="checkout-btn" onclick="checkout()">Thanh toán</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('show'), 10);
    }

    function closeCartModal() {
        const modal = document.querySelector('.cart-modal');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.remove(), 300);
        }
    }

    function checkout() {
    if (cart.length === 0) return;

    // 🟡 Hiển thị hộp xác nhận
    const modal = document.createElement('div');
    modal.className = 'confirm-modal';
    modal.innerHTML = `
        <div class="confirm-modal-content">
            <h2>🧾 Bạn có muốn xuất hóa đơn không?</h2>
            <div class="confirm-buttons">
                <button id="yesExport">Có</button>
                <button id="noExport">Không</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);

    // 🟢 Nếu chọn "Có"
    document.getElementById('yesExport').onclick = () => {
        modal.remove();
        exportInvoiceToWord(); // ✅ Gọi hàm xuất file Word
        showNotification('Đang xuất hóa đơn...', 'info');
        cart = [];
        updateCart();
        closeCartModal();
    };

    // 🔴 Nếu chọn "Không"
    document.getElementById('noExport').onclick = () => {
        modal.remove();
        showNotification('Cảm ơn bạn đã mua hàng! 🎉');
        cart = [];
        updateCart();
        closeCartModal();
    };
}


    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);
        setTimeout(() => notification.classList.add('show'), 10);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    document.addEventListener('DOMContentLoaded', () => {
        renderProducts();
        updateCart();
    });
    
    // 🆕 Modal Đăng nhập
function showLoginModal() {
    // Nếu modal đã có thì không tạo lại
    if (document.querySelector('.login-modal')) return;

    const modal = document.createElement('div');
    modal.className = 'login-modal';
    modal.innerHTML = `
        <div class="login-modal-content">
            <div class="login-modal-header">
                <h2>🔐 Đăng nhập tài khoản</h2>
                <button class="close-login" onclick="closeLoginModal()">✕</button>
            </div>
            <div class="login-form">
                <label for="username">Tên đăng nhập</label>
                <input id="username" type="text" placeholder="Nhập tên đăng nhập" required>

                <label for="password">Mật khẩu</label>
                <input id="password" type="password" placeholder="Nhập mật khẩu" required>

                <button class="login-btn" onclick="handleLogin()">Đăng nhập</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
}

function closeLoginModal() {
    const modal = document.querySelector('.login-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
}

function handleLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!username || !password) {
        showNotification('Vui lòng nhập đầy đủ thông tin!', 'error');
        return;
    }

    // ✅ Kiểm tra giả lập
    if (username === 'admin' && password === '123') {
        showNotification(`Xin chào ${username}! 🎉`, 'success');
        closeLoginModal();
    } else {
        showNotification('Sai tên đăng nhập hoặc mật khẩu!', 'error');
    }
}

// 🆕 Hiển thị modal Liên hệ
function showContactModal() {
    const modal = document.createElement('div');
    modal.className = 'contact-modal';
    modal.innerHTML = `
        <div class="contact-modal-content">
            <div class="contact-modal-header">
                <h2>📞 Liên hệ với tôi</h2>
                <button onclick="closeContactModal()" class="close-modal">✕</button>
            </div>
            <div class="contact-info">
                <div class="contact-item" onclick="window.open('https://zalo.me/0367919353', '_blank')">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/9/91/Icon_of_Zalo.svg" alt="Zalo">
                    <span>Zalo: 0367919353</span>
                </div>
                <div class="contact-item" onclick="window.open('https://mail.google.com/mail/?view=cm&fs=1&to=lklam.109@gmail.com', '_blank')">
                    <img src="https://www.gstatic.com/images/branding/product/1x/gmail_48dp.png" alt="Gmail">
                    <span>Email: lklam.109@gmail.com</span>
                </div>
        </div>
    `;
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
}

function closeContactModal() {
    const modal = document.querySelector('.contact-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
}

// 🆕 Hàm tìm kiếm sản phẩm
function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    const keyword = searchInput.value.trim().toLowerCase();

    if (keyword === '') {
        showNotification('Vui lòng nhập từ khóa tìm kiếm!', 'error');
        return;
    }

    const searchResults = products.filter(p => p.name.toLowerCase().includes(keyword));

    const productsGrid = document.querySelector('.products-grid');
    if (searchResults.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: gray;">Không tìm thấy sản phẩm nào.</p>`;
    } else {
        productsGrid.innerHTML = searchResults.map(product => `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.hinh_anh}" alt="${product.name}" 
                        style="width:260px; height:150px; object-fit:cover; border-radius:10px;">
                </div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">${formatPrice(product.price)}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Thêm vào giỏ</button>
            </div>
        `).join('');
    }

    // ✅ Xóa nội dung trong ô tìm kiếm sau khi tìm
    searchInput.value = '';
}

function exportInvoiceToWord() {
    // Lấy ngày giờ hiện tại
    const today = new Date();
    const formattedDate = today.toLocaleString('vi-VN');

    // Nội dung hóa đơn
    let content = `
        HÓA ĐƠN MUA HÀNG\n
        Ngày xuất: ${formattedDate}\n
        ----------------------------------------\n
        Danh sách sản phẩm:\n
    `;

    cart.forEach((item, index) => {
        content += `${index + 1}. ${item.name}\n`;
        content += `   Số lượng: ${item.quantity}\n`;
        content += `   Giá: ${formatPrice(item.price)}\n`;
        content += `   Thành tiền: ${formatPrice(item.price * item.quantity)}\n\n`;
    });

    const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    content += `----------------------------------------\nTổng cộng: ${formatPrice(total)}\n\n`;
    content += `Cảm ơn quý khách đã mua hàng tại cửa hàng của chúng tôi!`;

    // 📝 Tạo file Word bằng Blob
    const blob = new Blob([content], { type: "application/msword;charset=utf-8" });
    saveAs(blob, `HoaDon_${today.getFullYear()}${today.getMonth()+1}${today.getDate()}.doc`);
}

//Khuyến mãi

function showSaleProducts() {
    const mainContent = document.querySelector(".main-content");

    // Lọc sản phẩm có giảm giá
    const saleProducts = products.filter(p => p.sale);

    // Nếu không có thì báo
    if (saleProducts.length === 0) {
        mainContent.innerHTML = `
            <section class="products-section">
                <h2>🎁 Không có sản phẩm khuyến mãi hiện tại</h2>
            </section>
        `;
        return;
    }

    // Hiển thị sản phẩm có sale
    mainContent.innerHTML = `
        <section class="products-section">
            <h2>🎁 Sản phẩm đang khuyến mãi</h2>
            <div class="products-grid">
                ${saleProducts.map(p => {
                    const newPrice = p.price * (1 - p.sale / 100);
                    return `
                        <div class="product-card">
                            <div class="product-image-container">
                                <img src="${p.hinh_anh}" alt="${p.name}" class="product-image">
                                <span class="sale-badge">-${p.sale}%</span>
                            </div>
                            <h3 class="product-name">${p.name}</h3>
                            <div class="price-box">
                                <span class="sale-price">${newPrice.toLocaleString()} VNĐ</span>
                                <span class="old-price">${p.price.toLocaleString()} VNĐ</span>
                            </div>
                            <button class="add-to-cart" onclick="addToCart(${p.id})">🛒 Thêm vào giỏ</button>
                        </div>
                    `;
                }).join('')}
            </div>
        </section>
    `;
}


