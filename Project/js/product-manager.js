let products = JSON.parse(localStorage.getItem("myProducts")) || [
    {id:"SP001", name:"Samsung Galaxy X20", price:"21000000", quantity:"100", discount:"5", status:"Ngừng hoạt động", category:"Điện tử", image:"", detail:""},
    {id:"SP002", name:"iPhone 15 Pro", price:"25000000", quantity:"50", discount:"0", status:"Đang hoạt động", category:"Điện tử", image:"", detail:""},
    {id:"SP003", name:"Áo thun nam", price:"150000", quantity:"200", discount:"10", status:"Ngừng hoạt động", category:"Quần áo", image:"", detail:""},
    {id:"SP004", name:"Giày Nike Air", price:"2500000", quantity:"80", discount:"5", status:"Đang hoạt động", category:"Giày dép", image:"", detail:""},
    {id:"SP005", name:"Kính râm Rayban", price:"1200000", quantity:"60", discount:"0", status:"Đang hoạt động", category:"Kính mắt", image:"", detail:""},
    {id:"SP006", name:"Áo khoác nữ", price:"450000", quantity:"120", discount:"15", status:"Đang hoạt động", category:"Quần áo", image:"", detail:""},
    {id:"SP007", name:"Tai nghe Sony", price:"3500000", quantity:"40", discount:"5", status:"Ngừng hoạt động", category:"Điện tử", image:"", detail:""},
    {id:"SP008", name:"Balo thời trang", price:"750000", quantity:"90", discount:"10", status:"Đang hoạt động", category:"Thời trang nam", image:"", detail:""},
];

let editingId = null;
let currentPage = 1;
let sortField = null;
let sortOrder = "asc";
const itemsPerPage = 10;

const modalAdd = document.getElementById("modalOverlay");
const modalUp  = document.getElementById("modalOverlay-up");
const btnAdd   = document.getElementById("addProduct");
const btnUp    = document.getElementById("UpdateProduct");
const display  = document.getElementById("display");
const search   = document.getElementById("inputSearch");
const selectCategoryFilter = document.querySelector(".select-filter");
const selectStatusFilter   = document.querySelector(".product-filter");

const idAddEl       = () => document.getElementById("idAdd");
const nameAddEl     = () => document.getElementById("nameAdd");
const priceAddEl    = () => document.getElementById("priceAdd");
const quantityAddEl = () => document.getElementById("quantityAdd");
const discountAddEl = () => document.getElementById("discountAdd");
const imageAddEl    = () => document.getElementById("imageAdd");
const AddCategory   = document.getElementById("form-input-add");

const idUpEl       = () => document.getElementById("idUp");
const nameUpEl     = () => document.getElementById("nameUp");
const priceUpEl    = () => document.getElementById("priceUp");
const quantityUpEl = () => document.getElementById("quantityUp");
const discountUpEl = () => document.getElementById("discountUp");
const imageUpEl    = () => document.getElementById("imageUp");
const UpCategory   = document.getElementById("form-input-up");

function formAddOpen() {
    modalAdd.classList.add("active");
    loadCategories(AddCategory);
}
function formAddClose() {
    modalAdd.classList.remove("active");
    clearErrorsAdd();
}
function formUpOpen(id) {
    editingId = id;
    const pro = products.find(p => p.id === id);
    if (!pro) return;

    loadCategories(UpCategory, pro.category);

    idUpEl().value       = pro.id;
    nameUpEl().value     = pro.name;
    priceUpEl().value    = pro.price;
    quantityUpEl().value = pro.quantity;
    discountUpEl().value = pro.discount;
    imageUpEl().value    = pro.image || "";

    const radios = modalUp.querySelectorAll("input[name='statusUp']");
    radios.forEach(r => { r.checked = r.value === pro.status; });

    modalUp.classList.add("active");
}
function formUpClose() {
    modalUp.classList.remove("active");
    editingId = null;
    clearErrorsUp();
}

function loadCategories(selectEl, selectedValue = "") {
    if (!selectEl) return;
    selectEl.innerHTML = '<option value="">-- Chọn danh mục --</option>';
    const cats = JSON.parse(localStorage.getItem("myCategories")) || [];
    cats.forEach(cat => {
        const opt = document.createElement("option");
        opt.value = cat.name;
        opt.textContent = cat.name;
        if (cat.name === selectedValue) opt.selected = true;
        selectEl.appendChild(opt);
    });
}

