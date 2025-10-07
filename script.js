const loginForm = document.getElementById("login-form");
const success = document.getElementById("success-message");

loginForm.addEventListener("submit",function(e){
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === "alain" && password === "a1234"){
        success.style.display = "block";
        success.textContent = "Login Exitoso";
    }else{
       alert("Usuario o passworld incorrecto");
    }
})