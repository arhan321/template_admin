// ==================== DATA STORAGE ====================
let users = JSON.parse(localStorage.getItem('users')) || [
    { id: 1, fullname: 'Admin Tarpesona', username: 'admin', email: 'admin@tarpesona.com', password: 'password123', role: 'admin', status: 'Active' }
];

let contents = JSON.parse(localStorage.getItem('contents')) || [
    { id: 1, title: 'Selamat Datang di Tarpesona Admin', category: 'Announcement', status: 'Published', date: '2024-01-15', content: 'Selamat datang di dashboard admin Tarpesona...', image: '' },
    { id: 2, title: 'Panduan Penggunaan Dashboard', category: 'Tutorial', status: 'Published', date: '2024-01-20', content: 'Panduan lengkap penggunaan dashboard...', image: '' },
    { id: 3, title: 'Update Fitur Terbaru', category: 'News', status: 'Draft', date: '2024-01-25', content: 'Kami telah merilis fitur terbaru...', image: '' }
];

let products = JSON.parse(localStorage.getItem('products')) || [
    { id: 1, name: 'Theme Premium Tarpesona', price: 499000, stock: 50, status: 'Active', description: 'Theme premium untuk dashboard admin', image: '' },
    { id: 2, name: 'Plugin Dashboard Pro', price: 299000, stock: 30, status: 'Active', description: 'Plugin profesional untuk dashboard', image: '' },
    { id: 3, name: 'Template UI Kit', price: 199000, stock: 15, status: 'Inactive', description: 'UI kit modern', image: '' }
];

let orders = JSON.parse(localStorage.getItem('orders')) || [
    { id: 'TRP-001', customer: 'Budi Santoso', total: 499000, status: 'Completed', date: '2024-01-24' },
    { id: 'TRP-002', customer: 'Siti Nurhaliza', total: 299000, status: 'Pending', date: '2024-01-25' },
    { id: 'TRP-003', customer: 'Ahmad Wijaya', total: 798000, status: 'Pending', date: '2024-01-26' },
    { id: 'TRP-004', customer: 'Dewi Kartika', total: 199000, status: 'Completed', date: '2024-01-26' }
];

let mediaFiles = JSON.parse(localStorage.getItem('mediaFiles')) || [
    { id: 1, name: 'tarpesona-logo.png', type: 'image', size: '125 KB', date: '2024-01-20' },
    { id: 2, name: 'dashboard-preview.jpg', type: 'image', size: '2.3 MB', date: '2024-01-21' },
    { id: 3, name: 'documentation.pdf', type: 'pdf', size: '1.1 MB', date: '2024-01-22' }
];

let activityLogs = JSON.parse(localStorage.getItem('activityLogs')) || [
    { id: 1, time: '2024-01-26 10:30:25', user: 'admin@tarpesona.com', action: 'Login', detail: 'User login ke sistem', ip: '192.168.1.1' },
    { id: 2, time: '2024-01-26 09:15:00', user: 'admin@tarpesona.com', action: 'Create', detail: 'Menambah user baru', ip: '192.168.1.1' }
];

function saveData() {
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('contents', JSON.stringify(contents));
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('mediaFiles', JSON.stringify(mediaFiles));
    localStorage.setItem('activityLogs', JSON.stringify(activityLogs));
}

// ==================== HELPER FUNCTIONS ====================
function showToast(message, type = 'success') {
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
        toastContainer.style.zIndex = '1100';
        document.body.appendChild(toastContainer);
    }
    
    const toastId = 'toast-' + Date.now();
    const bgColor = type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#4F46E5';
    
    const toastHTML = `
        <div id="${toastId}" class="toast align-items-center text-white border-0 mb-2" role="alert" style="background: ${bgColor};" data-bs-autohide="true" data-bs-delay="3000">
            <div class="d-flex">
                <div class="toast-body">
                    <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'} me-2"></i>
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>
    `;
    
    toastContainer.insertAdjacentHTML('beforeend', toastHTML);
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
    toastElement.addEventListener('hidden.bs.toast', () => toastElement.remove());
}

function updateNotificationCount() {
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const pendingContents = contents.filter(c => c.status === 'Draft').length;
    const total = pendingOrders + pendingContents;
    
    const notifCount = document.getElementById('notificationCount');
    const notifList = document.getElementById('notificationList');
    
    if (notifCount) notifCount.textContent = total;
    
    if (notifList) {
        if (total === 0) {
            notifList.innerHTML = '<div class="notification-item">Tidak ada notifikasi</div>';
        } else {
            let html = '';
            if (pendingOrders > 0) html += `<div class="notification-item"><div class="notification-title"><i class="fas fa-shopping-cart text-warning me-2"></i>${pendingOrders} pesanan pending</div></div>`;
            if (pendingContents > 0) html += `<div class="notification-item"><div class="notification-title"><i class="fas fa-file-alt text-info me-2"></i>${pendingContents} konten draft</div></div>`;
            notifList.innerHTML = html;
        }
    }
}