btnAdd.addEventListener("click", function(e) {
    e.preventDefault();
    if (!validateAdd()) return;

    const id       = idAddEl().value.trim();
    const name     = nameAddEl().value.trim();
    const price    = parseFloat(priceAddEl().value);
    const quantity = parseInt(quantityAddEl().value);
    const discount = parseInt(discountAddEl().value);
    const image    = imageAddEl().value.trim();
    const detail   = document.getElementById("detailAdd") ? document.getElementById("detailAdd").value.trim() : "";
    const status   = modalAdd.querySelector("input[name='statusAdd']:checked").value;
    const category = AddCategory.value;

    const newPro = { id, name, price, quantity, discount, image, detail, status, category };
    products.push(newPro);
    localStorage.setItem("myProducts", JSON.stringify(products));

    showToast("Thêm sản phẩm thành công!");
    resetAddForm();
    formAddClose();
    renderProducts(products);
});

function resetAddForm() {
    idAddEl().value       = "";
    nameAddEl().value     = "";
    priceAddEl().value    = "10000000";
    quantityAddEl().value = "1";
    discountAddEl().value = "0";
    imageAddEl().value    = "";
    if (document.getElementById("detailAdd")) document.getElementById("detailAdd").value = "";
    const def = modalAdd.querySelector("input[name='statusAdd'][value='Đang hoạt động']");
    if (def) def.checked = true;
    if (AddCategory) AddCategory.value = "";
    clearErrorsAdd();
}

btnUp.addEventListener("click", function(e) {
    e.preventDefault();
    if (!validateUpdate()) return;

    const newId       = idUpEl().value.trim();
    const newName     = nameUpEl().value.trim();
    const newPrice    = parseFloat(priceUpEl().value);
    const newQuantity = parseInt(quantityUpEl().value);
    const newDiscount = parseInt(discountUpEl().value);
    const newImage    = imageUpEl().value.trim();
    const newDetail   = document.getElementById("detailUp") ? document.getElementById("detailUp").value.trim() : "";
    const newStatus   = modalUp.querySelector("input[name='statusUp']:checked").value;
    const newCategory = UpCategory ? UpCategory.value : "";

    const idx = products.findIndex(p => p.id === editingId);
    if (idx !== -1) {
        products[idx] = { id: newId, name: newName, price: newPrice, quantity: newQuantity, discount: newDiscount, image: newImage, detail: newDetail, status: newStatus, category: newCategory };
    }

    localStorage.setItem("myProducts", JSON.stringify(products));
    showToast("Cập nhật sản phẩm thành công!");
    formUpClose();
    renderProducts(products);
});

function deleteProduct(id) {
    if (!confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${id}" không?`)) return;
    products = products.filter(p => p.id !== id);
    localStorage.setItem("myProducts", JSON.stringify(products));

    // Adjust page if needed
    const filtered = getFiltered();
    const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
    if (currentPage > totalPages) currentPage = totalPages;

    renderProducts(products);
}

function sortProduct(field) {
    if (sortField === field) {
        if (sortOrder === "asc") {
            sortOrder = "desc";
        } else {
            sortField = null;
            sortOrder = "asc";
        }
    } else {
        sortField = field;
        sortOrder = "asc";
    }
    currentPage = 1;
    renderProducts(products);
}

function getFiltered() {
    const key = search.value.trim().toLowerCase();
    const catFilter    = selectCategoryFilter ? selectCategoryFilter.value : "Tất cả";
    const statusFilter = selectStatusFilter   ? selectStatusFilter.value   : "Tất cả";

    return products.filter(p => {
        const matchName     = p.name.toLowerCase().includes(key);
        const matchCategory = catFilter === "Lọc theo danh mục" || catFilter === "Tất cả" || p.category === catFilter;
        const matchStatus   = statusFilter === "Tất cả" || p.status === statusFilter;
        return matchName && matchCategory && matchStatus;
    });
}

function renderProducts(list) {
    display.innerHTML = "";

    let find = getFiltered();

    if (sortField) {
        find.sort((a, b) => {
            let valA = a[sortField];
            let valB = b[sortField];
            if (!isNaN(valA) && !isNaN(valB)) {
                valA = parseFloat(valA);
                valB = parseFloat(valB);
                return sortOrder === "asc" ? valA - valB : valB - valA;
            }
            return sortOrder === "asc"
                ? String(valA).localeCompare(String(valB), "vi")
                : String(valB).localeCompare(String(valA), "vi");
        });
    }

    const totalPages = Math.ceil(find.length / itemsPerPage) || 1;
    if (currentPage > totalPages) currentPage = totalPages;

    const start    = (currentPage - 1) * itemsPerPage;
    const pageData = find.slice(start, start + itemsPerPage);

    pageData.forEach(value => {
        const isActive = value.status === "Đang hoạt động";
        display.innerHTML += `<tr>
              <td>${value.id}</td>
              <td>${value.name}</td>
              <td>${Number(value.price).toLocaleString("vi-VN")} đ</td>
              <td>${value.quantity}</td>
              <td>${value.discount}%</td>
              <td><span class="badge ${isActive ? 'badge-active' : 'badge-inactive'}">● ${value.status}</span></td>
              <td class="actions">
                <button class="btn-delete" onclick="deleteProduct('${value.id}')"><i class="fa-regular fa-trash-can"></i></button>
                <button class="btn-edit" onclick="formUpOpen('${value.id}')"><i class="fa-solid fa-pencil"></i></button>
              </td>
            </tr>`;
    });

    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    const container = document.getElementById("number-pages") || document.querySelector(".number-pages");
    if (!container) return;
    container.innerHTML = "";

    const prevBtn = document.createElement("button");
    prevBtn.className = "page-btn";
    prevBtn.innerHTML = '<i class="fa-solid fa-arrow-left"></i>';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => { if (currentPage > 1) { currentPage--; renderProducts(products); } };
    container.appendChild(prevBtn);

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.className = "page-btn" + (i === currentPage ? " page-btn-active" : "");
        btn.textContent = i;
        btn.onclick = function() { currentPage = i; renderProducts(products); };
        container.appendChild(btn);
    }

    // Next button
    const nextBtn = document.createElement("button");
    nextBtn.className = "page-btn";
    nextBtn.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => { if (currentPage < totalPages) { currentPage++; renderProducts(products); } };
    container.appendChild(nextBtn);
}

