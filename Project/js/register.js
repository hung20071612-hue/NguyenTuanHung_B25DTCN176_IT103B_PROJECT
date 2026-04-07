let users = JSON.parse(localStorage.getItem("MyUsers")) || [];
let lastNameU = document.getElementById("lastName");
let fistNameU = document.getElementById("firstName");
let emailU = document.getElementById("email");
let passwordU = document.getElementById("password");
let confirmPassU = document.getElementById("confirm");
let acceptService = document.getElementById("terms")
let submit = document.getElementById("registerForm");
let checkboxU = document.getElementById("checkBoxErr")
submit.addEventListener("submit",addUser);
function addUser(e){
    e.preventDefault();
    if (!validate()) return;
    let id = users.length !== 0 ? users[users.length - 1].id + 1 : 1
    let newUser = {
        id,
        first_name: lastNameU.value,
        last_name: fistNameU.value,
        email: emailU.value,
        password: passwordU.value,
        confirm: confirmPassU.value,
    }
    users.push(newUser);
    localStorage.setItem("MyUsers",JSON.stringify(users));
    lastNameU.value = "";
    fistNameU.value = "";
    emailU.value = "";
    passwordU.value = "";
    confirmPassU.value = "";
    showToast("Thành công", "Đăng ký thành công! Đang chuyển hướng...", "success");
    setTimeout(() => {
      window.location.href = "../pages/login.html";
    }, 1500);
}
function validate() {
  submit.addEventListener("input",deleErr);
  let isValid = true;
  document.querySelectorAll(".error-msg").forEach(el => el.classList.remove("show"));
  document.querySelectorAll("input").forEach(el => el.classList.remove("invalid"));

  if (!lastNameU.value.trim()) {
    showError(lastNameU, "lastNameErr");
    isValid = false;
  }

   if (!fistNameU.value.trim()) {
    showError(fistNameU,"firstNameErr");
    isValid = false
  }

  if (!emailU.value.trim()) {
    showError(emailU, "emailErr");
    isValid = false;
  }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailU.value.trim())) {
    showError(emailU, "emailErr","Vui lòng nhập đúng định dạng email");
    isValid = false;
  }else {
    let stored = JSON.parse(localStorage.getItem("MyUsers"));
    let checkUser = users.find(u => u.email === emailU.value.trim())

  if (checkUser) {
    showError(emailU, "emailErr","Email của bạn đã bị trùng.");
    isValid = false;
  }
  }

  if (!passwordU.value) {
    showError(passwordU, "passwordErr");
    isValid = false;
  }

  else if (passwordU.value.length < 8) {
    showError(passwordU, "passwordErr","Vui lòng nhập mật khẩu trên 8 kí tự");
    isValid = false;
  }

  if (!confirmPassU.value) {
    showError(confirmPassU, "confirmErr");
    isValid = false;
  }

  else if (confirmPassU.value !== passwordU.value) {
    showError(confirmPassU, "confirmErr","Vui lòng nhập giống mật khẩu");
    isValid = false;
  }

  if (!acceptService.checked) {
    showError(checkboxU,"checkBoxErr")
    isValid = false;
  }

  return isValid;
}

function showError(inputEl, errId, mes) {
  inputEl.classList.add("invalid");
  const errEl = document.getElementById(errId);
  errEl.classList.add("show");
  if(mes){
    errEl.innerHTML = mes;
  }
}

function showToast(title, message, type = "success") {
  const toast = document.getElementById("toast");
  const icon = toast.querySelector(".toast-icon");

  document.getElementById("toast-title").textContent = title;
  document.getElementById("toast-message").textContent = message;

  icon.className = "toast-icon" ;
  icon.textContent =  "✔";

  toast.classList.add("show");

}
function deleErr(){
  document.querySelectorAll(".error-msg").forEach(el => el.classList.remove("show"));
  document.querySelectorAll("input").forEach(el => el.classList.remove("invalid"));
  if (!lastNameU.value.trim()) {
    showError(lastNameU, "lastNameErr");
  }

   if (!fistNameU.value.trim()) {
    showError(fistNameU,"firstNameErr");
  }

  if (!emailU.value.trim()) {
    showError(emailU, "emailErr");
  }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailU.value.trim())) {
    showError(emailU, "emailErr","Vui lòng nhập đúng định dạng email");
  }

  if (!passwordU.value) {
    showError(passwordU, "passwordErr");
  }

  else if (passwordU.value.length < 8) {
    showError(passwordU, "passwordErr","Vui lòng nhập mật khẩu trên 8 kí tự");
  }

  if (!confirmPassU.value) {
    showError(confirmPassU, "confirmErr");
  }

  else if (confirmPassU.value !== passwordU.value) {
    showError(confirmPassU, "confirmErr","Vui lòng nhập giống mật khẩu");
  }

  if (!acceptService.checked) {
    showError(checkboxU,"checkBoxErr")
  }
}