function addActivityLog(action, detail) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const newLog = {
        id: activityLogs.length + 1,
        time: new Date().toISOString().replace('T', ' ').slice(0, 19),
        user: currentUser?.email || 'system',
        action: action,
        detail: detail,
        ip: '127.0.0.1'
    };
    activityLogs.unshift(newLog);
    if (activityLogs.length > 100) activityLogs.pop();
    saveData();
}

// ==================== IMAGE PREVIEW HANDLER ====================
function setupImagePreview(imageInputId, previewContainerId, previewImageId) {
    const imageInput = document.getElementById(imageInputId);
    if (!imageInput) return;
    
    imageInput.addEventListener('change', function(e) {
        const previewContainer = document.getElementById(previewContainerId);
        const previewImage = document.getElementById(previewImageId);
        
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = function(event) {
                previewImage.src = event.target.result;
                previewContainer.style.display = 'block';
            };
            reader.readAsDataURL(e.target.files[0]);
        } else {
            previewContainer.style.display = 'none';
            previewImage.src = '';
        }
    });
}

// ==================== SIDEBAR ====================
function loadSidebar() {
    const sidebar = document.getElementById('sidebar-wrapper');
    if (!sidebar) return;
    
    const currentPath = window.location.pathname.split('/').pop();
    
    sidebar.innerHTML = `
        <div class="sidebar-header">
            <div class="sidebar-logo">
                <i class="fas fa-gem"></i>
                <span>Tarpesona</span>
            </div>
        </div>
        
        <div class="sidebar-search">
            <div class="input-group">
                <span class="input-group-text"><i class="fas fa-search"></i></span>
                <input type="text" class="form-control" placeholder="Search menu..." id="sidebarSearch">
            </div>
        </div>
        
        <div class="sidebar-menu">
            <div class="menu-item">
                <a href="dashboard.html" class="menu-link ${currentPath === 'dashboard.html' ? 'active' : ''}">
                    <i class="fas fa-tachometer-alt"></i>
                    <span>Dashboard</span>
                </a>
            </div>
            
            <div class="menu-dropdown" id="dropdownContent">
                <div class="menu-dropdown-toggle">
                    <div><i class="fas fa-newspaper me-2"></i>Content</div>
                    <i class="fas fa-chevron-right dropdown-icon"></i>
                </div>
                <div class="menu-dropdown-items">
                    <a href="content-list.html" class="menu-dropdown-item ${currentPath === 'content-list.html' ? 'active' : ''}">
                        <i class="fas fa-list"></i> All Content
                    </a>
                    <a href="content-add.html" class="menu-dropdown-item ${currentPath === 'content-add.html' ? 'active' : ''}">
                        <i class="fas fa-plus"></i> Add New
                    </a>
                </div>
            </div>
            
            <div class="menu-dropdown" id="dropdownEcommerce">
                <div class="menu-dropdown-toggle">
                    <div><i class="fas fa-store me-2"></i>E-commerce</div>
                    <i class="fas fa-chevron-right dropdown-icon"></i>
                </div>
                <div class="menu-dropdown-items">
                    <a href="products.html" class="menu-dropdown-item ${currentPath === 'products.html' ? 'active' : ''}">
                        <i class="fas fa-box"></i> Products
                    </a>
                    <a href="orders.html" class="menu-dropdown-item ${currentPath === 'orders.html' ? 'active' : ''}">
                        <i class="fas fa-shopping-cart"></i> Orders
                    </a>
                </div>
            </div>
            
            <div class="menu-dropdown" id="dropdownAdmin">
                <div class="menu-dropdown-toggle">
                    <div><i class="fas fa-shield-alt me-2"></i>Administration</div>
                    <i class="fas fa-chevron-right dropdown-icon"></i>
                </div>
                <div class="menu-dropdown-items">
                    <a href="users.html" class="menu-dropdown-item ${currentPath === 'users.html' ? 'active' : ''}">
                        <i class="fas fa-users"></i> Users
                    </a>
                    <a href="roles.html" class="menu-dropdown-item ${currentPath === 'roles.html' ? 'active' : ''}">
                        <i class="fas fa-key"></i> Role & Permission
                    </a>
                    <a href="activity-log.html" class="menu-dropdown-item ${currentPath === 'activity-log.html' ? 'active' : ''}">
                        <i class="fas fa-history"></i> Activity Log
                    </a>
                </div>
            </div>
            
            <div class="menu-item">
                <a href="media.html" class="menu-link ${currentPath === 'media.html' ? 'active' : ''}">
                    <i class="fas fa-images"></i>
                    <span>Media Library</span>
                </a>
            </div>
            
            <div class="menu-item">
                <a href="settings.html" class="menu-link ${currentPath === 'settings.html' ? 'active' : ''}">
                    <i class="fas fa-cog"></i>
                    <span>Settings</span>
                </a>
            </div>
            
            <div class="menu-item">
                <a href="reports.html" class="menu-link ${currentPath === 'reports.html' ? 'active' : ''}">
                    <i class="fas fa-chart-bar"></i>
                    <span>Reports</span>
                </a>
            </div>
            
            <!-- LOGOUT DI PALING BAWAH SIDEBAR -->
            <div class="menu-item" style="margin-top: 20px; border-top: 1px solid #334155; padding-top: 12px;">
                <a href="#" class="menu-link text-danger" id="sidebarLogoutBtn">
                    <i class="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                </a>
            </div>
        </div>
    `;
    
    // Setup dropdown toggles
    document.querySelectorAll('.menu-dropdown-toggle').forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const parent = toggle.closest('.menu-dropdown');
            parent.classList.toggle('open');
        });
    });
    
    // Setup search
    const searchInput = document.getElementById('sidebarSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const menuItems = document.querySelectorAll('.menu-item, .menu-dropdown');
            menuItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(searchTerm) || searchTerm === '') {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
    
    // Open dropdown based on current page
    if (currentPath && currentPath.includes('content')) {
        document.getElementById('dropdownContent')?.classList.add('open');
    }
    if (currentPath && (currentPath.includes('product') || currentPath.includes('order'))) {
        document.getElementById('dropdownEcommerce')?.classList.add('open');
    }
    if (currentPath && (currentPath.includes('user') || currentPath.includes('role') || currentPath.includes('activity'))) {
        document.getElementById('dropdownAdmin')?.classList.add('open');
    }
    
    // Setup Sidebar Logout Button
    const sidebarLogoutBtn = document.getElementById('sidebarLogoutBtn');
    if (sidebarLogoutBtn) {
        sidebarLogoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Tampilkan konfirmasi logout
            if (confirm('Apakah Anda yakin ingin keluar?')) {
                sessionStorage.removeItem('currentUser');
                addActivityLog('Logout', 'User logout dari sistem');
                showToast('Anda telah berhasil logout', 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 500);
            }
        });
    }
}

