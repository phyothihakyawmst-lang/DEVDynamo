const IRONPULSE_API_BASE = localStorage.getItem("ironpulseApiBase") || "http://localhost:4000/api";
const IRONPULSE_TOKEN_KEY = "ironpulseToken";
const IRONPULSE_USER_KEY = "ironpulseUser";

function getAuthToken() {
    return localStorage.getItem(IRONPULSE_TOKEN_KEY) || "";
}

function getAuthUser() {
    try {
        return JSON.parse(localStorage.getItem(IRONPULSE_USER_KEY) || "null");
    } catch (_error) {
        return null;
    }
}

function setAuthSession({ token, user }) {
    if (token) localStorage.setItem(IRONPULSE_TOKEN_KEY, token);
    if (user) localStorage.setItem(IRONPULSE_USER_KEY, JSON.stringify(user));
}

function clearAuthSession() {
    localStorage.removeItem(IRONPULSE_TOKEN_KEY);
    localStorage.removeItem(IRONPULSE_USER_KEY);
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
}

async function apiRequest(path, options = {}) {
    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {})
    };
    const token = getAuthToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    const response = await fetch(`${IRONPULSE_API_BASE}${path}`, {
        ...options,
        headers,
        body: options.body && typeof options.body !== "string" ? JSON.stringify(options.body) : options.body
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || "API request failed");
    return data;
}

function requireLogin() {
    if (!getAuthToken()) {
        location.href = "auth.html";
        return false;
    }
    return true;
}

function wireAuthPage() {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const message = document.getElementById("authMessage");

    loginForm?.addEventListener("submit", async event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        try {
            const data = await apiRequest("/auth/login", {
                method: "POST",
                body: { email: form.get("email"), password: form.get("password") }
            });
            setAuthSession(data);
            location.href = data.user.role === "admin" ? "admin.html" : "profile.html";
        } catch (error) {
            if (message) message.textContent = error.message;
        }
    });

    registerForm?.addEventListener("submit", async event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        try {
            const data = await apiRequest("/auth/register", {
                method: "POST",
                body: {
                    name: form.get("name"),
                    email: form.get("email"),
                    phone: form.get("phone"),
                    password: form.get("password")
                }
            });
            setAuthSession(data);
            location.href = "profile.html";
        } catch (error) {
            if (message) message.textContent = error.message;
        }
    });
}

