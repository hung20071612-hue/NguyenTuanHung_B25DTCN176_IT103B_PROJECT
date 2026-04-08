let categories = JSON.parse(localStorage.getItem("myCategories")) || [
  { id: "DM001", name: "Quần áo",       status: "Đang hoạt động"    },
  { id: "DM002", name: "Kính mắt",      status: "Ngừng hoạt động"  },
  { id: "DM003", name: "Giày dép",      status: "Đang hoạt động"    },
  { id: "DM004", name: "Thời trang nam",status: "Ngừng hoạt động"  },
  { id: "DM005", name: "Thời trang nữ", status: "Ngừng hoạt động"  },
  { id: "DM006", name: "Hoa quả",       status: "Ngừng hoạt động"  },
  { id: "DM007", name: "Rau",           status: "Đang hoạt động"    },
  { id: "DM008", name: "Điện thoại",    status: "Ngừng hoạt động"  },
];
let editingId = null;
let currentPage = 1;
let sortField = null;
let sortOrder = "up";  
const itemsPerPage = 10;
const modalAdd = document.getElementById("modalOverlay");
const modalUp  = document.getElementById("modalOverlay-up");
const idIn     = document.getElementById("id-input");
const nameIn   = document.getElementById("name-input");
const btnAdd   = document.getElementById("btnAdd");
const cateUpId   = document.getElementById("id-update");
const cateUpName = document.getElementById("name-update");
const btnUpdate  = document.getElementById("btnUpdate");
const displayCate = document.getElementById("showCategories");
const inputSearch = document.getElementById("search");
const selectFilter = document.querySelector(".select-filter");
const formUp = document.getElementById("form-up")
const submit = document.getElementById("form");
inputSearch.addEventListener("input", function () {
  currentPage = 1;
  renderCate(categories);
});
selectFilter.addEventListener("change", function () {
  currentPage = 1;
  renderCate(categories);
});
btnAdd.addEventListener("click",function (e) {
  e.preventDefault();
  addCategories();
});
btnUpdate.addEventListener("click",function (e) {
  e.preventDefault();
  updateCate();
});
function renderFormAdd() {
  modalAdd.classList.add("active");
}
function closeFormAdd() {
  modalAdd.classList.remove("active");
}
function renderFormUp(id) {
  editingId = id;
  const cate = categories.find(c => c.id === id);
  if (!cate) return;
  cateUpId.value   = cate.id;
  cateUpName.value = cate.name;
  const radios = modalUp.querySelectorAll("input[name='status-up']");
  radios.forEach(radio => {
    radio.checked = radio.value === cate.status;
  });
  modalUp.classList.add("active");
}
function closeFormUp() {
  modalUp.classList.remove("active");
  editingId = null;
}
function addCategories () {
  if(!validate()) return;
  const id   = idIn.value.trim();
  const name = nameIn.value.trim();
  const status = modalAdd.querySelector("input[name='status-add']:checked").value; 
  
  let newCate = {
    id,
    name,
    status,
  }
  categories.push(newCate);
  localStorage.setItem("myCategories", JSON.stringify(categories));
  renderCate(categories);
  idIn.value = "";
  nameIn.value = "";
  const defaultRadio = modalAdd.querySelector("input[name='status-add'][value='Đang hoạt động']");
  if(defaultRadio) defaultRadio.checked = true;
  closeFormAdd();
};

 function updateCate() {

  if(!validateUpdate()) return;
  const newId   = cateUpId.value.trim();
  const newName = cateUpName.value.trim();

  const newStatus = modalUp.querySelector("input[name='status-up']:checked").value;

  const idx = categories.findIndex(c => c.id === editingId);
  if (idx !== -1) {
    categories[idx] = { id: newId, name: newName, status: newStatus };
  }

  localStorage.setItem("myCategories", JSON.stringify(categories));
  renderCate(categories);
  closeFormUp();
};

let deletingId = null;
 
function deleteCate(id) {
  deletingId = id;
  const cate = categories.find(c => c.id === id);
  if (!cate) return;
 
  const desc = document.querySelector("#modalConfirmDelete .confirm-desc");
  if (desc) {
    desc.innerHTML = `Bạn có chắc chắn muốn <strong>xóa danh mục</strong> "<strong>${cate.name}</strong>" không?`;
  }
 
  document.getElementById("modalConfirmDelete").classList.add("active");
}
 
function closeConfirmDelete() {
  document.getElementById("modalConfirmDelete").classList.remove("active");
  deletingId = null;
}
 
document.getElementById("btnConfirmDelete").addEventListener("click", function () {
  if (!deletingId) return;
 
  categories = categories.filter(c => c.id !== deletingId);
  localStorage.setItem("myCategories", JSON.stringify(categories));
 
  const key = inputSearch.value.trim().toLowerCase();
  const statusFilter = selectFilter.value;
  const filtered = categories.filter(v => {
    const matchName = v.name.trim().toLowerCase().includes(key);
    const matchStatus = statusFilter === "Tất cả" || v.status === statusFilter;
    return matchName && matchStatus;
  });
 
  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  if (currentPage > totalPages) currentPage = totalPages;
 
  closeConfirmDelete();
  renderCate(categories);
});

function sortCate(field) {
  if (sortField === field) {
    if (sortOrder === "up") {
      sortOrder = "desc";
    } else {
      sortField = null;
      sortOrder = "up";
    }
  } else {
    sortField = field;
    sortOrder = "up";
  }
  currentPage = 1;
  renderCate(categories);
}