// ==================== LOGIN & REGISTER ====================
document.addEventListener('DOMContentLoaded', function() {
    loadSidebar();
    setupMenuToggle();
    loadCurrentUser();
    updateNotificationCount();
    
    // Setup image preview untuk halaman form
    setupImagePreview('contentImage', 'imagePreviewContainer', 'imagePreview');
    setupImagePreview('productImage', 'imagePreviewContainer', 'imagePreview');
    
    if (document.getElementById('loginForm')) setupLogin();
    if (document.getElementById('registerForm')) setupRegister();
    if (document.getElementById('statsCards')) loadDashboardStats();
    if (document.getElementById('trafficChart')) initTrafficChart();
    if (document.getElementById('visitorChart')) initReportCharts();
    if (document.getElementById('usersTableBody')) loadUsersTable();
    if (document.getElementById('contentsTableBody')) loadContentsTable();
    if (document.getElementById('productsTableBody')) loadProductsTable();
    if (document.getElementById('ordersTableBody')) loadOrdersTable();
    if (document.getElementById('mediaGrid')) loadMediaGrid();
    if (document.getElementById('addUserForm')) setupAddUserForm();
    if (document.getElementById('editUserForm')) setupEditUserForm();
    if (document.getElementById('addContentForm')) setupAddContentForm();
    if (document.getElementById('editContentForm')) setupEditContentForm();
    if (document.getElementById('addProductForm')) setupAddProductForm();
    if (document.getElementById('editProductForm')) setupEditProductForm();
    if (document.getElementById('profileForm')) setupProfileForm();
    if (document.getElementById('settingsForm')) setupSettingsForm();
    if (document.getElementById('activityLogBody')) loadActivityLogs();
    
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('currentUser');
            addActivityLog('Logout', 'User logout dari sistem');
            showToast('Logout berhasil!', 'success');
            setTimeout(() => window.location.href = 'index.html', 500);
        });
    }
});

function setupMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const sidebar = document.getElementById('sidebar-wrapper');
            const content = document.getElementById('page-content-wrapper');
            sidebar.classList.toggle('toggled');
            content.classList.toggle('expanded');
        });
    }
}

function loadCurrentUser() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const userNameSpan = document.getElementById('userNameDisplay');
    const welcomeName = document.getElementById('welcomeName');
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    
    if (currentUser) {
        if (userNameSpan) userNameSpan.textContent = currentUser.fullname.split(' ')[0];
        if (welcomeName) welcomeName.textContent = currentUser.fullname;
        if (profileName) profileName.textContent = currentUser.fullname;
        if (profileEmail) profileEmail.textContent = currentUser.email;
    } else if (!document.getElementById('loginForm') && !document.getElementById('registerForm')) {
        window.location.href = 'index.html';
    }
}