async function wireProfilePage() {
    if (!requireLogin()) return;
    const userBox = document.getElementById("profileUser");
    const ordersBox = document.getElementById("profileOrders");
    const addressForm = document.getElementById("addressForm");
    const addressesBox = document.getElementById("profileAddresses");
    const profileForm = document.getElementById("profileForm");
    const message = document.getElementById("profileMessage");
    const logout = document.getElementById("logoutButton");

    logout?.addEventListener("click", () => {
        clearAuthSession();
        location.href = "index.html";
    });

    try {
        const { user } = await apiRequest("/auth/me");
        setAuthSession({ user });
        if (userBox) userBox.textContent = `${user.name} / ${user.email} / ${user.role}`;
        if (profileForm) {
            profileForm.elements.name.value = user.name || "";
            profileForm.elements.phone.value = user.phone || "";
        }
    } catch (error) {
        if (message) message.textContent = error.message;
    }

    profileForm?.addEventListener("submit", async event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        try {
            const data = await apiRequest("/auth/me", {
                method: "PATCH",
                body: { name: form.get("name"), phone: form.get("phone") }
            });
            setAuthSession(data);
            if (message) message.textContent = "Profile updated.";
        } catch (error) {
            if (message) message.textContent = error.message;
        }
    });

    try {
        const { orders } = await apiRequest("/orders/mine");
        if (ordersBox) {
            ordersBox.innerHTML = orders.length
                ? orders.map(order => `<div class="account-list-row"><strong>${escapeHTML(order.order_number)}</strong><span>${escapeHTML(order.status)}</span><b>${Number(order.total).toLocaleString("en-US")} MMK</b></div>`).join("")
                : `<p class="empty-state">No backend orders yet.</p>`;
        }
    } catch (error) {
        if (ordersBox) ordersBox.innerHTML = `<p class="empty-state">${error.message}</p>`;
    }

    async function loadAddresses() {
        const { addresses } = await apiRequest("/addresses");
        if (!addressesBox) return;
        addressesBox.innerHTML = addresses.length
            ? addresses.map(address => `
                <div class="account-list-row account-list-row-stack">
                    <div>
                        <strong>${escapeHTML(address.label)}${address.is_default ? " / Default" : ""}</strong>
                        <span>${escapeHTML(address.recipient_name)} / ${escapeHTML(address.phone)}</span>
                        <p>${escapeHTML(address.address)}</p>
                    </div>
                    <button class="mini-button danger-text" type="button" data-delete-address="${address.id}">Delete</button>
                </div>
            `).join("")
            : `<p class="empty-state">No saved addresses yet.</p>`;
    }

    addressForm?.addEventListener("submit", async event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        try {
            await apiRequest("/addresses", {
                method: "POST",
                body: {
                    label: form.get("label"),
                    recipientName: form.get("recipientName"),
                    phone: form.get("phone"),
                    address: form.get("address"),
                    mapUrl: form.get("mapUrl"),
                    isDefault: form.get("isDefault") === "on"
                }
            });
            event.currentTarget.reset();
            event.currentTarget.elements.label.value = "Home";
            if (message) message.textContent = "Address saved.";
            await loadAddresses();
        } catch (error) {
            if (message) message.textContent = error.message;
        }
    });

    addressesBox?.addEventListener("click", async event => {
        const button = event.target.closest("[data-delete-address]");
        if (!button) return;
        try {
            await apiRequest(`/addresses/${button.dataset.deleteAddress}`, { method: "DELETE" });
            if (message) message.textContent = "Address deleted.";
            await loadAddresses();
        } catch (error) {
            if (message) message.textContent = error.message;
        }
    });

    try {
        await loadAddresses();
    } catch (error) {
        if (addressesBox) addressesBox.innerHTML = `<p class="empty-state">${error.message}</p>`;
    }
}

