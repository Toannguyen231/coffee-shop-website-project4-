let cart = [];

        function addToCart(name, price, description, imageUrl) {
            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, description, imageUrl, quantity: 1 });
            }
            updateCartCount();
            
            const icon = document.querySelector('.cart-icon');
            if (icon) {
                icon.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    icon.style.transform = 'scale(1)';
                }, 300);
            }
            
            showNotification(`Đã thêm ${name} vào giỏ hàng!`);
        }

        function updateCartCount() {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const cartCountElement = document.getElementById('cartCount');
            if (cartCountElement) {
                cartCountElement.textContent = totalItems;
            }
        }

        function viewCart() {
            console.log('viewCart called');
            
            // Ẩn trang chủ
            const homePage = document.getElementById('homePage');
            if (homePage) {
                homePage.style.display = 'none';
                console.log('Home page hidden');
            }
            
            // Hiển thị trang checkout
            const checkoutPage = document.getElementById('checkoutPage');
            if (checkoutPage) {
                checkoutPage.style.display = 'block';
                console.log('Checkout page shown');
            } else {
                console.error('Checkout page not found!');
                return;
            }
            
            // Render nội dung giỏ hàng
            renderCheckout();
            window.scrollTo(0, 0);
        }

        function goHome() {
            const homePage = document.getElementById('homePage');
            const checkoutPage = document.getElementById('checkoutPage');
            
            if (homePage) homePage.style.display = 'block';
            if (checkoutPage) checkoutPage.style.display = 'none';
            
            window.scrollTo(0, 0);
        }

        function renderCheckout() {
            console.log('renderCheckout called');
            const cartContent = document.getElementById('cartContent');
            console.log('cartContent element:', cartContent);
            console.log('cart length:', cart.length);
            
            if (cart.length === 0) {
                cartContent.innerHTML = `
                    <div class="empty-cart">
                        <div class="empty-cart-icon">🛒</div>
                        <h2>Giỏ hàng trống</h2>
                        <p>Bạn chưa có sản phẩm nào trong giỏ hàng</p>
                        <button class="btn-primary" onclick="goHome()">Tiếp tục mua sắm</button>
                    </div>
                `;
                return;
            }

            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const shipping = 20000;
            const total = subtotal + shipping;

            cartContent.innerHTML = `
                <div class="checkout-content">
                    <div>
                        <div class="cart-items">
                            <h2 style="color: #8B4513; margin-bottom: 1.5rem;">Sản phẩm trong giỏ</h2>
                            ${cart.map((item, index) => `
                                <div class="cart-item">
                                    <div class="item-image"><img src="${item.imageUrl}" alt="${item.name}"></div>
                                    <div class="item-details">
                                        <h3>${item.name}</h3>
                                        <p>${item.description}</p>
                                        <div class="quantity-control" style="margin-top: 0.5rem;">
                                            <button class="quantity-btn" onclick="decreaseQuantity(${index})">-</button>
                                            <span class="quantity">${item.quantity}</span>
                                            <button class="quantity-btn" onclick="increaseQuantity(${index})">+</button>
                                        </div>
                                    </div>
                                    <div style="text-align: right;">
                                        <div class="item-price">${(item.price * item.quantity).toLocaleString('vi-VN')}đ</div>
                                        <button class="remove-btn" onclick="removeItem(${index})" style="margin-top: 1rem;">Xóa</button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <div class="checkout-form">
                            <h2 style="color: #8B4513; margin-bottom: 1.5rem;">Thông tin giao hàng</h2>
                            <div class="form-group">
                                <label>Họ và tên *</label>
                                <input type="text" id="customerName" placeholder="Nguyễn Văn A" required>
                            </div>
                            <div class="form-group">
                                <label>Số điện thoại *</label>
                                <input type="tel" id="customerPhone" placeholder="0901234567" required>
                            </div>
                            <div class="form-group">
                                <label>Email</label>
                                <input type="email" id="customerEmail" placeholder="example@email.com">
                            </div>
                            <div class="form-group">
                                <label>Địa chỉ giao hàng *</label>
                                <textarea id="customerAddress" rows="3" placeholder="Số nhà, tên đường, phường/xã, quận/huyện" required></textarea>
                            </div>
                            <div class="form-group">
                                <label>Phương thức thanh toán</label>
                                <select id="paymentMethod">
                                    <option value="cod">Thanh toán khi nhận hàng (COD)</option>
                                    <option value="bank">Chuyển khoản ngân hàng</option>
                                    <option value="momo">Ví MoMo</option>
                                    <option value="vnpay">VNPay</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="order-summary">
                        <h2 style="color: #8B4513; margin-bottom: 1.5rem;">Tóm tắt đơn hàng</h2>
                        <div class="summary-row">
                            <span>Tạm tính:</span>
                            <span>${subtotal.toLocaleString('vi-VN')}đ</span>
                        </div>
                        <div class="summary-row">
                            <span>Phí vận chuyển:</span>
                            <span>${shipping.toLocaleString('vi-VN')}đ</span>
                        </div>
                        <div class="summary-row total">
                            <span>Tổng cộng:</span>
                            <span class="total-amount">${total.toLocaleString('vi-VN')}đ</span>
                        </div>
                        <button class="cta-button" onclick="placeOrder()" style="width: 100%; margin-top: 1.5rem; border-radius: 8px;">
                            Đặt Hàng
                        </button>
                    </div>
                </div>
            `;
        }

        function increaseQuantity(index) {
            cart[index].quantity++;
            renderCheckout();
            updateCartCount();
        }

        function decreaseQuantity(index) {
            if (cart[index].quantity > 1) {
                cart[index].quantity--;
            } else {
                removeItem(index);
                return;
            }
            renderCheckout();
            updateCartCount();
        }

        function removeItem(index) {
            cart.splice(index, 1);
            renderCheckout();
            updateCartCount();
        }

        function placeOrder() {
            const name = document.getElementById('customerName').value;
            const phone = document.getElementById('customerPhone').value;
            const address = document.getElementById('customerAddress').value;

            if (!name || !phone || !address) {
                alert('Vui lòng điền đầy đủ thông tin giao hàng có dấu *');
                return;
            }
            alert('Đặt hàng thành công! Cảm ơn bạn đã mua hàng tại Cafe House.');
            cart = [];
            updateCartCount();
            goHome();
        }

        function showNotification(message) {
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.textContent = message;
            document.body.appendChild(notification);
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }

        // Khởi tạo khi trang load
        document.addEventListener('DOMContentLoaded', function() {
            updateCartCount();
            // Đảm bảo trang checkout bị ẩn khi load (chỉ ẩn nếu chưa được set)
            const checkoutPage = document.getElementById('checkoutPage');
            if (checkoutPage && checkoutPage.style.display === '') {
                checkoutPage.style.display = 'none';
            }
        });