function setupLogin() {
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('loginPassword');
    if (togglePassword) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.type === 'password' ? 'text' : 'password';
            passwordInput.type = type;
            togglePassword.querySelector('i').classList.toggle('fa-eye');
            togglePassword.querySelector('i').classList.toggle('fa-eye-slash');
        });
    }
    
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const remember = document.getElementById('rememberMe')?.checked;
        
        const user = users.find(u => u.email === email && u.password === password && u.status === 'Active');
        
        if (user) {
            if (remember) localStorage.setItem('rememberedUser', JSON.stringify({ email, password }));
            sessionStorage.setItem('currentUser', JSON.stringify(user));
            addActivityLog('Login', `User ${user.email} login ke sistem`);
            showToast('Login berhasil! Selamat datang ' + user.fullname, 'success');
            setTimeout(() => window.location.href = 'dashboard.html', 1000);
        } else {
            showToast('Email atau password salah!', 'error');
        }
    });
    
    const remembered = localStorage.getItem('rememberedUser');
    if (remembered) {
        const user = JSON.parse(remembered);
        document.getElementById('loginEmail').value = user.email;
        document.getElementById('loginPassword').value = user.password;
        if (document.getElementById('rememberMe')) document.getElementById('rememberMe').checked = true;
    }
}

function setupRegister() {
    const toggleRegPassword = document.getElementById('toggleRegPassword');
    const regPassword = document.getElementById('regPassword');
    if (toggleRegPassword) {
        toggleRegPassword.addEventListener('click', () => {
            const type = regPassword.type === 'password' ? 'text' : 'password';
            regPassword.type = type;
            toggleRegPassword.querySelector('i').classList.toggle('fa-eye');
            toggleRegPassword.querySelector('i').classList.toggle('fa-eye-slash');
        });
    }
    
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const fullname = document.getElementById('fullname').value;
        const username = document.getElementById('username').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) return showToast('Password tidak cocok!', 'error');
        if (password.length < 6) return showToast('Password minimal 6 karakter!', 'error');
        if (users.find(u => u.email === email)) return showToast('Email sudah terdaftar!', 'error');
        
        const newUser = { id: users.length + 1, fullname, username, email, password, role: 'user', status: 'Active' };
        users.push(newUser);
        saveData();
        addActivityLog('Register', `User baru terdaftar: ${email}`);
        showToast('Registrasi berhasil! Silakan login.', 'success');
        setTimeout(() => window.location.href = 'index.html', 1500);
    });
}

// ==================== DASHBOARD ====================
function loadDashboardStats() {
    const totalUsersSpan = document.getElementById('totalUsers');
    const totalContentsSpan = document.getElementById('totalContents');
    const totalProductsSpan = document.getElementById('totalProducts');
    const totalRevenueSpan = document.getElementById('totalRevenue');
    const recentOrdersList = document.getElementById('recentOrdersList');
    
    if (totalUsersSpan) totalUsersSpan.textContent = users.filter(u => u.status === 'Active').length;
    if (totalContentsSpan) totalContentsSpan.textContent = contents.length;
    if (totalProductsSpan) totalProductsSpan.textContent = products.filter(p => p.status === 'Active').length;
    
    const revenue = orders.reduce((sum, o) => sum + o.total, 0);
    if (totalRevenueSpan) totalRevenueSpan.textContent = 'Rp ' + revenue.toLocaleString();
    
    if (recentOrdersList) {
        const recentOrders = orders.slice(-3).reverse();
        if (recentOrders.length === 0) {
            recentOrdersList.innerHTML = '<p class="text-center text-muted py-3">Belum ada pesanan</p>';
        } else {
            recentOrdersList.innerHTML = recentOrders.map(order => `
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom" style="border-color: #334155 !important;">
                    <div>
                        <strong class="text-light">${order.id}</strong><br>
                        <small class="text-muted">${order.customer}</small>
                    </div>
                    <div class="text-end">
                        <span class="badge ${order.status === 'Completed' ? 'badge-success' : 'badge-warning'}">${order.status}</span>
                        <br>
                        <small class="text-muted">Rp ${order.total.toLocaleString()}</small>
                    </div>
                </div>
            `).join('');
        }
    }
}

function initTrafficChart() {
    const ctx = document.getElementById('trafficChart')?.getContext('2d');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
                datasets: [{
                    label: 'Pengunjung',
                    data: [1250, 1890, 3020, 2510, 4250, 3890, 5120, 6280, 5840, 7120, 8950, 10250],
                    borderColor: '#4F46E5',
                    backgroundColor: 'rgba(79, 70, 229, 0.05)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#4F46E5',
                    pointBorderColor: '#1E293B',
                    pointRadius: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: { legend: { labels: { color: '#94A3B8' } } },
                scales: { y: { grid: { color: '#334155' }, ticks: { color: '#94A3B8' } }, x: { ticks: { color: '#94A3B8' } } }
            }
        });
    }
}

