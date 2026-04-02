
let users = JSON.parse(localStorage.getItem("MyUsers")) || [];
let lastNameU = document.getElementById("lastName");
let fistNameU = document.getElementById("firstName");
let emailU = document.getElementById("email");
let passwordU = document.getElementById("password");
let confirmPassU = document.getElementById("confirm");
let acceptService = document.getElementById("terms")
let btnRegister = document.getElementById("btn-submit");
btnRegister.addEventListener("click",addUser);
function addUser(){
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
}
function validate() {
  let isValid = true;

  document.querySelectorAll(".error-msg").forEach(el => el.classList.remove("show"));
  document.querySelectorAll("input").forEach(el => el.classList.remove("invalid"));

  if (!lastNameU.value.trim()) {
    showError(lastNameU, "lastNameErr", "Họ và tên không được để trống");
    isValid = false;
  }

  if (!emailU.value.trim()) {
    showError(emailU, "emailErr", "Email không được để trống");
    isValid = false;
  }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailU.value.trim())) {
    showError(emailU, "emailErr", "Email phải đúng định dạng");
    isValid = false;
  }

  if (!passwordU.value) {
    showError(passwordU, "passwordErr", "Mật khẩu không được để trống");
    isValid = false;
  }

  else if (passwordU.value.length < 8) {
    showError(passwordU, "passwordErr", "Mật khẩu tối thiểu 8 ký tự");
    isValid = false;
  }

  if (!confirmPassU.value) {
    showError(confirmPassU, "confirmErr", "Mật khẩu xác nhận không được để trống");
    isValid = false;
  }

  else if (confirmPassU.value !== passwordU.value) {
    showError(confirmPassU, "confirmErr", "Mật khẩu xác nhận không khớp");
    isValid = false;
  }

  if (!acceptService.checked) {
    showToast("Lỗi", "Xác nhận đăng ký (Checked vào ô checkbox)", "error");
    isValid = false;
  }

  if (isValid) {
    showToast("Thành công", "Đăng ký thành công! Đang chuyển hướng...", "success");
    setTimeout(() => {
      window.location.href = "../pages/login.html";
    }, 1500);
  }

  return isValid;
}

function showError(inputEl, errId, message) {
  inputEl.classList.add("invalid");
  const errEl = document.getElementById(errId);
  errEl.textContent = message;
  errEl.classList.add("show");
}