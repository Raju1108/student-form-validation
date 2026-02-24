function login() {
    const user=document.getElementById('username').value.trim();
    const pass=document.getElementById('password').value.trim();
    const error=document.getElementById('error');

    if (user==="Raju" && pass==="Raju@1234") {
        localStorage.setItem("isLoggedIn","true");
        window.location.href="form.html";
    } else {
        error.textContent="Invalid username or password.";
    }
}

function logout(){
    localStorage.removeItem("isLoggedIn");
    window.location.href="login.html";
}