function initReportCharts() {
    const visitorCtx = document.getElementById('visitorChart')?.getContext('2d');
    if (visitorCtx) {
        new Chart(visitorCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
                datasets: [{
                    label: 'Visitors',
                    data: [1250, 1890, 3020, 2510, 4250, 3890],
                    backgroundColor: '#4F46E5',
                    borderRadius: 8
                }]
            },
            options: { responsive: true, plugins: { legend: { labels: { color: '#94A3B8' } } }, scales: { y: { ticks: { color: '#94A3B8' } }, x: { ticks: { color: '#94A3B8' } } } }
        });
    }
    
    const salesCtx = document.getElementById('salesChart')?.getContext('2d');
    if (salesCtx) {
        new Chart(salesCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
                datasets: [{
                    label: 'Penjualan (Rp)',
                    data: [5000000, 7500000, 12000000, 9800000, 18500000, 15200000],
                    borderColor: '#10B981',
                    backgroundColor: 'rgba(16, 185, 129, 0.05)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true
                }]
            },
            options: { responsive: true, plugins: { legend: { labels: { color: '#94A3B8' } } }, scales: { y: { ticks: { color: '#94A3B8' } }, x: { ticks: { color: '#94A3B8' } } } }
        });
    }
}

// ==================== USERS CRUD ====================
function loadUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td class="fw-medium">${user.fullname}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td><span class="badge ${user.role === 'admin' ? 'badge-primary' : 'badge-info'}">${user.role}</span></td>
            <td><span class="badge ${user.status === 'Active' ? 'badge-success' : 'badge-danger'}">${user.status}</span></td>
            <td>
                <a href="user-edit.html?id=${user.id}" class="btn btn-sm btn-outline-primary me-1"><i class="fas fa-edit"></i></a>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${user.id})"><i class="fas fa-trash"></i></button>
             </td>
        </tr>
    `).join('');
}

function deleteUser(id) {
    if (confirm('Yakin ingin menghapus user ini?')) {
        const user = users.find(u => u.id === id);
        users = users.filter(u => u.id !== id);
        saveData();
        addActivityLog('Delete User', `Menghapus user: ${user?.email}`);
        loadUsersTable();
        showToast('User berhasil dihapus!', 'success');
    }
}

function setupAddUserForm() {
    const form = document.getElementById('addUserForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const newUser = {
            id: users.length + 1,
            fullname: document.getElementById('fullname').value,
            username: document.getElementById('username').value,
            email: document.getElementById('email').value,
            password: document.getElementById('password').value,
            role: document.getElementById('role').value,
            status: document.getElementById('status').value
        };
        
        if (users.find(u => u.email === newUser.email)) {
            showToast('Email sudah terdaftar!', 'error');
            return;
        }
        
        users.push(newUser);
        saveData();
        addActivityLog('Add User', `Menambah user baru: ${newUser.email}`);
        showToast('User berhasil ditambahkan!', 'success');
        setTimeout(() => window.location.href = 'users.html', 1000);
    });
}

function setupEditUserForm() {
    const form = document.getElementById('editUserForm');
    if (!form) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const userId = parseInt(urlParams.get('id'));
    const user = users.find(u => u.id === userId);
    
    if (user) {
        document.getElementById('userId').value = user.id;
        document.getElementById('fullname').value = user.fullname;
        document.getElementById('username').value = user.username;
        document.getElementById('email').value = user.email;
        document.getElementById('role').value = user.role;
        document.getElementById('status').value = user.status;
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const id = parseInt(document.getElementById('userId').value);
        const index = users.findIndex(u => u.id === id);
        const newPassword = document.getElementById('password').value;
        
        if (index !== -1) {
            users[index] = {
                ...users[index],
                fullname: document.getElementById('fullname').value,
                username: document.getElementById('username').value,
                email: document.getElementById('email').value,
                role: document.getElementById('role').value,
                status: document.getElementById('status').value
            };
            if (newPassword) users[index].password = newPassword;
            
            saveData();
            addActivityLog('Edit User', `Mengupdate user: ${users[index].email}`);
            showToast('User berhasil diupdate!', 'success');
            setTimeout(() => window.location.href = 'users.html', 1000);
        }
    });
}

// ==================== CONTENTS CRUD WITH IMAGE ====================
function loadContentsTable() {
    const tbody = document.getElementById('contentsTableBody');
    if (!tbody) return;
    
    if (contents.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">Belum ada konten</td></tr>';
        return;
    }
    
    tbody.innerHTML = contents.map(content => `
        <tr>
            <td>${content.id}</td>
            <td>
                ${content.image ? 
                    `<img src="${content.image}" class="table-image-preview" alt="preview" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px;">` : 
                    `<div style="width: 50px; height: 50px; background: #334155; border-radius: 8px; display: flex; align-items: center; justify-content: center;"><i class="fas fa-image text-muted"></i></div>`
                }
            </td>
            <td class="fw-medium">${content.title}</td>
            <td>${content.category}</td>
            <td><span class="badge ${content.status === 'Published' ? 'badge-success' : 'badge-warning'}">${content.status}</span></td>
            <td>${content.date}</td>
            <td>
                <a href="content-edit.html?id=${content.id}" class="btn btn-sm btn-outline-primary me-1"><i class="fas fa-edit"></i></a>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteContent(${content.id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function deleteContent(id) {
    if (confirm('Yakin ingin menghapus konten ini?')) {
        const content = contents.find(c => c.id === id);
        contents = contents.filter(c => c.id !== id);
        saveData();
        addActivityLog('Delete Content', `Menghapus konten: ${content?.title}`);
        loadContentsTable();
        showToast('Konten berhasil dihapus!', 'success');
    }
}

function setupAddContentForm() {
    const form = document.getElementById('addContentForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const imageFile = document.getElementById('contentImage')?.files[0];
        
        const saveContent = (imageData = '') => {
            const newContent = {
                id: contents.length + 1,
                title: document.getElementById('title').value,
                category: document.getElementById('category').value,
                content: document.getElementById('content').value,
                status: document.getElementById('status').value,
                date: new Date().toISOString().split('T')[0],
                image: imageData
            };
            
            contents.push(newContent);
            saveData();
            addActivityLog('Add Content', `Menambah konten baru: ${newContent.title}`);
            showToast('Konten berhasil ditambahkan!', 'success');
            setTimeout(() => window.location.href = 'content-list.html', 1000);
        };
        
        if (imageFile) {
            const reader = new FileReader();
            reader.onload = function(event) {
                saveContent(event.target.result);
            };
            reader.readAsDataURL(imageFile);
        } else {
            saveContent();
        }
    });
}

function setupEditContentForm() {
    const form = document.getElementById('editContentForm');
    if (!form) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const contentId = parseInt(urlParams.get('id'));
    const content = contents.find(c => c.id === contentId);
    
    if (content) {
        document.getElementById('contentId').value = content.id;
        document.getElementById('title').value = content.title;
        document.getElementById('category').value = content.category;
        document.getElementById('content').value = content.content || '';
        document.getElementById('status').value = content.status;
        
        // Show existing image if any
        if (content.image) {
            const previewContainer = document.getElementById('imagePreviewContainer');
            const previewImage = document.getElementById('imagePreview');
            if (previewContainer && previewImage) {
                previewImage.src = content.image;
                previewContainer.style.display = 'block';
            }
        }
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const id = parseInt(document.getElementById('contentId').value);
        const index = contents.findIndex(c => c.id === id);
        const imageFile = document.getElementById('contentImage')?.files[0];
        
        const updateContent = (imageData = null) => {
            if (index !== -1) {
                contents[index] = {
                    ...contents[index],
                    title: document.getElementById('title').value,
                    category: document.getElementById('category').value,
                    content: document.getElementById('content').value,
                    status: document.getElementById('status').value,
                    date: new Date().toISOString().split('T')[0]
                };
                if (imageData !== null) {
                    contents[index].image = imageData;
                }
                
                saveData();
                addActivityLog('Edit Content', `Mengupdate konten: ${contents[index].title}`);
                showToast('Konten berhasil diupdate!', 'success');
                setTimeout(() => window.location.href = 'content-list.html', 1000);
            }
        };
        
        if (imageFile) {
            const reader = new FileReader();
            reader.onload = function(event) {
                updateContent(event.target.result);
            };
            reader.readAsDataURL(imageFile);
        } else {
            updateContent(null);
        }
    });
}