function renderCate(list) {
  displayCate.innerHTML = "";
  let key = inputSearch.value.trim().toLowerCase();
  let statusFilter = selectFilter.value;
  let find = list.filter(value => {
    const matchName = value.name.trim().toLowerCase().includes(key);
    const matchStatus = statusFilter === "Tất cả" || value.status === statusFilter;
    return matchName && matchStatus;
  });

  // Sắp xếp
  if (sortField) {
    find.sort((a, b) => {
      if (sortOrder === "up") {
        return a[sortField].localeCompare(b[sortField], "vi");
      }
      return b[sortField].localeCompare(a[sortField], "vi");
    });
  }

  const totalPages = Math.ceil(find.length / itemsPerPage) || 1;
  if (currentPage > totalPages) currentPage = totalPages;
 
  // Cắt dữ liệu theo trang
  const start = (currentPage - 1) * itemsPerPage;
  const pageData = find.slice(start, start + itemsPerPage);
  pageData.forEach(value => {
    const isActive = value.status === "Đang hoạt động";
    displayCate.innerHTML += `
      <tr>
        <td>${value.id}</td>
        <td>${value.name}</td>
        <td>
          <span class="badge ${isActive ? 'badge-active' : 'badge-inactive'}">
            ● ${value.status}
          </span>
        </td>
        <td class="actions">
          <button class="btn-delete" onclick="deleteCate('${value.id}')">
            <i class="fa-regular fa-trash-can"></i>
          </button>
          <button class="btn-edit" onclick="renderFormUp('${value.id}')">
            <i class="fa-solid fa-pencil"></i>
          </button>
        </td>
      </tr>
    `;
  });
  renderPagination(totalPages);
}
function renderPagination(totalPages) {
  const container = document.getElementById("number-pages");
  container.innerHTML = "";
  
  const btnPrev = document.createElement("button");
btnPrev.className = "page-btn";
btnPrev.innerHTML = '<i class="fa-solid fa-arrow-left"></i>';
btnPrev.disabled = currentPage === 1;
btnPrev.onclick = function () { if (currentPage > 1) { currentPage--; renderCate(categories); } };
container.appendChild(btnPrev);

  // Các nút số trang
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.className = "page-btn" + (i === currentPage ? " page-btn-active" : "");
    btn.textContent = i;
    btn.onclick = function () {
      currentPage = i;
      renderCate(categories);
    };
    container.appendChild(btn);
  }

  const btnNext = document.createElement("button");
btnNext.className = "page-btn";
btnNext.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
btnNext.disabled = currentPage === totalPages;
btnNext.onclick = function () { if (currentPage < totalPages) { currentPage++; renderCate(categories); } };
container.appendChild(btnNext);
}
function validate() {
  submit.addEventListener("input",deleErrAdd);
  let isValid = true;
  document.querySelectorAll(".error-msg").forEach(el => el.classList.remove("show"));
  document.querySelectorAll("input").forEach(el => el.classList.remove("invalid"));
  if(!idIn.value){
    showError(idIn,"id-err");
    isValid = false;
  }
  if(!nameIn.value){
    showError(nameIn,"name-err");
    isValid = false;
  }
  let checkId = categories.some(value => value.id === idIn.value);
  let checkName = categories.some(value => value.name === nameIn.value);
  if(checkId){
    showError(idIn,"id-err","Id của bạn đã trùng");
    isValid = false;
  }
  if(checkName){
    showError(nameIn,"name-err","Tên danh mục của bạn bị trùng");
    isValid = false;
  }
  return isValid
}
function showError(inputEl, errId, mes) {
  inputEl.classList.add("invalid");
  const errEl = document.getElementById(errId);
  errEl.classList.add("show");
  if(mes){
    errEl.innerHTML = mes;
  }
}
function deleErrAdd(){
  document.querySelectorAll(".error-msg").forEach(el => el.classList.remove("show"));
  document.querySelectorAll("input").forEach(el => el.classList.remove("invalid"));
  if(!idIn.value){
    showError(idIn,"id-err");
  }
  if(!nameIn.value){
    showError(nameIn,"name-err");
  }
  let checkId = categories.some(value => value.id === idIn.value);
  let checkName = categories.some(value => value.name === nameIn.value);
  if(checkId){
    showError(idIn,"id-err","Id của bạn đã trùng");
  }
  if(checkName){
    showError(nameIn,"name-err","Tên danh mục của bạn bị trùng");
  }
}
function deleErrUp(){
  document.querySelectorAll(".error-msg").forEach(el => el.classList.remove("show"));
  document.querySelectorAll("input").forEach(el => el.classList.remove("invalid"));
  if(!cateUpId.value){
    showError(cateUpId,"idUp-err");
  }
  if(!cateUpName.value){
    showError(cateUpName,"nameUp-err");
  }
  if (categories.some(v => v.id === cateUpId.value && v.id !== editingId)) {
    showError(cateUpId, "idUp-err", "Id của bạn đã trùng"); 
  }
  if (categories.some(v => v.name === cateUpName.value && v.id !== editingId)) {
    showError(cateUpName, "nameUp-err", "Tên danh mục của bạn bị trùng"); 
  }
}
function validateUpdate(){
  formUp.addEventListener("input",deleErrUp);
  let isValid = true;
  if(!cateUpId.value){
    showError(cateUpId,"idUp-err");
    isValid = false;
  }
  if(!cateUpName.value){
    showError(cateUpName,"nameUp-err");
    isValid = false
  }
  if (categories.some(v => v.id === cateUpId.value && v.id !== editingId)) {
    showError(cateUpId, "idUp-err", "Id của bạn đã trùng"); 
    isValid = false;
  }
  if (categories.some(v => v.name === cateUpName.value && v.id !== editingId)) {
    showError(cateUpName, "nameUp-err", "Tên danh mục của bạn bị trùng"); 
    isValid = false;
  }

  return isValid;
}

renderCate(categories);