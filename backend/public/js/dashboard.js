let products = [];
let currentProductId = null;
let categories = [];
/* ================= PRODUCTS ================= */

async function loadProducts() {
  const res = await fetch("/api/products", {
  headers: getAuthHeaders()
});
  const data = await res.json();

  products = data.products;

  const table = document.getElementById("productTable");
  table.innerHTML = "";

  products.forEach((p) => {
    table.innerHTML += `
      <tr>
        <td>${p.name}</td>
        <td>${p.price}</td>
        <td>${p.category?.name || "—"}</td>
        <td>
          <button onclick="editProduct('${p._id}')">Edit</button>
          <button onclick="deleteProduct('${p._id}')">Delete</button>
        </td>
      </tr>
    `;
  });
}



function showAddForm() {
  currentProductId = null;

  document.getElementById("name").value = "";
  document.getElementById("price").value = "";

  document.getElementById("productForm").style.display = "block";
}


async function editProduct(id) {
  try {
    const res = await fetch(`/api/products/${id}`, {
      headers: getAuthHeaders(),
    });

    const data = await res.json();
     console.log(data);
    if (!res.ok) {
      alert(data.message || "Failed to load product");
      return;
    }

    const product = data.product; 
    currentProductId = id;
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("image").value = "";
  document.getElementById("category").value = "";

    document.getElementById("name").value = product.name;
    document.getElementById("price").value = product.price;
    document.getElementById("image").value = product.image;
    document.getElementById("category").value = product.category._id;

    document.getElementById("productForm").style.display = "block";
  } catch (err) {
    console.log(err);
    alert("Server error");
  }
}


async function submitProduct() {
  const product = {
    name: document.getElementById("name").value,
    price: document.getElementById("price").value,
    image: document.getElementById("image").value,
    category: document.getElementById("category").value,
  };

  const isEdit = !!currentProductId;

  const url = isEdit
    ? `/api/products/${currentProductId}`
    : `/api/products`;

  const method = isEdit ? "PUT" : "POST";

  const res = await fetch(url, {
    method,
    headers: getAuthHeaders(),
    body: JSON.stringify(product),
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.message || "Error");
    return;
  }

  alert(isEdit ? "Updated ✅" : "Added ✅");

  currentProductId = null;
  document.getElementById("productForm").style.display = "none";

  loadProducts();
}

async function deleteProduct(id) {
  try {
    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Delete failed");
      return;
    }

    alert("Product deleted ✅");

    loadProducts();
  } catch (err) {
    console.log(err);
    alert("Server error");
  }
}
/* ================= CATEGORIES ================= */

async function loadCategoriesDropdown() {
  try {
    const res = await fetch("/api/categories");
    const data = await res.json();

    const select = document.getElementById("category");
    if (!select) return;

    select.innerHTML = "<option value=''>Select Category</option>";

    data.forEach((c) => {
      select.innerHTML += `
        <option value="${c._id}">
          ${c.name}
        </option>
      `;
    });
  } catch (err) {
    console.log(err);
  }
}

async function loadCategoriesTable() {
  try {
    const res = await fetch("/api/categories", {
      headers: getAuthHeaders(),
    });
    const data = await res.json();
    categories = data;
    const table = document.getElementById("categoryTable");
    if (!table) return;

    table.innerHTML = "";

    data.forEach((c) => {
      table.innerHTML += `
        <tr>
          <td>${c.name}</td>
          <td>
            <button onclick="editCategory('${c._id}', '${c.name}')">Edit</button>
            <button onclick="deleteCategory('${c._id}')">Delete</button>
          </td>
        </tr>
      `;
    });
  } catch (err) {
    console.log(err);
  }
}

/* ADD CATEGORY */
async function addCategory() {
  const name = prompt("Enter category name:");

  if (!name) return;

  await fetch("/api/categories", {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ name }),
  });

  await loadCategoriesTable();
}

//edit category
async function editCategory(id, oldName) {
  const newName = prompt("Edit category name:", oldName);

  if (!newName) return;
  const token = localStorage.getItem("token");

  await fetch(`/api/categories/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify({ name: newName }),
  });

  loadCategoriesTable();
  loadCategoriesDropdown(); 
}

//api for update category
async function updateCategory(id, name) {
  await fetch(`/api/categories/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),

    body: JSON.stringify({ name }),
  });

  loadCategoriesTable();
}
//delete category
async function deleteCategory(id) {
  try {
    await fetch(`/api/categories/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    loadCategoriesTable();
    loadCategoriesDropdown();
  } catch (err) {
    console.log(err);
  }
}


async function getAllOrders() {
  try {
    const res = await fetch("/api/orders", {
      method: "GET",
      headers: getAuthHeaders(),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Failed to load orders");
      return;
    }

    renderOrders(data.orders);
  } catch (err) {
    console.log(err);
    alert("Server error");
  }
}
function renderOrders(orders) {
  const box = document.getElementById("ordersTable");
  box.innerHTML = "";

  orders.forEach((order) => {
    box.innerHTML += `
      <div class="order-card">
        <h3>Order #${order._id}</h3>
        <p>Total: ${order.total}</p>
        <p>Status: ${order.status}</p>
        <p>Items: ${order.items.length}</p>
        <p>Customer-Email: ${order.user?.email || order.customerInfo?.email}</p>
      </div>
    `;
  });
}
//--------------

window.onload = () => {
  loadProducts();
  loadCategoriesDropdown();
  loadCategoriesTable();
};


function showSection(section) {
  document.getElementById("productsSection").style.display = "none";
  document.getElementById("categoriesSection").style.display = "none";
  document.getElementById("ordersSection").style.display = "none";

  document.getElementById(section).style.display = "block";
}

async function openOrders() {
  showSection("ordersSection");
  await getAllOrders();
}
function showProducts() {
  showSection("productsSection");
}

function showCategories() {
  showSection("categoriesSection");
}
function getAuthHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };
}