// ==================== PRODUCTS CRUD WITH IMAGE ====================
function loadProductsTable() {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;
    
    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">Belum ada produk</td></tr>';
        return;
    }
    
    tbody.innerHTML = products.map(product => `
        <tr>
            <td>${product.id}</td>
            <td>
                ${product.image ? 
                    `<img src="${product.image}" class="table-image-preview" alt="preview" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px;">` : 
                    `<div style="width: 50px; height: 50px; background: #334155; border-radius: 8px; display: flex; align-items: center; justify-content: center;"><i class="fas fa-box text-muted"></i></div>`
                }
            </td>
            <td class="fw-medium">${product.name}</td>
            <td>Rp ${product.price.toLocaleString()}</td>
            <td>${product.stock}</td>
            <td><span class="badge ${product.status === 'Active' ? 'badge-success' : 'badge-danger'}">${product.status}</span></td>
            <td>
                <a href="product-edit.html?id=${product.id}" class="btn btn-sm btn-outline-primary me-1"><i class="fas fa-edit"></i></a>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteProduct(${product.id})"><i class="fas fa-trash"></i></button>
            </td>
        </table>
    `).join('');
}

function deleteProduct(id) {
    if (confirm('Yakin ingin menghapus produk ini?')) {
        const product = products.find(p => p.id === id);
        products = products.filter(p => p.id !== id);
        saveData();
        addActivityLog('Delete Product', `Menghapus produk: ${product?.name}`);
        loadProductsTable();
        showToast('Produk berhasil dihapus!', 'success');
    }
}

function setupAddProductForm() {
    const form = document.getElementById('addProductForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const imageFile = document.getElementById('productImage')?.files[0];
        
        const saveProduct = (imageData = '') => {
            const newProduct = {
                id: products.length + 1,
                name: document.getElementById('name').value,
                price: parseInt(document.getElementById('price').value),
                stock: parseInt(document.getElementById('stock').value),
                description: document.getElementById('description').value,
                status: document.getElementById('status').value,
                image: imageData
            };
            
            products.push(newProduct);
            saveData();
            addActivityLog('Add Product', `Menambah produk baru: ${newProduct.name}`);
            showToast('Produk berhasil ditambahkan!', 'success');
            setTimeout(() => window.location.href = 'products.html', 1000);
        };
        
        if (imageFile) {
            const reader = new FileReader();
            reader.onload = function(event) {
                saveProduct(event.target.result);
            };
            reader.readAsDataURL(imageFile);
        } else {
            saveProduct();
        }
    });
}

function setupEditProductForm() {
    const form = document.getElementById('editProductForm');
    if (!form) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);
    
    if (product) {
        document.getElementById('productId').value = product.id;
        document.getElementById('name').value = product.name;
        document.getElementById('price').value = product.price;
        document.getElementById('stock').value = product.stock;
        document.getElementById('description').value = product.description || '';
        document.getElementById('status').value = product.status;
        
        // Show existing image if any
        if (product.image) {
            const previewContainer = document.getElementById('imagePreviewContainer');
            const previewImage = document.getElementById('imagePreview');
            if (previewContainer && previewImage) {
                previewImage.src = product.image;
                previewContainer.style.display = 'block';
            }
        }
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const id = parseInt(document.getElementById('productId').value);
        const index = products.findIndex(p => p.id === id);
        const imageFile = document.getElementById('productImage')?.files[0];
        
        const updateProduct = (imageData = null) => {
            if (index !== -1) {
                products[index] = {
                    ...products[index],
                    name: document.getElementById('name').value,
                    price: parseInt(document.getElementById('price').value),
                    stock: parseInt(document.getElementById('stock').value),
                    description: document.getElementById('description').value,
                    status: document.getElementById('status').value
                };
                if (imageData !== null) {
                    products[index].image = imageData;
                }
                
                saveData();
                addActivityLog('Edit Product', `Mengupdate produk: ${products[index].name}`);
                showToast('Produk berhasil diupdate!', 'success');
                setTimeout(() => window.location.href = 'products.html', 1000);
            }
        };
        
        if (imageFile) {
            const reader = new FileReader();
            reader.onload = function(event) {
                updateProduct(event.target.result);
            };
            reader.readAsDataURL(imageFile);
        } else {
            updateProduct(null);
        }
    });
}

// ==================== ORDERS ====================
function loadOrdersTable() {
    const tbody = document.getElementById('ordersTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = orders.map(order => `
        <tr>
            <td><strong>${order.id}</strong></td>
            <td>${order.customer}</td>
            <td>Rp ${order.total.toLocaleString()}</td>
            <td>
                <select class="form-select form-select-sm w-auto" onchange="updateOrderStatus('${order.id}', this.value)" style="background: #1E293B; border-color: #334155;">
                    <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                    <option value="Completed" ${order.status === 'Completed' ? 'selected' : ''}>Completed</option>
                    <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
            </td>
            <td>${order.date}</td>
            <td><button class="btn btn-sm btn-outline-info" onclick="viewOrderDetail('${order.id}')"><i class="fas fa-eye"></i></button></td>
        </tr>
    `).join('');
}

function updateOrderStatus(orderId, status) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = status;
        saveData();
        addActivityLog('Update Order', `Update status order ${orderId} menjadi ${status}`);
        updateNotificationCount();
        showToast('Status pesanan berhasil diupdate!', 'success');
    }
}

function viewOrderDetail(orderId) {
    const order = orders.find(o => o.id === orderId);
    const modalDiv = document.createElement('div');
    modalDiv.className = 'modal fade';
    modalDiv.id = 'tempModal';
    modalDiv.innerHTML = `
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Detail Pesanan</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <p><strong>Order ID:</strong> ${order.id}</p>
                    <p><strong>Customer:</strong> ${order.customer}</p>
                    <p><strong>Total:</strong> Rp ${order.total.toLocaleString()}</p>
                    <p><strong>Status:</strong> <span class="badge ${order.status === 'Completed' ? 'badge-success' : 'badge-warning'}">${order.status}</span></p>
                    <p><strong>Tanggal:</strong> ${order.date}</p>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" data-bs-dismiss="modal">Tutup</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modalDiv);
    const modal = new bootstrap.Modal(modalDiv);
    modal.show();
    modalDiv.addEventListener('hidden.bs.modal', () => modalDiv.remove());
}

