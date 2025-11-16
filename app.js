let logIn = document.getElementById("login");
let signUp = document.getElementById("signup");

let name1 = document.getElementById("name1");
let email1 = document.getElementById("email1");
let email2 = document.getElementById("email2");
let password1 = document.getElementById("password1");
let password2 = document.getElementById("password2");
let password3 = document.getElementById("password3");

let login2 = document.getElementById("login2");
let signup2 = document.getElementById("signup2");

login2.addEventListener("click", function () {
    signUp.style.display = "none";
    logIn.style.display = "flex";
});

signup2.addEventListener("click", function () {
    signUp.style.display = "flex";
    logIn.style.display = "none";
});

logIn.style.display = "none";

function sign1(event) {
    event.preventDefault();

    if (name1.value !== "" && email1.value !== "" && password1.value === password2.value) {
        let user = {
            name: name1.value,
            email: email1.value,
            password: password1.value
        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Signup successful!");
        signUp.style.display = "none";
        logIn.style.display = "flex";

        name1.value = "";
        email1.value = "";
        password1.value = "";
        password2.value = "";
    }
    else if (password1.value !== password2.value) {
        alert("Please! fill same password in both fields");
    } else {
        alert("Please! fill all the fields");
    }
}


function login1(event) {
    event.preventDefault();

    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("No user found! Please signup first.");
        return;
    }

    if (email2.value !== "" && password3.value !== "") {
        if (email2.value === user.email && password3.value === user.password) {
            alert("Login successful!");
            signUp.style.display = "none";
            logIn.style.display = "flex";
            window.location.href = "dashboard.html"
            
            email2.value = "";
            password3.value = "";
        } else {
            alert("Email or password is incorrect!");
        }
    } else {
        alert("Please fill all the fields");
    }
}