async function wireAdminPage() {
    if (!requireLogin()) return;
    const user = getAuthUser();
    if (user?.role !== "admin") {
        location.href = "profile.html";
        return;
    }

    const ordersBox = document.getElementById("adminOrders");
    const productsBox = document.getElementById("adminProducts");
    const productForm = document.getElementById("adminProductForm");
    const message = document.getElementById("adminMessage");
    const productSubmit = document.getElementById("adminProductSubmit");
    const productReset = document.getElementById("adminProductReset");
    document.getElementById("adminLogout")?.addEventListener("click", () => {
        clearAuthSession();
        location.href = "index.html";
    });

    async function loadOrders() {
        const { orders } = await apiRequest("/orders/admin");
        if (ordersBox) {
            ordersBox.innerHTML = orders.length
                ? orders.map(order => `
                    <div class="account-list-row admin-order-row">
                        <strong>${escapeHTML(order.order_number)}</strong>
                        <span>${escapeHTML(order.customer_name)} / ${Number(order.total).toLocaleString("en-US")} MMK</span>
                        <select data-order-status="${order.id}" aria-label="Order status">
                            ${["pending", "confirmed", "delivering", "completed", "cancelled"].map(status =>
                                `<option value="${status}" ${status === order.status ? "selected" : ""}>${status}</option>`
                            ).join("")}
                        </select>
                    </div>
                `).join("")
                : `<p class="empty-state">No backend orders yet.</p>`;
        }
    }

    async function loadProducts() {
        const { products } = await apiRequest("/products");
        if (productsBox) {
            productsBox.innerHTML = products.length
                ? products.map(product => `
                    <div class="account-list-row account-list-row-stack">
                        <div>
                            <strong>${escapeHTML(product.name)}</strong>
                            <span>${escapeHTML(product.category)} / ${escapeHTML(product.brand || "IRONPULSE")} / ${Number(product.price).toLocaleString("en-US")} MMK</span>
                            <p>${Number(product.stock || 0)} in stock</p>
                        </div>
                        <div class="account-row-actions">
                            <button class="mini-button" type="button" data-edit-product="${product.id}">Edit</button>
                            <button class="mini-button danger-text" type="button" data-delete-product="${product.id}">Delete</button>
                        </div>
                    </div>
                `).join("")
                : `<p class="empty-state">No backend products yet.</p>`;
        }
        return products;
    }

    function resetProductForm() {
        productForm?.reset();
        if (productForm?.elements.id) productForm.elements.id.value = "";
        if (productSubmit) productSubmit.textContent = "Add Product";
        if (productReset) productReset.hidden = true;
    }

    function fillProductForm(product) {
        if (!productForm) return;
        productForm.elements.id.value = product.id;
        productForm.elements.name.value = product.name || "";
        productForm.elements.category.value = product.category || "";
        productForm.elements.brand.value = product.brand || "";
        productForm.elements.goal.value = product.goal || "";
        productForm.elements.price.value = product.price || 0;
        productForm.elements.stock.value = product.stock || 0;
        productForm.elements.image.value = product.image || "";
        productForm.elements.badge.value = product.badge || "";
        productForm.elements.description.value = product.review || "";
        if (productSubmit) productSubmit.textContent = "Save Product";
        if (productReset) productReset.hidden = false;
        productForm.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    ordersBox?.addEventListener("change", async event => {
        const select = event.target.closest("[data-order-status]");
        if (!select) return;
        try {
            await apiRequest(`/orders/admin/${select.dataset.orderStatus}/status`, {
                method: "PATCH",
                body: { status: select.value }
            });
            if (message) message.textContent = "Order status updated.";
        } catch (error) {
            if (message) message.textContent = error.message;
            await loadOrders();
        }
    });

    productsBox?.addEventListener("click", async event => {
        const editButton = event.target.closest("[data-edit-product]");
        const deleteButton = event.target.closest("[data-delete-product]");
        try {
            if (editButton) {
                const products = await loadProducts();
                const product = products.find(item => String(item.id) === String(editButton.dataset.editProduct));
                if (product) fillProductForm(product);
            }
            if (deleteButton) {
                await apiRequest(`/products/${deleteButton.dataset.deleteProduct}`, { method: "DELETE" });
                if (message) message.textContent = "Product deleted.";
                await loadProducts();
            }
        } catch (error) {
            if (message) message.textContent = error.message;
        }
    });

    productReset?.addEventListener("click", resetProductForm);

    productForm?.addEventListener("submit", async event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const id = form.get("id");
        const body = {
            name: form.get("name"),
            category: form.get("category"),
            brand: form.get("brand"),
            goal: form.get("goal"),
            price: form.get("price"),
            stock: form.get("stock"),
            image: form.get("image"),
            badge: form.get("badge"),
            description: form.get("description")
        };
        try {
            await apiRequest(id ? `/products/${id}` : "/products", {
                method: id ? "PATCH" : "POST",
                body
            });
            resetProductForm();
            if (message) message.textContent = id ? "Product updated." : "Product added.";
            await loadProducts();
        } catch (error) {
            if (message) message.textContent = error.message;
        }
    });

    try {
        await Promise.all([loadOrders(), loadProducts()]);
    } catch (error) {
        if (ordersBox) ordersBox.innerHTML = `<p class="empty-state">${error.message}</p>`;
        if (productsBox) productsBox.innerHTML = `<p class="empty-state">${error.message}</p>`;
    }
}

if (document.body.dataset.page === "auth") wireAuthPage();
if (document.body.dataset.page === "profile") wireProfilePage();
if (document.body.dataset.page === "admin") wireAdminPage();