// ==================== MEDIA LIBRARY ====================
function loadMediaGrid() {
    const grid = document.getElementById('mediaGrid');
    if (!grid) return;
    
    if (mediaFiles.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center py-5 text-muted">Belum ada media. Upload file pertama Anda!</div>';
        return;
    }
    
    grid.innerHTML = mediaFiles.map(media => `
        <div class="col-md-3">
            <div class="card text-center h-100">
                <div class="card-body py-4">
                    <i class="fas ${media.type === 'image' ? 'fa-image' : 'fa-file-pdf'} fa-3x mb-3" style="color: #4F46E5;"></i>
                    <p class="mb-1 fw-medium">${media.name}</p>
                    <small class="text-muted">${media.size} • ${media.date}</small>
                    <div class="mt-3">
                        <button class="btn btn-sm btn-outline-danger w-100" onclick="deleteMedia(${media.id})">
                            <i class="fas fa-trash me-1"></i>Hapus
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function uploadMedia() {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const newMedia = {
                id: mediaFiles.length + 1,
                name: file.name,
                type: file.type.startsWith('image') ? 'image' : 'file',
                size: (file.size / 1024).toFixed(1) + ' KB',
                date: new Date().toISOString().split('T')[0]
            };
            mediaFiles.push(newMedia);
            saveData();
            addActivityLog('Upload Media', `Upload file: ${file.name}`);
            loadMediaGrid();
            showToast('File berhasil diupload!', 'success');
        }
    };
    input.click();
}

function deleteMedia(id) {
    if (confirm('Hapus file ini?')) {
        const media = mediaFiles.find(m => m.id === id);
        mediaFiles = mediaFiles.filter(m => m.id !== id);
        saveData();
        addActivityLog('Delete Media', `Menghapus file: ${media?.name}`);
        loadMediaGrid();
        showToast('File berhasil dihapus!', 'success');
    }
}

// ==================== SETTINGS & EXPORT ====================
function exportData(type) {
    let data = [], filename = '';
    switch(type) {
        case 'users': data = users; filename = 'tarpesona_users.json'; break;
        case 'products': data = products; filename = 'tarpesona_products.json'; break;
        case 'orders': data = orders; filename = 'tarpesona_orders.json'; break;
    }
    
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    addActivityLog('Export Data', `Export data ${type}`);
    showToast(`Data ${type} berhasil diekspor!`, 'success');
}

function printReport() {
    window.print();
}

function setupSettingsForm() {
    const form = document.getElementById('settingsForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            addActivityLog('Update Settings', 'Mengupdate pengaturan website');
            showToast('Pengaturan berhasil disimpan!', 'success');
        });
    }
}

function setupProfileForm() {
    const form = document.getElementById('profileForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
            const newPassword = document.getElementById('newPassword').value;
            
            if (currentUser) {
                const userIndex = users.findIndex(u => u.id === currentUser.id);
                if (userIndex !== -1) {
                    users[userIndex].fullname = document.getElementById('fullname').value;
                    users[userIndex].email = document.getElementById('email').value;
                    users[userIndex].username = document.getElementById('username').value;
                    if (newPassword) users[userIndex].password = newPassword;
                    
                    saveData();
                    sessionStorage.setItem('currentUser', JSON.stringify(users[userIndex]));
                    addActivityLog('Update Profile', 'User mengupdate profile');
                    showToast('Profile berhasil diupdate!', 'success');
                    setTimeout(() => location.reload(), 1000);
                }
            }
        });
    }
}

function loadActivityLogs() {
    const tbody = document.getElementById('activityLogBody');
    if (!tbody) return;
    
    tbody.innerHTML = activityLogs.slice(0, 50).map(log => `
        <tr>
            <td>${log.time}</td>
            <td>${log.user}</td>
            <td><span class="badge ${log.action === 'Login' ? 'badge-primary' : log.action === 'Delete' ? 'badge-danger' : 'badge-info'}">${log.action}</span></td>
            <td>${log.detail}</td>
            <td>${log.ip}</td>
        </tr>
    `).join('');
}

// Initialize toast container
if (!document.querySelector('.toast-container')) {
    const container = document.createElement('div');
    container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    container.style.zIndex = '1100';
    document.body.appendChild(container);
}