function validateAdd() {
    clearErrorsAdd();
    let isValid = true;

    const id       = idAddEl().value.trim();
    const name     = nameAddEl().value.trim();
    const price    = priceAddEl().value.trim();
    const quantity = quantityAddEl().value.trim();
    const image    = imageAddEl() ? imageAddEl().value.trim() : "";

    if (!id) {
        showError(idAddEl(), "idAdd-err", "Vui lòng nhập mã sản phẩm.");
        isValid = false;
    } else if (products.some(p => p.id === id)) {
        showError(idAddEl(), "idAdd-err", "Mã sản phẩm đã trùng.");
        isValid = false;
    }

    if (!name) {
        showError(nameAddEl(), "nameAdd-err", "Vui lòng nhập tên sản phẩm.");
        isValid = false;
    } else if (products.some(p => p.name === name)) {
        showError(nameAddEl(), "nameAdd-err", "Tên sản phẩm đã trùng.");
        isValid = false;
    }

    if (!price || isNaN(price) || parseFloat(price) <= 0) {
        showError(priceAddEl(), "priceAdd-err", "Giá sản phẩm phải là số và lớn hơn 0.");
        isValid = false;
    }

    if (!quantity || isNaN(quantity) || parseInt(quantity) < 0 || !Number.isInteger(parseFloat(quantity))) {
        showError(quantityAddEl(), "quantityAdd-err", "Số lượng tồn kho phải là số nguyên dương.");
        isValid = false;
    }

    if (image && !isValidImageUrl(image)) {
        showError(imageAddEl(), "imageAdd-err", "Hình ảnh phải đúng định dạng (JPG, PNG, WebP).");
        isValid = false;
    }

    if (isValid) {
        // Setup live validation
        document.getElementById("form-add") && document.getElementById("form-add").addEventListener("input", liveValidateAdd);
    }

    return isValid;
}

function liveValidateAdd() {
    clearErrorsAdd();
    const id       = idAddEl().value.trim();
    const name     = nameAddEl().value.trim();
    const price    = priceAddEl().value.trim();
    const quantity = quantityAddEl().value.trim();
    const image    = imageAddEl() ? imageAddEl().value.trim() : "";

    if (!id) showError(idAddEl(), "idAdd-err", "Vui lòng nhập mã sản phẩm.");
    else if (products.some(p => p.id === id)) showError(idAddEl(), "idAdd-err", "Mã sản phẩm đã trùng.");

    if (!name) showError(nameAddEl(), "nameAdd-err", "Vui lòng nhập tên sản phẩm.");
    else if (products.some(p => p.name === name)) showError(nameAddEl(), "nameAdd-err", "Tên sản phẩm đã trùng.");

    if (!price || isNaN(price) || parseFloat(price) <= 0) showError(priceAddEl(), "priceAdd-err", "Giá sản phẩm phải là số và lớn hơn 0.");

    if (!quantity || isNaN(quantity) || parseInt(quantity) < 0 || !Number.isInteger(parseFloat(quantity)))
        showError(quantityAddEl(), "quantityAdd-err", "Số lượng tồn kho phải là số nguyên dương.");

    if (image && !isValidImageUrl(image)) showError(imageAddEl(), "imageAdd-err", "Hình ảnh phải đúng định dạng (JPG, PNG, WebP).");
}

