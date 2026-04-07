let emailLogin = document.getElementById("email");
let passwordLogin = document.getElementById("password");
let loginBTN = document.getElementById("login");

loginBTN.addEventListener("submit",checkLogin);

function checkLogin(e) {
    loginBTN.addEventListener("input",sortErr);
    e.preventDefault();

    let users = JSON.parse(localStorage.getItem("MyUsers")) || [];

    document.querySelectorAll(".error-msg").forEach(el => el.classList.remove("show"));
    document.querySelectorAll("input").forEach(el => el.classList.remove("invalid"));

    let isValid = true;

    if (!emailLogin.value.trim()) {
        isValid = false;
        showError(emailLogin, "emailErr", "Email không được để trống");
    }

    if (!passwordLogin.value.trim()) {
        isValid = false;
        showError(passwordLogin, "passwordErr", "Mật khẩu không được để trống");
    }
    let checkUserE;
    let checkUserP;
    if (isValid) {
        checkUserE = users.find(value =>
            value.email === emailLogin.value 
        );
        checkUserP = users.find(value =>
            value.password === passwordLogin.value 
        );
    }
        if (!checkUserE) {
            showError(emailLogin, "emailErr", "Nhập sai email");
            isValid = false;
        }else if(!checkUserP){
            showError(passwordLogin, "passwordErr", "Nhập sai mật khẩu");
            isValid = false;
        } else {
            localStorage.setItem("isLoggedIn", "true");
            window.location.href = "../pages/dashboard.html";
        }
    if(isValid){
        setTimeout(() => {
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "../pages/dashboard.html"
        });
    }
    return isValid;
}
function sortErr(){
    
}
function showError(inputEl, errId, message) {
    inputEl.classList.add("invalid");
    const errEl = document.getElementById(errId);
    errEl.textContent = message; 
    errEl.classList.add("show");
}