function validateUpdate() {
    clearErrorsUp();
    let isValid = true;

    const newId    = idUpEl().value.trim();
    const newName  = nameUpEl().value.trim();
    const price    = priceUpEl().value.trim();
    const quantity = quantityUpEl().value.trim();
    const image    = imageUpEl() ? imageUpEl().value.trim() : "";

    if (!newId) {
        showError(idUpEl(), "idUp-err", "Vui lòng nhập mã sản phẩm.");
        isValid = false;
    } else if (products.some(p => p.id === newId && p.id !== editingId)) {
        showError(idUpEl(), "idUp-err", "Mã sản phẩm đã trùng.");
        isValid = false;
    }

    if (!newName) {
        showError(nameUpEl(), "nameUp-err", "Vui lòng nhập tên sản phẩm.");
        isValid = false;
    } else if (products.some(p => p.name === newName && p.id !== editingId)) {
        showError(nameUpEl(), "nameUp-err", "Tên sản phẩm đã trùng.");
        isValid = false;
    }

    if (!price || isNaN(price) || parseFloat(price) <= 0) {
        showError(priceUpEl(), "priceUp-err", "Giá sản phẩm phải là số và lớn hơn 0.");
        isValid = false;
    }

    if (!quantity || isNaN(quantity) || parseInt(quantity) < 0 || !Number.isInteger(parseFloat(quantity))) {
        showError(quantityUpEl(), "quantityUp-err", "Số lượng tồn kho phải là số nguyên dương.");
        isValid = false;
    }

    if (image && !isValidImageUrl(image)) {
        showError(imageUpEl(), "imageUp-err", "Hình ảnh phải đúng định dạng (JPG, PNG, WebP).");
        isValid = false;
    }

    if (isValid) {
        document.getElementById("form-up") && document.getElementById("form-up").addEventListener("input", liveValidateUp);
    }

    return isValid;
}

function liveValidateUp() {
    clearErrorsUp();
    const newId    = idUpEl().value.trim();
    const newName  = nameUpEl().value.trim();
    const price    = priceUpEl().value.trim();
    const quantity = quantityUpEl().value.trim();
    const image    = imageUpEl() ? imageUpEl().value.trim() : "";

    if (!newId) showError(idUpEl(), "idUp-err", "Vui lòng nhập mã sản phẩm.");
    else if (products.some(p => p.id === newId && p.id !== editingId)) showError(idUpEl(), "idUp-err", "Mã sản phẩm đã trùng.");

    if (!newName) showError(nameUpEl(), "nameUp-err", "Vui lòng nhập tên sản phẩm.");
    else if (products.some(p => p.name === newName && p.id !== editingId)) showError(nameUpEl(), "nameUp-err", "Tên sản phẩm đã trùng.");

    if (!price || isNaN(price) || parseFloat(price) <= 0) showError(priceUpEl(), "priceUp-err", "Giá sản phẩm phải là số và lớn hơn 0.");

    if (!quantity || isNaN(quantity) || parseInt(quantity) < 0 || !Number.isInteger(parseFloat(quantity)))
        showError(quantityUpEl(), "quantityUp-err", "Số lượng tồn kho phải là số nguyên dương.");

    if (image && !isValidImageUrl(image)) showError(imageUpEl(), "imageUp-err", "Hình ảnh phải đúng định dạng (JPG, PNG, WebP).");
}

// ===================== HELPER: IMAGE FORMAT CHECK =====================
function isValidImageUrl(url) {
    return /\.(jpg|jpeg|png|webp)(\?.*)?$/i.test(url);
}

function showError(inputEl, errId, mes) {
    if (!inputEl) return;
    inputEl.classList.add("invalid");
    const errEl = document.getElementById(errId);
    if (errEl) {
        errEl.textContent = mes || "Vui lòng nhập thông tin.";
        errEl.classList.add("show");
    }
}

function clearErrorsAdd() {
    modalAdd.querySelectorAll(".error-msg").forEach(el => el.classList.remove("show"));
    modalAdd.querySelectorAll("input, select, textarea").forEach(el => el.classList.remove("invalid"));
}

function clearErrorsUp() {
    modalUp.querySelectorAll(".error-msg").forEach(el => el.classList.remove("show"));
    modalUp.querySelectorAll("input, select, textarea").forEach(el => el.classList.remove("invalid"));
}

function showToast(message) {
    let toast = document.getElementById("toast-notify");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast-notify";
        toast.style.cssText = `
            position: fixed; bottom: 24px; right: 24px; z-index: 9999;
            background: #4caf50; color: #fff; padding: 12px 20px;
            border-radius: 8px; font-size: 14px; font-weight: 500;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            transition: opacity 0.4s;
        `;
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = "1";
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => { toast.style.opacity = "0"; }, 2500);
}

search.addEventListener("input", function() {
    currentPage = 1;
    renderProducts(products);
});

if (selectCategoryFilter) {
    selectCategoryFilter.addEventListener("change", function() {
        currentPage = 1;
        renderProducts(products);
    });
}

if (selectStatusFilter) {
    selectStatusFilter.addEventListener("change", function() {
        currentPage = 1;
        renderProducts(products);
    });
}

renderProducts(products);